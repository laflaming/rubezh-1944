(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();const _a=["США","Германия","СССР"];function Le(n){return n.army??n.team}function ic(n,e){return n===2||e===(n===1?"heavy":"destroyer")}const vm=["Южный склад","Северный склад","Брод З","Мост","Брод В"],xm=[[0,5],[0,6],[1,7],[1,8],[5,2],[5,3],[6,3],[6,4],[7,3],[7,4],[8,2],[8,3]],Vt={farmland:Mf("farmland",120,72),railway:Mf("railway",144,84),crossing:{id:"crossing",name:"Переправа",extent:36,bound:35,fog:96,span:128,base:30,hub:15,river:!0,crossings:[-23,0,23],bridges:[0],allies:0,roads:[[0,-50,0,50],[-50,-5,50,-5],[-50,5,50,5]],villages:[],sites:vm},valley:{id:"valley",name:"Речная долина",extent:72,bound:71,fog:192,span:192,base:64,hub:48,river:!0,crossings:[-42,0,42],bridges:[-42,42],allies:0,roads:[[0,-70,0,70],[-42,-64,-42,64],[42,-64,42,64],[-66,22,66,22],[-66,-22,66,-22],[-58,46,58,46],[-58,-46,58,-46]],villages:[[-24,32],[25,32],[-56,-32],[24,-30],[56,32],[-22,-54]],sites:["Южный склад","Северный склад","Западный мост","Центральный брод","Восточный мост"]},forest:{id:"forest",name:"Лесной узел",extent:96,bound:95,fog:256,span:256,base:88,hub:70,river:!1,crossings:[-52,0,52],bridges:[],allies:2,roads:[[0,-92,0,92],[-52,-84,-52,84],[52,-84,52,84],[-90,0,90,0],[-86,36,86,36],[-86,-36,86,-36],[-76,62,76,62],[-76,-62,76,-62]],villages:[[-22,20],[23,-20],[-70,46],[70,-46],[-25,-50],[25,50],[-68,-24],[67,24]],sites:["Южный склад","Северный склад","Западный узел","Перекрёсток","Восточный узел"]}};function Mf(n,e,t){const i=e-24,r=e===120?52:68;return{id:n,name:n==="farmland"?"Поля и переправы":"Железнодорожный район",extent:e,bound:e-1,fog:e===120?320:384,span:e===120?320:384,base:e-10,hub:i,river:n==="farmland",crossings:[-t,0,t],bridges:n==="farmland"?[-t,t]:[],allies:2,roads:[[0,-e+8,0,e-8],[-t,-i,-t,i],[t,-i,t,i],[-e+10,r,e-10,r],[-e+10,-r,e-10,-r],[-t,0,t,0],[-40,i,-40,-i],[40,i,40,-i]],villages:[[-24,22],[24,-22],[-t-15,r],[t+15,-r],[-t+20,-r],[t-20,r],[-22,i-7],[22,-i+7],[-t-15,-22],[t+15,22]],sites:["Южный штаб","Северный штаб","Западная позиция","Центральная позиция","Восточная позиция","Южный арсенал · боеприпасы","Южная база · топливо","Северный арсенал · боеприпасы","Северная база · топливо"],sectors:[{x:0,z:i,resource:"manpower"},{x:0,z:-i,resource:"manpower"},{x:-t,z:0,resource:"victory"},{x:0,z:0,resource:"victory"},{x:t,z:0,resource:"victory"},{x:-40,z:r,resource:"ammo"},{x:40,z:r,resource:"fuel"},{x:40,z:-r,resource:"ammo"},{x:-40,z:-r,resource:"fuel"}],links:xm.map(([s,o])=>[s,o]),description:n==="farmland"?"Карта 240 × 240 м: поля, сады, деревни, два моста и брод.":"Карта 288 × 288 м: железнодорожный двор, кварталы у складов и лесные обходы."}}const dd=new WeakMap,nt=n=>dd.get(n)??Vt.crossing;function _s(n,e){return dd.set(n,typeof e=="string"?Vt[e]:e),n}const Cs=(n,e)=>_s(e,nt(n)),_m=n=>[{x:0,z:n.base},{x:0,z:-n.base}];class Mm{items=[];serial=0;get length(){return this.items.length}less(e,t){return e.value.f<t.value.f||e.value.f===t.value.f&&e.serial<t.serial}push(e){const t={value:e,serial:this.serial++},i=this.items;let r=i.length;for(i.push(t);r>0;){const s=r-1>>1;if(!this.less(t,i[s]))break;i[r]=i[s],r=s}i[r]=t}pop(){const e=this.items,t=e[0],i=e.pop();if(e.length){let r=0;for(;r*2+1<e.length;){let s=r*2+1;if(s+1<e.length&&this.less(e[s+1],e[s])&&s++,!this.less(e[s],i))break;e[r]=e[s],r=s}e[r]=i}return t.value}}const B=(n,e)=>({x:n,z:e}),P=(n,e)=>Math.hypot(n.x-e.x,n.z-e.z);function Ne(n,e){return Math.min(1,Math.max(0,(Math.abs(e)-3)/7))*(.55*Math.sin(n*.19)*Math.sin(e*.22)+2*Math.exp(-((n+22)**2+(e-18)**2)/130))}function pd(n,e,t=0,i=Vt.crossing){return i.river&&Math.abs(e)<2.7+t&&!i.crossings.some(r=>Math.abs(n-r)<=(i.bridges.includes(r)?3.4:3)-t)}function md(n){let e=Ne(n.x,n.z);for(const t of[-1,0,1])for(const i of[-1,0,1])e=Math.max(e,Ne(n.x+t*n.w/2,n.z+i*n.d/2));return e+.12}function gd(){let n=[];function e(t,i,r,s,o,a){n.push({kind:t,x:i,z:r,w:s,d:o,hp:a})}for(let t of[-1,1]){e("fence",14*t,20*t,8,.32,42),e("fence",-12*t,20*t,5,.32,42);for(let[i,r,s,o]of[[-12,9,7,6],[13,16,8,6],[-21,24,9,6],[28,9,6,6],[8,31,7,6]])e("house",i*t,r*t,s,o,300);for(let[i,r,s,o]of[[-6,6,6,.6],[7,10,6,.6],[-6,18,7,.6],[17,8,4,.6],[5,23,6,.6],[-18,13,5,.6],[17,24,.6,7]])e("wall",i*t,r*t,s,o,105);for(let[i,r]of[[-18,10],[12,9],[20,14],[-10,15],[-15,17],[27,20],[26,22],[-29,9],[7,19],[-27,17],[-26,18],[-28,17],[30,14],[-32,10]])e("tree",i*t,r*t,1,1,65)}return n}const mi=(n,e,t=0)=>Math.abs(n.x-e.x)<e.w/2+t&&Math.abs(n.z-e.z)<e.d/2+t;function ft(n,e,t){const i=n.port,r=e.port,s=e.x-n.x,o=e.z-n.z;for(const h of t){if(h.hp<=0||h.kind==="wall"||h.kind==="fence"||i&&t[i.index]===h&&(e.z-n.z)*i.sign>0&&Math.abs(e.x-n.x)<3*Math.abs(e.z-n.z)||r&&t[r.index]===h&&(n.z-e.z)*r.sign>0&&Math.abs(n.x-e.x)<3*Math.abs(n.z-e.z))continue;const f=h.x-n.x,d=h.z-n.z,p=h.w/2,m=h.d/2;if(!s&&Math.abs(f)>=p||!o&&Math.abs(d)>=m)continue;const x=s?(f-Math.sign(s)*p)/s:0,v=s?(f+Math.sign(s)*p)/s:1,u=o?(d-Math.sign(o)*m)/o:0,g=o?(d+Math.sign(o)*m)/o:1;if(Math.max(0,x,u)<Math.min(1,v,g))return!1}if(Math.min(n.x,e.x)>-7||Math.max(n.z,e.z)<3)return!0;const a=Math.ceil(P(n,e)*2),l=Ne(n.x,n.z)+1.5,c=Ne(e.x,e.z)+1.5;for(let h=1;h<a;h++){const f=h/a;if(Ne(n.x+f*s,n.z+f*o)>l+(c-l)*f)return!1}return!0}const yf=new WeakMap,ym=[];function qa(n,e,t){if(t>2||e.length<12)return e;let i=yf.get(e);if(!i||i.length!==e.length){const r=new Map;for(const s of e)for(let o=Math.floor((s.x-s.w/2-2)/6);o<=Math.floor((s.x+s.w/2+2)/6);o++)for(let a=Math.floor((s.z-s.d/2-2)/6);a<=Math.floor((s.z+s.d/2+2)/6);a++){const l=o+a*256;r.has(l)||r.set(l,[]),r.get(l).push(s)}i={cells:r,length:e.length},yf.set(e,i)}return i.cells.get(Math.floor(n.x/6)+Math.floor(n.z/6)*256)??ym}function wt(n,e,t=.32){return Math.max(Math.abs(n.x),Math.abs(n.z))<=nt(e).bound&&!pd(n.x,n.z,t,nt(e))&&!qa(n,e,t).some(i=>i.hp>0&&mi(n,i,t))}function Ya(n,e){return e.some(t=>P(t,n)<(t.clearance??.95))}function zr(n,e,t=[],i=.32,r){const s=Math.round(n.x),o=Math.round(n.z);for(let a=0;a<=10;a++){let l;for(let c=-a;c<=a;c++)for(let h=-a;h<=a;h++){if(Math.max(Math.abs(c),Math.abs(h))!==a)continue;const f=B(s+c,o+h);wt(f,e,i)&&!Ya(f,t)&&(!l||P(f,n)<P(l,n)||r&&P(f,n)===P(l,n)&&P(f,r)<P(l,r))&&(l=f)}if(l)return l}return n}function Fr(n,e,t,i=.32,r=1/0){const s=p=>p.z*1024+p.x,o=zr(n,t,[],i),a=r===1/0?0:P(n,o);if(a>r)return[];e=zr(e,t,[],i);const l=new Mm,c=new Map,h=new Map([[s(o),a]]);let f=o;for(l.push({p:o,g:a,f:a});l.length;){const{p,g:m}=l.pop();if(!(m>h.get(s(p)))){if(P(p,e)<P(f,e)&&(f=p),P(f,e)<.72||i<1&&m>P(n,e)+22&&P(f,e)<6)break;for(let x=-1;x<=1;x++)for(let v=-1;v<=1;v++){const u=B(p.x+x,p.z+v),g=m+Math.hypot(x,v);r!==1/0&&g+P(u,e)>r||(h.get(s(u))??1/0)<=g||!wt(u,t,i)||x*v&&(!wt(B(p.x,u.z),t,i)||!wt(B(u.x,p.z),t,i))||(c.set(s(u),p),h.set(s(u),g),l.push({p:u,g,f:g+P(u,e)}))}}}let d=[];for(;c.has(s(f));)d.unshift(f),f=c.get(s(f));return P(n,o)>.42&&d.unshift(o),d}function Sm(n,e,t,i){const r=n.route.length>0&&!n.covering;n.fatigue=Math.min(1,Math.max(0,n.fatigue+i*(n.walk>2?e.bounding?.06:.037:r?-.009:-.077)));const s=e.mg&&e.men[e.gunner]===n&&e.strength>=2&&e.setup>0&&!e.bounding&&e.boarding==null;let o=0;if(e.inside)o=1;else if(r)o=e.stress>.27||e.stance!==0?.55:0;else if((s||e.stance||e.stress>.16||n.alert>0)&&(o=qa(n,t,1.25).some(c=>c.hp>0&&(c.kind==="wall"||c.kind==="fence")&&mi(n,c,1.25))?1:e.stance||(s||e.stress>.57?2:1),o===2)){const c=Math.sin(n.angle),h=Math.cos(n.angle);e.men.some(f=>f!==n&&f.hp>0&&Math.abs((f.x-n.x)*h-(f.z-n.z)*c)<.48&&Math.abs((f.x-n.x)*c+(f.z-n.z)*h)<1.85)&&(o=1);for(const f of[-1,-.5,.5])if(!wt(B(n.x+f*c,n.z+f*h),t,.22)){o=1;break}}n.alert=Math.max(0,n.alert-i);const a=i*(r?4:2.55+.28*Math.sin(n.phase));n.pose+=Math.max(-a,Math.min(a,o-n.pose))}function vd(n){return(n.walk?.8:1)*(1-.085*Math.min(n.pose,1)-.165*Math.max(0,n.pose-1))}function bm(n){return 1.43-.37*Math.min(1,n)-.64*Math.max(0,n-1)}function eo(n){return bm(n.pose)+(n.port?n.port.floor-Ne(n.x,n.z):0)}function rc(n){return n.port?{...B(n.x,n.z),port:n.port}:B(n.x,n.z)}const Li=9,$a=79,Gn={min:.74,width:.55},Ms=[{range:17,delay:1.6,damage:29,mag:8},{range:17.6,delay:1.88,damage:35,mag:5},{range:17.4,delay:1.85,damage:34,mag:5}],Em=[{name:"M4",speed:5.5,turn:1.02,slew:1.22,delay:4.2,armor:[74,42,34],penetration:82,damage:39,range:19.8},{name:"Pz IV",speed:4.9,turn:.92,slew:.96,delay:5.1,armor:[80,35,30],penetration:93,damage:45,range:20.2},{name:"Т-34-76",speed:6.3,turn:1.14,slew:1.12,delay:4.8,armor:[71,45,38],penetration:78,damage:40,range:19.5}],Tm=n=>n===1?"heavy":"destroyer",ys=(n,e)=>e==="carrier"||n===2&&e==="scout",wm={armor:Em,carrier:[{name:"M3",speed:7.6,turn:1.28,slew:1.9,delay:.48,armor:[15,9,7],penetration:0,damage:18,range:15},{name:"Sd 251",speed:7.2,turn:1.32,slew:2.1,delay:.38,armor:[18,12,8],penetration:0,damage:15,range:14.5},{name:"М3 · ленд-лиз",speed:7.6,turn:1.28,slew:1.9,delay:.48,armor:[15,9,7],penetration:0,damage:18,range:15}],scout:[{name:"M8",speed:8.6,turn:1.75,slew:1.85,delay:2.7,armor:[21,13,9],penetration:43,damage:19,range:16},{name:"Sd 222",speed:8.2,turn:1.84,slew:2.05,delay:1.95,armor:[26,12,8],penetration:34,damage:14,range:15},{name:"БА-64",speed:8.8,turn:1.95,slew:2,delay:.3,armor:[17,9,7],penetration:0,damage:12,range:15.5}],light:[{name:"M5A1",speed:6.8,turn:1.4,slew:1.55,delay:3.1,armor:[49,29,25],penetration:56,damage:27,range:18},{name:"Лукс",speed:7.1,turn:1.46,slew:1.75,delay:2.1,armor:[35,22,18],penetration:39,damage:18,range:17},{name:"Т-70",speed:6.9,turn:1.5,slew:1.6,delay:2.9,armor:[43,25,20],penetration:52,damage:25,range:18}]};function Qe(n,e="armor"){return n===2&&e==="heavy"?{name:"ИС-2",speed:4,turn:.72,slew:.7,delay:7.4,armor:[115,76,58],penetration:132,damage:72,range:22}:n===2&&e==="destroyer"?{name:"СУ-85",speed:6.1,turn:1.05,slew:.54,delay:4.8,armor:[63,35,25],penetration:104,damage:50,range:24.5}:e==="heavy"?{name:"Тигр I",speed:3.85,turn:.68,slew:.65,delay:5.9,armor:[108,76,68],penetration:118,damage:58,range:22}:e==="destroyer"?{name:"M10",speed:5.9,turn:1.04,slew:.46,delay:4.7,armor:[51,25,19],penetration:102,damage:51,range:25.5}:wm[e][n]}const vu=n=>n==="scout"?40:30,Ve=n=>n==="heavy"?1.83:n==="destroyer"?1.59:n==="scout"?1.26:n==="light"?1.38:n==="carrier"?1.45:1.64,Zs={heavy:11,destroyer:8,carrier:5,armor:8,light:6,scout:4,infantry:5,mg:4},xd={heavy:{splash:4.1,damage:86,blast:138},destroyer:{splash:2.55,damage:54,blast:74},carrier:{splash:0,damage:0,blast:0},armor:{splash:3.7,damage:76,blast:108},light:{splash:2.8,damage:57,blast:54},scout:{splash:2.1,damage:43,blast:28},barrage:{splash:4.7,damage:91,blast:145}},ci={delay:4,interval:.8,rounds:4,spread:3.6,cooldown:48,armorDamage:46,armorRadius:3,trackRadius:1.6},bn=ci.spread+xd.barrage.splash,Am={scout:0,carrier:1,light:1,armor:2,heavy:2,destroyer:2},Rm=1.2;function ul(n,e,t,i){const r=e-n;if(Math.abs(r)<1e-12)return n>t&&n<i?[-1/0,1/0]:[1,0];const s=(t-n)/r,o=(i-n)/r;return[Math.min(s,o),Math.max(s,o)]}function ds(n,e,t,i,r=()=>!1){const s=nt(t);if(Math.max(Math.abs(e.x),Math.abs(e.z))>s.bound)return!1;if(s.river){const[f,d]=ul(n.z,e.z,-2.7-i,2.7+i),p=Math.max(0,f),m=Math.min(1,d);if(m>p+1e-10){const x=n.x+(e.x-n.x)*p,v=n.x+(e.x-n.x)*m;if(!s.crossings.some(u=>{const g=(s.bridges.includes(u)?3.4:3)-i;return Math.abs(x-u)<=g&&Math.abs(v-u)<=g}))return!1}}const o=Math.min(n.x,e.x),a=Math.max(n.x,e.x),l=Math.min(n.z,e.z),c=Math.max(n.z,e.z),h=qa(B((n.x+e.x)/2,(n.z+e.z)/2),t,i+P(n,e)/2);for(const f of h){if(f.hp<=0||a<=f.x-f.w/2-i||o>=f.x+f.w/2+i||c<=f.z-f.d/2-i||l>=f.z+f.d/2+i)continue;const[d,p]=ul(n.x,e.x,f.x-f.w/2-i,f.x+f.w/2+i),[m,x]=ul(n.z,e.z,f.z-f.d/2-i,f.z+f.d/2+i);if(Math.min(1,p,x)>Math.max(0,d,m)+1e-10)return!1}return!r(n,e)}function Cm(n,e,t,i,r,s=()=>!1){for(;e.length&&P(n,e[0])<.19&&(!e[1]||ds(n,e[1],i,r));)e.shift();const o=Math.min(5,2.2+Math.abs(t)*.45);let a=0;for(let l=1;l<Math.min(e.length,7)&&!(P(n,e[l])>o);l++)a=l;for(let l=a;l>0;l--)if(ds(n,e[l],i,r,s)){e.splice(0,l);break}return e[0]}function Pm(n,e,t,i,r=i){const s=Math.abs(t);return s>=1.4?0:Math.min(n*Math.cos(s)**2,Math.sqrt(8*Math.max(0,r-.02)),e*i/(2*Math.max(.05,Math.sin(s))))}function Im(n,e){if(!e.length)return 0;let t=n,i=0;const r=e[0].x-n.x,s=e[0].z-n.z,o=Math.hypot(r,s);for(const a of e){const l=a.x-t.x,c=a.z-t.z,h=Math.hypot(l,c);if(i&&(l*r+c*s<=0||Math.abs(l*s-c*r)>.06*h*o))break;i+=h,t=a}return i}function Dm(n,e,t){const i=t.x-e.x,r=t.z-e.z,s=Math.max(0,Math.min(1,((n.x-e.x)*i+(n.z-e.z)*r)/(i*i+r*r||1)));return Math.hypot(n.x-e.x-i*s,n.z-e.z-r*s)}function _d(n="armor",e){const t=Am[n];return e.kind==="fence"&&t>=1||e.kind==="tree"&&t>=2&&Math.max(e.w,e.d)<=Rm}const Sf=new WeakMap;function or(n,e="armor"){let t=Sf.get(n);(!t||t.length!==n.length)&&(t={length:n.length,types:new Map},Sf.set(n,t));let i=t.types.get(e);return i||(i=Cs(n,n.filter(r=>!_d(e,r))),t.types.set(e,i)),i}function Oi(n,e,t,i,r,s=1/0){const o=or(t,i),a=Fr(n,e,o,r,s),l=zr(n,o,[],r);if(P(n,l)>.19&&(!a.length||P(a[0],l)>.001)&&P(n,l)<=s&&a.unshift(l),a.length&&!ds(n,a[0],o,r-.12)){const c=a[0],f=[B(n.x,c.z),B(c.x,n.z)].find(d=>P(n,d)>.001&&ds(n,d,o,r-.12)&&ds(d,c,o,r-.12));f&&a.unshift(f)}if(s!==1/0){let c=n,h=0;for(const f of a)h+=P(c,f),c=f;if(h>s+1e-8)return[]}return a}function ia(n,e){if(!e)return n;const t=n.x-e.origin.x,i=n.z-e.origin.z;return B(t*e.forward.z-i*e.forward.x,t*e.forward.x+i*e.forward.z)}function Lm(n,e){return B(e.origin.x+n.x*e.forward.z+n.z*e.forward.x,e.origin.z-n.x*e.forward.x+n.z*e.forward.z)}function bf(n){const e=n.men[0],t=e.route.find(r=>P(e,r)>1)??e.route.at(-1);if(!t)return;const i=P(e,t);return i>.1?B((t.x-e.x)/i,(t.z-e.z)/i):void 0}function fl(n,e,t){const i=n.men[0],r=bf(n),s=n.vehicle;if(!r)return!1;const o=e.find(b=>{if(b===n||b.team!==n.team||!b.vehicle||b.vehicle.traffic||b.vehicle.repair||(b.vehicle.trafficDelay??0)>0||b.men[0].hp<=0)return!1;const A=b.men[0],T=bf(b),y=P(i,A),S=Ve(s.kind)+Ve(b.vehicle.kind);return!!T&&y<S+3&&y>.1&&r.x*T.x+r.z*T.z<-.85&&((A.x-i.x)*r.x+(A.z-i.z)*r.z)/y>.85&&Math.abs((A.x-i.x)*r.z-(A.z-i.z)*r.x)<Math.min(Ve(s.kind),Ve(b.vehicle.kind))&&(n.goal.x-A.x)*r.x+(n.goal.z-A.z)*r.z>1});if(!o)return!1;const a=n.id>o.id?n:o,l=a===n?o:n,c=a.men[0],h=l.men[0],f=Ve(a.vehicle.kind),d=P(c,h),p={origin:B((c.x+h.x)/2,(c.z+h.z)/2),forward:B((c.x-h.x)/d,(c.z-h.z)/d)},m=e.filter(b=>b!==a&&b!==l&&b.team===n.team&&b.vehicle),x=Cs(t,[...t,...m.map(b=>({x:b.men[0].x,z:b.men[0].z,w:2*(Ve(b.vehicle.kind)+.24),d:2*(Ve(b.vehicle.kind)+.24),kind:"hull",hp:1}))]),v=Math.ceil(f+Ve(l.vehicle.kind)+.7);let u,g=[],_=1/0;const M=b=>wt(b,or(t,a.vehicle.kind),f)&&!e.some(A=>A.team===n.team&&!A.vehicle&&A.carrier==null&&A.men.some(T=>T.hp>0&&P(T,b)<f+.5))&&!m.some(A=>P(b,A.men[0])<f+Ve(A.vehicle.kind)+.3||A.vehicle.traffic&&P(b,A.vehicle.traffic.bay)<f+Ve(A.vehicle.kind)+.3);for(const b of[-1,1])for(const A of[4,8,12,16,20]){const T=Lm(B(b*v,A),p);if(!M(T))continue;const y=Oi(c,T,x,a.vehicle.kind,f,28),S=y.at(-1);if(!S||!M(S)||P(S,T)>.5||y.some(L=>ia(L,p).z<-.1))continue;const C=y.length+P(c,T);C<_&&(u={...S},g=y,_=C)}if(!u)return a.vehicle.trafficDelay=1,!1;a.vehicle.traffic={other:l.id,lane:0,goal:{...a.goal},bay:u,sign:1,reverse:a.vehicle.reverse,phase:"back",elapsed:0,frame:p},c.route=g;const E=g[0]??u;return a.vehicle.reverse=(E.x-c.x)*Math.sin(c.angle)+(E.z-c.z)*Math.cos(c.angle)<0,n===l}function ar(n){const e=n.vehicle;e&&(e.trafficDelay=0,e.recovery=void 0),e?.traffic&&(e.reverse=e.traffic.reverse,e.traffic=void 0)}function Ef(n,e,t){return Cs(e,[...e,...t.filter(i=>i!==n&&i.team===n.team&&i.vehicle).map(i=>{const r=i.men[0],s=Ve(i.vehicle.kind);return{x:r.x,z:r.z,w:s*2,d:s*2,kind:"hull",hp:1}})])}function Tf(n,e,t){ar(n),n.vehicle.recovery={...n.goal},n.men[0].route=t??Oi(n.men[0],n.goal,e,n.vehicle.kind,Ve(n.vehicle.kind))}function Um(n,e,t,i,r){const s=n.vehicle,o=n.men[0],a=Ve(s.kind),l=o.z>=0?1:-1,c=Math.ceil(a+Ve(e.vehicle.kind)+.7),h=r.filter(u=>u!==n&&u!==e&&u.team===n.team&&u.vehicle),f=Cs(t,[...t,...h.map(u=>({x:u.men[0].x,z:u.men[0].z,w:2*Ve(u.vehicle.kind),d:2*Ve(u.vehicle.kind),kind:"hull",hp:1}))]),d=u=>h.some(g=>{const _=a+Ve(g.vehicle.kind)+.3;return P(u,g.men[0])<_||g.vehicle.traffic&&P(u,g.vehicle.traffic.bay)<_});let p,m=[],x=1/0;for(const u of[-1,1])for(const g of[5,7,9,11]){const _=B(i+u*c,l*g);if(d(_)||!wt(_,or(t,s.kind),a))continue;const M=Oi(o,_,f,s.kind,a);if(P(M.at(-1)??o,_)>.5||M.some(b=>b.z*l<0))continue;const E=M.length+P(o,_);E<x&&(x=E,p=_,m=M)}if(!p)return!1;s.traffic={other:e.id,lane:i,goal:{...n.goal},bay:p,sign:l,reverse:s.reverse,phase:"back",elapsed:0},o.route=m;const v=m[0]??p;return s.reverse=(v.x-o.x)*Math.sin(o.angle)+(v.z-o.z)*Math.cos(o.angle)<0,!0}function Nm(n,e,t,i){const r=n.vehicle,s=n.men[0],o=Ve(r.kind);r.trafficDelay=Math.max(0,(r.trafficDelay??0)-i),r.recovery&&!r.traffic&&(P(r.recovery,n.goal)>.1||P(s,n.goal)<.75?r.recovery=void 0:!s.route.length&&!n.marchContact&&!r.repair&&r.trafficDelay<=0&&(s.route=Oi(s,n.goal,Ef(n,t,e),r.kind,o),r.trafficDelay=1));const a=r.traffic;if(a){const p=e.find(m=>m.id===a.other&&m.vehicle);if(a.elapsed+=i,a.retry=(a.retry??0)-i,P(n.goal,a.goal)>.1||!p||p.men[0].hp<=0||r.repair||a.elapsed>28)return Tf(n,t),r.trafficDelay=2,!1;if(a.phase==="back"&&P(s,a.bay)<.4&&(a.phase="wait",s.route=[]),a.phase==="wait"){const m=ia(p.men[0],a.frame).z*a.sign>=ia(a.bay,a.frame).z*a.sign+Ve(p.vehicle.kind)-.1;if(a.retry<=0&&(m||!p.men[0].route.length)&&P(s,p.men[0])>o+Ve(p.vehicle.kind)+.3){a.retry=.35;const x=Oi(s,n.goal,Ef(n,t,e),r.kind,o),v=x.find(u=>Math.abs(ia(u,a.frame).z)<3);if(v&&(a.frame||Math.abs(v.x-a.lane)<3)&&P(x.at(-1)??s,n.goal)<.75)return Tf(n,t,x),!1}return!0}return!1}if(e.find(p=>p.men[0].hp>0&&p.vehicle?.traffic?.other===n.id&&p.vehicle.traffic.phase==="back"))return!0;if(!s.route.length||r.repair||r.trafficDelay>0)return!1;if(Math.abs(s.z)>7)return fl(n,e,t);const c=nt(t).crossings.find(p=>Math.abs(s.x-p)<2);if(c==null)return fl(n,e,t);const h=e.find(p=>p!==n&&p.team===n.team&&p.vehicle&&!p.vehicle.traffic&&(p.vehicle.trafficDelay??0)<=0&&!p.vehicle.repair&&p.men[0].hp>0&&p.men[0].route.length&&Math.abs(p.men[0].x-c)<2&&p.men[0].z*s.z<0&&s.z*n.goal.z<0&&p.men[0].z*p.goal.z<0&&(n.goal.z-s.z)*(p.goal.z-p.men[0].z)<0&&P(s,p.men[0])<o+Ve(p.vehicle.kind)+3);if(!h)return fl(n,e,t);const f=n.id>h.id?n:h,d=f===n?h:n;return Um(f,d,t,c,e)?n===d:(f.vehicle.trafficDelay=1,!1)}const ja={range:23,damage:15,mag:24,delay:1.75},Cr=1.6,sc=3.7;function lr(n){const e=n.men[n.gunner];return e?.hp>0?e:n.men.find(t=>t.hp>0)}function xu(n){return n.setup>=Cr&&n.beltTime<=0&&n.men[n.gunner]?.hp>0}function ni(n){if(n.retrieval){const e=n.men[n.gunner];e&&(e.route=[]),n.retrieval=void 0}n.setup=0,n.burst=0}function zm(n,e){if(!n.mg||(n.beltTime=Math.max(0,n.beltTime-e),n.retrieval&&!n.retrieval.lifting))return;const t=n.men.filter(s=>s.hp>0),i=lr(n),r=i?n.men.indexOf(i):-1;if(r!==n.gunner&&(ni(n),n.gunner=r),!i||t.length<2||n.carrier!=null||n.boarding!=null||n.bounding||t.some(s=>s.route.length||s.walk>.2)){ni(n);return}if(n.setup<Cr){const s=i,o=n.axis-s.angle;s.angle+=Math.atan2(Math.sin(o),Math.cos(o))*Math.min(1,e/Math.max(e,Cr-n.setup))}return n.setup=Math.min(Cr,n.setup+e),n.setup>=Cr&&(n.retrieval=void 0),xu(n)?i:void 0}const Md=Math.PI/4;function _u(n,e,t){const i=P(e,t);return i>0&&(t.x-e.x)*Math.sin(n)+(t.z-e.z)*Math.cos(n)>=i*Math.cos(Md)-1e-9}function Ma(n,e){const t=n.men.filter(a=>a.hp>0),i=lr(n);if(!i||!n.mg||t.length<2||n.carrier!=null||n.boarding!=null||!n.inside&&n.house!=null||P(i,e)<.25)return!1;const r=e.x-i.x,s=e.z-i.z;if(i.port&&(s*i.port.sign<=0||Math.abs(r)>=3*Math.abs(s)))return!1;const o=Math.atan2(r,s);return(n.retrieval||Math.cos(o-n.axis)<.999999)&&ni(n),n.axis=o,!0}function Fm(n,e,t){const i=[];for(let r=-32;r<=32;r++){const s=e+r*Md/32,o=Math.sin(s),a=Math.cos(s),l=h=>B(n.x+h*o,n.z+h*a);let c=ja.range;if(!ft(n,l(c),t)){let h=0;for(let f=0;f<9;f++){const d=(h+c)/2;ft(n,l(d),t)?h=d:c=d}c=h}i.push(l(c))}return i}function ya(n){return n.xp>=12?2:n.xp>=5?1:0}function Om(n,e,t=!1){const i=n.men.filter(l=>l.hp>0).length,r=Math.max(0,n.strength-i);n.strength=i;const s=ya(n),o=n.stress<.18&&!n.men.some(l=>l.hp>0&&l.alert>0),a=t?.085:o?n.inside?.05:.03:n.stress>.62?-.062:0;n.morale=Math.min(1,Math.max(0,n.morale-r*(.175-.025*s)+e*a)),n.stress=Math.max(0,n.stress-e*(t?.42:.095)*(1+.12*s)*(.72+.28*n.morale))}function km(n){return(1+.045*ya(n))*(.7+.3*n.morale)}function yn(n){n.byRush=!1,n.bounding=!1,n.leg=0;for(const e of n.men)e.covering=!1}function Bm(n,e){const t=n.men.filter(r=>r.hp>0),i=t.filter(r=>r.route.length);if(!n.bounding||n.house!=null||n.boarding!=null||t.length<2||!i.length){yn(n);return}n.leg||(n.wave=0,t.forEach((r,s)=>r.fireteam=s%2)),(n.leg>=1.65||!i.some(r=>r.fireteam===n.wave))&&(n.wave=1-n.wave,n.leg=0),n.leg+=e;for(const r of t)r.covering=r.fireteam!==n.wave&&r.route.length>0,r.covering&&(r.walk=0,r.alert=Math.max(r.alert,.35),r.kick<=0&&r.cool<=0&&P(r,n.goal)>.1&&(r.angle=Math.atan2(n.goal.x-r.x,n.goal.z-r.z)))}function yd(n,e){const t=ce(e);return n.blocks.filter(i=>i.kind==="house"&&i.hp>0&&P(t,i)<17).sort((i,r)=>P(t,i)-P(t,r))[0]}function Pr(n,e){return B(n.x+e*(n.w/2+1),n.z)}function Mu(n,e,t){const i=n.blocks.indexOf(t);if(i<0||t.kind!=="house"||t.hp<=0||e.vehicle||e.carrier!=null||e.house!=null||!$(e).length)return"Вход недоступен";if(n.squads.some(l=>l.house===i&&$(l).length&&l.team===e.team))return"Дом занят";const r=ce(e),s=[1,-1].filter(l=>wt(Pr(t,l),n.blocks)).sort((l,c)=>P(r,Pr(t,l))-P(r,Pr(t,c)))[0];if(!s)return"Вход закрыт";const o=Pr(t,s),a=$(e).map(l=>Fr(l,o,n.blocks));return a.some((l,c)=>P(l.at(-1)??$(e)[c],o)>1.3)?"Нет пути":(yn(e),e.mg&&ni(e),e.boarding=void 0,e.house=i,e.entry=s,e.goal=o,e.target=-1,e.deadline=n.time+30,$(e).forEach((l,c)=>l.route=a[c]),"")}function Ss(n,e,t){if(n.house==null)return;n.mg&&ni(n);const i=e[n.house],r=n.inside;n.house=void 0,n.inside=!1;const s=[];if(i&&t&&r){const o=t.x>i.x?1:-1;wt(Pr(i,o),e)&&(n.entry=o)}for(const o of $(n))if(o.route=[],o.port=void 0,!(!r||!i))if(i.hp<=0)o.hp=Math.max(0,o.hp-36),o.hit=.4,n.stress=1,o.cool=Math.max(2,o.cool);else{const a=zr(Pr(i,n.entry),e,s);s.push(a),Object.assign(o,a),o.cool=Math.max(1,o.cool)}n.goal=ce(n)}function wf(n){for(const e of n.squads){if(e.house==null)continue;const t=n.blocks[e.house],i=$(e);if(!t||t.hp<=0||!i.length){Ss(e,n.blocks);continue}if(e.inside)continue;const r=i.every(s=>P(s,e.goal)<1.9);if(n.time>=e.deadline||r&&n.squads.some(s=>s.inside&&s.house===e.house&&$(s).length)){Ss(e,n.blocks);continue}!r||e.stress>.75||(e.inside=!0,i.forEach((s,o)=>{const a=(o<3?1:-1)*(e.team?1:-1);s.port={index:e.house,sign:a,floor:md(t)},s.x=t.x+[0,-1,1,-1,1][o]*.32*t.w,s.z=t.z+a*(t.d/2-.18),s.walk=0,s.route=[],s.angle=a>0?0:Math.PI,e.mg&&o===0&&(e.axis=s.angle),s.pose=1,s.cool=Math.max(s.cool,1.1)}),e.goal=ce(e))}}function Hm(n,e,t,i){if(n.level!==2||e.vehicle||e.boarding!=null)return!1;if(e.house!=null)return n.blocks[e.house].hp>130&&n.time<e.holdUntil&&(!e.inside||t.some(o=>$(e).some(a=>$(o).some(l=>P(a,l)<17&&ft(a,l,n.blocks)))))?!0:(Ss(e,n.blocks),e.nextHold=n.time+5,!1);if(!t.length||n.time<e.nextHold||e.stress>.6||$(e).length<3)return!1;const r=ce(e);if(P(i,r)<4.4)return!1;for(const[s,o]of n.blocks.entries()){if(o.kind!=="house"||o.hp<=130||P(o,i)>13||P(r,o)>8||![1,-1].some(c=>P(r,Pr(o,c))<4.2))continue;const a=e.team?1:-1,l={x:o.x,z:o.z+a*(o.d/2-.18),port:{index:s,sign:a}};if(t.some(c=>!c.vehicle&&$(c).some(h=>P(l,h)<15&&ft(l,h,n.blocks)))&&!Mu(n,e,o))return e.holdUntil=n.time+9,e.nextHold=n.time+16,!0}return!1}const Gm=2.56,Sd=new WeakMap;function Af(n,e,t){const i=Math.abs(t)<1e-5?0:e*Math.sign(t)/Math.max(.06,Math.abs(t));Sd.set(n,Math.max(-.25,Math.min(.25,i)))}function Vm(n,e){const t=Sd.get(n)??0;return Math.atan2(Gm*t,1-e*t)}function Wm(n,e,t,i,r=!0,s=i){const o=e.vehicle,a=e.men[0];if(n.level!==2)return o.coverMove=void 0,!1;const l=t.filter(_=>_.vehicle&&Qe(Le(_),_.vehicle.kind).penetration>0),c=_=>l.some(M=>{const E=M.men[0],b=Ve(o.kind)+.4;return[_,B(_.x+b,_.z),B(_.x-b,_.z),B(_.x,_.z+b),B(_.x,_.z-b)].some(A=>ft(A,E,n.blocks))}),h=o.coverMove;if(h){if(!h.service&&h.until>n.time&&n.blocks[h.block]?.hp>0&&P(e.goal,h.point)<1.3&&s(h.point)&&!a.route.some(_=>n.shells.some(M=>M.kind==="barrage"&&M.age>0&&P(_,M.from)<bn+1))&&!c(h.point)&&(a.route.length||P(a,h.point)<1.5))return e.target=-1,!0;o.coverMove=void 0}if(!r||n.time<(o.coverAfter??0))return!1;const f=Qe(Le(e),o.kind),d=f.penetration*(Gn.min+Gn.width*.5),p=l.filter(_=>{const M=_.men[0],E=Qe(Le(_),_.vehicle.kind);return M.hp>f.damage&&P(a,M)<E.range+2&&ft(a,M,n.blocks)&&E.armor[Ps(M,a)]>d}).sort((_,M)=>P(a,_.men[0])-P(a,M.men[0]))[0];if(!p)return!1;o.coverAfter=n.time+5;const m=n.blocks.map((_,M)=>({b:_,index:M})).filter(({b:_})=>_.kind==="house"&&_.hp>0&&P(a,_)<24).sort((_,M)=>P(a,_.b)-P(a,M.b)).slice(0,6),x=[];for(const{b:_,index:M}of m){const E=[];for(const A of[Ve(o.kind)+1.5,Ve(o.kind)+4])for(const T of[-1,0,1])for(const y of[-1,0,1])(T||y)&&E.push(B(_.x+T*(_.w/2+A),_.z+y*(_.d/2+A)));const b=P(_,p.men[0]);if(b>.1)for(const A of[1.5,4,7]){const T=Math.hypot(_.w,_.d)*.5+Ve(o.kind)+A;E.push(B(_.x+(_.x-p.men[0].x)*T/b,_.z+(_.z-p.men[0].z)*T/b))}for(const A of E){const T=B(Math.round(A.x),Math.round(A.z)),y=P(a,T);y<2||y>22||P(T,p.men[0])<8||c(T)||!s(T)||t.some(S=>!S.vehicle&&$(S).some(C=>P(T,C)<Li+1.5))||x.push({point:T,block:M,cost:y+P(T,e.goal)*.15})}}x.sort((_,M)=>_.cost-M.cost);let v=0,u=!1;const g=x.slice(0,3).find(_=>{const M=Oi(a,_.point,n.blocks,o.kind,Ve(o.kind),24);if(!M.length||P(M.at(-1),_.point)>.1)return!1;let E=0,b=0,A=0,T=a.angle,y=a;const S=Math.cos(Math.atan2(M[0].x-a.x,M[0].z-a.z)-a.angle)<-.5;for(const C of M){const L=Math.atan2(C.x-y.x,C.z-y.z)+(S?Math.PI:0),F=Math.abs(In(L-T));if(T=L,A+=F/f.turn,F>.1&&b++,E+=P(y,C),y=C,P(C,p.men[0])<Math.min(P(a,p.men[0]),8)-.25||n.shells.some(V=>V.kind==="barrage"&&V.age>0&&P(C,V.from)<bn+1))return!1}return v=Math.max(8,4+E/(f.speed*(S?.53:1))+A+b*.6),u=S,E<=24&&v<=22});return g?(Mt(e,g.point,n.blocks),o.reverse=u,o.coverMove={point:{...e.goal},block:g.block,until:n.time+v},o.coverAfter=n.time+v+10,!0):!1}function Sa(n,e,t){const i=e.vehicle,r=$(e)[0];if(!n.level||!i||i.kind!=="armor"||!r||i.repair)return i&&(i.coverMove=void 0),!1;if(i.traffic)return!!i.coverMove;const s=r.hp<45||i.engine||i.tracks||i.gun;if(s&&!i.coverMove)return!1;const o=Qe(Le(e),i.kind),a=Ve(i.kind),l=or(n.blocks,i.kind),c=n.shells.filter(g=>g.kind==="barrage"&&g.age>0).map(g=>g.from),h=g=>wt(g,l,a)&&!c.some(_=>P(g,_)<bn+1)&&!n.squads.some(_=>_!==e&&(_.vehicle?P(g,_.men[0])<a+Ve(_.vehicle.kind)+.3:$(_).some(M=>P(g,M)<a+.5))),f=g=>{if(!h(g))return!1;const _=Math.ceil(P(r,g)*2);for(let M=1;M<=_;M++){const E=B(r.x+(g.x-r.x)*M/_,r.z+(g.z-r.z)*M/_);if(!wt(E,l,a)||c.some(b=>P(E,b)<bn+1))return!1}return!0};if(Wm(n,e,t,f,!s,h))return!0;if(s)return!1;const d=t.filter(g=>{const _=$(g)[0];if(!g.vehicle||!_||!ft(r,_,n.blocks)||P(r,_)>o.range+3)return!1;const M=Qe(Le(g),g.vehicle.kind);return M.penetration>0&&M.armor[Ps(_,r)]<=o.penetration*(Gn.min+Gn.width)}).sort((g,_)=>P(r,g.men[0])-P(r,_.men[0]))[0];if(!d)return!1;const p=d.men[0],m=P(r,p),x=o.range-1;if(m<.1)return!1;let v,u=!1;if(m<x-2){const g=Math.min(6,x-m);v=B(r.x+(r.x-p.x)*g/m,r.z+(r.z-p.z)*g/m),u=!0}else m>o.range-.8&&(v=B(p.x+(r.x-p.x)*x/m,p.z+(r.z-p.z)*x/m));if(v&&f(v))(P(e.goal,v)>1.3||!r.route.length)&&Mt(e,v,n.blocks),i.reverse=u;else{if(m>o.range)return!1;r.route=[],e.goal=B(r.x,r.z),i.reverse=!1}return i.facing=Math.atan2(p.x-r.x,p.z-r.z),e.target=d.id,!0}function bd(n){return Le(n)===2&&n.vehicle?.kind==="destroyer"}function Xm(n,e,t){const i=$(e),r=e.mg&&i.length>=2?lr(e):void 0;let s,o=1/0;for(const a of n.side(1-e.team))for(const l of $(a))for(const c of i){if(t&&c.cool>.2)continue;const h=c===r,f=e.vehicle?Qe(Le(e),e.vehicle.kind).range:h?ja.range:Ms[Le(e)].range,d=P(c,l);if(e.vehicle&&a.vehicle&&ys(Le(e),e.vehicle.kind)||d>=f||a.vehicle&&!e.vehicle&&(e.mg||c!==i[0]||d>Li||Qe(Le(a),a.vehicle.kind).armor[Ps(l,c)]>$a*(Gn.min+Gn.width)))continue;const p=d-(a.id===e.target?e.vehicle?40:35:0)-(e.vehicle&&a.vehicle?18:0);p>=o||!ft(c,l,n.blocks)||e.vehicle&&!ys(Le(e),e.vehicle.kind)&&zd(n,e,l)||(o=p,s={unit:a,point:l})}return s}function qm(n,e){const t=n.vehicle,i=n.men[0],r=e.point,s=Qe(Le(n),t.kind);if(bd(n))return!0;const o=Math.abs(In(Math.atan2(r.x-i.x,r.z-i.z)-t.turret));if(o<.12)return!1;const a=o/(s.slew*(t.gun?.36:1)),l=e.unit.vehicle?.speed??r.walk,c=r.x+Math.sin(r.angle)*l*a-(i.x+Math.sin(i.angle)*t.speed*a),h=r.z+Math.cos(r.angle)*l*a-(i.z+Math.cos(i.angle)*t.speed*a);return Math.hypot(c,h)>s.range||Math.abs(In(Math.atan2(c,h)-t.turret))>o*1.45+.03}function hl(n,e,t){const i=e.marchContact;i&&(Mt(e,i.goal,n.blocks,i.bounds),e.byRush=i.rush,e.vehicle&&(e.vehicle.reverse=i.reverse),e.target=i.target,e.nextMarchFire=n.time+t)}function Ym(n){if(!(n.tutorial>=0&&n.tutorial<3))for(const e of n.squads){if(e.bounding)continue;let t=e.marchContact;const i=$(e),r=e.vehicle;if(!i.length){e.marchContact=void 0;continue}if(t&&P(e.goal,t.goal)>.1){e.marchContact=void 0;continue}if(e.forceMarch||e.carrier!=null||e.boarding!=null||e.house!=null||e.retrieval||r?.repair||r?.aim){e.marchContact=void 0;continue}if(n.shells.some(a=>a.kind==="barrage"&&a.age>0&&i.some(l=>P(l,a.from)<bn+(r?.passenger!=null?6.5:0)))||n.time<e.regroupUntil||e.stress>.75||e.morale<.35||!!r?.coverMove||!!r&&i[0].hp<35){t&&hl(n,e,.5);continue}if(r&&(r.traffic||n.squads.some(a=>a.vehicle?.traffic?.other===e.id))){e.marchContact=void 0,e.nextMarchFire=n.time+.5;continue}if(t)for(const a of i)a.route=[],a.walk=0;if(!t&&(!i.some(a=>a.route.length)||n.time<(e.nextMarchFire??0)))continue;if(t&&n.time>=t.until){hl(n,e,.75);continue}if(t&&n.time<t.checkAfter)continue;const o=Xm(n,e,!t);if(!o){t?(t.checkAfter=n.time+.2,n.time-t.lastSeen>=.35&&hl(n,e,.15)):e.nextMarchFire=n.time+.2;continue}if(!t){if(r&&!qm(e,o)){e.nextMarchFire=n.time+.2;continue}if(!i.some(l=>l.cool<=.2)){e.nextMarchFire=n.time+.2;continue}t={goal:{...e.goal},bounds:e.bounding,rush:e.byRush,reverse:r?.reverse??!1,target:e.target,until:n.time+8,lastSeen:n.time,checkAfter:n.time+.2},yn(e);for(const l of i)l.route=[],l.walk=0;e.marchContact=t}if(t.lastSeen=n.time,t.checkAfter=n.time+.2,e.target=o.unit.id,r&&bd(e))r.facing=Math.atan2(o.point.x-i[0].x,o.point.z-i[0].z);else if(!r&&e.mg){const a=lr(e);a&&!_u(e.axis,a,o.point)&&Ma(e,o.point)}}}function Ed(n){return B(0,n.player?-12:12)}function $m(n){const e=wa(n.player,n.squads.length,0,n.player?-30:30,"carrier",n.armies[n.player]);n.squads.push(e),n.transportCourse={step:0,infantry:n.player*2,carrier:e.id},n.tutorial=0,n.level=0}function jm(n){const e=n.transportCourse;if(!e||e.step===0||e.step===6)return;const t=n.squads[e.infantry],i=n.squads[e.carrier],r=i.vehicle;if(!$(i).length||!t.men.some(o=>o.hp>0))return;e.step===1&&t.boarding===i.id&&(e.step=2),e.step===2&&(t.carrier===i.id?e.step=3:t.boarding==null&&(e.step=1));const s=Ed(n);if(e.step===3||e.step===4){if(r.passenger!==t.id){e.step=1;return}e.step===3&&P(i.goal,s)<1&&(e.step=4),e.step===4&&!i.men[0].route.length&&Math.abs(r.speed)<.05&&(e.step=P(i.men[0],s)<.8?5:3)}e.step===5&&r.passenger===t.id&&(i.men[0].route.length||Math.abs(r.speed)>.05||P(i.men[0],s)>=.8)&&(e.step=3),e.step===5&&t.carrier==null&&r.passenger==null&&P(ce(t),s)<8&&(e.step=6,n.tutorial=2)}function to(n,e){const t=n.player?-1:1,i=e==="hull"?B(-6,9):e==="reverse"?B(5,18):B(-2,11);return B(i.x*t,i.z*t)}function Zm(n){const e=n.squads.find(i=>i.team===n.player&&i.vehicle),t=e.men[0];t.x=0,t.z=n.player?-14:14,e.goal=B(t.x,t.z),n.armorCourse={step:0,unit:e.id},n.tutorial=0,n.level=0}function dl(n,e,t,i){const r=n.armorCourse,s=t==="hull"?1:t==="reverse"?3:5;r?.unit===e&&r.step===s&&P(i,to(n,t))<2&&r.step++}function Km(n){const e=n.armorCourse;if(!e||e.step===0||e.step===7)return;const t=n.squads[e.unit],i=t.vehicle,r=t.men[0];if(!(r.hp<=0)){if(e.step===2&&i.facing==null){const s=to(n,"hull");e.step=Math.abs(In(Math.atan2(s.x-r.x,s.z-r.z)-r.angle))<.25&&Math.abs(i.speed)<.05?3:1}e.step===4&&(i.reverse?!r.route.length&&Math.abs(i.speed)<.05&&(e.step=P(r,to(n,"reverse"))<.8?5:3):e.step=3),e.step===6&&!i.aim&&(n.shells.some(s=>s.team===n.player&&P(s.from,r)<1&&P(s.to,to(n,"fire"))<2)?(e.step=7,n.tutorial=2):e.step=5)}}const ps=.62,yu=1.06;function Jm(n,e,t){if(!n.mg||n.retrieval||n.setup<=0||n.house!=null||n.boarding!=null||n.carrier!=null||n.bounding)return;const i=n.men[n.gunner];if(!i||i.hp>0||i.port)return;const r=n.men.filter(s=>s.hp>0);if(!(r.length<2||r.some(s=>s.route.length||s.walk>.2)))for(const s of r.sort((o,a)=>P(i,o)-P(i,a))){const o=P(i,s);if(o>3.5)break;const a=Math.max(1,Math.ceil(o/.15));let l=!0;for(let c=0;c<=a;c++){const h=B(s.x+(i.x-s.x)*c/a,s.z+(i.z-s.z)*c/a);if(!wt(h,e,.25)||t.some(f=>f.vehicle&&P(f.men[0],h)<1.85)){l=!1;break}}if(l){ni(n),n.gunner=n.men.indexOf(s),n.retrieval={x:i.x,z:i.z,angle:i.angle,left:3,lifting:!1},s.route=[B(i.x,i.z)];return}}}function Qm(n,e){const t=n.retrieval;if(!t)return;const i=n.men[n.gunner];if(t.lifting||(t.left-=e),!i||i.hp<=0||n.men.filter(r=>r.hp>0).length<2||n.house!=null||n.boarding!=null||t.left<=0){i&&(i.route=[]),ni(n);return}if(P(i,t)>.16){(!i.route.length||t.lifting)&&ni(n);return}i.route=[],i.walk=0,t.lifting||(i.angle=t.angle),t.lifting=!0}function Td(n,e,t){const i=Math.ceil(P(n,e)/.24);for(let r=1;r<i;r++){const s=r/i;if(!wt(B(n.x+(e.x-n.x)*s,n.z+(e.z-n.z)*s),t,.18))return!1}return!0}function wd(n,e,t){const i=e.vehicle;if(i?.kind!=="carrier"||e.team!==t.team||!$(e).length||t.house!=null||t.vehicle||!$(t).length||i.passenger!=null||i.repair)return"Посадка недоступна";if(n.squads.some(s=>s!==t&&s.boarding===e.id))return"Уже идёт посадка";if(t.stress>.75)return"Отряд подавлен";const r=e.men[0];return e.marchContact=void 0,r.route=[],e.goal=B(r.x,r.z),i.reverse=!1,Mt(t,B(r.x,r.z),n.blocks),t.boarding=e.id,t.deadline=n.time+24,""}function Su(n,e){const t=e.vehicle;if(t?.passenger==null)return"Нет пассажиров";const i=e.men[0],r=i.hp<=0,s=n.squads[t.passenger];if(!r&&(Math.abs(t.speed)>.1||i.route.length))return"Сначала остановитесь";const o=s.men.filter(c=>c.hp>0),a=[],l=n.squads.filter(c=>c!==e&&c!==s);for(let c=2.7;c<=6.5&&a.length<o.length;c+=.9)for(let h=0;h<20&&a.length<o.length;h++){const f=i.angle+Math.PI+(h%2?1:-1)*Math.ceil(h/2)*Math.PI/10,d=B(i.x+c*Math.sin(f),i.z+c*Math.cos(f));!wt(d,n.blocks,.32)||!Td(i,d,n.blocks)||a.some(p=>P(p,d)<.96)||l.some(p=>p.vehicle?P(p.men[0],d)<Ve(p.vehicle.kind)+.45:$(p).some(m=>P(m,d)<.88))||a.push(d)}return!r&&a.length<o.length?"Нет места для высадки":(delete t.passenger,delete t.riders,s.carrier=void 0,s.stress=r?1:Math.max(s.stress,.15),o.forEach((c,h)=>{r&&(c.hp=a[h]?Math.max(0,c.hp-45):0),a[h]&&Object.assign(c,a[h]),c.route=[],c.walk=0,c.cool=Math.max(c.cool,r?3:1)}),s.goal=ce(s),"")}function Rf(n){for(const e of n.squads){if(e.boarding!=null){const r=n.squads[e.boarding],s=r?.vehicle;if(!s||!$(r).length||!$(e).length||s.passenger!=null||s.repair||n.time>=e.deadline||r.men[0].route.length){e.boarding=void 0;for(const a of $(e))a.route=[];continue}const o=r.men[0];if(Math.abs(s.speed)>.1||e.stress>.75||!$(e).every(a=>P(a,o)<4.3&&Td(a,o,n.blocks)))continue;s.riders=$(e).length,s.passenger=e.id,e.carrier=r.id,e.boarding=void 0,e.target=-1}if(e.carrier==null)continue;const t=n.squads[e.carrier],i=t.men[0];for(const r of e.men)r.hp>0&&(r.x=i.x,r.z=i.z,r.route.length=0,r.walk=0);i.hp<=0&&Su(n,t)}}function e0(n,e){const t=n.contacts(e),i=e?-1:1,r=nt(n.blocks),s=n.side(e),o=s.find(a=>a.vehicle);for(const[a,l]of s.entries()){const c=ce(l),h=p=>P(ce(p),c)-(p.vehicle&&l.vehicle?18:0)+(p.vehicle&&!l.vehicle?6:0),f=t.slice().sort((p,m)=>h(p)-h(m))[0],d=r.id==="crossing"?[B(0,i*2),B(0,-i*19),B(20,-i*23),B(23,0),B(20,i*24),B(0,i*28),B(-24,i*23),B(-23,0),B(-23,-i*22),B(-3,-i*30)]:[B(0,i*2),B(0,-i*r.hub),B(r.crossings[2],-i*(r.hub+6)),B(r.crossings[2],0),B(r.crossings[2],i*r.hub),B(0,i*(r.base-2)),B(r.crossings[0],i*r.hub),B(r.crossings[0],0),B(r.crossings[0],-i*r.hub),B(0,-i*r.base)];if(!(l.vehicle?.coverMove&&Sa(n,l,t))){if(n.level>0&&Qe(n.armies[e]).penetration<Qe(n.armies[1-e]).penetration&&n.time<40&&l.vehicle&&c.z*i>-8&&(!f||P(c,ce(f))>Qe(Le(l),l.vehicle?.kind).range)){const p=B(r.crossings[e?0:2],i*(Math.abs(c.x)<Math.abs(r.crossings[e?0:2])-4?6:-10));(P(l.goal,p)>1||!$(l)[0].route.length)&&Mt(l,p,n.blocks);continue}if(f){if(Sa(n,l,t))continue;l.target=f.id;const p=ce(f),m=l.vehicle?Qe(Le(l),l.vehicle?.kind).range:f.vehicle?9:Ms[Le(l)].range,x=P(c,p),u=(!l.vehicle&&f.vehicle?$(l).slice(0,1):$(l)).some(g=>$(f).some(_=>P(g,_)<m&&ft(g,_,n.blocks)));if(!l.vehicle&&n.level>0&&a===1&&x>16&&Math.abs(c.x)>12&&Math.sign(c.z)===i){const g=B(c.x<0?r.crossings[0]:r.crossings[2],-i*12);P(l.goal,g)>2&&Mt(l,g,n.blocks);continue}if(n.level>0&&!l.vehicle&&a===0&&o&&n.time<23&&x>19&&(P(c,ce(o))>6||t.some(g=>g.vehicle&&g.men[0].hp>45))){for(const g of $(l))g.route=[];l.goal=c;continue}if(u&&x<m+1){for(const g of $(l))g.route=[];l.goal=c}else{const g=l.vehicle&&n.level>0&&n.time<80?B(p.x+(c.x-p.x)*.46,p.z+(c.z-p.z)*.46):p;(P(g,l.goal)>3||!$(l).some(_=>_.route.length))&&Mt(l,g,n.blocks),l.target=f.id}}else $(l).some(p=>p.route.length)||(l.patrol===0&&(l.patrol=a===1?e?3:7:0),Mt(l,d[l.patrol%d.length],n.blocks),l.patrol++)}}}function ba(n,e){const t=n.player?-1:1;return e==="infantry"?B(-t,15*t):B(4*t,14*t)}function t0(n){const e=n.squads[n.player*2],t=n.squads[4+n.player],i=n.player?-1:1;e.men.forEach(r=>{r.z+=3*i}),e.men[0].hp=0,e.strength=4,e.goal=ce(e),t.men[0].hp=60,t.vehicle.engine=!0,n.recoveryCourse={step:0,infantry:e.id,armor:t.id,replacements:n.supply.teams[n.player].replaced,repairStarted:!1},n.tutorial=0,n.level=0}function Io(n,e,t){return Ot(n.supply,n.player,n.player)&&e.carrier==null&&e.house==null&&!$(e).some(i=>i.route.length)&&Math.abs(e.vehicle?.speed??0)<.05&&P(ce(e),ba(n,t))<(t==="infantry"?1.8:.8)}function n0(n){const e=n.recoveryCourse;if(!e||!n.supply||e.step===9)return;const t=n.squads[e.infantry],i=n.squads[e.armor],r=i.vehicle;if(!(!t.men.some(s=>s.hp>0)||!$(i).length)&&(r.repair&&(e.repairStarted=!0),e.step===1&&P(t.goal,ba(n,"infantry"))<1&&(e.step=2),e.step===2&&(Io(n,t,"infantry")?e.step=3:$(t).some(s=>s.route.length)||(e.step=1)),e.step===3&&(Io(n,t,"infantry")?$(t).length===t.men.length&&n.supply.teams[n.player].replaced>e.replacements&&(e.step=4):e.step=1),e.step===5&&P(i.goal,ba(n,"armor"))<1&&(e.step=6),e.step===6&&(Io(n,i,"armor")?e.step=7:!i.men[0].route.length&&Math.abs(r.speed)<.05&&(e.step=5)),e.step===7||e.step===8)){if(!Io(n,i,"armor")){e.step=5;return}if(e.repairStarted&&i.men[0].hp>=100&&!r.engine&&!r.tracks&&!r.gun){e.step=9,n.tutorial=2;return}e.step=r.repair?8:7}}function i0(n){n.supplyCourse={step:0,firstNew:n.squads.length,unit:-1,enemyScore:n.score[1-n.player]},n.tutorial=0,n.level=0}function r0(n){const e=n.supplyCourse,t=n.supply;if(!e||!t||e.step===7)return;const i=t.teams[n.player];if(e.step===1&&i.queue?.unit==="infantry"&&(e.step=2),e.step===2){const o=n.squads.find(a=>a.id>=e.firstNew&&a.team===n.player&&!a.vehicle&&!a.mg&&$(a).length);o&&(e.unit=o.id,e.step=3)}const r=n.squads[e.unit],s=t.nodes[3];!r||!$(r).length||(e.step===4&&P(r.goal,s)<2&&(e.step=5),e.step===5&&Ot(t,n.player,3)&&$(r).some(o=>P(o,s)<=4.4)&&(e.enemyScore=n.score[1-n.player],e.step=6),e.step===6&&(Ot(t,n.player,3)?n.score[1-n.player]<e.enemyScore-1&&(e.step=7,n.tutorial=2):e.step=5))}const Cf=n=>Vt[n?.worldId??"crossing"].sites,ti=n=>_m(Vt[n?.worldId??"crossing"]),Ad=4.4,Rd=30,Ci={heavy:{men:205,ammo:0,fuel:84,time:22},destroyer:{men:145,ammo:0,fuel:52,time:15},mg:{men:105,ammo:0,fuel:0,time:11},infantry:{men:115,ammo:0,fuel:0,time:10},carrier:{men:95,ammo:0,fuel:24,time:9},scout:{men:85,ammo:0,fuel:20,time:8},light:{men:120,ammo:0,fuel:35,time:13},barrage:{men:0,ammo:45,fuel:0,time:0},armor:{men:150,ammo:0,fuel:65,time:17},replace:{men:19,ammo:0,fuel:0,time:0},repair:{men:0,ammo:0,fuel:12,time:0},drill:{men:55,ammo:45,fuel:0,time:0},rally:{men:0,ammo:30,fuel:0,time:0}};function Gr(n,e,t=-1){return{x:n,z:e,owner:t,progress:t===-1?0:t===0?1:-1,contested:!1}}function Pf(){return{men:160,ammo:45,fuel:38,opening:void 0,trained:!1,rallyUntil:0,nextRally:0,nextBarrage:0,fireSeed:0,queue:null,produced:0,replaced:0,captured:0}}function s0(n="crossing"){const e=Vt[n];return{worldId:n,nodes:e.sectors?.map((t,i)=>({...Gr(t.x,t.z,i<2?i:-1),resource:t.resource}))??[Gr(0,e.hub,0),Gr(0,-e.hub,1),Gr(e.crossings[0],0),Gr(0,0),Gr(e.crossings[2],0)],teams:[Pf(),Pf()]}}function Ot(n,e,t){const i=Vt[n.worldId??"crossing"].links;if(i){const o=new Set,a=[e];for(const l of a){const c=n.nodes[l];if(!(!c||c.owner!==e||c.contested||o.has(l))){o.add(l);for(const[h,f]of i){const d=h===l?f:f===l?h:-1;d>=0&&!o.has(d)&&a.push(d)}}}return o.has(t)}const r=n.nodes[e];if(r.owner!==e||r.contested)return!1;const s=n.nodes[t];return s.owner!==e||s.contested?!1:t===e||t>=2||n.nodes.slice(2).some(o=>o.owner===e&&!o.contested)}function Pi(n,e,t){return P(t,ti(n)[e])<=6||n.nodes.some((i,r)=>Ot(n,e,r)&&P(i,t)<=Ad+1)}function ra(n,e){return Vt[n.worldId??"crossing"].sectors?.[e]?.resource??(e<2?"manpower":e===2?"ammo":e===4?"fuel":"victory")}function Ea(n,e){let t=1,i=.1,r=.08,s=0;return n.nodes.forEach((o,a)=>{if(Ot(n,e,a))if(a<2)t+=1.1,i+=.22,r+=.2;else{const l=ra(n,a);(!Vt[n.worldId??"crossing"].links||l==="victory")&&s++,t+=.4,i+=l==="ammo"?1.15:.28,r+=l==="fuel"?1.05:.19}}),{men:t,ammo:i,fuel:r,flags:s}}function Cd(n,e){const t=n.supply?.teams[e].queue;return n.squads.filter(i=>i.team===e&&i.men.some(r=>r.hp>0)).reduce((i,r)=>i+(r.vehicle?Zs[r.vehicle.kind??"armor"]:r.mg?Zs.mg:Zs.infantry),0)+(t?Zs[t.unit]:0)}function bu(n,e,t,i){if(!n.supply||n.winner>=0)return"Бой завершён";const r=n.supply.teams[e],s=Ci[t];if(t==="heavy"||t==="destroyer"||t==="carrier"||t==="armor"||t==="mg"||t==="infantry"||t==="scout"||t==="light"){if((t==="heavy"||t==="destroyer")&&!ic(n.armies[e],t))return"Другая армия";if(r.queue)return"Штаб занят";if(Cd(n,e)+Zs[t]>Rd)return"Лимит армии";if(t!=="mg"&&t!=="infantry"&&n.side(e).filter(o=>o.vehicle).length>=2)return"Максимум две машины"}if(t==="replace"||t==="repair"){if(!i||i.team!==e||!$(i).length)return"Выберите подразделение";if(t==="replace"&&i.house!=null)return"Покиньте дом";if(t==="replace"&&(i.vehicle||$(i).length===i.men.length))return"Нужен неполный отряд";if(t==="repair"&&(!i.vehicle||i.men[0].hp>=100||i.vehicle.repair))return"Ремонт не требуется";if(!Pi(n.supply,e,ce(i)))return"Нужна база или связанный сектор"}return t==="barrage"&&(r.nextBarrage??0)>n.time?"Орудия заняты · "+Math.ceil(r.nextBarrage-n.time)+" с":t==="rally"&&r.nextRally>n.time?"Связь восстанавливается":t==="drill"&&r.trained?"Подготовка завершена":r.men<s.men?"Не хватает резервов":r.ammo<s.ammo?"Не хватает боеприпасов":r.fuel<s.fuel?"Не хватает топлива":""}function _n(n,e,t,i,r){const s=bu(n,e,t,i);if(s)return s;const o=n.supply.teams[e],a=Ci[t];if(t==="barrage"){if(!r||!Number.isFinite(r.x+r.z)||Math.max(Math.abs(r.x),Math.abs(r.z))>nt(n.blocks).bound||!Ui(r,n.side(e),n.blocks))return"Нужна видимая цель";o.nextBarrage=n.time+ci.cooldown,o.fireSeed||(o.fireSeed=(n.seed+(e+1)*7879)%2147483646+1);const l=()=>(o.fireSeed=o.fireSeed*16807%2147483647)/2147483647;for(let c=0;c<ci.rounds;c++){const h=l()*2*Math.PI,f=c===0?0:Math.sqrt(l())*ci.spread;n.shells.push({kind:"barrage",team:e,from:B(r.x,r.z),to:B(r.x+Math.cos(h)*f,r.z+Math.sin(h)*f),age:0,duration:ci.delay+c*ci.interval})}}if(o.men-=a.men,o.ammo-=a.ammo,o.fuel-=a.fuel,(t==="heavy"||t==="destroyer"||t==="carrier"||t==="mg"||t==="infantry"||t==="armor"||t==="light"||t==="scout")&&(o.queue={unit:t,due:n.time+a.time}),t==="drill"&&(o.trained=!0),t==="rally"){o.nextRally=n.time+35,o.rallyUntil=n.time+9;for(const l of n.side(e))l.stress=0,l.morale=Math.min(1,l.morale+.35)}if(t==="replace"&&i){const l=i.men.findIndex(h=>h.hp<=0),c=zr(ce(i),n.blocks,n.squads.flatMap($));i.mg&&i.men[i.gunner]?.hp<=0&&(ni(i),i.gunner=i.men.indexOf(lr(i))),i.men[l]={...Ir(e,c.x,c.z,i.id,!1,n.armies[e]).men[l],...c,arrivedAt:n.time,cool:1.5},i.strength=$(i).length,i.morale=Math.min(1,i.morale+.08),o.replaced++}return t==="repair"&&i?.vehicle&&(i.marchContact=void 0,ar(i),i.vehicle.facing=void 0,i.vehicle.coverMove=void 0,i.vehicle.aim=void 0,i.vehicle.repair=!0,i.men[0].route=[]),""}function o0(n,e){const t=n.supply.teams[e],i=t.queue;if(!i||n.time<i.due)return;const r=e?-1:1,s=n.squads.length;for(const o of[0,-5,4,-10,12,-14,16]){const a=B(o*r,ti(n.supply)[e].z),l=i.unit!=="infantry"&&i.unit!=="mg"?wa(e,s,a.x,a.z,i.unit,n.armies[e]):Ir(e,a.x,a.z,s,i.unit==="mg",n.armies[e]);if(l.men.every(c=>wt(c,n.blocks,l.vehicle?Ve(l.vehicle.kind):.32))&&!n.squads.some(c=>c.men.some(h=>(h.hp>0||c.vehicle)&&l.men.some(f=>P(f,h)<(l.vehicle?Ve(l.vehicle.kind)+.06:.45)+(c.vehicle?Ve(c.vehicle.kind)+.06:.45))))){n.squads.push(l),t.queue=null,t.produced++;return}}}function a0(n,e){const t=n.supply,i=[0,1].map(o=>n.side(o).flatMap($));for(const o of t.nodes){const[a,l]=i.map(h=>h.some(f=>P(o,f)<=Ad));if(o.contested=a&&l,a===l)continue;const c=a?0:1;o.progress=Math.max(-1,Math.min(1,o.progress+(a?1:-1)*e/5)),o.owner!==-1&&o.owner!==c&&(a?o.progress>=0:o.progress<=0)&&(o.owner=-1),o.progress===(c===0?1:-1)&&o.owner!==c&&(o.owner=c,t.teams[c].captured++)}const r=[Ea(t,0),Ea(t,1)];for(const o of[0,1]){const a=t.teams[o],l=r[o];a.men=Math.min(480,a.men+e*l.men),a.ammo=Math.min(180,a.ammo+e*l.ammo),a.fuel=Math.min(150,a.fuel+e*l.fuel),o0(n,o);for(const h of n.side(o))h.vehicle?.repair&&!Pi(t,o,ce(h))&&(h.vehicle.repair=!1);const c=r[1-o].flags-l.flags;c>0&&(n.score[o]=Math.max(0,n.score[o]-e*c))}r0(n),n0(n),n.zone=t.nodes[3].progress;const s=[0,1].map(o=>n.score[o]<=0||!n.side(o).length&&!t.teams[o].queue);(s[0]||s[1])&&(n.winner=s[0]&&s[1]?2:s[0]?1:0)}function l0(n,e,t){const i=e.vehicle,r=$(e)[0],s=i?.coverMove,o=n.supply;if(!i||!s)return!1;const a=r&&(r.hp<64||r.hp<100&&(i.engine||i.tracks||i.gun));if(n.level!==2||i.kind!=="armor"||!o||!a||i.repair||o.teams[e.team].fuel<Ci.repair.fuel||Pi(o,e.team,r))return s.service&&(i.coverMove=void 0),!1;const l=Ve(i.kind),c=or(n.blocks,i.kind),h=[...n.squads.filter(u=>u!==e&&u.team===e.team),...t],f=u=>{if(!wt(u,c,l)||n.shells.some(_=>_.kind==="barrage"&&_.age>0&&P(u,_.from)<bn+1)||h.some(_=>_.vehicle&&P(u,_.men[0])<l+Ve(_.vehicle.kind)+.3))return!1;const g=[u,B(u.x+l+.4,u.z),B(u.x-l-.4,u.z),B(u.x,u.z+l+.4),B(u.x,u.z-l-.4)];return!t.some(_=>{const M=_.vehicle&&Qe(Le(_),_.vehicle.kind);return M&&M.penetration<=0?!1:$(_).some(E=>P(u,E)<(M?M.range+2:Li+1.5)&&g.some(b=>ft(b,E,n.blocks)))})},d=u=>{let g=r,_=0;if(!f(g))return!1;for(const M of u){if(_+=P(g,M),_>40)return!1;const E=Math.ceil(P(g,M)*2);for(let b=1;b<=E;b++)if(!f(B(g.x+(M.x-g.x)*b/E,g.z+(M.z-g.z)*b/E)))return!1;g=M}return!0},p=u=>f(u)&&!h.some(g=>!g.vehicle&&$(g).some(_=>P(u,_)<l+.5));if(s.service)return s.until>n.time&&P(e.goal,s.point)<1.3&&Pi(o,e.team,s.point)&&p(s.point)&&d(r.route)&&(r.route.length||i.traffic||P(r,s.point)<1.5)?(e.target=-1,!0):(i.coverMove=void 0,!1);if(s.until<=n.time||P(r,s.point)>1.5||P(e.goal,s.point)>1.3||(s.serviceAfter??0)>n.time)return!1;s.serviceAfter=n.time+5;const x=[ti(o)[e.team],...o.nodes.filter((u,g)=>Ot(o,e.team,g))].flatMap(u=>[[0,0],[3,0],[-3,0],[0,3],[0,-3],[2,2],[-2,2],[2,-2],[-2,-2]].map(([g,_])=>B(u.x+g,u.z+_))).filter(u=>P(r,u)<=40&&Pi(o,e.team,u)&&p(u)).sort((u,g)=>P(r,u)-P(r,g)),v=Qe(Le(e),i.kind);for(const u of x.slice(0,4)){const g=Oi(r,u,n.blocks,i.kind,l,40);if(!g.length||P(g.at(-1),u)>.1||!d(g))continue;const _=Math.cos(Math.atan2(g[0].x-r.x,g[0].z-r.z)-r.angle)<-.5;let M=0,E=0,b=r.angle,A=r;for(const y of g){M+=P(A,y);const S=Math.atan2(y.x-A.x,y.z-A.z)+(_?Math.PI:0);E+=Math.abs(In(S-b))/(v.turn*(i.tracks?.42:1)),b=S,A=y}const T=Math.max(8,6+M/(v.speed*(i.engine?.43:1)*(i.tracks?.52:1)*(_?.53:1))+E);if(!(M>40||T>40))return Mt(e,u,n.blocks),i.reverse=_,i.coverMove={...s,point:{...e.goal},until:n.time+T,service:!0},!0}return!1}function pl(n,e,t,i){const r=n.supply.nodes[e],s=n.supply.nodes[t],o=s.x-r.x,a=s.z-r.z,l=Math.hypot(o,a);return l>.1?B(r.x+o*i/l,r.z+a*i/l):B(r.x,r.z)}function Pd(n,e,t,i){const r=n.supply,s=nt(n.blocks),o=$(e),a=r?.nodes[i];if(n.level!==2||!r||!s.links||i<5||i>8||!a||a.owner===e.team||e.vehicle||e.mg||e.house!=null||e.carrier!=null||e.boarding!=null||o.length<3||e.stress>.65||e.morale<.35||!Ot(r,e.team,e.team))return!1;const l=ce(e);if(P(l,a)>(e.fordTask?.index===i?30:13))return!1;const c=wu(n,a,t,o);if(!c.length)return!1;const h=o[0],f=c.find(E=>P(h,E.men[0])<=Li&&h.cool<=.5&&ft(h,E.men[0],n.blocks)&&Qe(Le(E),E.vehicle.kind).armor[Ps(E.men[0],h)]<$a*(Gn.min+Gn.width));if(f){yn(e);for(const E of o)E.route=[];return e.goal=l,e.target=f.id,!0}const d=[...n.squads.filter(E=>E!==e&&E.team===e.team),...t],p=_s([...n.blocks,...d.filter(E=>E.vehicle&&(E.team!==e.team||E.men[0].walk<.1)).map(E=>({x:E.men[0].x,z:E.men[0].z,w:2.96,d:2.96,hp:100,kind:"vehicle"}))],s.id),m=n.shells.filter(E=>E.kind==="barrage"&&E.age>0).map(E=>E.from),x=E=>!m.some(b=>P(b,E)<bn+1),v=E=>x(E)&&c.every(b=>P(E,b.men[0])>Qe(Le(b),b.vehicle.kind).range+1||!ft(E,b.men[0],n.blocks)),u=r.nodes[e.team],g=Math.atan2(u.x-l.x,u.z-l.z),_=[l];for(const E of[0,-.6,.6,-1.2,1.2])for(const b of[6,10,14,18])_.push(B(l.x+Math.sin(g+E)*b,l.z+Math.cos(g+E)*b));const M=_.filter(E=>wt(E,p,1.7)&&v(E)).sort((E,b)=>P(l,E)-P(l,b));for(const E of M.slice(0,2)){const b=d.filter(y=>!y.vehicle).flatMap($).map(y=>({...B(y.x,y.z),clearance:.9})),A=Cu(e,E,n.blocks,b),T=[];for(const{m:y,dest:S}of A){if(!v(S)||!wt(S,p))break;const C=Fr(y,S,p,.32,28),L=C.at(-1)??y;if(P(L,S)>.75||!v(L))break;let F=y,V=!0;for(const q of C){const W=Math.max(1,Math.ceil(P(F,q)*2));for(let J=1;J<=W;J++){const X=B(F.x+(q.x-F.x)*J/W,F.z+(q.z-F.z)*J/W);if(!wt(X,p)||!x(X)||c.some(re=>ft(X,re.men[0],n.blocks)&&P(X,re.men[0])<P(y,re.men[0])-1.5)){V=!1;break}}if(!V)break;F=q}if(!V)break;T.push({m:y,route:C})}if(T.length===o.length){yn(e),e.goal=B(E.x,E.z),e.target=-1;for(const{m:y,route:S}of T)y.route=S;return e.regroupUntil=n.time+5,e.fordTask?.index!==i&&(e.fordTask={index:i,until:n.time+22}),Au(n,e,t),!0}}return!1}const If=new WeakMap;function c0(n,e){let t=If.get(n);return(!t||t.time!==n.time||t.used.has(e))&&(t={time:n.time,used:new Set,contacts:[0,1].map(i=>n.contacts(i).map(r=>({...r,vehicle:r.vehicle?{...r.vehicle}:void 0,men:r.men.filter(s=>s.arrivedAt!==n.time).map(s=>({...s}))})).filter(r=>r.men.length))},If.set(n,t)),t.used.add(e),t.contacts[e]}function u0(n,e,t,i,r){const s=n.supply,o=e.team,a=o?-1:1;if(!n.level||!Ot(s,o,o)||!e.vehicle&&!e.fordTask)return;const l=x=>x.fordTask&&x.fordTask.until>n.time&&x.house==null&&x.boarding==null&&$(x).length>=3&&s.nodes[x.fordTask.index].owner!==o,c=e.vehicle,h=c?t.filter(x=>l(x)&&!r.has(x.fordTask.index)).sort((x,v)=>P(ce(e),s.nodes[x.fordTask.index])-P(ce(e),s.nodes[v.fordTask.index]))[0]:l(e)?e:void 0;if(!h)return;const f=h.fordTask.index,d=s.nodes[f],p=f>=5?wu(n,d,i,$(h))[0]:Ta(n,d,i),m=h.fordTask.last;if(c){if(!["armor","heavy","destroyer"].includes(c.kind??"armor")||e.men[0].hp<45||P(ce(e),d)>25)return;if(r.add(f),p){const x=ce(p);return P(x,ce(e))<Qe(Le(e),c.kind).range-.4&&ft(x,ce(e),n.blocks)?(e.men[0].route=[],e.goal=ce(e),{index:f,target:p.id}):{index:f,point:f>=5?pl(n,f,o,6):B(d.x,a*6),target:p.id}}return{index:f,point:f>=5?pl(n,f,o,m?8:1.5):B(d.x,a*(m?8:1.5))}}if(p){if(f>=5){if(!Pd(n,e,i,f)&&P(e.goal,d)<5){for(const x of $(e))x.route=[];e.goal=ce(e)}return{index:f}}if(P(e.goal,d)<5&&!ac(n,e,i,d)){for(const x of $(e))x.route=[];e.goal=ce(e)}return{index:f}}return m?{index:f}:e.stress>.55?{index:f}:{index:f,point:f>=5?pl(n,f,o,1.1):B(d.x,a*1.1)}}function Id(n,e){if(!n.supply||!n.breakthrough||!n.level||n.time>=14)return"bridge";const t=n.supply.teams[e];if(!t.opening){const i=(Math.imul(n.seed^(e?22883:10609),e?22695477:1664525)>>>0)/4294967296;t.opening=i<.34?"bridge":i<.67?"screen":"flank"}return t.opening}function f0(n,e){const t=e.team,i=n.supply;if(!i||e.id!==t*2||e.vehicle||e.house!=null||!Ot(i,t,t)||e.stress>.45)return;const r=Id(n,t),s=t?-1:1;if(r==="screen"&&n.time<8){const o=nt(n.blocks).id==="crossing"?n.blocks.find(a=>a.kind==="wall"&&a.x===-6*s&&a.z===6*s&&a.hp>60):n.blocks.filter(a=>a.kind==="wall"&&a.hp>60&&a.z*s>0&&a.z*s<nt(n.blocks).hub).sort((a,l)=>P(a,B(0,s*10))-P(l,B(0,s*10)))[0];if(o)return{point:o,index:3}}if(r==="flank"){const o=t?2:4,a=i.nodes[o];if(a.owner!==t&&!a.contested)return{point:a,index:o}}}function Dd(n,e,t,i){const r=t.length?t.reduce((s,o)=>P(s,n)<=P(o,n)?s:o):B(n.x,n.z+(e?5:-5));return oo(n,r,i)}function yo(n,e){const t=[];for(const i of e)if(!(i.team!==n[0]?.team||n.includes(i)||i.inside||i.carrier!=null))if(i.vehicle){const r=i.men[0],s=r.hp>0?r.route.at(-1)??r:r,o=Math.max(2,Ve(i.vehicle.kind)+.5);t.push({...B(s.x,s.z),clearance:o}),s!==r&&t.push({...B(r.x,r.z),clearance:o})}else for(const r of $(i)){const s=r.route.at(-1)??r;t.push({...B(s.x,s.z),clearance:s===r?.82:.95})}return t}function Ld(n,e,t,i,r=[]){const s=Array.isArray(n)?n:[n];if(!Eu(s)||Math.max(Math.abs(e.x),Math.abs(e.z))>nt(t).bound||t.some(a=>a.hp>0&&a.kind==="house"&&mi(e,a)))return;const o=yo(s,r);return s.flatMap((a,l)=>Cu(a,Ud(a,e,l,t),t,o).map(({dest:c})=>({squad:a.id,dest:c,quality:Dd(c,a.team,i,t)})))}function Eu(n){return n.length>0&&n.every(e=>!e.vehicle&&e.house==null&&e.carrier==null&&e.boarding==null&&$(e).length>0)}function Ud(n,e,t,i){if(t===0||i.some(l=>l.kind==="wall"&&l.hp>0&&P(l,e)<3.8))return e;const r=ce(n).z-e.z,s=Math.abs(r)>1?Math.sign(r):n.team?-1:1,o=Math.abs(e.z)<3?3:2,a=e.z+s*o*t;return Math.abs(a)<=nt(i).bound?B(e.x,a):B(e.x,e.z-s*o*t)}function Df(n,e,t,i=[]){const r=yo(n,i);n.forEach((s,o)=>Mt(s,Ud(s,e,o,t),t,s.byRush,r))}function h0(n){const e=new Map;for(const t of n.shells)t.kind==="barrage"&&t.age>0&&e.set(`${t.from.x}/${t.from.z}`,t.from);return[...e.values()]}function d0(n,e,t){const i=ce(e),r=bn+(e.vehicle?.passenger!=null?6.5:0),s=t.reduce((p,m)=>!p||P(i,m)<P(i,p)?m:p,void 0);if(!n.level||!s||P(i,s)>=r)return!1;const o=p=>t.every(m=>P(p,m)>r),a=e.vehicle?Ve(e.vehicle.kind):.32,l=e.vehicle?or(n.blocks,e.vehicle.kind):n.blocks;if(!e.vehicle?.repair&&$(e).every(p=>{const m=p.route.at(-1)??p;return o(m)&&wt(m,l,a)}))return!0;const c=yo([e],n.squads),h=c.map(p=>({...p,clearance:(p.clearance??.95)+(e.vehicle?a:0)})),f=Math.atan2(i.x-s.x,i.z-s.z),d=[];for(const p of e.vehicle?.passenger!=null?[16,19,22]:[9,12,15])for(let m=0;m<16;m++){const x=f+m*Math.PI/8,v=B(Math.round(s.x+p*Math.sin(x)),Math.round(s.z+p*Math.cos(x)));o(v)&&wt(v,l,a)&&!Ya(v,h)&&d.push(v)}d.sort((p,m)=>P(i,p)-P(i,m));for(const p of d.slice(0,8)){const m=Fr(i,p,l,a);if(!(!m.length||P(m.at(-1),p)>.01))return Mt(e,p,n.blocks,!1,[...c,...t.map(x=>({...x,clearance:bn+.25}))]),!0}return e.vehicle&&(Mt(e,i,n.blocks),e.men[0].route=[]),!0}function ml(n){const e=n.vehicle;return n.men[0].hp<100&&!!e&&(e.engine||e.tracks||e.gun)}function p0(n,e){const t=n.supply,i=t.teams[e],r=n.side(e),s=e?-1:1,o=c0(n,e);Id(n,e);const a=r.filter(m=>m.vehicle),l=r.filter(m=>!m.vehicle);if(n.level>0&&i.ammo>=45&&(i.nextBarrage??0)<=n.time){const m=o.flatMap($),x=r.flatMap($),v=m.filter(u=>u.walk<.35&&!x.some(g=>P(u,g)<bn+.2)).map(u=>({m:u,count:m.filter(g=>P(u,g)<4&&g.walk<.35).length})).sort((u,g)=>g.count-u.count)[0];v&&v.count>=4&&_n(n,e,"barrage",void 0,v.m)}if(!i.queue&&n.level>0&&a.length===1&&l.length>=2&&i.produced===0){const m=(Math.imul(n.seed^e*9973,48271)>>>0)%3,x=o.some(u=>u.vehicle)?"light":["carrier","light","scout"][m],v=!Ot(t,e,e)||a[0].men[0].hp<70||ml(a[0])?Ci.repair.fuel:0;i.fuel-Ci[x].fuel>=v?_n(n,e,x):i.fuel-Ci.scout.fuel>=v&&_n(n,e,"scout")}if(!i.queue&&n.level&&a.length===1&&l.length>=2&&l.some(m=>P(ce(m),ti(t)[e])<11)&&i.produced>0&&_n(n,e,"carrier"),!i.queue){const m=n.level>0&&!a.length&&l.length>=2,x=m&&i.fuel>48&&Ot(t,e,4)&&l.length>=3;if(!(m&&(n.breakthrough||o.some(u=>u.vehicle))&&!_n(n,e,Tm(n.armies[e])))&&(!m||_n(n,e,"armor")&&!x)){const u=n.level>0&&l.length>=2&&!n.squads.some(g=>g.team===e&&g.mg&&g.men.some(_=>_.hp>0))&&o.some(g=>!g.vehicle);_n(n,e,u?"mg":"infantry")}}n.level&&r.some(m=>m.stress>.6||m.morale<.35)&&_n(n,e,"rally"),n.level&&l.length>=3&&i.ammo>60&&_n(n,e,"drill");const c=h0(n),h=new Set(r.filter(m=>d0(n,m,c)).map(m=>m.id)),f=new Map;for(const m of a.filter(x=>x.vehicle?.kind==="carrier")){if(h.has(m.id))continue;const x=ce(m);if(m.vehicle.passenger!=null){o.some(u=>P(x,ce(u))<13)||P(x,m.goal)<4||n.time>=m.holdUntil?(m.men[0].route=[],Su(n,m)):m.men[0].route.length||Mt(m,m.goal,n.blocks);continue}const v=l.find(u=>!h.has(u.id)&&P(ce(u),x)<11&&P(x,ti(t)[e])<10&&u.boarding==null&&(!n.level||$(u).length>(u.mg?1:2)));v&&!l.some(u=>u.boarding===m.id)&&!wd(n,m,v)&&(m.goal=B(t.nodes[2].owner!==e?t.nodes[2].x:t.nodes[4].x,s*5),m.holdUntil=n.time+32)}const d=new Set;for(const m of l){const x=m.fordTask;x&&Au(n,m,o),x&&(x.until<=n.time||t.nodes[x.index].owner===e||!Ot(t,e,e)||m.boarding!=null||m.house!=null||$(m).length<3)&&(x.until<=n.time&&(m.fordAvoid={index:x.index,until:n.time+10}),m.fordTask=void 0)}let p=!1;for(const m of[...l,...a]){let x=function(T){(m.vehicle?.traffic||m.marchContact)&&P(m.goal,T)<1.35||(P(m.goal,T)>1.35||!$(m).some(y=>y.route.length)&&P(v,T)>4.3)&&Mt(m,T,n.blocks,n.level===2&&!m.vehicle&&m.stress>.22&&m.morale>=.4&&$(m).length>=3&&P(v,T)>7&&o.length>0&&!n.shells.some(y=>y.kind==="barrage"&&y.age>0&&P(v,y.from)<bn))};if(h.has(m.id)||m.boarding!=null||m.vehicle?.passenger!=null||l.some(T=>T.boarding===m.id))continue;m.vehicle&&(m.vehicle.facing=void 0);const v=ce(m),u=o.slice().sort((T,y)=>P(v,ce(T))-P(v,ce(y)))[0];n.level&&Pi(t,e,v)&&(!m.vehicle&&$(m).length<m.men.length&&_n(n,e,"replace",m),m.vehicle&&(m.men[0].hp<64||ml(m))&&_n(n,e,"repair",m));const g=!m.vehicle&&$(m).length<=(m.mg?1:2);if(n.level&&r.length>1&&g&&m.house==null&&Pi(t,e,v)){yn(m);for(const T of $(m))T.route=[];m.goal=v;continue}if(m.vehicle?.repair||l0(n,m,o)||n.level&&m.stress>.65&&Pi(t,e,v)&&$(m).length<3)continue;if(n.level&&r.length>1&&(m.vehicle?(m.men[0].hp<32||ml(m)&&(!u||P(v,ce(u))>Qe(Le(m),m.vehicle.kind).range+2))&&i.fuel>=Ci.repair.fuel:g)&&!Pi(t,e,v)){m.marchContact=void 0,x(t.nodes[e].owner===e&&!t.nodes[e].contested?t.nodes[e]:ti(t)[e]),m.forceMarch=!0,m.vehicle&&(m.vehicle.reverse=!0);continue}if(m.retrieval)continue;if(m.mg&&n.level&&m.boarding==null&&m.house==null&&$(m).length>=2){const T=lr(m),y=o.find(S=>!S.vehicle&&$(S).some(C=>P(T,C)<22.5&&ft(T,C,n.blocks)));if(y){for(const C of $(m))C.route=[];yn(m),m.goal=v,m.target=y.id;const S=$(y).filter(C=>P(T,C)<22.5&&ft(T,C,n.blocks));S.some(C=>_u(m.axis,T,C))||Ma(m,S[0]);continue}}if(Sa(n,m,o))continue;if(n.level&&m.vehicle?.kind==="heavy"){const T=o.filter(y=>y.vehicle?.kind==="destroyer"&&ft(v,ce(y),n.blocks)).sort((y,S)=>P(v,ce(y))-P(v,ce(S)))[0];if(T){const y=ce(T),S=P(v,y),C=Qe(Le(m),"heavy").range-5;S>C+.5?Mt(m,B(y.x+(v.x-y.x)*C/S,y.z+(v.z-y.z)*C/S),n.blocks):(m.men[0].route=[],m.goal=v),m.vehicle.facing=Math.atan2(y.x-v.x,y.z-v.z),m.target=T.id;continue}}if(m.vehicle?.kind==="destroyer"){const T=o.filter(y=>y.vehicle&&ft(v,ce(y),n.blocks)).sort((y,S)=>P(v,ce(y))-P(v,ce(S)))[0];if(T){const y=ce(T),S=P(v,y);if(S>.1&&S<Qe(Le(m),"destroyer").range+2){const C=Qe(Le(m),"destroyer").range-.8;S<C-1.1?(x(B(v.x+(v.x-y.x)*(C-S)/S,v.z+(v.z-y.z)*(C-S)/S)),m.vehicle.reverse=!0):S<=C+.6?(m.men[0].route=[],m.goal=v):Mt(m,B(y.x+(v.x-y.x)*C/S,y.z+(v.z-y.z)*C/S),n.blocks),m.target=T.id;continue}}}if(m.id===4+e&&m.vehicle&&(p||n.breakthrough&&n.level&&n.time<8&&m.vehicle.kind==="heavy"&&i.opening==="bridge"&&Ot(t,e,e)&&l.some(T=>T.house==null&&T.boarding==null&&!T.mg&&T.stress<=.45&&$(T).length>=3&&P(T.goal,t.nodes[3])<7))){x(B(-s*2,s*10));continue}if(n.time<m.regroupUntil&&Ot(t,e,e))continue;const _=u0(n,m,l,o,d);if(_){_.point&&x(_.point),_.target!=null&&(m.target=_.target),f.set(_.index,(f.get(_.index)??0)+1);continue}if(n.level&&!m.vehicle&&!m.mg&&m.house==null&&Ot(t,e,e)&&$(m).length>=3){const T=t.nodes.find((y,S)=>(S===2||S===4)&&y.owner===e&&P(y,v)<5.5&&Ta(n,y,o));if(T){const y=t.nodes.indexOf(T);f.set(y,(f.get(y)??0)+1);const S=Ta(n,T,o),C=$(m)[0];if(P(C,ce(S))<=Li&&ft(C,ce(S),n.blocks)){yn(m);for(const L of $(m))L.route=[];m.goal=v,m.target=S.id}else x(B(T.x,s*2.7));continue}}const M=f0(n,m);if(M){if(M.index!==3&&ac(n,m,o,M.point))continue;M.index===3&&(p=!0),f.set(M.index,(f.get(M.index)??0)+1),(M.index===3||P(v,M.point)<7||!Lf(n,m,o,M.point))&&x(M.point);continue}let E=-1/0,b=3;t.nodes.forEach((T,y)=>{let S=0;y===e?S=Ot(t,e,y)?-30:100:y===1-e?S=n.level===2&&t.nodes.slice(2).filter(L=>L.owner===e).length>=2&&T.owner!==e?35:-50:(S=T.owner===e?4:T.owner===-1?32:40,m.vehicle?.kind==="scout"&&y!==3&&(S+=10),y===3&&(S+=n.level?5:14),n.level===2&&(m.vehicle?.kind==="armor"||m.vehicle?.kind==="heavy"||m.vehicle?.kind==="destroyer")&&y===3&&T.owner===-1&&l.some(L=>P(L.goal,T)<7)&&(S+=12),ra(t,y)==="fuel"&&!a.length&&(S+=6),n.level===2&&y!==3&&Math.sign(T.x)===Math.sign(v.x)&&Math.abs(v.x)>3&&(S+=5),n.level===2&&ra(t,y)==="ammo"&&i.ammo<25&&(S+=5),n.level===2&&T.owner===e&&o.some(L=>P(ce(L),T)<10)&&(S+=21),m.vehicle&&l.some(L=>P(L.goal,T)<7)&&!a.some(L=>L!==m&&P(L.goal,T)<8)&&(S+=n.level?20:0));const C=nt(n.blocks).links;if(C&&T.owner!==e&&y>=2){const L=C.some(([F,V])=>F===y&&Ot(t,e,V)||V===y&&Ot(t,e,F));S+=L?22:-18,ra(t,y)==="victory"&&(S+=8)}T.contested&&(S+=13),m.fordAvoid?.index===y&&m.fordAvoid.until>n.time&&(S-=100),S-=P(T,v)*.51,S-=(f.get(y)??0)*(n.level?24:11),n.level===2&&(S-=o.filter(L=>P(ce(L),T)<8).length*3),P(m.goal,T)<4.5&&(S+=7),S>E&&(E=S,b=y)}),f.set(b,(f.get(b)??0)+1);const A=t.nodes[b];(b===2||b===4)&&ac(n,m,o,A)||Pd(n,m,o,b)||Hm(n,m,o,A)||Lf(n,m,o,A)||(m.vehicle&&b>=2&&l.some(T=>P(T.goal,A)<7)&&A.owner!==1-e?x(B(A.x,A.z+s*6)):x(B(A.x+s*(f.get(b)-1)*1.5,A.z+s*1.1)),u&&(m.target=o.find(T=>T.vehicle&&m.vehicle)?.id??u.id))}}function oo(n,e,t){const i=n.port;if(i){const s=t[i.index];if(s?.hp>0&&(e.z-n.z)*i.sign>0)return s.hp>130?.76:.48}let r=P(n,e);if(!r)return 0;for(let s=.25;s<=Math.min(2,r);s+=.25){let o=B(n.x+s*(e.x-n.x)/r,n.z+s*(e.z-n.z)/r);for(let a of qa(o,t,.08))if(mi(o,a,.08)){if(a.hp<=0)return .3;if(a.kind==="fence")return .19;if(a.kind=="wall")return a.hp<=60?.39:.62}}return 0}function Ui(n,e,t){return e.some(i=>$(i).some(r=>P(r,n)<vu(i.vehicle?.kind)&&ft(r,n,t)))}class Tu{constructor(e,t=0,i=1,r=Math.random,s=!1,o=!1,a=!1,l=[0,1],c=nt(e).id){this.blocks=e,this.player=t,this.level=i,this.mechanized=s,this.breakthrough=a,this.armies=l,this.worldId=c,_s(e,c);const h=nt(e);for(const f of this.squads){const p=(f.team?-1:1)*(h.hub+(f.id%2?7:4)),m=p-f.men[0].z;for(const x of f.men)x.z+=m;f.goal.z=p,f.army=l[f.team];for(const x of f.men)x.ammo=Ms[f.army].mag}this.random=r===Math.random?()=>(this.seed=this.seed*16807%2147483647)/2147483647:r,(o||a)&&(this.supply=s0(c),this.score=[120,120],this.mechanized=!0),this.mechanized&&this.squads.push(wa(0,4,4,h.hub+5,a?"destroyer":"armor",l[0]),wa(1,5,-4,-h.hub-5,a?"heavy":"armor",l[1]))}blocks;player;level;mechanized;breakthrough;armies;worldId;supply;annihilation=!1;armorCourse;supplyCourse;recoveryCourse;transportCourse;tutorial=-1;lesson=0;trainee=-1;seed=Math.floor(Math.random()*2147483646)+1;random;revision=0;craters=[];time=0;zone=0;score=[90,90];winner=-1;shots=[];shells=[];next=0;squads=[Ir(0,0,19,0),Ir(0,-5,22,1),Ir(1,0,-19,2),Ir(1,5,-22,3)];side(e){return this.squads.filter(t=>t.team==e&&$(t).length)}contacts(e){const t=this.side(e);return this.side(1-e).map(i=>({...i,men:$(i).filter(r=>Ui(r,t,this.blocks))})).filter(i=>i.men.length>0).map(i=>i.mg?{...i,retrieval:i.retrieval&&Ui(i.retrieval,t,this.blocks)?i.retrieval:void 0,gunner:i.men.indexOf(this.squads[i.id].men[i.gunner])}:i)}seen(e,t){return $(e).some(i=>Ui(i,this.side(t),this.blocks))}think(e){if(this.annihilation)return e0(this,e);if(this.supply)return p0(this,e);let t=this.contacts(e),i=this.side(e),r=e?-1:1;for(let[s,o]of i.entries()){if(o.vehicle){b0(this,o);continue}let a=ce(o),l=t.slice().sort((f,d)=>P(ce(f),a)-P(ce(d),a))[0],c=!1,h=B(0,r*1.6);this.level&&s>0&&(h=B(-6*r,6*r)),this.level&&s===0&&this.time<4&&(h=B(1*r,5*r)),s>0&&this.level&&l&&$(o).length<=2&&i.length>1&&this.time<36?(h=B(0,r*(nt(this.blocks).hub+3)),c=!0):this.level==2&&l&&s>0&&this.time<30&&oo(ce(l),a,this.blocks)>0?h=B(nt(this.blocks).crossings[2]*r,-r*5):s>0&&(this.zone*r<-.3||this.time>=36)&&(h=B(2*r,r*2)),c&&(o.marchContact=void 0),!(o.marchContact&&P(o.goal,h)<1.1)&&(P(o.goal,h)>1.1||!$(o).some(f=>f.route.length)&&P(a,h)>3)&&Mt(o,h,this.blocks),c&&(o.forceMarch=!0),l&&(o.target=l.id)}}step(e=.05){if(this.winner>=0)return;this.time+=e,this.shots=this.shots.filter(s=>(s.age+=e)<(s.kind==="impact"||s.kind==="bounce"?1.2:.18)),this.time>=this.next&&(this.tutorial<0||this.tutorial>=2)&&(this.think(1-this.player),this.next=this.time+[5,2.5,1.25][this.level]),Ym(this);for(const s of E0(this.squads,this.blocks,e))this.revision++,this.shots.push({from:B(s.x,s.z),to:B(s.x,s.z),kind:"impact",age:0,hit:!1,breakage:!0});wf(this),Rf(this),this.shells=this.shells.filter(s=>(s.age+=e)<s.duration?!0:(S0(this,s),!1)),wf(this);const t=Math.round(this.time*20)%2;for(let s of[...this.side(t),...this.side(1-t)]){if(s.vehicle){$(s).length&&y0(this,s,e);continue}Om(s,e,(this.supply?.teams[s.team].rallyUntil??0)>this.time),w0(this,s),s.mg&&(Jm(s,this.blocks,this.squads),Qm(s,e));const o=zm(s,e),a=this.side(1-s.team).map(l=>({f:l,men:$(l)}));for(let l of $(s)){const c=l===o,h=c?ja:Ms[Le(s)];if(l.hit=Math.max(0,l.hit-e),l.reload=Math.max(0,l.reload-e),l.kick=Math.max(0,l.kick-e*5),(l.cool-=e)>0||s.mg&&l===s.men[s.gunner]&&s.strength>=2&&!c||l.walk>.2||l.route.length&&!l.covering)continue;let f=1/0,d,p;for(let{f:g,men:_}of a)for(let M of _){if(M.hp<=0||c&&!_u(s.axis,l,M))continue;let E=P(l,M),b=E-(s.target==g.id?35:0);g.vehicle&&(s.mg||l!==$(s)[0]||E>Li)||E<h.range&&b<f&&ft(l,M,this.blocks)&&(f=b,d=M,p=g)}if(!d||!p){c&&(s.burst=0),l.cool=.2;continue}l.kick=1,l.alert=3.5;let m=d;if(l.angle=Math.atan2(m.x-l.x,m.z-l.z),p.vehicle){const g=Fd(p,l,$a,29,this.random);this.shots.push({from:rc(l),to:B(m.x,m.z),kind:"rocket",muzzle:eo(l),age:0,hit:g}),g&&(s.xp+=2),l.cool=6;continue}let x=oo(m,l,this.blocks),v=(this.supply?.teams[s.team].trained?1.12:1)*(.84-.021*P(l,m))*(1-.62*s.stress)*(1-x)*vd(m)*(1-.12*l.fatigue)*km(s)*(c?.69:1),u=this.random()<v;if(m.alert=3.5,p.stress=Math.min(1,p.stress+(c?.108:.062)*(1-x)),u&&(m.hp-=h.damage*(1-x*.52),m.hit=.18,s.xp++),this.shots.push({from:rc(l),muzzle:eo(l),chest:eo(m)-.1,to:B(m.x+(u?0:this.random()*2-1),m.z),age:0,hit:u}),c){s.burst++,l.cool=.15,s.burst>=4&&(s.burst=0,l.cool=h.delay*(1+s.stress)),--s.belt<=0&&(s.belt=h.mag,s.burst=0,l.reload=2.6,s.beltTime=l.cool=sc);continue}l.cool=(h.delay+this.random()*.5)*(1+s.stress),--l.ammo<=0&&(l.reload=2.6,l.cool+=2.6,l.ammo=h.mag)}}if(Rf(this),jm(this),Km(this),this.supply)return a0(this,e);if(this.annihilation){const s=this.side(0).length,o=this.side(1).length;(!s||!o)&&(this.winner=s?0:o?1:2);return}this.tutorial===2&&this.side(this.player).some(s=>$(s).some(o=>Math.hypot(o.x,o.z)<4.4))&&(this.tutorial=3);let i=[0,1].map(s=>this.side(s).flatMap($).filter(o=>Math.hypot(o.x,o.z)<4.4).length);(!i[0]||!i[1])&&(this.zone=Math.max(-1,Math.min(1,this.zone+Math.sign(i[0]-i[1])*e*.17)));for(let s of[0,1])this.zone==(s?1:-1)&&(this.score[s]=Math.max(0,this.score[s]-e));const r=[0,1].map(s=>!this.side(s).length||this.score[s]<=0);(r[0]||r[1])&&(this.winner=r[0]&&r[1]?2:r[0]?1:0)}}function Ta(n,e,t){return t.find(i=>i.vehicle&&P(ce(i),e)<Qe(Le(i),i.vehicle.kind).range&&ft(ce(i),e,n.blocks))}function wu(n,e,t,i=[]){const r=[...i];for(const s of[-3,0,3])for(const o of[-3,0,3])r.push(B(e.x+s,e.z+o));return t.filter(s=>s.vehicle&&r.some(o=>P(ce(s),o)<Qe(Le(s),s.vehicle.kind).range&&ft(ce(s),o,n.blocks)))}function Au(n,e,t){const i=e.fordTask;if(!i||!n.supply)return;const r=i.index>=5?wu(n,n.supply.nodes[i.index],t,$(e))[0]:Ta(n,n.supply.nodes[i.index],t);if(r){const o=ce(r);i.last={...B(o.x,o.z),id:r.id,until:n.time+9};return}const s=i.last;s&&(s.until<=n.time||t.some(o=>o.id===s.id)||Ui(s,n.side(e.team),n.blocks))&&(i.last=void 0)}function oc(n){return n.hp<=0?0:n.kind==="house"&&n.hp<=130||n.kind==="wall"&&n.hp<=60?1:2}function m0(n,e,t=108){for(const i of n.blocks){if(i.hp<=0)continue;const r=Math.hypot(Math.max(0,Math.abs(e.x-i.x)-i.w/2),Math.max(0,Math.abs(e.z-i.z)-i.d/2));if(r>3.3)continue;const s=oc(i);i.hp=Math.max(0,i.hp-t*(1-r/3.4)),s!==oc(i)&&n.revision++}!pd(e.x,e.z,0,nt(n.blocks))&&(!nt(n.blocks).river||Math.abs(e.z)>3.6)&&!n.craters.some(i=>P(e,i)<1.45)&&(n.craters.push(B(e.x,e.z)),n.craters.length>96&&n.craters.shift())}function Ru(n,e,t){const i=Math.ceil(P(n,e)*6);for(let r=1;r<=i;r++){let s=r/i,o=B(n.x+s*(e.x-n.x),n.z+s*(e.z-n.z));if(t.some(a=>a.hp>0&&a.kind!=="fence"&&mi(o,a,.06))||Ne(o.x,o.z)>Ne(n.x,n.z)*(1-s)+Ne(e.x,e.z)*s+1.4)return o}return B(e.x,e.z)}function Nd(n,e,t){const i=n.vehicle,r=n.men[0];if(!i||ys(Le(n),i.kind)||!r.hp||Math.max(Math.abs(e.x),Math.abs(e.z))>nt(t).bound)return;const s=Ru(r,e,t),o=P(r,s);return{hit:s,distance:o,blocked:P(s,e)>.01,valid:o>=3&&o<=Qe(Le(n),i.kind).range}}function g0(n,e,t){const i=n.vehicle,r=n.men[0],s=Nd(n,e,t);if(!i||!s?.valid)return!1;const{hit:o}=s;return n.marchContact=void 0,ar(n),i.facing=void 0,i.coverMove=void 0,i.aim=o,i.repair=i.reverse=!1,n.target=-1,r.route=[],!0}function v0(n,e,t,i){const r=ce(e);let s,o=1/0;for(const a of n.blocks){if(a.kind!=="wall"||a.hp<=0||P(r,a)>8||P(a,i)>12)continue;const l=a.w>a.d?B(a.x,a.z+Math.sign(r.z-a.z)):B(a.x+Math.sign(r.x-a.x),a.z);if(!wt(l,n.blocks)||!ft(l,t,n.blocks)||P(l,t)>Ms[Le(e)].range-1||oo(l,t,n.blocks)<.35)continue;const c=P(r,l)+P(l,i)*.4;c<o&&(s=a,o=c)}return s}function Lf(n,e,t,i){if(!n.level||!t.length||e.vehicle)return!1;const r=ce(e);let s,o=1/0;for(const c of t){const h=ce(c),f=P(r,h);if(f>(c.vehicle?8:15)||!$(e).some(p=>ft(p,h,n.blocks)))continue;const d=f+(c.vehicle?-5:$(c).length);d<o&&(o=d,s=c)}if(!s)return!1;const a=ce(s);if(n.time<e.holdUntil)return e.target=s.id,!0;if(n.time<e.nextHold||P(r,i)<3.4)return!1;const l=s.vehicle?void 0:v0(n,e,a,i);if(l)Mt(e,l,n.blocks);else{if(s.vehicle&&P(a,r)>7)return!1;for(const c of $(e))c.route=[];e.goal=r}return e.target=s.id,e.holdUntil=n.time+(l?6:3),e.nextHold=e.holdUntil+4,!0}function zd(n,e,t){const i=Ru(e.men[0],t,n.blocks);return n.side(e.team).some(r=>r!==e&&!r.vehicle&&$(r).some(s=>P(s,i)<3.4))}function ac(n,e,t,i){if(!n.level||e.vehicle||e.mg||e.house!=null)return!1;const r=ce(e),s=e.team?-1:1;if(P(r,i)>13||r.z*s<-2)return!1;const o=$(e),a=o[0],l=t.filter(x=>{if(!x.vehicle)return!1;const v=x.men[0],u=Qe(Le(x),x.vehicle.kind).range;return P(v,i)<u&&ft(v,i,n.blocks)||o.some(g=>P(g,v)<u&&ft(g,v,n.blocks))});if(!l.length)return!1;const c=l.filter(x=>Qe(Le(x),x.vehicle.kind).armor[Ps(x.men[0],a)]<$a*(Gn.min+Gn.width)),h=c.find(x=>P(a,x.men[0])<=Li&&ft(a,x.men[0],n.blocks));if(h&&a.cool<=.5){yn(e);for(const x of o)x.route=[];return e.goal=r,e.target=h.id,!0}if(l.length===1&&c.length&&!h&&a.cool<=.5&&e.stress<.3&&P(a,c[0].men[0])<Li+4&&P(i,c[0].men[0])<Li-1)return!1;let f,d=-1/0;for(const x of[Math.abs(i.x),Math.abs(i.x)+5,Math.abs(i.x)-5,Math.abs(i.x)-11,Math.abs(i.x)+9])for(const v of[14,18,22]){const u=B(Math.sign(i.x)*x,s*v);if(!wt(u,n.blocks,1.5))continue;const _=Math.min(...l.map(M=>{const E=M.men[0],b=P(E,u);return b+(ft(E,u,n.blocks)?b>Qe(Le(M),M.vehicle.kind).range?12:0:30)}))-P(u,r)*1.1;_>d&&(f=u,d=_)}if(!f)return!1;Mt(e,f,n.blocks),e.regroupUntil=n.time+5;const p=i.x<0?2:4,m=n.supply?.nodes[e.team];return m?.owner===e.team&&!m.contested&&n.supply?.nodes[p].owner!==e.team&&o.length>=3&&e.fordTask?.index!==p&&(e.fordTask={index:p,until:n.time+22}),Au(n,e,t),!0}function wa(n,e,t,i,r="armor",s=n){const o=Ir(n,t,i,e,!1,s);return o.men=[{...o.men[0],x:t,z:i}],o.vehicle={kind:r,speed:0,turret:o.men[0].angle,reverse:!1,engine:!1,gun:!1,tracks:!1,recoil:0,repair:!1,blocked:0},o}function In(n){return Math.atan2(Math.sin(n),Math.cos(n))}function sa(n,e,t){return n+Math.max(-t,Math.min(t,e-n))}function x0(n,e){const t=n.vehicle,i=n.men[0];return!t||i.hp<=0||P(i,e)<.75?!1:(n.marchContact=void 0,ar(n),t.coverMove=void 0,i.route=[],n.goal=B(i.x,i.z),n.target=-1,t.aim=void 0,t.reverse=t.repair=!1,t.facing=Math.atan2(e.x-i.x,e.z-i.z),!0)}function _0(n,e,t,i){const r=n.vehicle,s=n.men[0],o=Qe(Le(n),r.kind),a=s.angle,l=r.kind==="scout"&&Le(n)===2;r.recoil=Math.max(0,r.recoil-i*1.6),s.hit=Math.max(0,s.hit-i),s.cool-=i,r.repair&&s.hit<=0&&Math.abs(r.speed)<.05&&(s.hp=Math.min(100,s.hp+i*4),s.hp>=100&&(r.tracks=r.engine=r.gun=r.repair=!1));const c=Nm(n,t,e,i),h=or(e,r.kind),f=Ve(r.kind);let d=Cm(s,s.route,r.speed,h,f-.12,(g,_)=>t.some(M=>M!==n&&M.vehicle&&Dm(M.men[0],g,_)<f+Ve(M.vehicle.kind)+.16)),p=0;if(!d&&r.facing!=null&&!r.repair&&Math.abs(r.speed)<.05&&(s.angle=sa(s.angle,s.angle+In(r.facing-s.angle),o.turn*i*(r.tracks?.42:1))),r.facing!=null&&Math.abs(In(r.facing-s.angle))<1e-6&&(r.facing=void 0),d&&!c){const g=Math.atan2(d.x-s.x,d.z-s.z)+(r.reverse?Math.PI:0),_=In(g-s.angle);s.angle=sa(s.angle,s.angle+_,o.turn*i*(r.tracks?.42:1));const M=o.speed*(r.engine?.43:1)*(r.tracks?.52:1)*(r.reverse?.53:1);p=Pm(M,o.turn*(r.tracks?.42:1),_,P(s,d),Im(s,s.route))*(r.reverse?-1:1)}Le(n)===2&&r.kind==="destroyer"&&(r.turret=s.angle+Math.max(-.14,Math.min(.14,In(r.turret-s.angle)))),r.speed=sa(r.speed,p,i*(Math.abs(p)>Math.abs(r.speed)?2.2:6));const m=Math.sign(r.speed)*Math.min(Math.abs(r.speed*i),d?P(s,d):1/0),x=B(s.x+Math.sin(s.angle)*m,s.z+Math.cos(s.angle)*m),v=t.find(g=>g!==n&&g.vehicle&&P(g.men[0],x)<f+Ve(g.vehicle.kind)+.12&&P(g.men[0],x)<P(g.men[0],s));if(s.walk=0,!ds(s,x,h,f-.12)||v){if(r.speed=0,l&&Af(r,0,0),++r.blocked>=6&&!n.marchContact){const g=v?Cs(e,[...e,{...B(v.men[0].x,v.men[0].z),w:2*(Ve(v.vehicle.kind)+.24),d:2*(Ve(v.vehicle.kind)+.24),kind:"hull",hp:1}]):e;v&&(r.recovery={...n.goal}),s.route=Oi(s,r.traffic?.phase==="back"?r.traffic.bay:n.goal,g,r.kind,f),r.blocked=0}return[]}r.blocked=0;const u=[];if(Math.abs(m)>1e-4)for(const g of e)g.hp>0&&_d(r.kind,g)&&mi(x,g,f-.12)&&(g.hp=0,u.push(g));return Object.assign(s,x),s.walk=Math.abs(r.speed),s.phase+=m,l&&Af(r,s.angle-a,m),u}function Ps(n,e){const t=Math.cos(Math.atan2(e.x-n.x,e.z-n.z)-n.angle);return t>.64?0:t<-.64?2:1}function Fd(n,e,t,i,r){const s=n.men[0],o=n.vehicle,a=Qe(Le(n),o.kind).armor[Ps(s,e)];if(t*(Gn.min+r()*Gn.width)<a)return!1;s.hp=Math.max(0,s.hp-i),s.hit=.45,o.repair=!1;let l=r();return l<.14?o.engine=!0:l<.28?o.tracks=!0:l<.42&&(o.gun=!0),s.hp||(o.speed=0,s.route=[]),!0}const Od=n=>Math.max(.1,n/55);function M0(n,e,t=!1){const i=e.walk*(t?-1:1),r=Math.sin(e.angle)*i,s=Math.cos(e.angle)*i;let o=e;for(let a=0;a<3;a++){const l=Od(P(n,o));o=B(e.x+r*l,e.z+s*l)}return o}function y0(n,e,t){const i=e.vehicle,r=e.men[0],s=Qe(Le(e),i.kind);if(i.repair)return;const o=ys(Le(e),i.kind),a=Le(e)===2&&i.kind==="destroyer";let l,c,h=1/0,f;for(const v of n.side(1-e.team))for(const u of $(v)){if(o&&v.vehicle)continue;const g=P(r,u),_=g-(v.vehicle?18:0)-(v.id===e.target?40:0);g<s.range&&_<h&&ft(r,u,n.blocks)&&(h=_,f=u,l=u,c=v)}if(i.aim?f=i.aim:l&&!o&&l.walk>.1&&(f=M0(r,l,(c?.vehicle?.speed??0)<0)),!f)return;const d=Math.atan2(f.x-r.x,f.z-r.z);a&&(!r.route.length&&(i.aim||e.target>=0)&&i.facing==null&&(i.facing=d),i.turret=r.angle+Math.max(-.14,Math.min(.14,In(i.turret-r.angle))));const p=In(d-i.turret);if(i.turret=sa(i.turret,i.turret+p,s.slew*t*(i.gun?.36:1)),a&&(i.turret=r.angle+Math.max(-.14,Math.min(.14,In(i.turret-r.angle)))),Math.abs(a?In(d-i.turret):p)>.07||r.cool>0)return;if(o&&c&&l){const v=oo(l,r,n.blocks),u=n.random()<(r.walk>.2?.24:.51)*(1-v)*vd(l);l.alert=3.5,c.stress=Math.min(1,c.stress+.14*(1-v)),u&&(l.hp-=s.damage,l.hit=.16),n.shots.push({from:B(r.x,r.z),to:B(l.x,l.z),muzzle:1.98,chest:eo(l)-.1,age:0,hit:u}),r.cool=s.delay*(i.gun?1.7:1);return}const m=(.012+r.walk*.012)*P(r,f);let x=B(f.x+m*(n.random()*2-1),f.z+m*(n.random()*2-1));if(!(!i.aim&&zd(n,e,x))){if(i.aim){if(r.walk>.1)return;x=i.aim,i.aim=void 0}x=Ru(r,x,n.blocks),i.recoil=.37,r.cool=s.delay*(i.gun?1.7:1),n.shells.push({from:B(r.x,r.z),to:x,age:0,kind:i.kind,duration:Od(P(r,x)),team:e.team,army:Le(e)}),n.shots.push({from:B(r.x,r.z),to:x,hit:!1,age:0,kind:"cannon"})}}function S0(n,e){const{from:t,to:i,team:r}=e,s=e.kind==="barrage",o=xd[e.kind??"armor"],a=Qe(e.army??n.armies[r],e.kind==="barrage"?void 0:e.kind);let l=!1;for(let h of n.squads)for(let f of $(h)){const d=P(f,i);h.vehicle?s&&d<ci.armorRadius?(f.hp=Math.max(0,f.hp-Math.round(ci.armorDamage*(1-d/ci.armorRadius))),f.hit=.45,h.vehicle.repair=!1,d<ci.trackRadius&&(h.vehicle.tracks=!0),f.hp||(f.route=[],h.vehicle.speed=0)):!s&&d<Ve(h.vehicle.kind)+.04&&(l=!Fd(h,t,a.penetration,a.damage,n.random)):d<o.splash&&ft(i,f,n.blocks)&&(f.hp-=(1-d/o.splash)*o.damage,f.hit=.18,h.stress=Math.min(1,h.stress+.17))}const c=n.revision;m0(n,i,o.blast),n.shots.push({breakage:n.revision!==c,from:i,to:t,kind:l?"bounce":"impact",age:0,hit:!l})}function b0(n,e){const t=e.vehicle,i=e.men[0],r=e.team?-1:1,s=n.side(1-e.team).filter(l=>n.seen(l,e.team)),o=n.level>0&&i.hp<35&&n.side(e.team).length>1;if(Sa(n,e,s))return;const a=o?B(0,r*(nt(n.blocks).hub+3)):B(0,r*(n.side(e.team).length===1||n.time>42?1:7));if(o&&P(i,a)<3){t.repair=!0,i.route=[];return}P(e.goal,a)>1.2&&(Mt(e,a,n.blocks),t.reverse=o),e.target=s.find(l=>l.vehicle)?.id??-1}function Ir(n,e,t,i,r=!1,s=n){return{team:n,army:s,carrier:void 0,boarding:void 0,deadline:0,vehicle:void 0,id:i,goal:B(e,t),target:-1,marchContact:void 0,nextMarchFire:0,nextAntiTank:void 0,forceMarch:!1,stress:0,stance:0,house:void 0,inside:!1,entry:1,xp:0,morale:1,mg:r,axis:n?0:Math.PI,gunner:0,retrieval:void 0,setup:0,belt:24,beltTime:0,burst:0,strength:r?3:5,byRush:!1,bounding:!1,wave:0,leg:0,patrol:0,holdUntil:0,regroupUntil:0,fordAvoid:void 0,fordTask:void 0,nextHold:0,men:Array.from({length:r?3:5},(o,a)=>({x:e+(n?-1:1)*(a%3-1)*1.35,z:t+(n?-1:1)*(a>=3?1.32:0),hp:100,arrivedAt:-1,covering:!1,fireteam:a%2,port:void 0,alert:0,pose:0,fatigue:0,angle:n?0:Math.PI,phase:a*1.7,walk:0,route:[],detour:void 0,cool:a*.17,ammo:Ms[s].mag,hit:0,reload:0,kick:0}))}}const $=n=>n.carrier!=null?[]:n.men.filter(e=>e.hp>0);function ce(n){let e=$(n);return e.length?e.reduce((t,i)=>B(t.x+i.x/e.length,t.z+i.z/e.length),B(0,0)):n.goal}function Mt(n,e,t,i=!1,r=[]){if(n.carrier==null){if(n.marchContact=void 0,n.nextMarchFire=0,n.forceMarch=!1,e=B(e.x,e.z),n.mg){ni(n);const s=ce(n);P(s,e)>.25&&(n.axis=Math.atan2(e.x-s.x,e.z-s.z))}if(Ss(n,t,e),yn(n),n.bounding=i&&!n.vehicle&&$(n).length>1,n.boarding=void 0,n.goal=e,n.target=-1,n.vehicle){ar(n),n.vehicle.coverMove=void 0,n.vehicle.aim=void 0,n.vehicle.facing=void 0,n.vehicle.reverse=n.vehicle.repair=!1,n.men[0].route=Oi(n.men[0],e,t,n.vehicle.kind,Ve(n.vehicle.kind));return}for(const{m:s,dest:o}of Cu(n,e,t,r))s.route=Fr(s,o,t)}}function Cu(n,e,t,i=[]){const r=t.find(o=>o.hp>0&&o.kind=="wall"&&P(e,o)<3.8),s=ce(n);return $(n).map((o,a)=>{let l=B(e.x+(n.team?-1:1)*(a%3-1)*1.3,e.z+(n.team?-1:1)*Math.floor(a/3)*(n.stance===2?2.45:1.45));if(r){const c=a-(n.mg?1:2),h=r.w>r.d,f=(h?s.z-r.z:s.x-r.x)>0?1:-1;l=h?B(r.x+c,r.z+f):B(r.x+f,r.z+c);for(let d=0;d<6&&Ya(l,i);d++)l=h?B(l.x,l.z+f):B(l.x+f,l.z)}return l=zr(l,t,i),i.push(l),{m:o,dest:l}})}function E0(n,e,t){const i=[];for(const o of n)o.vehicle&&$(o).length&&i.push(..._0(o,e,n,t));for(const o of n)o.bounding&&Bm(o,t);const r=n.filter(o=>o.vehicle).map(o=>o.men[0]);let s=n.filter(o=>!o.vehicle).flatMap($);for(let o of n)for(let a of $(o)){if(o.vehicle||(Sm(a,o,e,t),o.inside||a.covering))continue;if(a.route.length&&a.pose>1){a.walk=0;continue}for(const v of r)if(P(a,v)<1.72){let g=Math.atan2(a.x-v.x,a.z-v.z),_=B(a.x+Math.sin(g)*.24,a.z+Math.cos(g)*.24);wt(_,e,.22)&&Object.assign(a,_)}for(;a.route.length&&P(a,a.route[0])<(a.route.length>1?.34:.13);)a.route.shift();const l=a.route[0];if(l&&a.detour!==l&&r.some(v=>v.walk<.1&&P(v,l)<1.76)){const v=r.filter(_=>_.walk<.1).map(_=>({x:_.x,z:_.z,kind:"hull",hp:1,w:2.96,d:2.96})),u=a.route.at(-1),g=Fr(a,u,Cs(e,[...e,...v]));g.length&&P(g.at(-1),u)<.01&&(a.route=g),a.detour=a.route[0]}const c=a.route[0];if(a.walk=0,!c)continue;const h=P(a,c);let f=(c.x-a.x)/h,d=(c.z-a.z)/h;for(let v of s)if(v!==a){let u=P(a,v);u<.82&&u>.001&&(f+=(a.x-v.x)*(.82-u)*1.7/u,d+=(a.z-v.z)*(.82-u)*1.7/u)}const p=(f*(c.x-a.x)+d*(c.z-a.z))/h;p<.48&&(f+=(.48-p)*(c.x-a.x)/h+(c.z-a.z)*.35/h,d+=(.48-p)*(c.z-a.z)/h-(c.x-a.x)*.35/h);let m=(2.85+.14*Math.cos(a.phase))*(1-.72*o.stress)*(1-.21*a.fatigue)*(o.bounding?1.19:o.stance?.78:1),x=B(a.x+f*m*t,a.z+d*m*t);if((!wt(x,e,.24)||P(x,c)>=h)&&(x=B(a.x+(c.x-a.x)/h*Math.min(m*t,h),a.z+(c.z-a.z)/h*Math.min(m*t,h))),!wt(x,e,.21)){a.route=Fr(a,a.route.at(-1)??o.goal,e);continue}a.walk=P(a,x)/t,a.phase+=a.walk*t*4.1,a.angle=Math.atan2(f,d),Object.assign(a,x)}return i}const kd=7,Pu=20,T0=20,lc=18,Bd=70,Iu=["Липкая граната","Фаустпатрон","Граната РПГ-43"];function Hd(n,e){return n.winner<0&&n.tutorial<0&&(n.mechanized||n.squads.some(t=>!!t.vehicle))&&!e.vehicle&&!e.mg&&e.house==null&&e.carrier==null&&e.boarding==null&&$(e).length>0}function Du(n,e){if(!Hd(n,e))return"Приказ недоступен этому отряду";if(e.stress>=.75)return"Отряд подавлен";if((e.nextAntiTank??0)>n.time)return"ПТ-приказ восстанавливается";const t=n.supply?.teams[e.team];if(t&&t.ammo<Pu)return"Не хватает боеприпасов"}function Gd(n,e,t){const i=Du(n,e);if(i)return i;const r=t?.vehicle,s=t?.men[0];if(!s||!r||t.team===e.team||s.hp<=0)return"Выберите вражескую машину";let o,a=kd;for(const f of $(e)){const d=P(f,s);d>a||o&&d===a||!ft(f,s,n.blocks)||(o=f,a=d)}if(!o)return"Машина вне дальности или за преградой";e.nextAntiTank=n.time+T0;const l=n.supply?.teams[e.team];l&&(l.ammo-=Pu),o.alert=3.5,o.kick=1,o.cool=Math.max(o.cool,.8),o.angle=Math.atan2(s.x-o.x,s.z-o.z),s.hp=Math.max(0,s.hp-lc),s.hit=.45,r.repair=!1,s.hp>0&&s.hp<=Bd&&(r.engine=!0),s.hp===0&&(r.speed=0,s.route=[]);const c=rc(o),h=B(s.x,s.z);Le(e)===1&&n.shots.push({from:c,to:h,kind:"rocket",muzzle:eo(o),age:0,hit:!0}),n.shots.push({from:h,to:h,kind:"impact",age:0,hit:!0}),e.xp+=2}function w0(n,e){if(!(e.team===n.player||n.level<2||Du(n,e))){for(const t of n.side(1-e.team))if(t.vehicle&&!t.vehicle.engine&&t.men[0].hp<=Bd+lc&&t.men[0].hp>lc&&!Gd(n,e,t))return}}function Vd(n,e,[t,i,r,s]){const o=r-t,a=s-i,l=Math.max(0,Math.min(1,((n-t)*o+(e-i)*a)/(o*o+a*a)));return Math.hypot(n-t-l*o,e-i-l*a)}function A0(n){if(n==="crossing")return[];const e=[];for(const t of Vt[n].crossings)for(const i of[-1,1]){const r=n==="railway"&&t===0?20:0;e.push({x:t+i*(10+r),z:i*7,w:6,d:6,hp:300,kind:"house"},{x:t+i*(5+r),z:i*6,w:4,d:.6,hp:105,kind:"wall"},{x:t+i*(15+r),z:i*7,w:.6,d:6,hp:105,kind:"wall"})}return e}const R0=n=>JSON.stringify(n.map(({kind:e,x:t,z:i,w:r,d:s})=>[e,t,i,r,s]));function Lu(n="crossing"){if(n==="crossing")return _s(gd(),n);const e=Vt[n],t=_s([],n);let i={valley:19440714,forest:19440623,farmland:19440814,railway:19440723}[n];const r=()=>(i=i*16807%2147483647)/2147483647,s=(f,d,p=4.5)=>e.roads.some(m=>Vd(f,d,m)<p),o=(f,d)=>n==="railway"&&Math.abs(f)<25&&Math.abs(d)<94||!!e.sectors?.some(p=>Math.hypot(p.x-f,p.z-d)<9)||Math.abs(f)<12&&Math.abs(d)>e.hub-4&&Math.abs(d)<e.base+2||Math.hypot(f,d-e.hub)<8||Math.hypot(f,d+e.hub)<8||Math.hypot(f,d-e.base)<10||Math.hypot(f,d+e.base)<10||e.crossings.some(p=>Math.hypot(f-p,d)<7),a=(f,d,p,m,x,v)=>t.push({...B(d,p),kind:f,w:m,d:x,hp:v});for(const[f,d]of e.villages)for(const[p,m]of[[-7,-7],[7,-6],[-7,7],[7,7]]){const x=f+p,v=d+m;s(x,v,7)||o(x,v)||Math.max(Math.abs(x),Math.abs(v))>e.bound-7||(a("house",x,v,6+Math.floor(r()*3),5+Math.floor(r()*3),300),s(x,v+6,3)||a("wall",x,v+6,6,.6,105),s(x-6,v,3)||a("fence",x-6,v,.32,7,42))}const l=A0(n),c=l.filter(f=>f.kind==="house");for(let f=t.length-1;f>=0;f--){const d=t[f];(d.kind==="wall"||d.kind==="fence")&&c.some(p=>Math.abs(p.x-d.x)<(p.w+d.w)/2+2&&Math.abs(p.z-d.z)<(p.d+d.d)/2+2)&&t.splice(f,1)}t.push(...l);const h={valley:190,forest:330,farmland:250,railway:420}[n];for(let f=0,d=0;f<h&&d<8e3;d++){const p=Math.round((r()*2-1)*(e.bound-3)),m=Math.round((r()*2-1)*(e.bound-3));s(p,m)||o(p,m)||e.river&&Math.abs(m)<7||t.some(x=>mi(B(p,m),x,2.4))||(a("tree",p,m,1,1,65),f++)}return t}function C0(n,e,t=0){return e===4?"":n===2?e===1?"СССР: поддерживайте стрелков пулемётом и занимайте укрытия.":e===5?"СССР: СУ-85 бьёт с дистанции. Для наведения разворачивайте корпус.":"СССР: подвижный Т-34-76 обходит цель с фланга. Прикрывайте танк пехотой.":e===1?n?"Германия: стрелки бьют сильнее. Закрепляйтесь у укрытий.":"США: стрелки стреляют чаще. Поддерживайте наступление огнём.":e===5?n?"Германия: Тигр I сильнее защищён спереди. Сближайтесь с "+(t===2?"СУ-85":"M10")+" под прикрытием пехоты.":"США: M10 стреляет дальше Тигра I. Держите дистанцию и бейте в борт.":n?"Германия: у Pz IV сильнее лобовая броня. Прикрывайте борта пехотой.":"США: M4 быстрее движется и поворачивает. Обходите бронетехнику с фланга."}function P0(n){return n.breakthrough?5:n.tutorial>=0?4:n.annihilation?3:n.supply?2:n.mechanized?0:1}function I0(n){return n.recoveryCourse?"recovery":n.transportCourse?"transport":n.supplyCourse?"supply":n.armorCourse?"armor":"infantry"}function Wd(n,e,t,i,r){const s=i===4;s&&nt(n).id!=="crossing"&&(n=Lu("crossing"));const o=e===1?1:0,a=new Tu(n,o,t,Math.random,i!==1&&(!s||r!=="infantry"),i===2||s&&(r==="supply"||r==="recovery"),i===5,[e===2?2:e===1?nt(n).allies:0,1]);return a.annihilation=i===3,a.tutorial=s?0:-1,s&&(a.level=0,r==="armor"&&Zm(a),r==="supply"&&i0(a),r==="transport"&&$m(a),r==="recovery"&&t0(a)),a}const Xd="rubezh.preferences.v1",qd=()=>localStorage;function D0(n=qd){const e={quality:1,muted:!1};try{const t=JSON.parse(n().getItem(Xd)??"null");t&&typeof t=="object"&&!Array.isArray(t)&&(Number.isInteger(t.quality)&&t.quality>=0&&t.quality<=4&&(e.quality=t.quality===4?1:t.quality),typeof t.muted=="boolean"&&(e.muted=t.muted))}catch{}return e}function Uf(n,e=qd){try{e().setItem(Xd,JSON.stringify({quality:n.quality,muted:n.muted}))}catch{}}function L0(){const n=document.createElement("dialog");n.id="controlsGuide",n.setAttribute("aria-labelledby","guideTitle");const e=[["Камера и выбор","Касание карточки или бойца выбирает отряд. Повторное касание карточки переносит камеру. Ведите пальцем по земле, чтобы двигать камеру. Два пальца меняют масштаб и поворачивают карту."],["Движение и укрытия","Коснитесь земли для движения, стены для занятия укрытия, видимого врага для атаки. Удерживайте землю для предпросмотра позиций пехоты. Зелёный квадрат означает тяжёлое укрытие, жёлтый круг — лёгкое, белое кольцо — открытую позицию. Отпустите палец для приказа или добавьте второе касание для отмены."],["Группы отрядов","«Группа» включает добавление отрядов в выделение. Выберите состав и коснитесь номера от 1 до 3 для сохранения. В обычном режиме номер выбирает группу, повторное касание переносит камеру. Ctrl + 1–3 сохраняет состав, цифра выбирает группу."],["Бронетехника","«Корпус» задаёт направление лобовой брони. «По цели» открывает прицел с дальностью и препятствиями. Ведите его пальцем и отпустите для выстрела. «Назад» включает задний ход для следующего приказа. В состоянии «Уступает» машина пропускает союзника и продолжает исходный маршрут. Тема «Танк» в «Обучении» позволяет отработать команды по шагам. Для БТР «Посадка» отправляет отряд к машине, «Отмена» прерывает посадку, «Высадить» работает после остановки. Для практики выберите «Обучение → БТР»."],["Пехота против техники","Выберите стрелков, нажмите «ПТ» и коснитесь видимой вражеской машины в пределах 7 м. Попадание может повредить двигатель уже подбитой машины. Приказ восстанавливается 20 секунд, в боях со снабжением он расходует 20 боеприпасов. «Стоп» отменяет выбор цели."],["Отмена и отход","«Стоп» закрывает прицел или отменяет выбор направления. В обычном режиме он останавливает выбранные отряды с учётом торможения техники. «Отход» отправляет их к своему берегу. Машину в разъезде можно остановить или перенаправить новым приказом."],["Снабжение и подкрепления","Штаб показывает ресурсы, доход, лимит армии и очередь производства. Заказ списывает ресурсы сразу, отряд появляется на базе после отсчёта. Связанные со своим складом переправы дают доход и снимают очки при перевесе по флагам. В сером отрезанном секторе нельзя пополняться. Выберите «Обучение → Снабжение», чтобы освоить заказ и захват моста. Тема «Восстановление» учит пополнению отрядов и ремонту техники у связанного склада."],["Разведка и сохранения","Знак «?» отмечает последнюю известную позицию врага до 9 игровых секунд. Он не отслеживает скрытое перемещение. Пауза открывает сохранения. Для знакомства с пехотой выберите «Обучение» перед новым боем."]];n.innerHTML='<header><h2 id="guideTitle">Управление</h2><form method="dialog"><button autofocus>Закрыть</button></form></header><dl>'+e.map(([t,i])=>"<dt>"+t+"</dt><dd>"+i+"</dd>").join("")+"</dl>",n.addEventListener("close",()=>n.remove(),{once:!0}),document.body.append(n),n.showModal()}const Nf=new WeakMap;function U0(n,e){const t=Nf.get(n),i=n.clientWidth,r=e.length!==t?.ids.length||e.some((d,p)=>d!==t?.ids[p]),s=r?(t?e.find(d=>!t.ids.includes(d)):void 0)??e[0]:t?Number(t.target.id.slice(1)):e[0],o=n.querySelector("#s"+s);if(!o)return;const a=document.activeElement,l=a instanceof HTMLElement&&n.contains(a),c=l&&!e.includes(Number(a.id.slice(1)));if(!r&&t?.width===i&&t.target===o&&!c)return;(r||c)&&l&&o.focus({preventScroll:!0}),Nf.set(n,{ids:[...e],width:i,target:o});const h=o.getBoundingClientRect(),f=n.getBoundingClientRect();h.left<f.left?n.scrollLeft+=h.left-f.left:h.right>f.right&&(n.scrollLeft+=h.right-f.right)}function N0(n,e,t,i=[]){const r=yo(n,i),s=n.filter(f=>!f.vehicle),o=n.filter(f=>f.vehicle),a=[...s,...o],l=a.length?ce(a[0]).z-e.z:0,c=Math.abs(l)>1?Math.sign(l):n[0]?.team?-1:1;let h=0;for(const[f,d]of a.entries()){if(!$(d).length)continue;const p=d.vehicle?(s.length?(s.length-1)*3+5:0)+(f-s.length)*4.5:f*3,m=e.z+c*p,x=B(e.x,Math.abs(m)<=nt(t).bound?m:e.z-c*p);if(!d.vehicle){Mt(d,x,t,d.byRush,r);continue}const v=Ve(d.vehicle.kind),u=or(t,d.vehicle.kind),g=Math.max(2,v+.5),_=r.map(E=>({...E,clearance:(E.clearance??.95)+v})),M=zr(x,u,_,v,ce(d));if(wt(M,u,v)&&!Ya(M,_))Mt(d,M,t),r.push({...M,clearance:g});else{h++;const E=d.men[0];r.push({...B(E.x,E.z),clearance:g});const b=E.route.at(-1);b&&r.push({...b,clearance:g})}}return h}const Yd=9;function Aa(n=[]){return new Map(n.map(e=>[e.id,{...e}]))}function z0(n,e,t,i,r){const s=new Set;for(const a of e){if(!a.men.length)continue;s.add(a.id);const l=ce(a),c=a.men.reduce((h,f)=>P(h,l)<=P(f,l)?h:f);n.set(a.id,{id:a.id,x:c.x,z:c.z,time:r,vehicle:!!a.vehicle,port:c.port&&{index:c.port.index,sign:c.port.sign}})}const o=[];for(const[a,l]of n)s.has(a)||(r<l.time||r-l.time>=Yd||Ui(l,t,i)?n.delete(a):o.push(l));return o}const Zi=document.createElementNS("http://www.w3.org/2000/svg","svg");Zi.id="sight";Zi.innerHTML='<path class="reach"/><path class="minimum"/><path class="front"/><path class="bearing"/><path class="ray"/><path class="blocked"/><path class="reticle"/>';const Os=(n,e,t)=>B(n.x+e*Math.sin(t),n.z+e*Math.cos(t)),Xn=n=>n.x.toFixed(1)+" "+n.z.toFixed(1);function fr(n,e){const t=Zi.children[n];t.getAttribute("d")!==e&&t.setAttribute("d",e)}function F0(n,e,t,i,r){if(!n?.vehicle){Zi.style.display="none";return}Zi.parentNode||document.getElementById("hud").prepend(Zi),Zi.style.display="block";const s=n.men[0],o=n.vehicle,a=Qe(Le(n),o.kind).range,l=v=>r(v,.22),c=l(s),h=(v,u=0,g=Math.PI,_=96)=>{let M="",E=!1;for(let b=0;b<=_;b++){const A=Os(s,v,u+g*(2*b/_-1)),T=l(A);if(!Number.isFinite(T.x+T.z)||Math.abs(T.z)>innerHeight*4||Math.abs(T.x)>innerWidth*4||Math.max(Math.abs(A.x),Math.abs(A.z))>nt(i).bound){E=!1;continue}M+=(E?"L":"M")+Xn(T),E=!0}return M};fr(0,e?h(a):""),fr(1,e?h(3,0,Math.PI,36):"");const f=Os(s,4,s.angle);fr(2,h(3.35,s.angle,Math.acos(.64),24)+"M"+Xn(l(Os(s,3.35,s.angle-.18)))+"L"+Xn(l(f))+"L"+Xn(l(Os(s,3.35,s.angle+.18)))),fr(3,e?"M"+Xn(c)+"L"+Xn(l(Os(s,6,o.turret))):"");const d=t&&e?Nd(n,t,i):void 0,p=!!t&&(e?!d?.valid:P(s,t)<.75);Zi.dataset.state=p?"invalid":d?.blocked?"blocked":"clear";const m=t&&l(d?.hit??t);return fr(4,m?"M"+Xn(c)+"L"+Xn(m):""),fr(5,d?.blocked&&m&&t?"M"+Xn(m)+"L"+Xn(l(t)):""),fr(6,m?"M"+Xn(m)+"m-11 0a11 11 0 1 0 22 0a11 11 0 1 0 -22 0m-6 0h10m14 0h10m-17 -17v10m0 14v10":""),t?e?d?(p?d.distance<3?"Слишком близко":"Вне дальности":d.blocked?"Преграда":"До цели")+" · "+d.distance.toFixed(1)+" м":"За границей карты":p?"Слишком близко":"Отпустите для разворота":void 0}function cc(n){return Array.from({length:3},(e,t)=>Array.isArray(n?.[t])?[...n[t]]:[])}function $d(n,e){const t=new Set;for(const i of e){if(!Number.isSafeInteger(i))continue;const r=n.squads[i];if(!r||r.team!==n.player||!r.men.some(o=>o.hp>0))continue;const s=n.squads[r.carrier??i];s?.team===n.player&&$(s).length&&t.add(s.id)}return[...t]}function O0(n){if(n.winner<0)return"";const e=n.supply?.teams[1-n.player].opening,t=e==="flank"?"Обход через брод":e==="screen"?"Прикрытие у стены":"Бросок к мосту",i=(o,a)=>"<tr><th>"+o+"</th>"+a.map(l=>"<td>"+l+"</td>").join("")+"</tr>",r=[0,1].map(o=>(n.supply?.teams[o].replaced??0)+n.squads.filter(a=>a.team===o&&!a.vehicle).reduce((a,l)=>a+l.men.filter(c=>c.hp<=0).length,0)),s=[0,1].map(o=>n.squads.filter(a=>a.team===o&&!a.vehicle).reduce((a,l)=>a+l.men.filter(c=>c.hp>0).length,0));return'<section id="debrief"><table><thead><tr><th>Итоги боя</th><td>'+_a[n.armies[0]]+"</td><td>"+(n.armies[1]===1?"ГЕР":_a[n.armies[1]])+"</td></tr></thead><tbody>"+(n.annihilation?"":i("Очки",n.score.map(Math.ceil)))+(n.supply?i("Захваты",n.supply.teams.map(o=>o.captured)):"")+i("Потери пехоты",r)+i("Бойцов осталось",s)+(n.squads.some(o=>o.vehicle)?i("Потери техники",[0,1].map(o=>n.squads.filter(a=>a.team===o&&a.vehicle&&a.men[0].hp<=0).length)):"")+"</tbody></table>"+(e?"<small>Первый приказ ИИ · "+t+"</small>":"")+"</section>"}function jd(n){if(n.carrier!=null||n.inside||n.boarding!=null||n.retrieval||!n.men.some(s=>s.hp>0))return;const e=n.marchContact?{goal:n.marchContact.goal,caption:"После боя"}:n.vehicle?.traffic?{goal:n.vehicle.traffic.goal,caption:"После разъезда"}:void 0,t=n.men.find(s=>s.hp>0&&s.route.length),i=e?.goal??t?.route.at(-1);if(!i)return;const r=t?t.route:[];return{goal:i,mover:t,path:r,pending:e}}function k0(n,e,t,i){return Math.min(Math.min(i,1.6)*[.58,.85,1,1.25][n],Math.sqrt([38e4,85e4,16e5,26e5][n]/(e*t)))}const zf=new WeakMap;function kn(n,e){zf.get(n)!==e&&(zf.set(n,e),n.innerHTML=e)}const Uu="180",B0=0,Ff=1,H0=2,G0=0,Za=1,V0=2,Ei=3,rr=0,Sn=1,ui=2,er=0,ms=1,Of=2,kf=3,Bf=4,W0=5,Sr=100,X0=101,q0=102,Y0=103,$0=104,j0=200,Z0=201,K0=202,J0=203,uc=204,fc=205,Q0=206,eg=207,tg=208,ng=209,ig=210,rg=211,sg=212,og=213,ag=214,hc=0,dc=1,pc=2,bs=3,mc=4,gc=5,vc=6,xc=7,Nu=0,lg=1,cg=2,tr=0,ug=1,fg=2,hg=3,dg=4,pg=5,mg=6,gg=7,Zd=300,Es=301,Ts=302,_c=303,Mc=304,Ka=306,yc=1e3,Dr=1001,Sc=1002,Un=1003,vg=1004,Do=1005,Qn=1006,gl=1007,Lr=1008,pi=1009,Kd=1010,Jd=1011,ao=1012,zu=1013,Or=1014,fi=1015,So=1016,Fu=1017,Ou=1018,lo=1020,Qd=35902,ep=35899,tp=1021,np=1022,ei=1023,co=1026,uo=1027,Ja=1028,ku=1029,ip=1030,Bu=1031,Hu=1033,oa=33776,aa=33777,la=33778,ca=33779,bc=35840,Ec=35841,Tc=35842,wc=35843,Ac=36196,Rc=37492,Cc=37496,Pc=37808,Ic=37809,Dc=37810,Lc=37811,Uc=37812,Nc=37813,zc=37814,Fc=37815,Oc=37816,kc=37817,Bc=37818,Hc=37819,Gc=37820,Vc=37821,Wc=36492,Xc=36494,qc=36495,Yc=36283,$c=36284,jc=36285,Zc=36286,xg=3200,_g=3201,Gu=0,Mg=1,Ki="",Mn="srgb",ws="srgb-linear",Ra="linear",bt="srgb",Vr=7680,Hf=519,yg=512,Sg=513,bg=514,rp=515,Eg=516,Tg=517,wg=518,Ag=519,Gf=35044,Rg=35048,Vf="300 es",hi=2e3,Ca=2001;class Is{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Wf=1234567;const no=Math.PI/180,fo=180/Math.PI;function Ds(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(un[n&255]+un[n>>8&255]+un[n>>16&255]+un[n>>24&255]+"-"+un[e&255]+un[e>>8&255]+"-"+un[e>>16&15|64]+un[e>>24&255]+"-"+un[t&63|128]+un[t>>8&255]+"-"+un[t>>16&255]+un[t>>24&255]+un[i&255]+un[i>>8&255]+un[i>>16&255]+un[i>>24&255]).toLowerCase()}function st(n,e,t){return Math.max(e,Math.min(t,n))}function Vu(n,e){return(n%e+e)%e}function Cg(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function Pg(n,e,t){return n!==e?(t-n)/(e-n):0}function io(n,e,t){return(1-t)*n+t*e}function Ig(n,e,t,i){return io(n,e,1-Math.exp(-t*i))}function Dg(n,e=1){return e-Math.abs(Vu(n,e*2)-e)}function Lg(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Ug(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Ng(n,e){return n+Math.floor(Math.random()*(e-n+1))}function zg(n,e){return n+Math.random()*(e-n)}function Fg(n){return n*(.5-Math.random())}function Og(n){n!==void 0&&(Wf=n);let e=Wf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function kg(n){return n*no}function Bg(n){return n*fo}function Hg(n){return(n&n-1)===0&&n!==0}function Gg(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Vg(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Wg(n,e,t,i,r){const s=Math.cos,o=Math.sin,a=s(t/2),l=o(t/2),c=s((e+i)/2),h=o((e+i)/2),f=s((e-i)/2),d=o((e-i)/2),p=s((i-e)/2),m=o((i-e)/2);switch(r){case"XYX":n.set(a*h,l*f,l*d,a*c);break;case"YZY":n.set(l*d,a*h,l*f,a*c);break;case"ZXZ":n.set(l*f,l*d,a*h,a*c);break;case"XZX":n.set(a*h,l*m,l*p,a*c);break;case"YXY":n.set(l*p,a*h,l*m,a*c);break;case"ZYZ":n.set(l*m,l*p,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function os(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function mn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const Xg={DEG2RAD:no,RAD2DEG:fo,generateUUID:Ds,clamp:st,euclideanModulo:Vu,mapLinear:Cg,inverseLerp:Pg,lerp:io,damp:Ig,pingpong:Dg,smoothstep:Lg,smootherstep:Ug,randInt:Ng,randFloat:zg,randFloatSpread:Fg,seededRandom:Og,degToRad:kg,radToDeg:Bg,isPowerOfTwo:Hg,ceilPowerOfTwo:Gg,floorPowerOfTwo:Vg,setQuaternionFromProperEuler:Wg,normalize:mn,denormalize:os};class et{constructor(e=0,t=0){et.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(st(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(st(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class bo{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let l=i[r+0],c=i[r+1],h=i[r+2],f=i[r+3];const d=s[o+0],p=s[o+1],m=s[o+2],x=s[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f;return}if(a===1){e[t+0]=d,e[t+1]=p,e[t+2]=m,e[t+3]=x;return}if(f!==x||l!==d||c!==p||h!==m){let v=1-a;const u=l*d+c*p+h*m+f*x,g=u>=0?1:-1,_=1-u*u;if(_>Number.EPSILON){const E=Math.sqrt(_),b=Math.atan2(E,u*g);v=Math.sin(v*b)/E,a=Math.sin(a*b)/E}const M=a*g;if(l=l*v+d*M,c=c*v+p*M,h=h*v+m*M,f=f*v+x*M,v===1-a){const E=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=E,c*=E,h*=E,f*=E}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,r,s,o){const a=i[r],l=i[r+1],c=i[r+2],h=i[r+3],f=s[o],d=s[o+1],p=s[o+2],m=s[o+3];return e[t]=a*m+h*f+l*p-c*d,e[t+1]=l*m+h*d+c*f-a*p,e[t+2]=c*m+h*p+a*d-l*f,e[t+3]=h*m-a*f-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(r/2),f=a(s/2),d=l(i/2),p=l(r/2),m=l(s/2);switch(o){case"XYZ":this._x=d*h*f+c*p*m,this._y=c*p*f-d*h*m,this._z=c*h*m+d*p*f,this._w=c*h*f-d*p*m;break;case"YXZ":this._x=d*h*f+c*p*m,this._y=c*p*f-d*h*m,this._z=c*h*m-d*p*f,this._w=c*h*f+d*p*m;break;case"ZXY":this._x=d*h*f-c*p*m,this._y=c*p*f+d*h*m,this._z=c*h*m+d*p*f,this._w=c*h*f-d*p*m;break;case"ZYX":this._x=d*h*f-c*p*m,this._y=c*p*f+d*h*m,this._z=c*h*m-d*p*f,this._w=c*h*f+d*p*m;break;case"YZX":this._x=d*h*f+c*p*m,this._y=c*p*f+d*h*m,this._z=c*h*m-d*p*f,this._w=c*h*f-d*p*m;break;case"XZY":this._x=d*h*f-c*p*m,this._y=c*p*f-d*h*m,this._z=c*h*m+d*p*f,this._w=c*h*f+d*p*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],f=t[10],d=i+a+f;if(d>0){const p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(s-c)*p,this._z=(o-r)*p}else if(i>a&&i>f){const p=2*Math.sqrt(1+i-a-f);this._w=(h-l)/p,this._x=.25*p,this._y=(r+o)/p,this._z=(s+c)/p}else if(a>f){const p=2*Math.sqrt(1+a-i-f);this._w=(s-c)/p,this._x=(r+o)/p,this._y=.25*p,this._z=(l+h)/p}else{const p=2*Math.sqrt(1+f-i-a);this._w=(o-r)/p,this._x=(s+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(st(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+o*a+r*c-s*l,this._y=r*h+o*l+s*a-i*c,this._z=s*h+o*c+i*l-r*a,this._w=o*h-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,r=this._y,s=this._z,o=this._w;let a=o*e._w+i*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;const l=1-a*a;if(l<=Number.EPSILON){const p=1-t;return this._w=p*o+t*this._w,this._x=p*i+t*this._x,this._y=p*r+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),f=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=o*f+this._w*d,this._x=i*f+this._x*d,this._y=r*f+this._y*d,this._z=s*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class O{constructor(e=0,t=0,i=0){O.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Xf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Xf.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*i),h=2*(a*t-s*r),f=2*(s*i-o*t);return this.x=t+l*c+o*f-a*h,this.y=i+l*h+a*c-s*f,this.z=r+l*f+s*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(st(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return vl.copy(this).projectOnVector(e),this.sub(vl)}reflect(e){return this.sub(vl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(st(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const vl=new O,Xf=new bo;class $e{constructor(e,t,i,r,s,o,a,l,c){$e.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c)}set(e,t,i,r,s,o,a,l,c){const h=this.elements;return h[0]=e,h[1]=r,h[2]=a,h[3]=t,h[4]=s,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],f=i[7],d=i[2],p=i[5],m=i[8],x=r[0],v=r[3],u=r[6],g=r[1],_=r[4],M=r[7],E=r[2],b=r[5],A=r[8];return s[0]=o*x+a*g+l*E,s[3]=o*v+a*_+l*b,s[6]=o*u+a*M+l*A,s[1]=c*x+h*g+f*E,s[4]=c*v+h*_+f*b,s[7]=c*u+h*M+f*A,s[2]=d*x+p*g+m*E,s[5]=d*v+p*_+m*b,s[8]=d*u+p*M+m*A,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-i*s*h+i*a*l+r*s*c-r*o*l}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],f=h*o-a*c,d=a*l-h*s,p=c*s-o*l,m=t*f+i*d+r*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/m;return e[0]=f*x,e[1]=(r*c-h*i)*x,e[2]=(a*i-r*o)*x,e[3]=d*x,e[4]=(h*t-r*l)*x,e[5]=(r*s-a*t)*x,e[6]=p*x,e[7]=(i*l-c*t)*x,e[8]=(o*t-i*s)*x,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(xl.makeScale(e,t)),this}rotate(e){return this.premultiply(xl.makeRotation(-e)),this}translate(e,t){return this.premultiply(xl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const xl=new $e;function sp(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Pa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function qg(){const n=Pa("canvas");return n.style.display="block",n}const qf={};function ho(n){n in qf||(qf[n]=!0,console.warn(n))}function Yg(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}const Yf=new $e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),$f=new $e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function $g(){const n={enabled:!0,workingColorSpace:ws,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===bt&&(r.r=Ni(r.r),r.g=Ni(r.g),r.b=Ni(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===bt&&(r.r=gs(r.r),r.g=gs(r.g),r.b=gs(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Ki?Ra:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return ho("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return ho("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ws]:{primaries:e,whitePoint:i,transfer:Ra,toXYZ:Yf,fromXYZ:$f,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Mn},outputColorSpaceConfig:{drawingBufferColorSpace:Mn}},[Mn]:{primaries:e,whitePoint:i,transfer:bt,toXYZ:Yf,fromXYZ:$f,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Mn}}}),n}const dt=$g();function Ni(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function gs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Wr;class jg{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Wr===void 0&&(Wr=Pa("canvas")),Wr.width=e.width,Wr.height=e.height;const r=Wr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Wr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Pa("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Ni(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ni(t[i]/255)*255):t[i]=Ni(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Zg=0;class Wu{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Zg++}),this.uuid=Ds(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(_l(r[o].image)):s.push(_l(r[o]))}else s=_l(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function _l(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?jg.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Kg=0;const Ml=new O;class dn extends Is{constructor(e=dn.DEFAULT_IMAGE,t=dn.DEFAULT_MAPPING,i=Dr,r=Dr,s=Qn,o=Lr,a=ei,l=pi,c=dn.DEFAULT_ANISOTROPY,h=Ki){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Kg++}),this.uuid=Ds(),this.name="",this.source=new Wu(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new et(0,0),this.repeat=new et(1,1),this.center=new et(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $e,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Ml).x}get height(){return this.source.getSize(Ml).y}get depth(){return this.source.getSize(Ml).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Zd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case yc:e.x=e.x-Math.floor(e.x);break;case Dr:e.x=e.x<0?0:1;break;case Sc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case yc:e.y=e.y-Math.floor(e.y);break;case Dr:e.y=e.y<0?0:1;break;case Sc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}dn.DEFAULT_IMAGE=null;dn.DEFAULT_MAPPING=Zd;dn.DEFAULT_ANISOTROPY=1;class kt{constructor(e=0,t=0,i=0,r=1){kt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const l=e.elements,c=l[0],h=l[4],f=l[8],d=l[1],p=l[5],m=l[9],x=l[2],v=l[6],u=l[10];if(Math.abs(h-d)<.01&&Math.abs(f-x)<.01&&Math.abs(m-v)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+x)<.1&&Math.abs(m+v)<.1&&Math.abs(c+p+u-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const _=(c+1)/2,M=(p+1)/2,E=(u+1)/2,b=(h+d)/4,A=(f+x)/4,T=(m+v)/4;return _>M&&_>E?_<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(_),r=b/i,s=A/i):M>E?M<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(M),i=b/r,s=T/r):E<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(E),i=A/s,r=T/s),this.set(i,r,s,t),this}let g=Math.sqrt((v-m)*(v-m)+(f-x)*(f-x)+(d-h)*(d-h));return Math.abs(g)<.001&&(g=1),this.x=(v-m)/g,this.y=(f-x)/g,this.z=(d-h)/g,this.w=Math.acos((c+p+u-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this.w=st(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this.w=st(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(st(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Jg extends Is{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Qn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new kt(0,0,e,t),this.scissorTest=!1,this.viewport=new kt(0,0,e,t);const r={width:e,height:t,depth:i.depth},s=new dn(r);this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){const t={minFilter:Qn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new Wu(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class sr extends Jg{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class op extends dn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Un,this.minFilter=Un,this.wrapR=Dr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Qg extends dn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Un,this.minFilter=Un,this.wrapR=Dr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class an{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(qn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(qn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=qn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,qn):qn.fromBufferAttribute(s,o),qn.applyMatrix4(e.matrixWorld),this.expandByPoint(qn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Lo.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Lo.copy(i.boundingBox)),Lo.applyMatrix4(e.matrixWorld),this.union(Lo)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,qn),qn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ks),Uo.subVectors(this.max,ks),Xr.subVectors(e.a,ks),qr.subVectors(e.b,ks),Yr.subVectors(e.c,ks),Hi.subVectors(qr,Xr),Gi.subVectors(Yr,qr),hr.subVectors(Xr,Yr);let t=[0,-Hi.z,Hi.y,0,-Gi.z,Gi.y,0,-hr.z,hr.y,Hi.z,0,-Hi.x,Gi.z,0,-Gi.x,hr.z,0,-hr.x,-Hi.y,Hi.x,0,-Gi.y,Gi.x,0,-hr.y,hr.x,0];return!yl(t,Xr,qr,Yr,Uo)||(t=[1,0,0,0,1,0,0,0,1],!yl(t,Xr,qr,Yr,Uo))?!1:(No.crossVectors(Hi,Gi),t=[No.x,No.y,No.z],yl(t,Xr,qr,Yr,Uo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,qn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(qn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(_i[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),_i[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),_i[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),_i[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),_i[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),_i[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),_i[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),_i[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(_i),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const _i=[new O,new O,new O,new O,new O,new O,new O,new O],qn=new O,Lo=new an,Xr=new O,qr=new O,Yr=new O,Hi=new O,Gi=new O,hr=new O,ks=new O,Uo=new O,No=new O,dr=new O;function yl(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){dr.fromArray(n,s);const a=r.x*Math.abs(dr.x)+r.y*Math.abs(dr.y)+r.z*Math.abs(dr.z),l=e.dot(dr),c=t.dot(dr),h=i.dot(dr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const ev=new an,Bs=new O,Sl=new O;class Bi{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):ev.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Bs.subVectors(e,this.center);const t=Bs.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Bs,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Sl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Bs.copy(e.center).add(Sl)),this.expandByPoint(Bs.copy(e.center).sub(Sl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const Mi=new O,bl=new O,zo=new O,Vi=new O,El=new O,Fo=new O,Tl=new O;class Xu{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Mi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Mi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Mi.copy(this.origin).addScaledVector(this.direction,t),Mi.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){bl.copy(e).add(t).multiplyScalar(.5),zo.copy(t).sub(e).normalize(),Vi.copy(this.origin).sub(bl);const s=e.distanceTo(t)*.5,o=-this.direction.dot(zo),a=Vi.dot(this.direction),l=-Vi.dot(zo),c=Vi.lengthSq(),h=Math.abs(1-o*o);let f,d,p,m;if(h>0)if(f=o*l-a,d=o*a-l,m=s*h,f>=0)if(d>=-m)if(d<=m){const x=1/h;f*=x,d*=x,p=f*(f+o*d+2*a)+d*(o*f+d+2*l)+c}else d=s,f=Math.max(0,-(o*d+a)),p=-f*f+d*(d+2*l)+c;else d=-s,f=Math.max(0,-(o*d+a)),p=-f*f+d*(d+2*l)+c;else d<=-m?(f=Math.max(0,-(-o*s+a)),d=f>0?-s:Math.min(Math.max(-s,-l),s),p=-f*f+d*(d+2*l)+c):d<=m?(f=0,d=Math.min(Math.max(-s,-l),s),p=d*(d+2*l)+c):(f=Math.max(0,-(o*s+a)),d=f>0?s:Math.min(Math.max(-s,-l),s),p=-f*f+d*(d+2*l)+c);else d=o>0?-s:s,f=Math.max(0,-(o*d+a)),p=-f*f+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(bl).addScaledVector(zo,d),p}intersectSphere(e,t){Mi.subVectors(e.center,this.origin);const i=Mi.dot(this.direction),r=Mi.dot(Mi)-i*i,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),h>=0?(s=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(s=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),f>=0?(a=(e.min.z-d.z)*f,l=(e.max.z-d.z)*f):(a=(e.max.z-d.z)*f,l=(e.min.z-d.z)*f),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Mi)!==null}intersectTriangle(e,t,i,r,s){El.subVectors(t,e),Fo.subVectors(i,e),Tl.crossVectors(El,Fo);let o=this.direction.dot(Tl),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Vi.subVectors(this.origin,e);const l=a*this.direction.dot(Fo.crossVectors(Vi,Fo));if(l<0)return null;const c=a*this.direction.dot(El.cross(Vi));if(c<0||l+c>o)return null;const h=-a*Vi.dot(Tl);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class yt{constructor(e,t,i,r,s,o,a,l,c,h,f,d,p,m,x,v){yt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c,h,f,d,p,m,x,v)}set(e,t,i,r,s,o,a,l,c,h,f,d,p,m,x,v){const u=this.elements;return u[0]=e,u[4]=t,u[8]=i,u[12]=r,u[1]=s,u[5]=o,u[9]=a,u[13]=l,u[2]=c,u[6]=h,u[10]=f,u[14]=d,u[3]=p,u[7]=m,u[11]=x,u[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new yt().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,r=1/$r.setFromMatrixColumn(e,0).length(),s=1/$r.setFromMatrixColumn(e,1).length(),o=1/$r.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){const d=o*h,p=o*f,m=a*h,x=a*f;t[0]=l*h,t[4]=-l*f,t[8]=c,t[1]=p+m*c,t[5]=d-x*c,t[9]=-a*l,t[2]=x-d*c,t[6]=m+p*c,t[10]=o*l}else if(e.order==="YXZ"){const d=l*h,p=l*f,m=c*h,x=c*f;t[0]=d+x*a,t[4]=m*a-p,t[8]=o*c,t[1]=o*f,t[5]=o*h,t[9]=-a,t[2]=p*a-m,t[6]=x+d*a,t[10]=o*l}else if(e.order==="ZXY"){const d=l*h,p=l*f,m=c*h,x=c*f;t[0]=d-x*a,t[4]=-o*f,t[8]=m+p*a,t[1]=p+m*a,t[5]=o*h,t[9]=x-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const d=o*h,p=o*f,m=a*h,x=a*f;t[0]=l*h,t[4]=m*c-p,t[8]=d*c+x,t[1]=l*f,t[5]=x*c+d,t[9]=p*c-m,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const d=o*l,p=o*c,m=a*l,x=a*c;t[0]=l*h,t[4]=x-d*f,t[8]=m*f+p,t[1]=f,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=p*f+m,t[10]=d-x*f}else if(e.order==="XZY"){const d=o*l,p=o*c,m=a*l,x=a*c;t[0]=l*h,t[4]=-f,t[8]=c*h,t[1]=d*f+x,t[5]=o*h,t[9]=p*f-m,t[2]=m*f-p,t[6]=a*h,t[10]=x*f+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(tv,e,nv)}lookAt(e,t,i){const r=this.elements;return wn.subVectors(e,t),wn.lengthSq()===0&&(wn.z=1),wn.normalize(),Wi.crossVectors(i,wn),Wi.lengthSq()===0&&(Math.abs(i.z)===1?wn.x+=1e-4:wn.z+=1e-4,wn.normalize(),Wi.crossVectors(i,wn)),Wi.normalize(),Oo.crossVectors(wn,Wi),r[0]=Wi.x,r[4]=Oo.x,r[8]=wn.x,r[1]=Wi.y,r[5]=Oo.y,r[9]=wn.y,r[2]=Wi.z,r[6]=Oo.z,r[10]=wn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],f=i[5],d=i[9],p=i[13],m=i[2],x=i[6],v=i[10],u=i[14],g=i[3],_=i[7],M=i[11],E=i[15],b=r[0],A=r[4],T=r[8],y=r[12],S=r[1],C=r[5],L=r[9],F=r[13],V=r[2],q=r[6],W=r[10],J=r[14],X=r[3],re=r[7],he=r[11],xe=r[15];return s[0]=o*b+a*S+l*V+c*X,s[4]=o*A+a*C+l*q+c*re,s[8]=o*T+a*L+l*W+c*he,s[12]=o*y+a*F+l*J+c*xe,s[1]=h*b+f*S+d*V+p*X,s[5]=h*A+f*C+d*q+p*re,s[9]=h*T+f*L+d*W+p*he,s[13]=h*y+f*F+d*J+p*xe,s[2]=m*b+x*S+v*V+u*X,s[6]=m*A+x*C+v*q+u*re,s[10]=m*T+x*L+v*W+u*he,s[14]=m*y+x*F+v*J+u*xe,s[3]=g*b+_*S+M*V+E*X,s[7]=g*A+_*C+M*q+E*re,s[11]=g*T+_*L+M*W+E*he,s[15]=g*y+_*F+M*J+E*xe,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],f=e[6],d=e[10],p=e[14],m=e[3],x=e[7],v=e[11],u=e[15];return m*(+s*l*f-r*c*f-s*a*d+i*c*d+r*a*p-i*l*p)+x*(+t*l*p-t*c*d+s*o*d-r*o*p+r*c*h-s*l*h)+v*(+t*c*f-t*a*p-s*o*f+i*o*p+s*a*h-i*c*h)+u*(-r*a*h-t*l*f+t*a*d+r*o*f-i*o*d+i*l*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],f=e[9],d=e[10],p=e[11],m=e[12],x=e[13],v=e[14],u=e[15],g=f*v*c-x*d*c+x*l*p-a*v*p-f*l*u+a*d*u,_=m*d*c-h*v*c-m*l*p+o*v*p+h*l*u-o*d*u,M=h*x*c-m*f*c+m*a*p-o*x*p-h*a*u+o*f*u,E=m*f*l-h*x*l-m*a*d+o*x*d+h*a*v-o*f*v,b=t*g+i*_+r*M+s*E;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/b;return e[0]=g*A,e[1]=(x*d*s-f*v*s-x*r*p+i*v*p+f*r*u-i*d*u)*A,e[2]=(a*v*s-x*l*s+x*r*c-i*v*c-a*r*u+i*l*u)*A,e[3]=(f*l*s-a*d*s-f*r*c+i*d*c+a*r*p-i*l*p)*A,e[4]=_*A,e[5]=(h*v*s-m*d*s+m*r*p-t*v*p-h*r*u+t*d*u)*A,e[6]=(m*l*s-o*v*s-m*r*c+t*v*c+o*r*u-t*l*u)*A,e[7]=(o*d*s-h*l*s+h*r*c-t*d*c-o*r*p+t*l*p)*A,e[8]=M*A,e[9]=(m*f*s-h*x*s-m*i*p+t*x*p+h*i*u-t*f*u)*A,e[10]=(o*x*s-m*a*s+m*i*c-t*x*c-o*i*u+t*a*u)*A,e[11]=(h*a*s-o*f*s-h*i*c+t*f*c+o*i*p-t*a*p)*A,e[12]=E*A,e[13]=(h*x*r-m*f*r+m*i*d-t*x*d-h*i*v+t*f*v)*A,e[14]=(m*a*r-o*x*r-m*i*l+t*x*l+o*i*v-t*a*v)*A,e[15]=(o*f*r-h*a*r+h*i*l-t*f*l-o*i*d+t*a*d)*A,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,l=e.z,c=s*o,h=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,h*a+i,h*l-r*o,0,c*l-r*a,h*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,h=o+o,f=a+a,d=s*c,p=s*h,m=s*f,x=o*h,v=o*f,u=a*f,g=l*c,_=l*h,M=l*f,E=i.x,b=i.y,A=i.z;return r[0]=(1-(x+u))*E,r[1]=(p+M)*E,r[2]=(m-_)*E,r[3]=0,r[4]=(p-M)*b,r[5]=(1-(d+u))*b,r[6]=(v+g)*b,r[7]=0,r[8]=(m+_)*A,r[9]=(v-g)*A,r[10]=(1-(d+x))*A,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;let s=$r.set(r[0],r[1],r[2]).length();const o=$r.set(r[4],r[5],r[6]).length(),a=$r.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Yn.copy(this);const c=1/s,h=1/o,f=1/a;return Yn.elements[0]*=c,Yn.elements[1]*=c,Yn.elements[2]*=c,Yn.elements[4]*=h,Yn.elements[5]*=h,Yn.elements[6]*=h,Yn.elements[8]*=f,Yn.elements[9]*=f,Yn.elements[10]*=f,t.setFromRotationMatrix(Yn),i.x=s,i.y=o,i.z=a,this}makePerspective(e,t,i,r,s,o,a=hi,l=!1){const c=this.elements,h=2*s/(t-e),f=2*s/(i-r),d=(t+e)/(t-e),p=(i+r)/(i-r);let m,x;if(l)m=s/(o-s),x=o*s/(o-s);else if(a===hi)m=-(o+s)/(o-s),x=-2*o*s/(o-s);else if(a===Ca)m=-o/(o-s),x=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=hi,l=!1){const c=this.elements,h=2/(t-e),f=2/(i-r),d=-(t+e)/(t-e),p=-(i+r)/(i-r);let m,x;if(l)m=1/(o-s),x=o/(o-s);else if(a===hi)m=-2/(o-s),x=-(o+s)/(o-s);else if(a===Ca)m=-1/(o-s),x=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=f,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const $r=new O,Yn=new yt,tv=new O(0,0,0),nv=new O(1,1,1),Wi=new O,Oo=new O,wn=new O,jf=new yt,Zf=new bo;class Vn{constructor(e=0,t=0,i=0,r=Vn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],h=r[9],f=r[2],d=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(st(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-st(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(st(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-st(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(st(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-st(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return jf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(jf,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Zf.setFromEuler(this),this.setFromQuaternion(Zf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Vn.DEFAULT_ORDER="XYZ";class qu{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let iv=0;const Kf=new O,jr=new bo,yi=new yt,ko=new O,Hs=new O,rv=new O,sv=new bo,Jf=new O(1,0,0),Qf=new O(0,1,0),eh=new O(0,0,1),th={type:"added"},ov={type:"removed"},Zr={type:"childadded",child:null},wl={type:"childremoved",child:null};class Xt extends Is{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:iv++}),this.uuid=Ds(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Xt.DEFAULT_UP.clone();const e=new O,t=new Vn,i=new bo,r=new O(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new yt},normalMatrix:{value:new $e}}),this.matrix=new yt,this.matrixWorld=new yt,this.matrixAutoUpdate=Xt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Xt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new qu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return jr.setFromAxisAngle(e,t),this.quaternion.multiply(jr),this}rotateOnWorldAxis(e,t){return jr.setFromAxisAngle(e,t),this.quaternion.premultiply(jr),this}rotateX(e){return this.rotateOnAxis(Jf,e)}rotateY(e){return this.rotateOnAxis(Qf,e)}rotateZ(e){return this.rotateOnAxis(eh,e)}translateOnAxis(e,t){return Kf.copy(e).applyQuaternion(this.quaternion),this.position.add(Kf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Jf,e)}translateY(e){return this.translateOnAxis(Qf,e)}translateZ(e){return this.translateOnAxis(eh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(yi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?ko.copy(e):ko.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),Hs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?yi.lookAt(Hs,ko,this.up):yi.lookAt(ko,Hs,this.up),this.quaternion.setFromRotationMatrix(yi),r&&(yi.extractRotation(r.matrixWorld),jr.setFromRotationMatrix(yi),this.quaternion.premultiply(jr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(th),Zr.child=e,this.dispatchEvent(Zr),Zr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ov),wl.child=e,this.dispatchEvent(wl),wl.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),yi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),yi.multiply(e.parent.matrixWorld)),e.applyMatrix4(yi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(th),Zr.child=e,this.dispatchEvent(Zr),Zr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hs,e,rv),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hs,sv,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const f=l[c];s(e.shapes,f)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),f=o(e.shapes),d=o(e.skeletons),p=o(e.animations),m=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),m.length>0&&(i.nodes=m)}return i.object=r,i;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}}Xt.DEFAULT_UP=new O(0,1,0);Xt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Xt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const $n=new O,Si=new O,Al=new O,bi=new O,Kr=new O,Jr=new O,nh=new O,Rl=new O,Cl=new O,Pl=new O,Il=new kt,Dl=new kt,Ll=new kt;class Kn{constructor(e=new O,t=new O,i=new O){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),$n.subVectors(e,t),r.cross($n);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){$n.subVectors(r,t),Si.subVectors(i,t),Al.subVectors(e,t);const o=$n.dot($n),a=$n.dot(Si),l=$n.dot(Al),c=Si.dot(Si),h=Si.dot(Al),f=o*c-a*a;if(f===0)return s.set(0,0,0),null;const d=1/f,p=(c*l-a*h)*d,m=(o*h-a*l)*d;return s.set(1-p-m,m,p)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,bi)===null?!1:bi.x>=0&&bi.y>=0&&bi.x+bi.y<=1}static getInterpolation(e,t,i,r,s,o,a,l){return this.getBarycoord(e,t,i,r,bi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,bi.x),l.addScaledVector(o,bi.y),l.addScaledVector(a,bi.z),l)}static getInterpolatedAttribute(e,t,i,r,s,o){return Il.setScalar(0),Dl.setScalar(0),Ll.setScalar(0),Il.fromBufferAttribute(e,t),Dl.fromBufferAttribute(e,i),Ll.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Il,s.x),o.addScaledVector(Dl,s.y),o.addScaledVector(Ll,s.z),o}static isFrontFacing(e,t,i,r){return $n.subVectors(i,t),Si.subVectors(e,t),$n.cross(Si).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return $n.subVectors(this.c,this.b),Si.subVectors(this.a,this.b),$n.cross(Si).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Kn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Kn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return Kn.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return Kn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Kn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let o,a;Kr.subVectors(r,i),Jr.subVectors(s,i),Rl.subVectors(e,i);const l=Kr.dot(Rl),c=Jr.dot(Rl);if(l<=0&&c<=0)return t.copy(i);Cl.subVectors(e,r);const h=Kr.dot(Cl),f=Jr.dot(Cl);if(h>=0&&f<=h)return t.copy(r);const d=l*f-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(i).addScaledVector(Kr,o);Pl.subVectors(e,s);const p=Kr.dot(Pl),m=Jr.dot(Pl);if(m>=0&&p<=m)return t.copy(s);const x=p*c-l*m;if(x<=0&&c>=0&&m<=0)return a=c/(c-m),t.copy(i).addScaledVector(Jr,a);const v=h*m-p*f;if(v<=0&&f-h>=0&&p-m>=0)return nh.subVectors(s,r),a=(f-h)/(f-h+(p-m)),t.copy(r).addScaledVector(nh,a);const u=1/(v+x+d);return o=x*u,a=d*u,t.copy(i).addScaledVector(Kr,o).addScaledVector(Jr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const ap={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Xi={h:0,s:0,l:0},Bo={h:0,s:0,l:0};function Ul(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Ke{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Mn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,dt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=dt.workingColorSpace){return this.r=e,this.g=t,this.b=i,dt.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=dt.workingColorSpace){if(e=Vu(e,1),t=st(t,0,1),i=st(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=Ul(o,s,e+1/3),this.g=Ul(o,s,e),this.b=Ul(o,s,e-1/3)}return dt.colorSpaceToWorking(this,r),this}setStyle(e,t=Mn){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Mn){const i=ap[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ni(e.r),this.g=Ni(e.g),this.b=Ni(e.b),this}copyLinearToSRGB(e){return this.r=gs(e.r),this.g=gs(e.g),this.b=gs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Mn){return dt.workingToColorSpace(fn.copy(this),e),Math.round(st(fn.r*255,0,255))*65536+Math.round(st(fn.g*255,0,255))*256+Math.round(st(fn.b*255,0,255))}getHexString(e=Mn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=dt.workingColorSpace){dt.workingToColorSpace(fn.copy(this),t);const i=fn.r,r=fn.g,s=fn.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case i:l=(r-s)/f+(r<s?6:0);break;case r:l=(s-i)/f+2;break;case s:l=(i-r)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=dt.workingColorSpace){return dt.workingToColorSpace(fn.copy(this),t),e.r=fn.r,e.g=fn.g,e.b=fn.b,e}getStyle(e=Mn){dt.workingToColorSpace(fn.copy(this),e);const t=fn.r,i=fn.g,r=fn.b;return e!==Mn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Xi),this.setHSL(Xi.h+e,Xi.s+t,Xi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Xi),e.getHSL(Bo);const i=io(Xi.h,Bo.h,t),r=io(Xi.s,Bo.s,t),s=io(Xi.l,Bo.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const fn=new Ke;Ke.NAMES=ap;let av=0;class Ls extends Is{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:av++}),this.uuid=Ds(),this.name="",this.type="Material",this.blending=ms,this.side=rr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=uc,this.blendDst=fc,this.blendEquation=Sr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ke(0,0,0),this.blendAlpha=0,this.depthFunc=bs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Hf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Vr,this.stencilZFail=Vr,this.stencilZPass=Vr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ms&&(i.blending=this.blending),this.side!==rr&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==uc&&(i.blendSrc=this.blendSrc),this.blendDst!==fc&&(i.blendDst=this.blendDst),this.blendEquation!==Sr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==bs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Hf&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Vr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Vr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Vr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(t){const s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class vn extends Ls{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vn,this.combine=Nu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Yt=new O,Ho=new et;let lv=0;class Hn{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:lv++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Gf,this.updateRanges=[],this.gpuType=fi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Ho.fromBufferAttribute(this,t),Ho.applyMatrix3(e),this.setXY(t,Ho.x,Ho.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Yt.fromBufferAttribute(this,t),Yt.applyMatrix3(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Yt.fromBufferAttribute(this,t),Yt.applyMatrix4(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Yt.fromBufferAttribute(this,t),Yt.applyNormalMatrix(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Yt.fromBufferAttribute(this,t),Yt.transformDirection(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=os(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=mn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=os(t,this.array)),t}setX(e,t){return this.normalized&&(t=mn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=os(t,this.array)),t}setY(e,t){return this.normalized&&(t=mn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=os(t,this.array)),t}setZ(e,t){return this.normalized&&(t=mn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=os(t,this.array)),t}setW(e,t){return this.normalized&&(t=mn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=mn(t,this.array),i=mn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=mn(t,this.array),i=mn(i,this.array),r=mn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=mn(t,this.array),i=mn(i,this.array),r=mn(r,this.array),s=mn(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Gf&&(e.usage=this.usage),e}}class lp extends Hn{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class cp extends Hn{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class Ct extends Hn{constructor(e,t,i){super(new Float32Array(e),t,i)}}let cv=0;const Fn=new yt,Nl=new Xt,Qr=new O,An=new an,Gs=new an,nn=new O;class cn extends Is{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:cv++}),this.uuid=Ds(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(sp(e)?cp:lp)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new $e().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Fn.makeRotationFromQuaternion(e),this.applyMatrix4(Fn),this}rotateX(e){return Fn.makeRotationX(e),this.applyMatrix4(Fn),this}rotateY(e){return Fn.makeRotationY(e),this.applyMatrix4(Fn),this}rotateZ(e){return Fn.makeRotationZ(e),this.applyMatrix4(Fn),this}translate(e,t,i){return Fn.makeTranslation(e,t,i),this.applyMatrix4(Fn),this}scale(e,t,i){return Fn.makeScale(e,t,i),this.applyMatrix4(Fn),this}lookAt(e){return Nl.lookAt(e),Nl.updateMatrix(),this.applyMatrix4(Nl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qr).negate(),this.translate(Qr.x,Qr.y,Qr.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ct(i,3))}else{const i=Math.min(e.length,t.count);for(let r=0;r<i;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new an);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];An.setFromBufferAttribute(s),this.morphTargetsRelative?(nn.addVectors(this.boundingBox.min,An.min),this.boundingBox.expandByPoint(nn),nn.addVectors(this.boundingBox.max,An.max),this.boundingBox.expandByPoint(nn)):(this.boundingBox.expandByPoint(An.min),this.boundingBox.expandByPoint(An.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Bi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){const i=this.boundingSphere.center;if(An.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const a=t[s];Gs.setFromBufferAttribute(a),this.morphTargetsRelative?(nn.addVectors(An.min,Gs.min),An.expandByPoint(nn),nn.addVectors(An.max,Gs.max),An.expandByPoint(nn)):(An.expandByPoint(Gs.min),An.expandByPoint(Gs.max))}An.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)nn.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(nn));if(t)for(let s=0,o=t.length;s<o;s++){const a=t[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)nn.fromBufferAttribute(a,c),l&&(Qr.fromBufferAttribute(e,c),nn.add(Qr)),r=Math.max(r,i.distanceToSquared(nn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Hn(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let T=0;T<i.count;T++)a[T]=new O,l[T]=new O;const c=new O,h=new O,f=new O,d=new et,p=new et,m=new et,x=new O,v=new O;function u(T,y,S){c.fromBufferAttribute(i,T),h.fromBufferAttribute(i,y),f.fromBufferAttribute(i,S),d.fromBufferAttribute(s,T),p.fromBufferAttribute(s,y),m.fromBufferAttribute(s,S),h.sub(c),f.sub(c),p.sub(d),m.sub(d);const C=1/(p.x*m.y-m.x*p.y);isFinite(C)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(f,-p.y).multiplyScalar(C),v.copy(f).multiplyScalar(p.x).addScaledVector(h,-m.x).multiplyScalar(C),a[T].add(x),a[y].add(x),a[S].add(x),l[T].add(v),l[y].add(v),l[S].add(v))}let g=this.groups;g.length===0&&(g=[{start:0,count:e.count}]);for(let T=0,y=g.length;T<y;++T){const S=g[T],C=S.start,L=S.count;for(let F=C,V=C+L;F<V;F+=3)u(e.getX(F+0),e.getX(F+1),e.getX(F+2))}const _=new O,M=new O,E=new O,b=new O;function A(T){E.fromBufferAttribute(r,T),b.copy(E);const y=a[T];_.copy(y),_.sub(E.multiplyScalar(E.dot(y))).normalize(),M.crossVectors(b,y);const C=M.dot(l[T])<0?-1:1;o.setXYZW(T,_.x,_.y,_.z,C)}for(let T=0,y=g.length;T<y;++T){const S=g[T],C=S.start,L=S.count;for(let F=C,V=C+L;F<V;F+=3)A(e.getX(F+0)),A(e.getX(F+1)),A(e.getX(F+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Hn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);const r=new O,s=new O,o=new O,a=new O,l=new O,c=new O,h=new O,f=new O;if(e)for(let d=0,p=e.count;d<p;d+=3){const m=e.getX(d+0),x=e.getX(d+1),v=e.getX(d+2);r.fromBufferAttribute(t,m),s.fromBufferAttribute(t,x),o.fromBufferAttribute(t,v),h.subVectors(o,s),f.subVectors(r,s),h.cross(f),a.fromBufferAttribute(i,m),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,v),a.add(h),l.add(h),c.add(h),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(v,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,s),f.subVectors(r,s),h.cross(f),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)nn.fromBufferAttribute(e,t),nn.normalize(),e.setXYZ(t,nn.x,nn.y,nn.z)}toNonIndexed(){function e(a,l){const c=a.array,h=a.itemSize,f=a.normalized,d=new c.constructor(l.length*h);let p=0,m=0;for(let x=0,v=l.length;x<v;x++){a.isInterleavedBufferAttribute?p=l[x]*a.data.stride+a.offset:p=l[x]*h;for(let u=0;u<h;u++)d[m++]=c[p++]}return new Hn(d,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new cn,i=this.index.array,r=this.attributes;for(const a in r){const l=r[a],c=e(l,i);t.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let h=0,f=c.length;h<f;h++){const d=c[h],p=e(d,i);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let f=0,d=c.length;f<d;f++){const p=c[f];h.push(p.toJSON(e.data))}h.length>0&&(r[l]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const c in r){const h=r[c];this.setAttribute(c,h.clone(t))}const s=e.morphAttributes;for(const c in s){const h=[],f=s[c];for(let d=0,p=f.length;d<p;d++)h.push(f[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,h=o.length;c<h;c++){const f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const ih=new yt,pr=new Xu,Go=new Bi,rh=new O,Vo=new O,Wo=new O,Xo=new O,zl=new O,qo=new O,sh=new O,Yo=new O;class jt extends Xt{constructor(e=new cn,t=new vn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){qo.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const h=a[l],f=s[l];h!==0&&(zl.fromBufferAttribute(f,e),o?qo.addScaledVector(zl,h):qo.addScaledVector(zl.sub(t),h))}t.add(qo)}return t}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Go.copy(i.boundingSphere),Go.applyMatrix4(s),pr.copy(e.ray).recast(e.near),!(Go.containsPoint(pr.origin)===!1&&(pr.intersectSphere(Go,rh)===null||pr.origin.distanceToSquared(rh)>(e.far-e.near)**2))&&(ih.copy(s).invert(),pr.copy(e.ray).applyMatrix4(ih),!(i.boundingBox!==null&&pr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,pr)))}_computeIntersections(e,t,i){let r;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,f=s.attributes.normal,d=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=d.length;m<x;m++){const v=d[m],u=o[v.materialIndex],g=Math.max(v.start,p.start),_=Math.min(a.count,Math.min(v.start+v.count,p.start+p.count));for(let M=g,E=_;M<E;M+=3){const b=a.getX(M),A=a.getX(M+1),T=a.getX(M+2);r=$o(this,u,e,i,c,h,f,b,A,T),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=v.materialIndex,t.push(r))}}else{const m=Math.max(0,p.start),x=Math.min(a.count,p.start+p.count);for(let v=m,u=x;v<u;v+=3){const g=a.getX(v),_=a.getX(v+1),M=a.getX(v+2);r=$o(this,o,e,i,c,h,f,g,_,M),r&&(r.faceIndex=Math.floor(v/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,x=d.length;m<x;m++){const v=d[m],u=o[v.materialIndex],g=Math.max(v.start,p.start),_=Math.min(l.count,Math.min(v.start+v.count,p.start+p.count));for(let M=g,E=_;M<E;M+=3){const b=M,A=M+1,T=M+2;r=$o(this,u,e,i,c,h,f,b,A,T),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=v.materialIndex,t.push(r))}}else{const m=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let v=m,u=x;v<u;v+=3){const g=v,_=v+1,M=v+2;r=$o(this,o,e,i,c,h,f,g,_,M),r&&(r.faceIndex=Math.floor(v/3),t.push(r))}}}}function uv(n,e,t,i,r,s,o,a){let l;if(e.side===Sn?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===rr,a),l===null)return null;Yo.copy(a),Yo.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(Yo);return c<t.near||c>t.far?null:{distance:c,point:Yo.clone(),object:n}}function $o(n,e,t,i,r,s,o,a,l,c){n.getVertexPosition(a,Vo),n.getVertexPosition(l,Wo),n.getVertexPosition(c,Xo);const h=uv(n,e,t,i,Vo,Wo,Xo,sh);if(h){const f=new O;Kn.getBarycoord(sh,Vo,Wo,Xo,f),r&&(h.uv=Kn.getInterpolatedAttribute(r,a,l,c,f,new et)),s&&(h.uv1=Kn.getInterpolatedAttribute(s,a,l,c,f,new et)),o&&(h.normal=Kn.getInterpolatedAttribute(o,a,l,c,f,new O),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const d={a,b:l,c,normal:new O,materialIndex:0};Kn.getNormal(Vo,Wo,Xo,d.normal),h.face=d,h.barycoord=f}return h}class gi extends cn{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],h=[],f=[];let d=0,p=0;m("z","y","x",-1,-1,i,t,e,o,s,0),m("z","y","x",1,-1,i,t,-e,o,s,1),m("x","z","y",1,1,e,i,t,r,o,2),m("x","z","y",1,-1,e,i,-t,r,o,3),m("x","y","z",1,-1,e,t,i,r,s,4),m("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new Ct(c,3)),this.setAttribute("normal",new Ct(h,3)),this.setAttribute("uv",new Ct(f,2));function m(x,v,u,g,_,M,E,b,A,T,y){const S=M/A,C=E/T,L=M/2,F=E/2,V=b/2,q=A+1,W=T+1;let J=0,X=0;const re=new O;for(let he=0;he<W;he++){const xe=he*C-F;for(let De=0;De<q;De++){const ot=De*S-L;re[x]=ot*g,re[v]=xe*_,re[u]=V,c.push(re.x,re.y,re.z),re[x]=0,re[v]=0,re[u]=b>0?1:-1,h.push(re.x,re.y,re.z),f.push(De/A),f.push(1-he/T),J+=1}}for(let he=0;he<T;he++)for(let xe=0;xe<A;xe++){const De=d+xe+q*he,ot=d+xe+q*(he+1),mt=d+(xe+1)+q*(he+1),it=d+(xe+1)+q*he;l.push(De,ot,it),l.push(ot,mt,it),X+=6}a.addGroup(p,X,y),p+=X,d+=J}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new gi(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function As(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function gn(n){const e={};for(let t=0;t<n.length;t++){const i=As(n[t]);for(const r in i)e[r]=i[r]}return e}function fv(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function up(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:dt.workingColorSpace}const hv={clone:As,merge:gn};var dv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,pv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ki extends Ls{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=dv,this.fragmentShader=pv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=As(e.uniforms),this.uniformsGroups=fv(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class fp extends Xt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new yt,this.projectionMatrix=new yt,this.projectionMatrixInverse=new yt,this.coordinateSystem=hi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const qi=new O,oh=new et,ah=new et;class On extends fp{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=fo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(no*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return fo*2*Math.atan(Math.tan(no*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){qi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(qi.x,qi.y).multiplyScalar(-e/qi.z),qi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(qi.x,qi.y).multiplyScalar(-e/qi.z)}getViewSize(e,t){return this.getViewBounds(e,oh,ah),t.subVectors(ah,oh)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(no*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const es=-90,ts=1;class mv extends Xt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new On(es,ts,e,t);r.layers=this.layers,this.add(r);const s=new On(es,ts,e,t);s.layers=this.layers,this.add(s);const o=new On(es,ts,e,t);o.layers=this.layers,this.add(o);const a=new On(es,ts,e,t);a.layers=this.layers,this.add(a);const l=new On(es,ts,e,t);l.layers=this.layers,this.add(l);const c=new On(es,ts,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,l]=t;for(const c of t)this.remove(c);if(e===hi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ca)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,c,h]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,o),e.setRenderTarget(i,2,r),e.render(t,a),e.setRenderTarget(i,3,r),e.render(t,l),e.setRenderTarget(i,4,r),e.render(t,c),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,r),e.render(t,h),e.setRenderTarget(f,d,p),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}}class hp extends dn{constructor(e=[],t=Es,i,r,s,o,a,l,c,h){super(e,t,i,r,s,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class gv extends sr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new hp(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new gi(5,5,5),s=new ki({name:"CubemapFromEquirect",uniforms:As(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Sn,blending:er});s.uniforms.tEquirect.value=t;const o=new jt(r,s),a=t.minFilter;return t.minFilter===Lr&&(t.minFilter=Qn),new mv(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}}class cs extends Xt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const vv={type:"move"};class Fl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new cs,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new cs,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new cs,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const x of e.hand.values()){const v=t.getJointPose(x,i),u=this._getHandJoint(c,x);v!==null&&(u.matrix.fromArray(v.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=v.radius),u.visible=v!==null}const h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=h.position.distanceTo(f.position),p=.02,m=.005;c.inputState.pinching&&d>p+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(vv)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new cs;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}class Yu{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ke(e),this.density=t}clone(){return new Yu(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class $u extends Xt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Vn,this.environmentIntensity=1,this.environmentRotation=new Vn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class dp extends dn{constructor(e=null,t=1,i=1,r,s,o,a,l,c=Un,h=Un,f,d){super(null,o,a,l,c,h,r,s,f,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class lh extends Hn{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const ns=new yt,ch=new yt,jo=[],uh=new an,xv=new yt,Vs=new jt,Ws=new Bi;class vi extends jt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new lh(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,xv)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new an),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ns),uh.copy(e.boundingBox).applyMatrix4(ns),this.boundingBox.union(uh)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Bi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ns),Ws.copy(e.boundingSphere).applyMatrix4(ns),this.boundingSphere.union(Ws)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=e*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(e,t){const i=this.matrixWorld,r=this.count;if(Vs.geometry=this.geometry,Vs.material=this.material,Vs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ws.copy(this.boundingSphere),Ws.applyMatrix4(i),e.ray.intersectsSphere(Ws)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,ns),ch.multiplyMatrices(i,ns),Vs.matrixWorld=ch,Vs.raycast(e,jo);for(let o=0,a=jo.length;o<a;o++){const l=jo[o];l.instanceId=s,l.object=this,t.push(l)}jo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new lh(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new dp(new Float32Array(r*this.count),r,this.count,Ja,fi));const s=this.morphTexture.source.data.data;let o=0;for(let c=0;c<i.length;c++)o+=i[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=r*e;s[l]=a,s.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Ol=new O,_v=new O,Mv=new $e;class $i{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=Ol.subVectors(i,t).cross(_v.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(Ol),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||Mv.getNormalMatrix(e),r=this.coplanarPoint(Ol).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const mr=new Bi,yv=new et(.5,.5),Zo=new O;class Qa{constructor(e=new $i,t=new $i,i=new $i,r=new $i,s=new $i,o=new $i){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=hi,i=!1){const r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],c=s[3],h=s[4],f=s[5],d=s[6],p=s[7],m=s[8],x=s[9],v=s[10],u=s[11],g=s[12],_=s[13],M=s[14],E=s[15];if(r[0].setComponents(c-o,p-h,u-m,E-g).normalize(),r[1].setComponents(c+o,p+h,u+m,E+g).normalize(),r[2].setComponents(c+a,p+f,u+x,E+_).normalize(),r[3].setComponents(c-a,p-f,u-x,E-_).normalize(),i)r[4].setComponents(l,d,v,M).normalize(),r[5].setComponents(c-l,p-d,u-v,E-M).normalize();else if(r[4].setComponents(c-l,p-d,u-v,E-M).normalize(),t===hi)r[5].setComponents(c+l,p+d,u+v,E+M).normalize();else if(t===Ca)r[5].setComponents(l,d,v,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),mr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),mr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(mr)}intersectsSprite(e){mr.center.set(0,0,0);const t=yv.distanceTo(e.center);return mr.radius=.7071067811865476+t,mr.applyMatrix4(e.matrixWorld),this.intersectsSphere(mr)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(Zo.x=r.normal.x>0?e.max.x:e.min.x,Zo.y=r.normal.y>0?e.max.y:e.min.y,Zo.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Zo)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class el extends dn{constructor(e,t,i,r,s,o,a,l,c){super(e,t,i,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ju extends dn{constructor(e,t,i=Or,r,s,o,a=Un,l=Un,c,h=co,f=1){if(h!==co&&h!==uo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:t,depth:f};super(d,r,s,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Wu(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class pp extends dn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Eo extends cn{constructor(e=1,t=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};const c=this;r=Math.floor(r),s=Math.floor(s);const h=[],f=[],d=[],p=[];let m=0;const x=[],v=i/2;let u=0;g(),o===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new Ct(f,3)),this.setAttribute("normal",new Ct(d,3)),this.setAttribute("uv",new Ct(p,2));function g(){const M=new O,E=new O;let b=0;const A=(t-e)/i;for(let T=0;T<=s;T++){const y=[],S=T/s,C=S*(t-e)+e;for(let L=0;L<=r;L++){const F=L/r,V=F*l+a,q=Math.sin(V),W=Math.cos(V);E.x=C*q,E.y=-S*i+v,E.z=C*W,f.push(E.x,E.y,E.z),M.set(q,A,W).normalize(),d.push(M.x,M.y,M.z),p.push(F,1-S),y.push(m++)}x.push(y)}for(let T=0;T<r;T++)for(let y=0;y<s;y++){const S=x[y][T],C=x[y+1][T],L=x[y+1][T+1],F=x[y][T+1];(e>0||y!==0)&&(h.push(S,C,F),b+=3),(t>0||y!==s-1)&&(h.push(C,L,F),b+=3)}c.addGroup(u,b,0),u+=b}function _(M){const E=m,b=new et,A=new O;let T=0;const y=M===!0?e:t,S=M===!0?1:-1;for(let L=1;L<=r;L++)f.push(0,v*S,0),d.push(0,S,0),p.push(.5,.5),m++;const C=m;for(let L=0;L<=r;L++){const V=L/r*l+a,q=Math.cos(V),W=Math.sin(V);A.x=y*W,A.y=v*S,A.z=y*q,f.push(A.x,A.y,A.z),d.push(0,S,0),b.x=q*.5+.5,b.y=W*.5*S+.5,p.push(b.x,b.y),m++}for(let L=0;L<r;L++){const F=E+L,V=C+L;M===!0?h.push(V,V+1,F):h.push(V+1,V,F),T+=3}c.addGroup(u,T,M===!0?1:2),u+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Eo(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class To extends cn{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};const s=[],o=[];a(r),c(i),h(),this.setAttribute("position",new Ct(s,3)),this.setAttribute("normal",new Ct(s.slice(),3)),this.setAttribute("uv",new Ct(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(g){const _=new O,M=new O,E=new O;for(let b=0;b<t.length;b+=3)p(t[b+0],_),p(t[b+1],M),p(t[b+2],E),l(_,M,E,g)}function l(g,_,M,E){const b=E+1,A=[];for(let T=0;T<=b;T++){A[T]=[];const y=g.clone().lerp(M,T/b),S=_.clone().lerp(M,T/b),C=b-T;for(let L=0;L<=C;L++)L===0&&T===b?A[T][L]=y:A[T][L]=y.clone().lerp(S,L/C)}for(let T=0;T<b;T++)for(let y=0;y<2*(b-T)-1;y++){const S=Math.floor(y/2);y%2===0?(d(A[T][S+1]),d(A[T+1][S]),d(A[T][S])):(d(A[T][S+1]),d(A[T+1][S+1]),d(A[T+1][S]))}}function c(g){const _=new O;for(let M=0;M<s.length;M+=3)_.x=s[M+0],_.y=s[M+1],_.z=s[M+2],_.normalize().multiplyScalar(g),s[M+0]=_.x,s[M+1]=_.y,s[M+2]=_.z}function h(){const g=new O;for(let _=0;_<s.length;_+=3){g.x=s[_+0],g.y=s[_+1],g.z=s[_+2];const M=v(g)/2/Math.PI+.5,E=u(g)/Math.PI+.5;o.push(M,1-E)}m(),f()}function f(){for(let g=0;g<o.length;g+=6){const _=o[g+0],M=o[g+2],E=o[g+4],b=Math.max(_,M,E),A=Math.min(_,M,E);b>.9&&A<.1&&(_<.2&&(o[g+0]+=1),M<.2&&(o[g+2]+=1),E<.2&&(o[g+4]+=1))}}function d(g){s.push(g.x,g.y,g.z)}function p(g,_){const M=g*3;_.x=e[M+0],_.y=e[M+1],_.z=e[M+2]}function m(){const g=new O,_=new O,M=new O,E=new O,b=new et,A=new et,T=new et;for(let y=0,S=0;y<s.length;y+=9,S+=6){g.set(s[y+0],s[y+1],s[y+2]),_.set(s[y+3],s[y+4],s[y+5]),M.set(s[y+6],s[y+7],s[y+8]),b.set(o[S+0],o[S+1]),A.set(o[S+2],o[S+3]),T.set(o[S+4],o[S+5]),E.copy(g).add(_).add(M).divideScalar(3);const C=v(E);x(b,S+0,g,C),x(A,S+2,_,C),x(T,S+4,M,C)}}function x(g,_,M,E){E<0&&g.x===1&&(o[_]=g.x-1),M.x===0&&M.z===0&&(o[_]=E/2/Math.PI+.5)}function v(g){return Math.atan2(g.z,-g.x)}function u(g){return Math.atan2(-g.y,Math.sqrt(g.x*g.x+g.z*g.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new To(e.vertices,e.indices,e.radius,e.details)}}class Zu extends To{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,r=1/i,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-i,0,-r,i,0,r,-i,0,r,i,-r,-i,0,-r,i,0,r,-i,0,r,i,0,-i,0,-r,i,0,-r,-i,0,r,i,0,r],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Zu(e.radius,e.detail)}}class Ku extends To{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Ku(e.radius,e.detail)}}class Ju extends To{constructor(e=1,t=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,r,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Ju(e.radius,e.detail)}}class Wn extends cn{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,o=t/2,a=Math.floor(i),l=Math.floor(r),c=a+1,h=l+1,f=e/a,d=t/l,p=[],m=[],x=[],v=[];for(let u=0;u<h;u++){const g=u*d-o;for(let _=0;_<c;_++){const M=_*f-s;m.push(M,-g,0),x.push(0,0,1),v.push(_/a),v.push(1-u/l)}}for(let u=0;u<l;u++)for(let g=0;g<a;g++){const _=g+c*u,M=g+c*(u+1),E=g+1+c*(u+1),b=g+1+c*u;p.push(_,M,b),p.push(M,E,b)}this.setIndex(p),this.setAttribute("position",new Ct(m,3)),this.setAttribute("normal",new Ct(x,3)),this.setAttribute("uv",new Ct(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Wn(e.width,e.height,e.widthSegments,e.heightSegments)}}class Us extends cn{constructor(e=.5,t=1,i=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:o},i=Math.max(3,i),r=Math.max(1,r);const a=[],l=[],c=[],h=[];let f=e;const d=(t-e)/r,p=new O,m=new et;for(let x=0;x<=r;x++){for(let v=0;v<=i;v++){const u=s+v/i*o;p.x=f*Math.cos(u),p.y=f*Math.sin(u),l.push(p.x,p.y,p.z),c.push(0,0,1),m.x=(p.x/t+1)/2,m.y=(p.y/t+1)/2,h.push(m.x,m.y)}f+=d}for(let x=0;x<r;x++){const v=x*(i+1);for(let u=0;u<i;u++){const g=u+v,_=g,M=g+i+1,E=g+i+2,b=g+1;a.push(_,M,b),a.push(M,E,b)}}this.setIndex(a),this.setAttribute("position",new Ct(l,3)),this.setAttribute("normal",new Ct(c,3)),this.setAttribute("uv",new Ct(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Us(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class tl extends cn{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let c=0;const h=[],f=new O,d=new O,p=[],m=[],x=[],v=[];for(let u=0;u<=i;u++){const g=[],_=u/i;let M=0;u===0&&o===0?M=.5/t:u===i&&l===Math.PI&&(M=-.5/t);for(let E=0;E<=t;E++){const b=E/t;f.x=-e*Math.cos(r+b*s)*Math.sin(o+_*a),f.y=e*Math.cos(o+_*a),f.z=e*Math.sin(r+b*s)*Math.sin(o+_*a),m.push(f.x,f.y,f.z),d.copy(f).normalize(),x.push(d.x,d.y,d.z),v.push(b+M,1-_),g.push(c++)}h.push(g)}for(let u=0;u<i;u++)for(let g=0;g<t;g++){const _=h[u][g+1],M=h[u][g],E=h[u+1][g],b=h[u+1][g+1];(u!==0||o>0)&&p.push(_,M,b),(u!==i-1||l<Math.PI)&&p.push(M,E,b)}this.setIndex(p),this.setAttribute("position",new Ct(m,3)),this.setAttribute("normal",new Ct(x,3)),this.setAttribute("uv",new Ct(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new tl(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class nl extends cn{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s},i=Math.floor(i),r=Math.floor(r);const o=[],a=[],l=[],c=[],h=new O,f=new O,d=new O;for(let p=0;p<=i;p++)for(let m=0;m<=r;m++){const x=m/r*s,v=p/i*Math.PI*2;f.x=(e+t*Math.cos(v))*Math.cos(x),f.y=(e+t*Math.cos(v))*Math.sin(x),f.z=t*Math.sin(v),a.push(f.x,f.y,f.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),d.subVectors(f,h).normalize(),l.push(d.x,d.y,d.z),c.push(m/r),c.push(p/i)}for(let p=1;p<=i;p++)for(let m=1;m<=r;m++){const x=(r+1)*p+m-1,v=(r+1)*(p-1)+m-1,u=(r+1)*(p-1)+m,g=(r+1)*p+m;o.push(x,v,g),o.push(v,u,g)}this.setIndex(o),this.setAttribute("position",new Ct(a,3)),this.setAttribute("normal",new Ct(l,3)),this.setAttribute("uv",new Ct(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new nl(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class mp extends Ls{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ke(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Gu,this.normalScale=new et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Qu extends Ls{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Gu,this.normalScale=new et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vn,this.combine=Nu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Sv extends Ls{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=xg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class bv extends Ls{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class gp extends Xt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ke(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Ev extends gp{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Xt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ke(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const kl=new yt,fh=new O,hh=new O;class Tv{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new et(512,512),this.mapType=pi,this.map=null,this.mapPass=null,this.matrix=new yt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Qa,this._frameExtents=new et(1,1),this._viewportCount=1,this._viewports=[new kt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;fh.setFromMatrixPosition(e.matrixWorld),t.position.copy(fh),hh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(hh),t.updateMatrixWorld(),kl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(kl,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(kl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class vp extends fp{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,o=i+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class wv extends Tv{constructor(){super(new vp(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Av extends gp{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Xt.DEFAULT_UP),this.updateMatrix(),this.target=new Xt,this.shadow=new wv}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Rv extends On{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}const dh=new yt;class Cv{constructor(e,t,i=0,r=1/0){this.ray=new Xu(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new qu,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return dh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(dh),this}intersectObject(e,t=!0,i=[]){return Kc(e,this,i,t),i.sort(ph),i}intersectObjects(e,t=!0,i=[]){for(let r=0,s=e.length;r<s;r++)Kc(e[r],this,i,t);return i.sort(ph),i}}function ph(n,e){return n.distance-e.distance}function Kc(n,e,t,i){let r=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(r=!1),r===!0&&i===!0){const s=n.children;for(let o=0,a=s.length;o<a;o++)Kc(s[o],e,t,!0)}}function mh(n,e,t,i){const r=Pv(i);switch(t){case tp:return n*e;case Ja:return n*e/r.components*r.byteLength;case ku:return n*e/r.components*r.byteLength;case ip:return n*e*2/r.components*r.byteLength;case Bu:return n*e*2/r.components*r.byteLength;case np:return n*e*3/r.components*r.byteLength;case ei:return n*e*4/r.components*r.byteLength;case Hu:return n*e*4/r.components*r.byteLength;case oa:case aa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case la:case ca:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ec:case wc:return Math.max(n,16)*Math.max(e,8)/4;case bc:case Tc:return Math.max(n,8)*Math.max(e,8)/2;case Ac:case Rc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Cc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Pc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ic:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Dc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Lc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Uc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Nc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case zc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Fc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Oc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case kc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Bc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Hc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Gc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Vc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Wc:case Xc:case qc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Yc:case $c:return Math.ceil(n/4)*Math.ceil(e/4)*8;case jc:case Zc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Pv(n){switch(n){case pi:case Kd:return{byteLength:1,components:1};case ao:case Jd:case So:return{byteLength:2,components:1};case Fu:case Ou:return{byteLength:2,components:4};case Or:case zu:case fi:return{byteLength:4,components:1};case Qd:case ep:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Uu}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Uu);function xp(){let n=null,e=!1,t=null,i=null;function r(s,o){t(s,o),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function Iv(n){const e=new WeakMap;function t(a,l){const c=a.array,h=a.usage,f=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,h),a.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,l,c){const h=l.array,f=l.updateRanges;if(n.bindBuffer(c,a),f.length===0)n.bufferSubData(c,0,h);else{f.sort((p,m)=>p.start-m.start);let d=0;for(let p=1;p<f.length;p++){const m=f[d],x=f[p];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++d,f[d]=x)}f.length=d+1;for(let p=0,m=f.length;p<m;p++){const x=f[p];n.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var Dv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Lv=`#ifdef USE_ALPHAHASH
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
#endif`,Uv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Nv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,zv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Fv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ov=`#ifdef USE_AOMAP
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
#endif`,kv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Bv=`#ifdef USE_BATCHING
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
#endif`,Hv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Gv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Vv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Wv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Xv=`#ifdef USE_IRIDESCENCE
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
#endif`,qv=`#ifdef USE_BUMPMAP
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
#endif`,Yv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,$v=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,jv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Zv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Kv=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Jv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Qv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,ex=`#if defined( USE_COLOR_ALPHA )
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
#endif`,tx=`#define PI 3.141592653589793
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
} // validated`,nx=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ix=`vec3 transformedNormal = objectNormal;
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
#endif`,rx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,sx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ox=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ax=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,lx="gl_FragColor = linearToOutputTexel( gl_FragColor );",cx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ux=`#ifdef USE_ENVMAP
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
#endif`,fx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,hx=`#ifdef USE_ENVMAP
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
#endif`,dx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,px=`#ifdef USE_ENVMAP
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
#endif`,mx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,gx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,vx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,xx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,_x=`#ifdef USE_GRADIENTMAP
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
}`,Mx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,yx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Sx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,bx=`uniform bool receiveShadow;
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
#endif`,Ex=`#ifdef USE_ENVMAP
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
#endif`,Tx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,wx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ax=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Rx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Cx=`PhysicalMaterial material;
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
#endif`,Px=`struct PhysicalMaterial {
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
}`,Ix=`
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
#endif`,Dx=`#if defined( RE_IndirectDiffuse )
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
#endif`,Lx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ux=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Nx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ox=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,kx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Bx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Hx=`#if defined( USE_POINTS_UV )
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
#endif`,Gx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Vx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Wx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Xx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,qx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yx=`#ifdef USE_MORPHTARGETS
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
#endif`,$x=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Zx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Kx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,e_=`#ifdef USE_NORMALMAP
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
#endif`,t_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,n_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,i_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,r_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,s_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,o_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,a_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,l_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,c_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,u_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,f_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,h_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,d_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,p_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,m_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,g_=`float getShadowMask() {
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
}`,v_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,x_=`#ifdef USE_SKINNING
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
#endif`,M_=`#ifdef USE_SKINNING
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
#endif`,y_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,S_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,b_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,E_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,T_=`#ifdef USE_TRANSMISSION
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
#endif`,w_=`#ifdef USE_TRANSMISSION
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
#endif`,A_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,R_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,C_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,P_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const I_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,D_=`uniform sampler2D t2D;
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
}`,U_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,N_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,z_=`uniform samplerCube tCube;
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
}`,O_=`#if DEPTH_PACKING == 3200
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
}`,k_=`#define DISTANCE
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
}`,H_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,G_=`uniform sampler2D tEquirect;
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
}`,W_=`uniform vec3 diffuse;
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
}`,X_=`#include <common>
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
}`,q_=`uniform vec3 diffuse;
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
}`,Y_=`#define LAMBERT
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
}`,$_=`#define LAMBERT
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
}`,j_=`#define MATCAP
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
}`,Z_=`#define MATCAP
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
}`,J_=`#define NORMAL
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
}`,Q_=`#define PHONG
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
}`,e1=`#define PHONG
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
}`,t1=`#define STANDARD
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
}`,n1=`#define STANDARD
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
}`,i1=`#define TOON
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
}`,r1=`#define TOON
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
}`,s1=`uniform float size;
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
}`,o1=`uniform vec3 diffuse;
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
}`,a1=`#include <common>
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
}`,l1=`uniform vec3 color;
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
}`,c1=`uniform float rotation;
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
}`,u1=`uniform vec3 diffuse;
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
}`,Ze={alphahash_fragment:Dv,alphahash_pars_fragment:Lv,alphamap_fragment:Uv,alphamap_pars_fragment:Nv,alphatest_fragment:zv,alphatest_pars_fragment:Fv,aomap_fragment:Ov,aomap_pars_fragment:kv,batching_pars_vertex:Bv,batching_vertex:Hv,begin_vertex:Gv,beginnormal_vertex:Vv,bsdfs:Wv,iridescence_fragment:Xv,bumpmap_pars_fragment:qv,clipping_planes_fragment:Yv,clipping_planes_pars_fragment:$v,clipping_planes_pars_vertex:jv,clipping_planes_vertex:Zv,color_fragment:Kv,color_pars_fragment:Jv,color_pars_vertex:Qv,color_vertex:ex,common:tx,cube_uv_reflection_fragment:nx,defaultnormal_vertex:ix,displacementmap_pars_vertex:rx,displacementmap_vertex:sx,emissivemap_fragment:ox,emissivemap_pars_fragment:ax,colorspace_fragment:lx,colorspace_pars_fragment:cx,envmap_fragment:ux,envmap_common_pars_fragment:fx,envmap_pars_fragment:hx,envmap_pars_vertex:dx,envmap_physical_pars_fragment:Ex,envmap_vertex:px,fog_vertex:mx,fog_pars_vertex:gx,fog_fragment:vx,fog_pars_fragment:xx,gradientmap_pars_fragment:_x,lightmap_pars_fragment:Mx,lights_lambert_fragment:yx,lights_lambert_pars_fragment:Sx,lights_pars_begin:bx,lights_toon_fragment:Tx,lights_toon_pars_fragment:wx,lights_phong_fragment:Ax,lights_phong_pars_fragment:Rx,lights_physical_fragment:Cx,lights_physical_pars_fragment:Px,lights_fragment_begin:Ix,lights_fragment_maps:Dx,lights_fragment_end:Lx,logdepthbuf_fragment:Ux,logdepthbuf_pars_fragment:Nx,logdepthbuf_pars_vertex:zx,logdepthbuf_vertex:Fx,map_fragment:Ox,map_pars_fragment:kx,map_particle_fragment:Bx,map_particle_pars_fragment:Hx,metalnessmap_fragment:Gx,metalnessmap_pars_fragment:Vx,morphinstance_vertex:Wx,morphcolor_vertex:Xx,morphnormal_vertex:qx,morphtarget_pars_vertex:Yx,morphtarget_vertex:$x,normal_fragment_begin:jx,normal_fragment_maps:Zx,normal_pars_fragment:Kx,normal_pars_vertex:Jx,normal_vertex:Qx,normalmap_pars_fragment:e_,clearcoat_normal_fragment_begin:t_,clearcoat_normal_fragment_maps:n_,clearcoat_pars_fragment:i_,iridescence_pars_fragment:r_,opaque_fragment:s_,packing:o_,premultiplied_alpha_fragment:a_,project_vertex:l_,dithering_fragment:c_,dithering_pars_fragment:u_,roughnessmap_fragment:f_,roughnessmap_pars_fragment:h_,shadowmap_pars_fragment:d_,shadowmap_pars_vertex:p_,shadowmap_vertex:m_,shadowmask_pars_fragment:g_,skinbase_vertex:v_,skinning_pars_vertex:x_,skinning_vertex:__,skinnormal_vertex:M_,specularmap_fragment:y_,specularmap_pars_fragment:S_,tonemapping_fragment:b_,tonemapping_pars_fragment:E_,transmission_fragment:T_,transmission_pars_fragment:w_,uv_pars_fragment:A_,uv_pars_vertex:R_,uv_vertex:C_,worldpos_vertex:P_,background_vert:I_,background_frag:D_,backgroundCube_vert:L_,backgroundCube_frag:U_,cube_vert:N_,cube_frag:z_,depth_vert:F_,depth_frag:O_,distanceRGBA_vert:k_,distanceRGBA_frag:B_,equirect_vert:H_,equirect_frag:G_,linedashed_vert:V_,linedashed_frag:W_,meshbasic_vert:X_,meshbasic_frag:q_,meshlambert_vert:Y_,meshlambert_frag:$_,meshmatcap_vert:j_,meshmatcap_frag:Z_,meshnormal_vert:K_,meshnormal_frag:J_,meshphong_vert:Q_,meshphong_frag:e1,meshphysical_vert:t1,meshphysical_frag:n1,meshtoon_vert:i1,meshtoon_frag:r1,points_vert:s1,points_frag:o1,shadow_vert:a1,shadow_frag:l1,sprite_vert:c1,sprite_frag:u1},pe={common:{diffuse:{value:new Ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $e}},envmap:{envMap:{value:null},envMapRotation:{value:new $e},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $e},normalScale:{value:new et(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ke(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0},uvTransform:{value:new $e}},sprite:{diffuse:{value:new Ke(16777215)},opacity:{value:1},center:{value:new et(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}}},li={basic:{uniforms:gn([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.fog]),vertexShader:Ze.meshbasic_vert,fragmentShader:Ze.meshbasic_frag},lambert:{uniforms:gn([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new Ke(0)}}]),vertexShader:Ze.meshlambert_vert,fragmentShader:Ze.meshlambert_frag},phong:{uniforms:gn([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new Ke(0)},specular:{value:new Ke(1118481)},shininess:{value:30}}]),vertexShader:Ze.meshphong_vert,fragmentShader:Ze.meshphong_frag},standard:{uniforms:gn([pe.common,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.roughnessmap,pe.metalnessmap,pe.fog,pe.lights,{emissive:{value:new Ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag},toon:{uniforms:gn([pe.common,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.gradientmap,pe.fog,pe.lights,{emissive:{value:new Ke(0)}}]),vertexShader:Ze.meshtoon_vert,fragmentShader:Ze.meshtoon_frag},matcap:{uniforms:gn([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,{matcap:{value:null}}]),vertexShader:Ze.meshmatcap_vert,fragmentShader:Ze.meshmatcap_frag},points:{uniforms:gn([pe.points,pe.fog]),vertexShader:Ze.points_vert,fragmentShader:Ze.points_frag},dashed:{uniforms:gn([pe.common,pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ze.linedashed_vert,fragmentShader:Ze.linedashed_frag},depth:{uniforms:gn([pe.common,pe.displacementmap]),vertexShader:Ze.depth_vert,fragmentShader:Ze.depth_frag},normal:{uniforms:gn([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,{opacity:{value:1}}]),vertexShader:Ze.meshnormal_vert,fragmentShader:Ze.meshnormal_frag},sprite:{uniforms:gn([pe.sprite,pe.fog]),vertexShader:Ze.sprite_vert,fragmentShader:Ze.sprite_frag},background:{uniforms:{uvTransform:{value:new $e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ze.background_vert,fragmentShader:Ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $e}},vertexShader:Ze.backgroundCube_vert,fragmentShader:Ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ze.cube_vert,fragmentShader:Ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ze.equirect_vert,fragmentShader:Ze.equirect_frag},distanceRGBA:{uniforms:gn([pe.common,pe.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ze.distanceRGBA_vert,fragmentShader:Ze.distanceRGBA_frag},shadow:{uniforms:gn([pe.lights,pe.fog,{color:{value:new Ke(0)},opacity:{value:1}}]),vertexShader:Ze.shadow_vert,fragmentShader:Ze.shadow_frag}};li.physical={uniforms:gn([li.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $e},clearcoatNormalScale:{value:new et(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $e},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $e},sheen:{value:0},sheenColor:{value:new Ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $e},transmissionSamplerSize:{value:new et},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $e},attenuationDistance:{value:0},attenuationColor:{value:new Ke(0)},specularColor:{value:new Ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $e},anisotropyVector:{value:new et},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $e}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag};const Ko={r:0,b:0,g:0},gr=new Vn,f1=new yt;function h1(n,e,t,i,r,s,o){const a=new Ke(0);let l=s===!0?0:1,c,h,f=null,d=0,p=null;function m(_){let M=_.isScene===!0?_.background:null;return M&&M.isTexture&&(M=(_.backgroundBlurriness>0?t:e).get(M)),M}function x(_){let M=!1;const E=m(_);E===null?u(a,l):E&&E.isColor&&(u(E,1),M=!0);const b=n.xr.getEnvironmentBlendMode();b==="additive"?i.buffers.color.setClear(0,0,0,1,o):b==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||M)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(_,M){const E=m(M);E&&(E.isCubeTexture||E.mapping===Ka)?(h===void 0&&(h=new jt(new gi(1,1,1),new ki({name:"BackgroundCubeMaterial",uniforms:As(li.backgroundCube.uniforms),vertexShader:li.backgroundCube.vertexShader,fragmentShader:li.backgroundCube.fragmentShader,side:Sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(b,A,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),gr.copy(M.backgroundRotation),gr.x*=-1,gr.y*=-1,gr.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(gr.y*=-1,gr.z*=-1),h.material.uniforms.envMap.value=E,h.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(f1.makeRotationFromEuler(gr)),h.material.toneMapped=dt.getTransfer(E.colorSpace)!==bt,(f!==E||d!==E.version||p!==n.toneMapping)&&(h.material.needsUpdate=!0,f=E,d=E.version,p=n.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):E&&E.isTexture&&(c===void 0&&(c=new jt(new Wn(2,2),new ki({name:"BackgroundMaterial",uniforms:As(li.background.uniforms),vertexShader:li.background.vertexShader,fragmentShader:li.background.fragmentShader,side:rr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=E,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=dt.getTransfer(E.colorSpace)!==bt,E.matrixAutoUpdate===!0&&E.updateMatrix(),c.material.uniforms.uvTransform.value.copy(E.matrix),(f!==E||d!==E.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,f=E,d=E.version,p=n.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function u(_,M){_.getRGB(Ko,up(n)),i.buffers.color.setClear(Ko.r,Ko.g,Ko.b,M,o)}function g(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,M=1){a.set(_),l=M,u(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,u(a,l)},render:x,addToRenderList:v,dispose:g}}function d1(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=d(null);let s=r,o=!1;function a(S,C,L,F,V){let q=!1;const W=f(F,L,C);s!==W&&(s=W,c(s.object)),q=p(S,F,L,V),q&&m(S,F,L,V),V!==null&&e.update(V,n.ELEMENT_ARRAY_BUFFER),(q||o)&&(o=!1,M(S,C,L,F),V!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function l(){return n.createVertexArray()}function c(S){return n.bindVertexArray(S)}function h(S){return n.deleteVertexArray(S)}function f(S,C,L){const F=L.wireframe===!0;let V=i[S.id];V===void 0&&(V={},i[S.id]=V);let q=V[C.id];q===void 0&&(q={},V[C.id]=q);let W=q[F];return W===void 0&&(W=d(l()),q[F]=W),W}function d(S){const C=[],L=[],F=[];for(let V=0;V<t;V++)C[V]=0,L[V]=0,F[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:L,attributeDivisors:F,object:S,attributes:{},index:null}}function p(S,C,L,F){const V=s.attributes,q=C.attributes;let W=0;const J=L.getAttributes();for(const X in J)if(J[X].location>=0){const he=V[X];let xe=q[X];if(xe===void 0&&(X==="instanceMatrix"&&S.instanceMatrix&&(xe=S.instanceMatrix),X==="instanceColor"&&S.instanceColor&&(xe=S.instanceColor)),he===void 0||he.attribute!==xe||xe&&he.data!==xe.data)return!0;W++}return s.attributesNum!==W||s.index!==F}function m(S,C,L,F){const V={},q=C.attributes;let W=0;const J=L.getAttributes();for(const X in J)if(J[X].location>=0){let he=q[X];he===void 0&&(X==="instanceMatrix"&&S.instanceMatrix&&(he=S.instanceMatrix),X==="instanceColor"&&S.instanceColor&&(he=S.instanceColor));const xe={};xe.attribute=he,he&&he.data&&(xe.data=he.data),V[X]=xe,W++}s.attributes=V,s.attributesNum=W,s.index=F}function x(){const S=s.newAttributes;for(let C=0,L=S.length;C<L;C++)S[C]=0}function v(S){u(S,0)}function u(S,C){const L=s.newAttributes,F=s.enabledAttributes,V=s.attributeDivisors;L[S]=1,F[S]===0&&(n.enableVertexAttribArray(S),F[S]=1),V[S]!==C&&(n.vertexAttribDivisor(S,C),V[S]=C)}function g(){const S=s.newAttributes,C=s.enabledAttributes;for(let L=0,F=C.length;L<F;L++)C[L]!==S[L]&&(n.disableVertexAttribArray(L),C[L]=0)}function _(S,C,L,F,V,q,W){W===!0?n.vertexAttribIPointer(S,C,L,V,q):n.vertexAttribPointer(S,C,L,F,V,q)}function M(S,C,L,F){x();const V=F.attributes,q=L.getAttributes(),W=C.defaultAttributeValues;for(const J in q){const X=q[J];if(X.location>=0){let re=V[J];if(re===void 0&&(J==="instanceMatrix"&&S.instanceMatrix&&(re=S.instanceMatrix),J==="instanceColor"&&S.instanceColor&&(re=S.instanceColor)),re!==void 0){const he=re.normalized,xe=re.itemSize,De=e.get(re);if(De===void 0)continue;const ot=De.buffer,mt=De.type,it=De.bytesPerElement,Q=mt===n.INT||mt===n.UNSIGNED_INT||re.gpuType===zu;if(re.isInterleavedBufferAttribute){const ne=re.data,Me=ne.stride,Oe=re.offset;if(ne.isInstancedInterleavedBuffer){for(let Ae=0;Ae<X.locationSize;Ae++)u(X.location+Ae,ne.meshPerAttribute);S.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let Ae=0;Ae<X.locationSize;Ae++)v(X.location+Ae);n.bindBuffer(n.ARRAY_BUFFER,ot);for(let Ae=0;Ae<X.locationSize;Ae++)_(X.location+Ae,xe/X.locationSize,mt,he,Me*it,(Oe+xe/X.locationSize*Ae)*it,Q)}else{if(re.isInstancedBufferAttribute){for(let ne=0;ne<X.locationSize;ne++)u(X.location+ne,re.meshPerAttribute);S.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let ne=0;ne<X.locationSize;ne++)v(X.location+ne);n.bindBuffer(n.ARRAY_BUFFER,ot);for(let ne=0;ne<X.locationSize;ne++)_(X.location+ne,xe/X.locationSize,mt,he,xe*it,xe/X.locationSize*ne*it,Q)}}else if(W!==void 0){const he=W[J];if(he!==void 0)switch(he.length){case 2:n.vertexAttrib2fv(X.location,he);break;case 3:n.vertexAttrib3fv(X.location,he);break;case 4:n.vertexAttrib4fv(X.location,he);break;default:n.vertexAttrib1fv(X.location,he)}}}}g()}function E(){T();for(const S in i){const C=i[S];for(const L in C){const F=C[L];for(const V in F)h(F[V].object),delete F[V];delete C[L]}delete i[S]}}function b(S){if(i[S.id]===void 0)return;const C=i[S.id];for(const L in C){const F=C[L];for(const V in F)h(F[V].object),delete F[V];delete C[L]}delete i[S.id]}function A(S){for(const C in i){const L=i[C];if(L[S.id]===void 0)continue;const F=L[S.id];for(const V in F)h(F[V].object),delete F[V];delete L[S.id]}}function T(){y(),o=!0,s!==r&&(s=r,c(s.object))}function y(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:T,resetDefaultState:y,dispose:E,releaseStatesOfGeometry:b,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:v,disableUnusedAttributes:g}}function p1(n,e,t){let i;function r(c){i=c}function s(c,h){n.drawArrays(i,c,h),t.update(h,i,1)}function o(c,h,f){f!==0&&(n.drawArraysInstanced(i,c,h,f),t.update(h,i,f))}function a(c,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,f);let p=0;for(let m=0;m<f;m++)p+=h[m];t.update(p,i,1)}function l(c,h,f,d){if(f===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<c.length;m++)o(c[m],h[m],d[m]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,h,0,d,0,f);let m=0;for(let x=0;x<f;x++)m+=h[x]*d[x];t.update(m,i,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function m1(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const A=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(A){return!(A!==ei&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){const T=A===So&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==pi&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==fi&&!T)}function l(A){if(A==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const f=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),v=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),u=n.getParameter(n.MAX_VERTEX_ATTRIBS),g=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),_=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=m>0,b=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:v,maxAttributes:u,maxVertexUniforms:g,maxVaryings:_,maxFragmentUniforms:M,vertexTextures:E,maxSamples:b}}function g1(n){const e=this;let t=null,i=0,r=!1,s=!1;const o=new $i,a=new $e,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){const p=f.length!==0||d||i!==0||r;return r=d,i=f.length,p},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,d){t=h(f,d,0)},this.setState=function(f,d,p){const m=f.clippingPlanes,x=f.clipIntersection,v=f.clipShadows,u=n.get(f);if(!r||m===null||m.length===0||s&&!v)s?h(null):c();else{const g=s?0:i,_=g*4;let M=u.clippingState||null;l.value=M,M=h(m,d,_,p);for(let E=0;E!==_;++E)M[E]=t[E];u.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=g}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(f,d,p,m){const x=f!==null?f.length:0;let v=null;if(x!==0){if(v=l.value,m!==!0||v===null){const u=p+x*4,g=d.matrixWorldInverse;a.getNormalMatrix(g),(v===null||v.length<u)&&(v=new Float32Array(u));for(let _=0,M=p;_!==x;++_,M+=4)o.copy(f[_]).applyMatrix4(g,a),o.normal.toArray(v,M),v[M+3]=o.constant}l.value=v,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,v}}function v1(n){let e=new WeakMap;function t(o,a){return a===_c?o.mapping=Es:a===Mc&&(o.mapping=Ts),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===_c||a===Mc)if(e.has(o)){const l=e.get(o).texture;return t(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new gv(l.height);return c.fromEquirectangularTexture(n,o),e.set(o,c),o.addEventListener("dispose",r),t(c.texture,o.mapping)}else return null}}return o}function r(o){const a=o.target;a.removeEventListener("dispose",r);const l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}const us=4,gh=[.125,.215,.35,.446,.526,.582],br=20,Bl=new vp,vh=new Ke;let Hl=null,Gl=0,Vl=0,Wl=!1;const Mr=(1+Math.sqrt(5))/2,is=1/Mr,xh=[new O(-Mr,is,0),new O(Mr,is,0),new O(-is,0,Mr),new O(is,0,Mr),new O(0,Mr,-is),new O(0,Mr,is),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)],x1=new O;class _h{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100,s={}){const{size:o=256,position:a=x1}=s;Hl=this._renderer.getRenderTarget(),Gl=this._renderer.getActiveCubeFace(),Vl=this._renderer.getActiveMipmapLevel(),Wl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,r,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Sh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=yh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Hl,Gl,Vl),this._renderer.xr.enabled=Wl,e.scissorTest=!1,Jo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Es||e.mapping===Ts?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Hl=this._renderer.getRenderTarget(),Gl=this._renderer.getActiveCubeFace(),Vl=this._renderer.getActiveMipmapLevel(),Wl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Qn,minFilter:Qn,generateMipmaps:!1,type:So,format:ei,colorSpace:ws,depthBuffer:!1},r=Mh(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Mh(e,t,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=_1(s)),this._blurMaterial=M1(s,e,t)}return r}_compileMaterial(e){const t=new jt(this._lodPlanes[0],e);this._renderer.compile(t,Bl)}_sceneToCubeUV(e,t,i,r,s){const l=new On(90,1,t,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,d=f.autoClear,p=f.toneMapping;f.getClearColor(vh),f.toneMapping=tr,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(r),f.clearDepth(),f.setRenderTarget(null));const x=new vn({name:"PMREM.Background",side:Sn,depthWrite:!1,depthTest:!1}),v=new jt(new gi,x);let u=!1;const g=e.background;g?g.isColor&&(x.color.copy(g),e.background=null,u=!0):(x.color.copy(vh),u=!0);for(let _=0;_<6;_++){const M=_%3;M===0?(l.up.set(0,c[_],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+h[_],s.y,s.z)):M===1?(l.up.set(0,0,c[_]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+h[_],s.z)):(l.up.set(0,c[_],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+h[_]));const E=this._cubeSize;Jo(r,M*E,_>2?E:0,E,E),f.setRenderTarget(r),u&&f.render(v,l),f.render(e,l)}v.geometry.dispose(),v.material.dispose(),f.toneMapping=p,f.autoClear=d,e.background=g}_textureToCubeUV(e,t){const i=this._renderer,r=e.mapping===Es||e.mapping===Ts;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Sh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=yh());const s=r?this._cubemapMaterial:this._equirectMaterial,o=new jt(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;const l=this._cubeSize;Jo(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,Bl)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=xh[(r-s-1)%xh.length];this._blur(e,s-1,s,o,a)}t.autoClear=i}_blur(e,t,i,r,s){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,r,"latitudinal",s),this._halfBlur(o,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,f=new jt(this._lodPlanes[r],c),d=c.uniforms,p=this._sizeLods[i]-1,m=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*br-1),x=s/m,v=isFinite(s)?1+Math.floor(h*x):br;v>br&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${v} samples when the maximum is set to ${br}`);const u=[];let g=0;for(let A=0;A<br;++A){const T=A/x,y=Math.exp(-T*T/2);u.push(y),A===0?g+=y:A<v&&(g+=2*y)}for(let A=0;A<u.length;A++)u[A]=u[A]/g;d.envMap.value=e.texture,d.samples.value=v,d.weights.value=u,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:_}=this;d.dTheta.value=m,d.mipInt.value=_-i;const M=this._sizeLods[r],E=3*M*(r>_-us?r-_+us:0),b=4*(this._cubeSize-M);Jo(t,E,b,3*M,2*M),l.setRenderTarget(t),l.render(f,Bl)}}function _1(n){const e=[],t=[],i=[];let r=n;const s=n-us+1+gh.length;for(let o=0;o<s;o++){const a=Math.pow(2,r);t.push(a);let l=1/a;o>n-us?l=gh[o-n+us-1]:o===0&&(l=0),i.push(l);const c=1/(a-2),h=-c,f=1+c,d=[h,h,f,h,f,f,h,h,f,f,h,f],p=6,m=6,x=3,v=2,u=1,g=new Float32Array(x*m*p),_=new Float32Array(v*m*p),M=new Float32Array(u*m*p);for(let b=0;b<p;b++){const A=b%3*2/3-1,T=b>2?0:-1,y=[A,T,0,A+2/3,T,0,A+2/3,T+1,0,A,T,0,A+2/3,T+1,0,A,T+1,0];g.set(y,x*m*b),_.set(d,v*m*b);const S=[b,b,b,b,b,b];M.set(S,u*m*b)}const E=new cn;E.setAttribute("position",new Hn(g,x)),E.setAttribute("uv",new Hn(_,v)),E.setAttribute("faceIndex",new Hn(M,u)),e.push(E),r>us&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Mh(n,e,t){const i=new sr(n,e,t);return i.texture.mapping=Ka,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Jo(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function M1(n,e,t){const i=new Float32Array(br),r=new O(0,1,0);return new ki({name:"SphericalGaussianBlur",defines:{n:br,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:ef(),fragmentShader:`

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
		`,blending:er,depthTest:!1,depthWrite:!1})}function yh(){return new ki({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ef(),fragmentShader:`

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
		`,blending:er,depthTest:!1,depthWrite:!1})}function Sh(){return new ki({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ef(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:er,depthTest:!1,depthWrite:!1})}function ef(){return`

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
	`}function y1(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){const l=a.mapping,c=l===_c||l===Mc,h=l===Es||l===Ts;if(c||h){let f=e.get(a);const d=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new _h(n)),f=c?t.fromEquirectangular(a,f):t.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),f.texture;if(f!==void 0)return f.texture;{const p=a.image;return c&&p&&p.height>0||h&&p&&r(p)?(t===null&&(t=new _h(n)),f=c?t.fromEquirectangular(a):t.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),a.addEventListener("dispose",s),f.texture):null}}}return a}function r(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function s(a){const l=a.target;l.removeEventListener("dispose",s);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function S1(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&ho("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function b1(n,e,t,i){const r={},s=new WeakMap;function o(f){const d=f.target;d.index!==null&&e.remove(d.index);for(const m in d.attributes)e.remove(d.attributes[m]);d.removeEventListener("dispose",o),delete r[d.id];const p=s.get(d);p&&(e.remove(p),s.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(f,d){return r[d.id]===!0||(d.addEventListener("dispose",o),r[d.id]=!0,t.memory.geometries++),d}function l(f){const d=f.attributes;for(const p in d)e.update(d[p],n.ARRAY_BUFFER)}function c(f){const d=[],p=f.index,m=f.attributes.position;let x=0;if(p!==null){const g=p.array;x=p.version;for(let _=0,M=g.length;_<M;_+=3){const E=g[_+0],b=g[_+1],A=g[_+2];d.push(E,b,b,A,A,E)}}else if(m!==void 0){const g=m.array;x=m.version;for(let _=0,M=g.length/3-1;_<M;_+=3){const E=_+0,b=_+1,A=_+2;d.push(E,b,b,A,A,E)}}else return;const v=new(sp(d)?cp:lp)(d,1);v.version=x;const u=s.get(f);u&&e.remove(u),s.set(f,v)}function h(f){const d=s.get(f);if(d){const p=f.index;p!==null&&d.version<p.version&&c(f)}else c(f);return s.get(f)}return{get:a,update:l,getWireframeAttribute:h}}function E1(n,e,t){let i;function r(d){i=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function l(d,p){n.drawElements(i,p,s,d*o),t.update(p,i,1)}function c(d,p,m){m!==0&&(n.drawElementsInstanced(i,p,s,d*o,m),t.update(p,i,m))}function h(d,p,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,s,d,0,m);let v=0;for(let u=0;u<m;u++)v+=p[u];t.update(v,i,1)}function f(d,p,m,x){if(m===0)return;const v=e.get("WEBGL_multi_draw");if(v===null)for(let u=0;u<d.length;u++)c(d[u]/o,p[u],x[u]);else{v.multiDrawElementsInstancedWEBGL(i,p,0,s,d,0,x,0,m);let u=0;for(let g=0;g<m;g++)u+=p[g]*x[g];t.update(u,i,1)}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function T1(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function w1(n,e,t){const i=new WeakMap,r=new kt;function s(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0;let d=i.get(a);if(d===void 0||d.count!==f){let S=function(){T.dispose(),i.delete(a),a.removeEventListener("dispose",S)};var p=S;d!==void 0&&d.texture.dispose();const m=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,u=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],_=a.morphAttributes.color||[];let M=0;m===!0&&(M=1),x===!0&&(M=2),v===!0&&(M=3);let E=a.attributes.position.count*M,b=1;E>e.maxTextureSize&&(b=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);const A=new Float32Array(E*b*4*f),T=new op(A,E,b,f);T.type=fi,T.needsUpdate=!0;const y=M*4;for(let C=0;C<f;C++){const L=u[C],F=g[C],V=_[C],q=E*b*4*C;for(let W=0;W<L.count;W++){const J=W*y;m===!0&&(r.fromBufferAttribute(L,W),A[q+J+0]=r.x,A[q+J+1]=r.y,A[q+J+2]=r.z,A[q+J+3]=0),x===!0&&(r.fromBufferAttribute(F,W),A[q+J+4]=r.x,A[q+J+5]=r.y,A[q+J+6]=r.z,A[q+J+7]=0),v===!0&&(r.fromBufferAttribute(V,W),A[q+J+8]=r.x,A[q+J+9]=r.y,A[q+J+10]=r.z,A[q+J+11]=V.itemSize===4?r.w:1)}}d={count:f,texture:T,size:new et(E,b)},i.set(a,d),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let m=0;for(let v=0;v<c.length;v++)m+=c[v];const x=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(n,"morphTargetBaseInfluence",x),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:s}}function A1(n,e,t,i){let r=new WeakMap;function s(l){const c=i.render.frame,h=l.geometry,f=e.get(l,h);if(r.get(f)!==c&&(e.update(f),r.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;r.get(d)!==c&&(d.update(),r.set(d,c))}return f}function o(){r=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:o}}const _p=new dn,bh=new ju(1,1),Mp=new op,yp=new Qg,Sp=new hp,Eh=[],Th=[],wh=new Float32Array(16),Ah=new Float32Array(9),Rh=new Float32Array(4);function Ns(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=Eh[r];if(s===void 0&&(s=new Float32Array(r),Eh[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function Qt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function en(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function il(n,e){let t=Th[e];t===void 0&&(t=new Int32Array(e),Th[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function R1(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function C1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;n.uniform2fv(this.addr,e),en(t,e)}}function P1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Qt(t,e))return;n.uniform3fv(this.addr,e),en(t,e)}}function I1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;n.uniform4fv(this.addr,e),en(t,e)}}function D1(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Qt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),en(t,e)}else{if(Qt(t,i))return;Rh.set(i),n.uniformMatrix2fv(this.addr,!1,Rh),en(t,i)}}function L1(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Qt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),en(t,e)}else{if(Qt(t,i))return;Ah.set(i),n.uniformMatrix3fv(this.addr,!1,Ah),en(t,i)}}function U1(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Qt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),en(t,e)}else{if(Qt(t,i))return;wh.set(i),n.uniformMatrix4fv(this.addr,!1,wh),en(t,i)}}function N1(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function z1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;n.uniform2iv(this.addr,e),en(t,e)}}function F1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Qt(t,e))return;n.uniform3iv(this.addr,e),en(t,e)}}function O1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;n.uniform4iv(this.addr,e),en(t,e)}}function k1(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function B1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;n.uniform2uiv(this.addr,e),en(t,e)}}function H1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Qt(t,e))return;n.uniform3uiv(this.addr,e),en(t,e)}}function G1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;n.uniform4uiv(this.addr,e),en(t,e)}}function V1(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(bh.compareFunction=rp,s=bh):s=_p,t.setTexture2D(e||s,r)}function W1(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||yp,r)}function X1(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||Sp,r)}function q1(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||Mp,r)}function Y1(n){switch(n){case 5126:return R1;case 35664:return C1;case 35665:return P1;case 35666:return I1;case 35674:return D1;case 35675:return L1;case 35676:return U1;case 5124:case 35670:return N1;case 35667:case 35671:return z1;case 35668:case 35672:return F1;case 35669:case 35673:return O1;case 5125:return k1;case 36294:return B1;case 36295:return H1;case 36296:return G1;case 35678:case 36198:case 36298:case 36306:case 35682:return V1;case 35679:case 36299:case 36307:return W1;case 35680:case 36300:case 36308:case 36293:return X1;case 36289:case 36303:case 36311:case 36292:return q1}}function $1(n,e){n.uniform1fv(this.addr,e)}function j1(n,e){const t=Ns(e,this.size,2);n.uniform2fv(this.addr,t)}function Z1(n,e){const t=Ns(e,this.size,3);n.uniform3fv(this.addr,t)}function K1(n,e){const t=Ns(e,this.size,4);n.uniform4fv(this.addr,t)}function J1(n,e){const t=Ns(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Q1(n,e){const t=Ns(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function eM(n,e){const t=Ns(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function tM(n,e){n.uniform1iv(this.addr,e)}function nM(n,e){n.uniform2iv(this.addr,e)}function iM(n,e){n.uniform3iv(this.addr,e)}function rM(n,e){n.uniform4iv(this.addr,e)}function sM(n,e){n.uniform1uiv(this.addr,e)}function oM(n,e){n.uniform2uiv(this.addr,e)}function aM(n,e){n.uniform3uiv(this.addr,e)}function lM(n,e){n.uniform4uiv(this.addr,e)}function cM(n,e,t){const i=this.cache,r=e.length,s=il(t,r);Qt(i,s)||(n.uniform1iv(this.addr,s),en(i,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||_p,s[o])}function uM(n,e,t){const i=this.cache,r=e.length,s=il(t,r);Qt(i,s)||(n.uniform1iv(this.addr,s),en(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||yp,s[o])}function fM(n,e,t){const i=this.cache,r=e.length,s=il(t,r);Qt(i,s)||(n.uniform1iv(this.addr,s),en(i,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||Sp,s[o])}function hM(n,e,t){const i=this.cache,r=e.length,s=il(t,r);Qt(i,s)||(n.uniform1iv(this.addr,s),en(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||Mp,s[o])}function dM(n){switch(n){case 5126:return $1;case 35664:return j1;case 35665:return Z1;case 35666:return K1;case 35674:return J1;case 35675:return Q1;case 35676:return eM;case 5124:case 35670:return tM;case 35667:case 35671:return nM;case 35668:case 35672:return iM;case 35669:case 35673:return rM;case 5125:return sM;case 36294:return oM;case 36295:return aM;case 36296:return lM;case 35678:case 36198:case 36298:case 36306:case 35682:return cM;case 35679:case 36299:case 36307:return uM;case 35680:case 36300:case 36308:case 36293:return fM;case 36289:case 36303:case 36311:case 36292:return hM}}class pM{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Y1(t.type)}}class mM{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=dM(t.type)}}class gM{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,t[a.id],i)}}}const Xl=/(\w+)(\])?(\[|\.)?/g;function Ch(n,e){n.seq.push(e),n.map[e.id]=e}function vM(n,e,t){const i=n.name,r=i.length;for(Xl.lastIndex=0;;){const s=Xl.exec(i),o=Xl.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){Ch(t,c===void 0?new pM(a,n,e):new mM(a,n,e));break}else{let f=t.map[a];f===void 0&&(f=new gM(a),Ch(t,f)),t=f}}}class ua{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);vM(s,o,this)}}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){const a=t[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in t&&i.push(o)}return i}}function Ph(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const xM=37297;let _M=0;function MM(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}const Ih=new $e;function yM(n){dt._getMatrix(Ih,dt.workingColorSpace,n);const e=`mat3( ${Ih.elements.map(t=>t.toFixed(4))} )`;switch(dt.getTransfer(n)){case Ra:return[e,"LinearTransferOETF"];case bt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Dh(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+MM(n.getShaderSource(e),a)}else return s}function SM(n,e){const t=yM(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function bM(n,e){let t;switch(e){case ug:t="Linear";break;case fg:t="Reinhard";break;case hg:t="Cineon";break;case dg:t="ACESFilmic";break;case mg:t="AgX";break;case gg:t="Neutral";break;case pg:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Qo=new O;function EM(){dt.getLuminanceCoefficients(Qo);const n=Qo.x.toFixed(4),e=Qo.y.toFixed(4),t=Qo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function TM(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ks).join(`
`)}function wM(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function AM(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),o=s.name;let a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Ks(n){return n!==""}function Lh(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Uh(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const RM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Jc(n){return n.replace(RM,PM)}const CM=new Map;function PM(n,e){let t=Ze[e];if(t===void 0){const i=CM.get(e);if(i!==void 0)t=Ze[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Jc(t)}const IM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Nh(n){return n.replace(IM,DM)}function DM(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function zh(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function LM(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Za?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===V0?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Ei&&(e="SHADOWMAP_TYPE_VSM"),e}function UM(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Es:case Ts:e="ENVMAP_TYPE_CUBE";break;case Ka:e="ENVMAP_TYPE_CUBE_UV";break}return e}function NM(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Ts&&(e="ENVMAP_MODE_REFRACTION"),e}function zM(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Nu:e="ENVMAP_BLENDING_MULTIPLY";break;case lg:e="ENVMAP_BLENDING_MIX";break;case cg:e="ENVMAP_BLENDING_ADD";break}return e}function FM(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function OM(n,e,t,i){const r=n.getContext(),s=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=LM(t),c=UM(t),h=NM(t),f=zM(t),d=FM(t),p=TM(t),m=wM(s),x=r.createProgram();let v,u,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Ks).join(`
`),v.length>0&&(v+=`
`),u=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Ks).join(`
`),u.length>0&&(u+=`
`)):(v=[zh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ks).join(`
`),u=[zh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==tr?"#define TONE_MAPPING":"",t.toneMapping!==tr?Ze.tonemapping_pars_fragment:"",t.toneMapping!==tr?bM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ze.colorspace_pars_fragment,SM("linearToOutputTexel",t.outputColorSpace),EM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ks).join(`
`)),o=Jc(o),o=Lh(o,t),o=Uh(o,t),a=Jc(a),a=Lh(a,t),a=Uh(a,t),o=Nh(o),a=Nh(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,u=["#define varying in",t.glslVersion===Vf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Vf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);const _=g+v+o,M=g+u+a,E=Ph(r,r.VERTEX_SHADER,_),b=Ph(r,r.FRAGMENT_SHADER,M);r.attachShader(x,E),r.attachShader(x,b),t.index0AttributeName!==void 0?r.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function A(C){if(n.debug.checkShaderErrors){const L=r.getProgramInfoLog(x)||"",F=r.getShaderInfoLog(E)||"",V=r.getShaderInfoLog(b)||"",q=L.trim(),W=F.trim(),J=V.trim();let X=!0,re=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(X=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,x,E,b);else{const he=Dh(r,E,"vertex"),xe=Dh(r,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+q+`
`+he+`
`+xe)}else q!==""?console.warn("THREE.WebGLProgram: Program Info Log:",q):(W===""||J==="")&&(re=!1);re&&(C.diagnostics={runnable:X,programLog:q,vertexShader:{log:W,prefix:v},fragmentShader:{log:J,prefix:u}})}r.deleteShader(E),r.deleteShader(b),T=new ua(r,x),y=AM(r,x)}let T;this.getUniforms=function(){return T===void 0&&A(this),T};let y;this.getAttributes=function(){return y===void 0&&A(this),y};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=r.getProgramParameter(x,xM)),S},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=_M++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=E,this.fragmentShader=b,this}let kM=0;class BM{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new HM(e),t.set(e,i)),i}}class HM{constructor(e){this.id=kM++,this.code=e,this.usedTimes=0}}function GM(n,e,t,i,r,s,o){const a=new qu,l=new BM,c=new Set,h=[],f=r.logarithmicDepthBuffer,d=r.vertexTextures;let p=r.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(y){return c.add(y),y===0?"uv":`uv${y}`}function v(y,S,C,L,F){const V=L.fog,q=F.geometry,W=y.isMeshStandardMaterial?L.environment:null,J=(y.isMeshStandardMaterial?t:e).get(y.envMap||W),X=J&&J.mapping===Ka?J.image.height:null,re=m[y.type];y.precision!==null&&(p=r.getMaxPrecision(y.precision),p!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",p,"instead."));const he=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,xe=he!==void 0?he.length:0;let De=0;q.morphAttributes.position!==void 0&&(De=1),q.morphAttributes.normal!==void 0&&(De=2),q.morphAttributes.color!==void 0&&(De=3);let ot,mt,it,Q;if(re){const vt=li[re];ot=vt.vertexShader,mt=vt.fragmentShader}else ot=y.vertexShader,mt=y.fragmentShader,l.update(y),it=l.getVertexShaderID(y),Q=l.getFragmentShaderID(y);const ne=n.getRenderTarget(),Me=n.state.buffers.depth.getReversed(),Oe=F.isInstancedMesh===!0,Ae=F.isBatchedMesh===!0,tt=!!y.map,Kt=!!y.matcap,U=!!J,Et=!!y.aoMap,qe=!!y.lightMap,Be=!!y.bumpMap,Te=!!y.normalMap,It=!!y.displacementMap,we=!!y.emissiveMap,je=!!y.metalnessMap,tn=!!y.roughnessMap,Ht=y.anisotropy>0,D=y.clearcoat>0,w=y.dispersion>0,G=y.iridescence>0,K=y.sheen>0,ie=y.transmission>0,Z=Ht&&!!y.anisotropyMap,Ie=D&&!!y.clearcoatMap,ue=D&&!!y.clearcoatNormalMap,Re=D&&!!y.clearcoatRoughnessMap,Ce=G&&!!y.iridescenceMap,ae=G&&!!y.iridescenceThicknessMap,ve=K&&!!y.sheenColorMap,ke=K&&!!y.sheenRoughnessMap,Pe=!!y.specularMap,me=!!y.specularColorMap,Ye=!!y.specularIntensityMap,z=ie&&!!y.transmissionMap,le=ie&&!!y.thicknessMap,de=!!y.gradientMap,Se=!!y.alphaMap,se=y.alphaTest>0,ee=!!y.alphaHash,Ee=!!y.extensions;let We=tr;y.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(We=n.toneMapping);const At={shaderID:re,shaderType:y.type,shaderName:y.name,vertexShader:ot,fragmentShader:mt,defines:y.defines,customVertexShaderID:it,customFragmentShaderID:Q,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:p,batching:Ae,batchingColor:Ae&&F._colorsTexture!==null,instancing:Oe,instancingColor:Oe&&F.instanceColor!==null,instancingMorph:Oe&&F.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ne===null?n.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:ws,alphaToCoverage:!!y.alphaToCoverage,map:tt,matcap:Kt,envMap:U,envMapMode:U&&J.mapping,envMapCubeUVHeight:X,aoMap:Et,lightMap:qe,bumpMap:Be,normalMap:Te,displacementMap:d&&It,emissiveMap:we,normalMapObjectSpace:Te&&y.normalMapType===Mg,normalMapTangentSpace:Te&&y.normalMapType===Gu,metalnessMap:je,roughnessMap:tn,anisotropy:Ht,anisotropyMap:Z,clearcoat:D,clearcoatMap:Ie,clearcoatNormalMap:ue,clearcoatRoughnessMap:Re,dispersion:w,iridescence:G,iridescenceMap:Ce,iridescenceThicknessMap:ae,sheen:K,sheenColorMap:ve,sheenRoughnessMap:ke,specularMap:Pe,specularColorMap:me,specularIntensityMap:Ye,transmission:ie,transmissionMap:z,thicknessMap:le,gradientMap:de,opaque:y.transparent===!1&&y.blending===ms&&y.alphaToCoverage===!1,alphaMap:Se,alphaTest:se,alphaHash:ee,combine:y.combine,mapUv:tt&&x(y.map.channel),aoMapUv:Et&&x(y.aoMap.channel),lightMapUv:qe&&x(y.lightMap.channel),bumpMapUv:Be&&x(y.bumpMap.channel),normalMapUv:Te&&x(y.normalMap.channel),displacementMapUv:It&&x(y.displacementMap.channel),emissiveMapUv:we&&x(y.emissiveMap.channel),metalnessMapUv:je&&x(y.metalnessMap.channel),roughnessMapUv:tn&&x(y.roughnessMap.channel),anisotropyMapUv:Z&&x(y.anisotropyMap.channel),clearcoatMapUv:Ie&&x(y.clearcoatMap.channel),clearcoatNormalMapUv:ue&&x(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Re&&x(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Ce&&x(y.iridescenceMap.channel),iridescenceThicknessMapUv:ae&&x(y.iridescenceThicknessMap.channel),sheenColorMapUv:ve&&x(y.sheenColorMap.channel),sheenRoughnessMapUv:ke&&x(y.sheenRoughnessMap.channel),specularMapUv:Pe&&x(y.specularMap.channel),specularColorMapUv:me&&x(y.specularColorMap.channel),specularIntensityMapUv:Ye&&x(y.specularIntensityMap.channel),transmissionMapUv:z&&x(y.transmissionMap.channel),thicknessMapUv:le&&x(y.thicknessMap.channel),alphaMapUv:Se&&x(y.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(Te||Ht),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!q.attributes.uv&&(tt||Se),fog:!!V,useFog:y.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:y.flatShading===!0&&y.wireframe===!1,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Me,skinning:F.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:xe,morphTextureStride:De,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:We,decodeVideoTexture:tt&&y.map.isVideoTexture===!0&&dt.getTransfer(y.map.colorSpace)===bt,decodeVideoTextureEmissive:we&&y.emissiveMap.isVideoTexture===!0&&dt.getTransfer(y.emissiveMap.colorSpace)===bt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===ui,flipSided:y.side===Sn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Ee&&y.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ee&&y.extensions.multiDraw===!0||Ae)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return At.vertexUv1s=c.has(1),At.vertexUv2s=c.has(2),At.vertexUv3s=c.has(3),c.clear(),At}function u(y){const S=[];if(y.shaderID?S.push(y.shaderID):(S.push(y.customVertexShaderID),S.push(y.customFragmentShaderID)),y.defines!==void 0)for(const C in y.defines)S.push(C),S.push(y.defines[C]);return y.isRawShaderMaterial===!1&&(g(S,y),_(S,y),S.push(n.outputColorSpace)),S.push(y.customProgramCacheKey),S.join()}function g(y,S){y.push(S.precision),y.push(S.outputColorSpace),y.push(S.envMapMode),y.push(S.envMapCubeUVHeight),y.push(S.mapUv),y.push(S.alphaMapUv),y.push(S.lightMapUv),y.push(S.aoMapUv),y.push(S.bumpMapUv),y.push(S.normalMapUv),y.push(S.displacementMapUv),y.push(S.emissiveMapUv),y.push(S.metalnessMapUv),y.push(S.roughnessMapUv),y.push(S.anisotropyMapUv),y.push(S.clearcoatMapUv),y.push(S.clearcoatNormalMapUv),y.push(S.clearcoatRoughnessMapUv),y.push(S.iridescenceMapUv),y.push(S.iridescenceThicknessMapUv),y.push(S.sheenColorMapUv),y.push(S.sheenRoughnessMapUv),y.push(S.specularMapUv),y.push(S.specularColorMapUv),y.push(S.specularIntensityMapUv),y.push(S.transmissionMapUv),y.push(S.thicknessMapUv),y.push(S.combine),y.push(S.fogExp2),y.push(S.sizeAttenuation),y.push(S.morphTargetsCount),y.push(S.morphAttributeCount),y.push(S.numDirLights),y.push(S.numPointLights),y.push(S.numSpotLights),y.push(S.numSpotLightMaps),y.push(S.numHemiLights),y.push(S.numRectAreaLights),y.push(S.numDirLightShadows),y.push(S.numPointLightShadows),y.push(S.numSpotLightShadows),y.push(S.numSpotLightShadowsWithMaps),y.push(S.numLightProbes),y.push(S.shadowMapType),y.push(S.toneMapping),y.push(S.numClippingPlanes),y.push(S.numClipIntersection),y.push(S.depthPacking)}function _(y,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),S.gradientMap&&a.enable(22),y.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),y.push(a.mask)}function M(y){const S=m[y.type];let C;if(S){const L=li[S];C=hv.clone(L.uniforms)}else C=y.uniforms;return C}function E(y,S){let C;for(let L=0,F=h.length;L<F;L++){const V=h[L];if(V.cacheKey===S){C=V,++C.usedTimes;break}}return C===void 0&&(C=new OM(n,S,y,s),h.push(C)),C}function b(y){if(--y.usedTimes===0){const S=h.indexOf(y);h[S]=h[h.length-1],h.pop(),y.destroy()}}function A(y){l.remove(y)}function T(){l.dispose()}return{getParameters:v,getProgramCacheKey:u,getUniforms:M,acquireProgram:E,releaseProgram:b,releaseShaderCache:A,programs:h,dispose:T}}function VM(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,l){n.get(o)[a]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function WM(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Fh(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Oh(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(f,d,p,m,x,v){let u=n[e];return u===void 0?(u={id:f.id,object:f,geometry:d,material:p,groupOrder:m,renderOrder:f.renderOrder,z:x,group:v},n[e]=u):(u.id=f.id,u.object=f,u.geometry=d,u.material=p,u.groupOrder=m,u.renderOrder=f.renderOrder,u.z=x,u.group=v),e++,u}function a(f,d,p,m,x,v){const u=o(f,d,p,m,x,v);p.transmission>0?i.push(u):p.transparent===!0?r.push(u):t.push(u)}function l(f,d,p,m,x,v){const u=o(f,d,p,m,x,v);p.transmission>0?i.unshift(u):p.transparent===!0?r.unshift(u):t.unshift(u)}function c(f,d){t.length>1&&t.sort(f||WM),i.length>1&&i.sort(d||Fh),r.length>1&&r.sort(d||Fh)}function h(){for(let f=e,d=n.length;f<d;f++){const p=n[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:a,unshift:l,finish:h,sort:c}}function XM(){let n=new WeakMap;function e(i,r){const s=n.get(i);let o;return s===void 0?(o=new Oh,n.set(i,[o])):r>=s.length?(o=new Oh,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function qM(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new O,color:new Ke};break;case"SpotLight":t={position:new O,direction:new O,color:new Ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new Ke,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new Ke,groundColor:new Ke};break;case"RectAreaLight":t={color:new Ke,position:new O,halfWidth:new O,halfHeight:new O};break}return n[e.id]=t,t}}}function YM(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let $M=0;function jM(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function ZM(n){const e=new qM,t=YM(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new O);const r=new O,s=new yt,o=new yt;function a(c){let h=0,f=0,d=0;for(let y=0;y<9;y++)i.probe[y].set(0,0,0);let p=0,m=0,x=0,v=0,u=0,g=0,_=0,M=0,E=0,b=0,A=0;c.sort(jM);for(let y=0,S=c.length;y<S;y++){const C=c[y],L=C.color,F=C.intensity,V=C.distance,q=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=L.r*F,f+=L.g*F,d+=L.b*F;else if(C.isLightProbe){for(let W=0;W<9;W++)i.probe[W].addScaledVector(C.sh.coefficients[W],F);A++}else if(C.isDirectionalLight){const W=e.get(C);if(W.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const J=C.shadow,X=t.get(C);X.shadowIntensity=J.intensity,X.shadowBias=J.bias,X.shadowNormalBias=J.normalBias,X.shadowRadius=J.radius,X.shadowMapSize=J.mapSize,i.directionalShadow[p]=X,i.directionalShadowMap[p]=q,i.directionalShadowMatrix[p]=C.shadow.matrix,g++}i.directional[p]=W,p++}else if(C.isSpotLight){const W=e.get(C);W.position.setFromMatrixPosition(C.matrixWorld),W.color.copy(L).multiplyScalar(F),W.distance=V,W.coneCos=Math.cos(C.angle),W.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),W.decay=C.decay,i.spot[x]=W;const J=C.shadow;if(C.map&&(i.spotLightMap[E]=C.map,E++,J.updateMatrices(C),C.castShadow&&b++),i.spotLightMatrix[x]=J.matrix,C.castShadow){const X=t.get(C);X.shadowIntensity=J.intensity,X.shadowBias=J.bias,X.shadowNormalBias=J.normalBias,X.shadowRadius=J.radius,X.shadowMapSize=J.mapSize,i.spotShadow[x]=X,i.spotShadowMap[x]=q,M++}x++}else if(C.isRectAreaLight){const W=e.get(C);W.color.copy(L).multiplyScalar(F),W.halfWidth.set(C.width*.5,0,0),W.halfHeight.set(0,C.height*.5,0),i.rectArea[v]=W,v++}else if(C.isPointLight){const W=e.get(C);if(W.color.copy(C.color).multiplyScalar(C.intensity),W.distance=C.distance,W.decay=C.decay,C.castShadow){const J=C.shadow,X=t.get(C);X.shadowIntensity=J.intensity,X.shadowBias=J.bias,X.shadowNormalBias=J.normalBias,X.shadowRadius=J.radius,X.shadowMapSize=J.mapSize,X.shadowCameraNear=J.camera.near,X.shadowCameraFar=J.camera.far,i.pointShadow[m]=X,i.pointShadowMap[m]=q,i.pointShadowMatrix[m]=C.shadow.matrix,_++}i.point[m]=W,m++}else if(C.isHemisphereLight){const W=e.get(C);W.skyColor.copy(C.color).multiplyScalar(F),W.groundColor.copy(C.groundColor).multiplyScalar(F),i.hemi[u]=W,u++}}v>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=pe.LTC_FLOAT_1,i.rectAreaLTC2=pe.LTC_FLOAT_2):(i.rectAreaLTC1=pe.LTC_HALF_1,i.rectAreaLTC2=pe.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=d;const T=i.hash;(T.directionalLength!==p||T.pointLength!==m||T.spotLength!==x||T.rectAreaLength!==v||T.hemiLength!==u||T.numDirectionalShadows!==g||T.numPointShadows!==_||T.numSpotShadows!==M||T.numSpotMaps!==E||T.numLightProbes!==A)&&(i.directional.length=p,i.spot.length=x,i.rectArea.length=v,i.point.length=m,i.hemi.length=u,i.directionalShadow.length=g,i.directionalShadowMap.length=g,i.pointShadow.length=_,i.pointShadowMap.length=_,i.spotShadow.length=M,i.spotShadowMap.length=M,i.directionalShadowMatrix.length=g,i.pointShadowMatrix.length=_,i.spotLightMatrix.length=M+E-b,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=b,i.numLightProbes=A,T.directionalLength=p,T.pointLength=m,T.spotLength=x,T.rectAreaLength=v,T.hemiLength=u,T.numDirectionalShadows=g,T.numPointShadows=_,T.numSpotShadows=M,T.numSpotMaps=E,T.numLightProbes=A,i.version=$M++)}function l(c,h){let f=0,d=0,p=0,m=0,x=0;const v=h.matrixWorldInverse;for(let u=0,g=c.length;u<g;u++){const _=c[u];if(_.isDirectionalLight){const M=i.directional[f];M.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),M.direction.sub(r),M.direction.transformDirection(v),f++}else if(_.isSpotLight){const M=i.spot[p];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(v),M.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),M.direction.sub(r),M.direction.transformDirection(v),p++}else if(_.isRectAreaLight){const M=i.rectArea[m];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(v),o.identity(),s.copy(_.matrixWorld),s.premultiply(v),o.extractRotation(s),M.halfWidth.set(_.width*.5,0,0),M.halfHeight.set(0,_.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),m++}else if(_.isPointLight){const M=i.point[d];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(v),d++}else if(_.isHemisphereLight){const M=i.hemi[x];M.direction.setFromMatrixPosition(_.matrixWorld),M.direction.transformDirection(v),x++}}}return{setup:a,setupView:l,state:i}}function kh(n){const e=new ZM(n),t=[],i=[];function r(h){c.camera=h,t.length=0,i.length=0}function s(h){t.push(h)}function o(h){i.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}const c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function KM(n){let e=new WeakMap;function t(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new kh(n),e.set(r,[a])):s>=o.length?(a=new kh(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}const JM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,QM=`uniform sampler2D shadow_pass;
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
}`;function ey(n,e,t){let i=new Qa;const r=new et,s=new et,o=new kt,a=new Sv({depthPacking:_g}),l=new bv,c={},h=t.maxTextureSize,f={[rr]:Sn,[Sn]:rr,[ui]:ui},d=new ki({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new et},radius:{value:4}},vertexShader:JM,fragmentShader:QM}),p=d.clone();p.defines.HORIZONTAL_PASS=1;const m=new cn;m.setAttribute("position",new Hn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new jt(m,d),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Za;let u=this.type;this.render=function(b,A,T){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||b.length===0)return;const y=n.getRenderTarget(),S=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),L=n.state;L.setBlending(er),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);const F=u!==Ei&&this.type===Ei,V=u===Ei&&this.type!==Ei;for(let q=0,W=b.length;q<W;q++){const J=b[q],X=J.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;r.copy(X.mapSize);const re=X.getFrameExtents();if(r.multiply(re),s.copy(X.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/re.x),r.x=s.x*re.x,X.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/re.y),r.y=s.y*re.y,X.mapSize.y=s.y)),X.map===null||F===!0||V===!0){const xe=this.type!==Ei?{minFilter:Un,magFilter:Un}:{};X.map!==null&&X.map.dispose(),X.map=new sr(r.x,r.y,xe),X.map.texture.name=J.name+".shadowMap",X.camera.updateProjectionMatrix()}n.setRenderTarget(X.map),n.clear();const he=X.getViewportCount();for(let xe=0;xe<he;xe++){const De=X.getViewport(xe);o.set(s.x*De.x,s.y*De.y,s.x*De.z,s.y*De.w),L.viewport(o),X.updateMatrices(J,xe),i=X.getFrustum(),M(A,T,X.camera,J,this.type)}X.isPointLightShadow!==!0&&this.type===Ei&&g(X,T),X.needsUpdate=!1}u=this.type,v.needsUpdate=!1,n.setRenderTarget(y,S,C)};function g(b,A){const T=e.update(x);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,p.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new sr(r.x,r.y)),d.uniforms.shadow_pass.value=b.map.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,n.setRenderTarget(b.mapPass),n.clear(),n.renderBufferDirect(A,null,T,d,x,null),p.uniforms.shadow_pass.value=b.mapPass.texture,p.uniforms.resolution.value=b.mapSize,p.uniforms.radius.value=b.radius,n.setRenderTarget(b.map),n.clear(),n.renderBufferDirect(A,null,T,p,x,null)}function _(b,A,T,y){let S=null;const C=T.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(C!==void 0)S=C;else if(S=T.isPointLight===!0?l:a,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){const L=S.uuid,F=A.uuid;let V=c[L];V===void 0&&(V={},c[L]=V);let q=V[F];q===void 0&&(q=S.clone(),V[F]=q,A.addEventListener("dispose",E)),S=q}if(S.visible=A.visible,S.wireframe=A.wireframe,y===Ei?S.side=A.shadowSide!==null?A.shadowSide:A.side:S.side=A.shadowSide!==null?A.shadowSide:f[A.side],S.alphaMap=A.alphaMap,S.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,S.map=A.map,S.clipShadows=A.clipShadows,S.clippingPlanes=A.clippingPlanes,S.clipIntersection=A.clipIntersection,S.displacementMap=A.displacementMap,S.displacementScale=A.displacementScale,S.displacementBias=A.displacementBias,S.wireframeLinewidth=A.wireframeLinewidth,S.linewidth=A.linewidth,T.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const L=n.properties.get(S);L.light=T}return S}function M(b,A,T,y,S){if(b.visible===!1)return;if(b.layers.test(A.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&S===Ei)&&(!b.frustumCulled||i.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,b.matrixWorld);const F=e.update(b),V=b.material;if(Array.isArray(V)){const q=F.groups;for(let W=0,J=q.length;W<J;W++){const X=q[W],re=V[X.materialIndex];if(re&&re.visible){const he=_(b,re,y,S);b.onBeforeShadow(n,b,A,T,F,he,X),n.renderBufferDirect(T,null,F,he,b,X),b.onAfterShadow(n,b,A,T,F,he,X)}}}else if(V.visible){const q=_(b,V,y,S);b.onBeforeShadow(n,b,A,T,F,q,null),n.renderBufferDirect(T,null,F,q,b,null),b.onAfterShadow(n,b,A,T,F,q,null)}}const L=b.children;for(let F=0,V=L.length;F<V;F++)M(L[F],A,T,y,S)}function E(b){b.target.removeEventListener("dispose",E);for(const T in c){const y=c[T],S=b.target.uuid;S in y&&(y[S].dispose(),delete y[S])}}}const ty={[hc]:dc,[pc]:vc,[mc]:xc,[bs]:gc,[dc]:hc,[vc]:pc,[xc]:mc,[gc]:bs};function ny(n,e){function t(){let z=!1;const le=new kt;let de=null;const Se=new kt(0,0,0,0);return{setMask:function(se){de!==se&&!z&&(n.colorMask(se,se,se,se),de=se)},setLocked:function(se){z=se},setClear:function(se,ee,Ee,We,At){At===!0&&(se*=We,ee*=We,Ee*=We),le.set(se,ee,Ee,We),Se.equals(le)===!1&&(n.clearColor(se,ee,Ee,We),Se.copy(le))},reset:function(){z=!1,de=null,Se.set(-1,0,0,0)}}}function i(){let z=!1,le=!1,de=null,Se=null,se=null;return{setReversed:function(ee){if(le!==ee){const Ee=e.get("EXT_clip_control");ee?Ee.clipControlEXT(Ee.LOWER_LEFT_EXT,Ee.ZERO_TO_ONE_EXT):Ee.clipControlEXT(Ee.LOWER_LEFT_EXT,Ee.NEGATIVE_ONE_TO_ONE_EXT),le=ee;const We=se;se=null,this.setClear(We)}},getReversed:function(){return le},setTest:function(ee){ee?ne(n.DEPTH_TEST):Me(n.DEPTH_TEST)},setMask:function(ee){de!==ee&&!z&&(n.depthMask(ee),de=ee)},setFunc:function(ee){if(le&&(ee=ty[ee]),Se!==ee){switch(ee){case hc:n.depthFunc(n.NEVER);break;case dc:n.depthFunc(n.ALWAYS);break;case pc:n.depthFunc(n.LESS);break;case bs:n.depthFunc(n.LEQUAL);break;case mc:n.depthFunc(n.EQUAL);break;case gc:n.depthFunc(n.GEQUAL);break;case vc:n.depthFunc(n.GREATER);break;case xc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Se=ee}},setLocked:function(ee){z=ee},setClear:function(ee){se!==ee&&(le&&(ee=1-ee),n.clearDepth(ee),se=ee)},reset:function(){z=!1,de=null,Se=null,se=null,le=!1}}}function r(){let z=!1,le=null,de=null,Se=null,se=null,ee=null,Ee=null,We=null,At=null;return{setTest:function(vt){z||(vt?ne(n.STENCIL_TEST):Me(n.STENCIL_TEST))},setMask:function(vt){le!==vt&&!z&&(n.stencilMask(vt),le=vt)},setFunc:function(vt,xi,ri){(de!==vt||Se!==xi||se!==ri)&&(n.stencilFunc(vt,xi,ri),de=vt,Se=xi,se=ri)},setOp:function(vt,xi,ri){(ee!==vt||Ee!==xi||We!==ri)&&(n.stencilOp(vt,xi,ri),ee=vt,Ee=xi,We=ri)},setLocked:function(vt){z=vt},setClear:function(vt){At!==vt&&(n.clearStencil(vt),At=vt)},reset:function(){z=!1,le=null,de=null,Se=null,se=null,ee=null,Ee=null,We=null,At=null}}}const s=new t,o=new i,a=new r,l=new WeakMap,c=new WeakMap;let h={},f={},d=new WeakMap,p=[],m=null,x=!1,v=null,u=null,g=null,_=null,M=null,E=null,b=null,A=new Ke(0,0,0),T=0,y=!1,S=null,C=null,L=null,F=null,V=null;const q=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let W=!1,J=0;const X=n.getParameter(n.VERSION);X.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(X)[1]),W=J>=1):X.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),W=J>=2);let re=null,he={};const xe=n.getParameter(n.SCISSOR_BOX),De=n.getParameter(n.VIEWPORT),ot=new kt().fromArray(xe),mt=new kt().fromArray(De);function it(z,le,de,Se){const se=new Uint8Array(4),ee=n.createTexture();n.bindTexture(z,ee),n.texParameteri(z,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(z,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ee=0;Ee<de;Ee++)z===n.TEXTURE_3D||z===n.TEXTURE_2D_ARRAY?n.texImage3D(le,0,n.RGBA,1,1,Se,0,n.RGBA,n.UNSIGNED_BYTE,se):n.texImage2D(le+Ee,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,se);return ee}const Q={};Q[n.TEXTURE_2D]=it(n.TEXTURE_2D,n.TEXTURE_2D,1),Q[n.TEXTURE_CUBE_MAP]=it(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Q[n.TEXTURE_2D_ARRAY]=it(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Q[n.TEXTURE_3D]=it(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ne(n.DEPTH_TEST),o.setFunc(bs),Be(!1),Te(Ff),ne(n.CULL_FACE),Et(er);function ne(z){h[z]!==!0&&(n.enable(z),h[z]=!0)}function Me(z){h[z]!==!1&&(n.disable(z),h[z]=!1)}function Oe(z,le){return f[z]!==le?(n.bindFramebuffer(z,le),f[z]=le,z===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=le),z===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=le),!0):!1}function Ae(z,le){let de=p,Se=!1;if(z){de=d.get(le),de===void 0&&(de=[],d.set(le,de));const se=z.textures;if(de.length!==se.length||de[0]!==n.COLOR_ATTACHMENT0){for(let ee=0,Ee=se.length;ee<Ee;ee++)de[ee]=n.COLOR_ATTACHMENT0+ee;de.length=se.length,Se=!0}}else de[0]!==n.BACK&&(de[0]=n.BACK,Se=!0);Se&&n.drawBuffers(de)}function tt(z){return m!==z?(n.useProgram(z),m=z,!0):!1}const Kt={[Sr]:n.FUNC_ADD,[X0]:n.FUNC_SUBTRACT,[q0]:n.FUNC_REVERSE_SUBTRACT};Kt[Y0]=n.MIN,Kt[$0]=n.MAX;const U={[j0]:n.ZERO,[Z0]:n.ONE,[K0]:n.SRC_COLOR,[uc]:n.SRC_ALPHA,[ig]:n.SRC_ALPHA_SATURATE,[tg]:n.DST_COLOR,[Q0]:n.DST_ALPHA,[J0]:n.ONE_MINUS_SRC_COLOR,[fc]:n.ONE_MINUS_SRC_ALPHA,[ng]:n.ONE_MINUS_DST_COLOR,[eg]:n.ONE_MINUS_DST_ALPHA,[rg]:n.CONSTANT_COLOR,[sg]:n.ONE_MINUS_CONSTANT_COLOR,[og]:n.CONSTANT_ALPHA,[ag]:n.ONE_MINUS_CONSTANT_ALPHA};function Et(z,le,de,Se,se,ee,Ee,We,At,vt){if(z===er){x===!0&&(Me(n.BLEND),x=!1);return}if(x===!1&&(ne(n.BLEND),x=!0),z!==W0){if(z!==v||vt!==y){if((u!==Sr||M!==Sr)&&(n.blendEquation(n.FUNC_ADD),u=Sr,M=Sr),vt)switch(z){case ms:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Of:n.blendFunc(n.ONE,n.ONE);break;case kf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Bf:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case ms:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Of:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case kf:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Bf:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}g=null,_=null,E=null,b=null,A.set(0,0,0),T=0,v=z,y=vt}return}se=se||le,ee=ee||de,Ee=Ee||Se,(le!==u||se!==M)&&(n.blendEquationSeparate(Kt[le],Kt[se]),u=le,M=se),(de!==g||Se!==_||ee!==E||Ee!==b)&&(n.blendFuncSeparate(U[de],U[Se],U[ee],U[Ee]),g=de,_=Se,E=ee,b=Ee),(We.equals(A)===!1||At!==T)&&(n.blendColor(We.r,We.g,We.b,At),A.copy(We),T=At),v=z,y=!1}function qe(z,le){z.side===ui?Me(n.CULL_FACE):ne(n.CULL_FACE);let de=z.side===Sn;le&&(de=!de),Be(de),z.blending===ms&&z.transparent===!1?Et(er):Et(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),s.setMask(z.colorWrite);const Se=z.stencilWrite;a.setTest(Se),Se&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),we(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?ne(n.SAMPLE_ALPHA_TO_COVERAGE):Me(n.SAMPLE_ALPHA_TO_COVERAGE)}function Be(z){S!==z&&(z?n.frontFace(n.CW):n.frontFace(n.CCW),S=z)}function Te(z){z!==B0?(ne(n.CULL_FACE),z!==C&&(z===Ff?n.cullFace(n.BACK):z===H0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Me(n.CULL_FACE),C=z}function It(z){z!==L&&(W&&n.lineWidth(z),L=z)}function we(z,le,de){z?(ne(n.POLYGON_OFFSET_FILL),(F!==le||V!==de)&&(n.polygonOffset(le,de),F=le,V=de)):Me(n.POLYGON_OFFSET_FILL)}function je(z){z?ne(n.SCISSOR_TEST):Me(n.SCISSOR_TEST)}function tn(z){z===void 0&&(z=n.TEXTURE0+q-1),re!==z&&(n.activeTexture(z),re=z)}function Ht(z,le,de){de===void 0&&(re===null?de=n.TEXTURE0+q-1:de=re);let Se=he[de];Se===void 0&&(Se={type:void 0,texture:void 0},he[de]=Se),(Se.type!==z||Se.texture!==le)&&(re!==de&&(n.activeTexture(de),re=de),n.bindTexture(z,le||Q[z]),Se.type=z,Se.texture=le)}function D(){const z=he[re];z!==void 0&&z.type!==void 0&&(n.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function w(){try{n.compressedTexImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function G(){try{n.compressedTexImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function K(){try{n.texSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ie(){try{n.texSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Z(){try{n.compressedTexSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ie(){try{n.compressedTexSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ue(){try{n.texStorage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Re(){try{n.texStorage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ce(){try{n.texImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ae(){try{n.texImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ve(z){ot.equals(z)===!1&&(n.scissor(z.x,z.y,z.z,z.w),ot.copy(z))}function ke(z){mt.equals(z)===!1&&(n.viewport(z.x,z.y,z.z,z.w),mt.copy(z))}function Pe(z,le){let de=c.get(le);de===void 0&&(de=new WeakMap,c.set(le,de));let Se=de.get(z);Se===void 0&&(Se=n.getUniformBlockIndex(le,z.name),de.set(z,Se))}function me(z,le){const Se=c.get(le).get(z);l.get(le)!==Se&&(n.uniformBlockBinding(le,Se,z.__bindingPointIndex),l.set(le,Se))}function Ye(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},re=null,he={},f={},d=new WeakMap,p=[],m=null,x=!1,v=null,u=null,g=null,_=null,M=null,E=null,b=null,A=new Ke(0,0,0),T=0,y=!1,S=null,C=null,L=null,F=null,V=null,ot.set(0,0,n.canvas.width,n.canvas.height),mt.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:ne,disable:Me,bindFramebuffer:Oe,drawBuffers:Ae,useProgram:tt,setBlending:Et,setMaterial:qe,setFlipSided:Be,setCullFace:Te,setLineWidth:It,setPolygonOffset:we,setScissorTest:je,activeTexture:tn,bindTexture:Ht,unbindTexture:D,compressedTexImage2D:w,compressedTexImage3D:G,texImage2D:Ce,texImage3D:ae,updateUBOMapping:Pe,uniformBlockBinding:me,texStorage2D:ue,texStorage3D:Re,texSubImage2D:K,texSubImage3D:ie,compressedTexSubImage2D:Z,compressedTexSubImage3D:Ie,scissor:ve,viewport:ke,reset:Ye}}function iy(n,e,t,i,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new et,h=new WeakMap;let f;const d=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(D,w){return p?new OffscreenCanvas(D,w):Pa("canvas")}function x(D,w,G){let K=1;const ie=Ht(D);if((ie.width>G||ie.height>G)&&(K=G/Math.max(ie.width,ie.height)),K<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const Z=Math.floor(K*ie.width),Ie=Math.floor(K*ie.height);f===void 0&&(f=m(Z,Ie));const ue=w?m(Z,Ie):f;return ue.width=Z,ue.height=Ie,ue.getContext("2d").drawImage(D,0,0,Z,Ie),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+Z+"x"+Ie+")."),ue}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),D;return D}function v(D){return D.generateMipmaps}function u(D){n.generateMipmap(D)}function g(D){return D.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?n.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function _(D,w,G,K,ie=!1){if(D!==null){if(n[D]!==void 0)return n[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let Z=w;if(w===n.RED&&(G===n.FLOAT&&(Z=n.R32F),G===n.HALF_FLOAT&&(Z=n.R16F),G===n.UNSIGNED_BYTE&&(Z=n.R8)),w===n.RED_INTEGER&&(G===n.UNSIGNED_BYTE&&(Z=n.R8UI),G===n.UNSIGNED_SHORT&&(Z=n.R16UI),G===n.UNSIGNED_INT&&(Z=n.R32UI),G===n.BYTE&&(Z=n.R8I),G===n.SHORT&&(Z=n.R16I),G===n.INT&&(Z=n.R32I)),w===n.RG&&(G===n.FLOAT&&(Z=n.RG32F),G===n.HALF_FLOAT&&(Z=n.RG16F),G===n.UNSIGNED_BYTE&&(Z=n.RG8)),w===n.RG_INTEGER&&(G===n.UNSIGNED_BYTE&&(Z=n.RG8UI),G===n.UNSIGNED_SHORT&&(Z=n.RG16UI),G===n.UNSIGNED_INT&&(Z=n.RG32UI),G===n.BYTE&&(Z=n.RG8I),G===n.SHORT&&(Z=n.RG16I),G===n.INT&&(Z=n.RG32I)),w===n.RGB_INTEGER&&(G===n.UNSIGNED_BYTE&&(Z=n.RGB8UI),G===n.UNSIGNED_SHORT&&(Z=n.RGB16UI),G===n.UNSIGNED_INT&&(Z=n.RGB32UI),G===n.BYTE&&(Z=n.RGB8I),G===n.SHORT&&(Z=n.RGB16I),G===n.INT&&(Z=n.RGB32I)),w===n.RGBA_INTEGER&&(G===n.UNSIGNED_BYTE&&(Z=n.RGBA8UI),G===n.UNSIGNED_SHORT&&(Z=n.RGBA16UI),G===n.UNSIGNED_INT&&(Z=n.RGBA32UI),G===n.BYTE&&(Z=n.RGBA8I),G===n.SHORT&&(Z=n.RGBA16I),G===n.INT&&(Z=n.RGBA32I)),w===n.RGB&&(G===n.UNSIGNED_INT_5_9_9_9_REV&&(Z=n.RGB9_E5),G===n.UNSIGNED_INT_10F_11F_11F_REV&&(Z=n.R11F_G11F_B10F)),w===n.RGBA){const Ie=ie?Ra:dt.getTransfer(K);G===n.FLOAT&&(Z=n.RGBA32F),G===n.HALF_FLOAT&&(Z=n.RGBA16F),G===n.UNSIGNED_BYTE&&(Z=Ie===bt?n.SRGB8_ALPHA8:n.RGBA8),G===n.UNSIGNED_SHORT_4_4_4_4&&(Z=n.RGBA4),G===n.UNSIGNED_SHORT_5_5_5_1&&(Z=n.RGB5_A1)}return(Z===n.R16F||Z===n.R32F||Z===n.RG16F||Z===n.RG32F||Z===n.RGBA16F||Z===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function M(D,w){let G;return D?w===null||w===Or||w===lo?G=n.DEPTH24_STENCIL8:w===fi?G=n.DEPTH32F_STENCIL8:w===ao&&(G=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Or||w===lo?G=n.DEPTH_COMPONENT24:w===fi?G=n.DEPTH_COMPONENT32F:w===ao&&(G=n.DEPTH_COMPONENT16),G}function E(D,w){return v(D)===!0||D.isFramebufferTexture&&D.minFilter!==Un&&D.minFilter!==Qn?Math.log2(Math.max(w.width,w.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?w.mipmaps.length:1}function b(D){const w=D.target;w.removeEventListener("dispose",b),T(w),w.isVideoTexture&&h.delete(w)}function A(D){const w=D.target;w.removeEventListener("dispose",A),S(w)}function T(D){const w=i.get(D);if(w.__webglInit===void 0)return;const G=D.source,K=d.get(G);if(K){const ie=K[w.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&y(D),Object.keys(K).length===0&&d.delete(G)}i.remove(D)}function y(D){const w=i.get(D);n.deleteTexture(w.__webglTexture);const G=D.source,K=d.get(G);delete K[w.__cacheKey],o.memory.textures--}function S(D){const w=i.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),i.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(w.__webglFramebuffer[K]))for(let ie=0;ie<w.__webglFramebuffer[K].length;ie++)n.deleteFramebuffer(w.__webglFramebuffer[K][ie]);else n.deleteFramebuffer(w.__webglFramebuffer[K]);w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer[K])}else{if(Array.isArray(w.__webglFramebuffer))for(let K=0;K<w.__webglFramebuffer.length;K++)n.deleteFramebuffer(w.__webglFramebuffer[K]);else n.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&n.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let K=0;K<w.__webglColorRenderbuffer.length;K++)w.__webglColorRenderbuffer[K]&&n.deleteRenderbuffer(w.__webglColorRenderbuffer[K]);w.__webglDepthRenderbuffer&&n.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const G=D.textures;for(let K=0,ie=G.length;K<ie;K++){const Z=i.get(G[K]);Z.__webglTexture&&(n.deleteTexture(Z.__webglTexture),o.memory.textures--),i.remove(G[K])}i.remove(D)}let C=0;function L(){C=0}function F(){const D=C;return D>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+r.maxTextures),C+=1,D}function V(D){const w=[];return w.push(D.wrapS),w.push(D.wrapT),w.push(D.wrapR||0),w.push(D.magFilter),w.push(D.minFilter),w.push(D.anisotropy),w.push(D.internalFormat),w.push(D.format),w.push(D.type),w.push(D.generateMipmaps),w.push(D.premultiplyAlpha),w.push(D.flipY),w.push(D.unpackAlignment),w.push(D.colorSpace),w.join()}function q(D,w){const G=i.get(D);if(D.isVideoTexture&&je(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&G.__version!==D.version){const K=D.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Q(G,D,w);return}}else D.isExternalTexture&&(G.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,G.__webglTexture,n.TEXTURE0+w)}function W(D,w){const G=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&G.__version!==D.version){Q(G,D,w);return}t.bindTexture(n.TEXTURE_2D_ARRAY,G.__webglTexture,n.TEXTURE0+w)}function J(D,w){const G=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&G.__version!==D.version){Q(G,D,w);return}t.bindTexture(n.TEXTURE_3D,G.__webglTexture,n.TEXTURE0+w)}function X(D,w){const G=i.get(D);if(D.version>0&&G.__version!==D.version){ne(G,D,w);return}t.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+w)}const re={[yc]:n.REPEAT,[Dr]:n.CLAMP_TO_EDGE,[Sc]:n.MIRRORED_REPEAT},he={[Un]:n.NEAREST,[vg]:n.NEAREST_MIPMAP_NEAREST,[Do]:n.NEAREST_MIPMAP_LINEAR,[Qn]:n.LINEAR,[gl]:n.LINEAR_MIPMAP_NEAREST,[Lr]:n.LINEAR_MIPMAP_LINEAR},xe={[yg]:n.NEVER,[Ag]:n.ALWAYS,[Sg]:n.LESS,[rp]:n.LEQUAL,[bg]:n.EQUAL,[wg]:n.GEQUAL,[Eg]:n.GREATER,[Tg]:n.NOTEQUAL};function De(D,w){if(w.type===fi&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===Qn||w.magFilter===gl||w.magFilter===Do||w.magFilter===Lr||w.minFilter===Qn||w.minFilter===gl||w.minFilter===Do||w.minFilter===Lr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(D,n.TEXTURE_WRAP_S,re[w.wrapS]),n.texParameteri(D,n.TEXTURE_WRAP_T,re[w.wrapT]),(D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY)&&n.texParameteri(D,n.TEXTURE_WRAP_R,re[w.wrapR]),n.texParameteri(D,n.TEXTURE_MAG_FILTER,he[w.magFilter]),n.texParameteri(D,n.TEXTURE_MIN_FILTER,he[w.minFilter]),w.compareFunction&&(n.texParameteri(D,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(D,n.TEXTURE_COMPARE_FUNC,xe[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Un||w.minFilter!==Do&&w.minFilter!==Lr||w.type===fi&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){const G=e.get("EXT_texture_filter_anisotropic");n.texParameterf(D,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,r.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function ot(D,w){let G=!1;D.__webglInit===void 0&&(D.__webglInit=!0,w.addEventListener("dispose",b));const K=w.source;let ie=d.get(K);ie===void 0&&(ie={},d.set(K,ie));const Z=V(w);if(Z!==D.__cacheKey){ie[Z]===void 0&&(ie[Z]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,G=!0),ie[Z].usedTimes++;const Ie=ie[D.__cacheKey];Ie!==void 0&&(ie[D.__cacheKey].usedTimes--,Ie.usedTimes===0&&y(w)),D.__cacheKey=Z,D.__webglTexture=ie[Z].texture}return G}function mt(D,w,G){return Math.floor(Math.floor(D/G)/w)}function it(D,w,G,K){const Z=D.updateRanges;if(Z.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,w.width,w.height,G,K,w.data);else{Z.sort((ae,ve)=>ae.start-ve.start);let Ie=0;for(let ae=1;ae<Z.length;ae++){const ve=Z[Ie],ke=Z[ae],Pe=ve.start+ve.count,me=mt(ke.start,w.width,4),Ye=mt(ve.start,w.width,4);ke.start<=Pe+1&&me===Ye&&mt(ke.start+ke.count-1,w.width,4)===me?ve.count=Math.max(ve.count,ke.start+ke.count-ve.start):(++Ie,Z[Ie]=ke)}Z.length=Ie+1;const ue=n.getParameter(n.UNPACK_ROW_LENGTH),Re=n.getParameter(n.UNPACK_SKIP_PIXELS),Ce=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,w.width);for(let ae=0,ve=Z.length;ae<ve;ae++){const ke=Z[ae],Pe=Math.floor(ke.start/4),me=Math.ceil(ke.count/4),Ye=Pe%w.width,z=Math.floor(Pe/w.width),le=me,de=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ye),n.pixelStorei(n.UNPACK_SKIP_ROWS,z),t.texSubImage2D(n.TEXTURE_2D,0,Ye,z,le,de,G,K,w.data)}D.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,ue),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Re),n.pixelStorei(n.UNPACK_SKIP_ROWS,Ce)}}function Q(D,w,G){let K=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(K=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&(K=n.TEXTURE_3D);const ie=ot(D,w),Z=w.source;t.bindTexture(K,D.__webglTexture,n.TEXTURE0+G);const Ie=i.get(Z);if(Z.version!==Ie.__version||ie===!0){t.activeTexture(n.TEXTURE0+G);const ue=dt.getPrimaries(dt.workingColorSpace),Re=w.colorSpace===Ki?null:dt.getPrimaries(w.colorSpace),Ce=w.colorSpace===Ki||ue===Re?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ce);let ae=x(w.image,!1,r.maxTextureSize);ae=tn(w,ae);const ve=s.convert(w.format,w.colorSpace),ke=s.convert(w.type);let Pe=_(w.internalFormat,ve,ke,w.colorSpace,w.isVideoTexture);De(K,w);let me;const Ye=w.mipmaps,z=w.isVideoTexture!==!0,le=Ie.__version===void 0||ie===!0,de=Z.dataReady,Se=E(w,ae);if(w.isDepthTexture)Pe=M(w.format===uo,w.type),le&&(z?t.texStorage2D(n.TEXTURE_2D,1,Pe,ae.width,ae.height):t.texImage2D(n.TEXTURE_2D,0,Pe,ae.width,ae.height,0,ve,ke,null));else if(w.isDataTexture)if(Ye.length>0){z&&le&&t.texStorage2D(n.TEXTURE_2D,Se,Pe,Ye[0].width,Ye[0].height);for(let se=0,ee=Ye.length;se<ee;se++)me=Ye[se],z?de&&t.texSubImage2D(n.TEXTURE_2D,se,0,0,me.width,me.height,ve,ke,me.data):t.texImage2D(n.TEXTURE_2D,se,Pe,me.width,me.height,0,ve,ke,me.data);w.generateMipmaps=!1}else z?(le&&t.texStorage2D(n.TEXTURE_2D,Se,Pe,ae.width,ae.height),de&&it(w,ae,ve,ke)):t.texImage2D(n.TEXTURE_2D,0,Pe,ae.width,ae.height,0,ve,ke,ae.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){z&&le&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Se,Pe,Ye[0].width,Ye[0].height,ae.depth);for(let se=0,ee=Ye.length;se<ee;se++)if(me=Ye[se],w.format!==ei)if(ve!==null)if(z){if(de)if(w.layerUpdates.size>0){const Ee=mh(me.width,me.height,w.format,w.type);for(const We of w.layerUpdates){const At=me.data.subarray(We*Ee/me.data.BYTES_PER_ELEMENT,(We+1)*Ee/me.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,se,0,0,We,me.width,me.height,1,ve,At)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,se,0,0,0,me.width,me.height,ae.depth,ve,me.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,se,Pe,me.width,me.height,ae.depth,0,me.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else z?de&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,se,0,0,0,me.width,me.height,ae.depth,ve,ke,me.data):t.texImage3D(n.TEXTURE_2D_ARRAY,se,Pe,me.width,me.height,ae.depth,0,ve,ke,me.data)}else{z&&le&&t.texStorage2D(n.TEXTURE_2D,Se,Pe,Ye[0].width,Ye[0].height);for(let se=0,ee=Ye.length;se<ee;se++)me=Ye[se],w.format!==ei?ve!==null?z?de&&t.compressedTexSubImage2D(n.TEXTURE_2D,se,0,0,me.width,me.height,ve,me.data):t.compressedTexImage2D(n.TEXTURE_2D,se,Pe,me.width,me.height,0,me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):z?de&&t.texSubImage2D(n.TEXTURE_2D,se,0,0,me.width,me.height,ve,ke,me.data):t.texImage2D(n.TEXTURE_2D,se,Pe,me.width,me.height,0,ve,ke,me.data)}else if(w.isDataArrayTexture)if(z){if(le&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Se,Pe,ae.width,ae.height,ae.depth),de)if(w.layerUpdates.size>0){const se=mh(ae.width,ae.height,w.format,w.type);for(const ee of w.layerUpdates){const Ee=ae.data.subarray(ee*se/ae.data.BYTES_PER_ELEMENT,(ee+1)*se/ae.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ee,ae.width,ae.height,1,ve,ke,Ee)}w.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ae.width,ae.height,ae.depth,ve,ke,ae.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Pe,ae.width,ae.height,ae.depth,0,ve,ke,ae.data);else if(w.isData3DTexture)z?(le&&t.texStorage3D(n.TEXTURE_3D,Se,Pe,ae.width,ae.height,ae.depth),de&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ae.width,ae.height,ae.depth,ve,ke,ae.data)):t.texImage3D(n.TEXTURE_3D,0,Pe,ae.width,ae.height,ae.depth,0,ve,ke,ae.data);else if(w.isFramebufferTexture){if(le)if(z)t.texStorage2D(n.TEXTURE_2D,Se,Pe,ae.width,ae.height);else{let se=ae.width,ee=ae.height;for(let Ee=0;Ee<Se;Ee++)t.texImage2D(n.TEXTURE_2D,Ee,Pe,se,ee,0,ve,ke,null),se>>=1,ee>>=1}}else if(Ye.length>0){if(z&&le){const se=Ht(Ye[0]);t.texStorage2D(n.TEXTURE_2D,Se,Pe,se.width,se.height)}for(let se=0,ee=Ye.length;se<ee;se++)me=Ye[se],z?de&&t.texSubImage2D(n.TEXTURE_2D,se,0,0,ve,ke,me):t.texImage2D(n.TEXTURE_2D,se,Pe,ve,ke,me);w.generateMipmaps=!1}else if(z){if(le){const se=Ht(ae);t.texStorage2D(n.TEXTURE_2D,Se,Pe,se.width,se.height)}de&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ve,ke,ae)}else t.texImage2D(n.TEXTURE_2D,0,Pe,ve,ke,ae);v(w)&&u(K),Ie.__version=Z.version,w.onUpdate&&w.onUpdate(w)}D.__version=w.version}function ne(D,w,G){if(w.image.length!==6)return;const K=ot(D,w),ie=w.source;t.bindTexture(n.TEXTURE_CUBE_MAP,D.__webglTexture,n.TEXTURE0+G);const Z=i.get(ie);if(ie.version!==Z.__version||K===!0){t.activeTexture(n.TEXTURE0+G);const Ie=dt.getPrimaries(dt.workingColorSpace),ue=w.colorSpace===Ki?null:dt.getPrimaries(w.colorSpace),Re=w.colorSpace===Ki||Ie===ue?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re);const Ce=w.isCompressedTexture||w.image[0].isCompressedTexture,ae=w.image[0]&&w.image[0].isDataTexture,ve=[];for(let ee=0;ee<6;ee++)!Ce&&!ae?ve[ee]=x(w.image[ee],!0,r.maxCubemapSize):ve[ee]=ae?w.image[ee].image:w.image[ee],ve[ee]=tn(w,ve[ee]);const ke=ve[0],Pe=s.convert(w.format,w.colorSpace),me=s.convert(w.type),Ye=_(w.internalFormat,Pe,me,w.colorSpace),z=w.isVideoTexture!==!0,le=Z.__version===void 0||K===!0,de=ie.dataReady;let Se=E(w,ke);De(n.TEXTURE_CUBE_MAP,w);let se;if(Ce){z&&le&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Se,Ye,ke.width,ke.height);for(let ee=0;ee<6;ee++){se=ve[ee].mipmaps;for(let Ee=0;Ee<se.length;Ee++){const We=se[Ee];w.format!==ei?Pe!==null?z?de&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Ee,0,0,We.width,We.height,Pe,We.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Ee,Ye,We.width,We.height,0,We.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):z?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Ee,0,0,We.width,We.height,Pe,me,We.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Ee,Ye,We.width,We.height,0,Pe,me,We.data)}}}else{if(se=w.mipmaps,z&&le){se.length>0&&Se++;const ee=Ht(ve[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Se,Ye,ee.width,ee.height)}for(let ee=0;ee<6;ee++)if(ae){z?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,ve[ee].width,ve[ee].height,Pe,me,ve[ee].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,Ye,ve[ee].width,ve[ee].height,0,Pe,me,ve[ee].data);for(let Ee=0;Ee<se.length;Ee++){const At=se[Ee].image[ee].image;z?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Ee+1,0,0,At.width,At.height,Pe,me,At.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Ee+1,Ye,At.width,At.height,0,Pe,me,At.data)}}else{z?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,Pe,me,ve[ee]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,Ye,Pe,me,ve[ee]);for(let Ee=0;Ee<se.length;Ee++){const We=se[Ee];z?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Ee+1,0,0,Pe,me,We.image[ee]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Ee+1,Ye,Pe,me,We.image[ee])}}}v(w)&&u(n.TEXTURE_CUBE_MAP),Z.__version=ie.version,w.onUpdate&&w.onUpdate(w)}D.__version=w.version}function Me(D,w,G,K,ie,Z){const Ie=s.convert(G.format,G.colorSpace),ue=s.convert(G.type),Re=_(G.internalFormat,Ie,ue,G.colorSpace),Ce=i.get(w),ae=i.get(G);if(ae.__renderTarget=w,!Ce.__hasExternalTextures){const ve=Math.max(1,w.width>>Z),ke=Math.max(1,w.height>>Z);ie===n.TEXTURE_3D||ie===n.TEXTURE_2D_ARRAY?t.texImage3D(ie,Z,Re,ve,ke,w.depth,0,Ie,ue,null):t.texImage2D(ie,Z,Re,ve,ke,0,Ie,ue,null)}t.bindFramebuffer(n.FRAMEBUFFER,D),we(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,K,ie,ae.__webglTexture,0,It(w)):(ie===n.TEXTURE_2D||ie>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,K,ie,ae.__webglTexture,Z),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Oe(D,w,G){if(n.bindRenderbuffer(n.RENDERBUFFER,D),w.depthBuffer){const K=w.depthTexture,ie=K&&K.isDepthTexture?K.type:null,Z=M(w.stencilBuffer,ie),Ie=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ue=It(w);we(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ue,Z,w.width,w.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,ue,Z,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,Z,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ie,n.RENDERBUFFER,D)}else{const K=w.textures;for(let ie=0;ie<K.length;ie++){const Z=K[ie],Ie=s.convert(Z.format,Z.colorSpace),ue=s.convert(Z.type),Re=_(Z.internalFormat,Ie,ue,Z.colorSpace),Ce=It(w);G&&we(w)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ce,Re,w.width,w.height):we(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ce,Re,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,Re,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ae(D,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,D),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const K=i.get(w.depthTexture);K.__renderTarget=w,(!K.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),q(w.depthTexture,0);const ie=K.__webglTexture,Z=It(w);if(w.depthTexture.format===co)we(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ie,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ie,0);else if(w.depthTexture.format===uo)we(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ie,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ie,0);else throw new Error("Unknown depthTexture format")}function tt(D){const w=i.get(D),G=D.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==D.depthTexture){const K=D.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),K){const ie=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,K.removeEventListener("dispose",ie)};K.addEventListener("dispose",ie),w.__depthDisposeCallback=ie}w.__boundDepthTexture=K}if(D.depthTexture&&!w.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");const K=D.texture.mipmaps;K&&K.length>0?Ae(w.__webglFramebuffer[0],D):Ae(w.__webglFramebuffer,D)}else if(G){w.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[K]),w.__webglDepthbuffer[K]===void 0)w.__webglDepthbuffer[K]=n.createRenderbuffer(),Oe(w.__webglDepthbuffer[K],D,!1);else{const ie=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Z=w.__webglDepthbuffer[K];n.bindRenderbuffer(n.RENDERBUFFER,Z),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,Z)}}else{const K=D.texture.mipmaps;if(K&&K.length>0?t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=n.createRenderbuffer(),Oe(w.__webglDepthbuffer,D,!1);else{const ie=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Z=w.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Z),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,Z)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Kt(D,w,G){const K=i.get(D);w!==void 0&&Me(K.__webglFramebuffer,D,D.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),G!==void 0&&tt(D)}function U(D){const w=D.texture,G=i.get(D),K=i.get(w);D.addEventListener("dispose",A);const ie=D.textures,Z=D.isWebGLCubeRenderTarget===!0,Ie=ie.length>1;if(Ie||(K.__webglTexture===void 0&&(K.__webglTexture=n.createTexture()),K.__version=w.version,o.memory.textures++),Z){G.__webglFramebuffer=[];for(let ue=0;ue<6;ue++)if(w.mipmaps&&w.mipmaps.length>0){G.__webglFramebuffer[ue]=[];for(let Re=0;Re<w.mipmaps.length;Re++)G.__webglFramebuffer[ue][Re]=n.createFramebuffer()}else G.__webglFramebuffer[ue]=n.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){G.__webglFramebuffer=[];for(let ue=0;ue<w.mipmaps.length;ue++)G.__webglFramebuffer[ue]=n.createFramebuffer()}else G.__webglFramebuffer=n.createFramebuffer();if(Ie)for(let ue=0,Re=ie.length;ue<Re;ue++){const Ce=i.get(ie[ue]);Ce.__webglTexture===void 0&&(Ce.__webglTexture=n.createTexture(),o.memory.textures++)}if(D.samples>0&&we(D)===!1){G.__webglMultisampledFramebuffer=n.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let ue=0;ue<ie.length;ue++){const Re=ie[ue];G.__webglColorRenderbuffer[ue]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,G.__webglColorRenderbuffer[ue]);const Ce=s.convert(Re.format,Re.colorSpace),ae=s.convert(Re.type),ve=_(Re.internalFormat,Ce,ae,Re.colorSpace,D.isXRRenderTarget===!0),ke=It(D);n.renderbufferStorageMultisample(n.RENDERBUFFER,ke,ve,D.width,D.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.RENDERBUFFER,G.__webglColorRenderbuffer[ue])}n.bindRenderbuffer(n.RENDERBUFFER,null),D.depthBuffer&&(G.__webglDepthRenderbuffer=n.createRenderbuffer(),Oe(G.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Z){t.bindTexture(n.TEXTURE_CUBE_MAP,K.__webglTexture),De(n.TEXTURE_CUBE_MAP,w);for(let ue=0;ue<6;ue++)if(w.mipmaps&&w.mipmaps.length>0)for(let Re=0;Re<w.mipmaps.length;Re++)Me(G.__webglFramebuffer[ue][Re],D,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Re);else Me(G.__webglFramebuffer[ue],D,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0);v(w)&&u(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ie){for(let ue=0,Re=ie.length;ue<Re;ue++){const Ce=ie[ue],ae=i.get(Ce);let ve=n.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(ve=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ve,ae.__webglTexture),De(ve,Ce),Me(G.__webglFramebuffer,D,Ce,n.COLOR_ATTACHMENT0+ue,ve,0),v(Ce)&&u(ve)}t.unbindTexture()}else{let ue=n.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(ue=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ue,K.__webglTexture),De(ue,w),w.mipmaps&&w.mipmaps.length>0)for(let Re=0;Re<w.mipmaps.length;Re++)Me(G.__webglFramebuffer[Re],D,w,n.COLOR_ATTACHMENT0,ue,Re);else Me(G.__webglFramebuffer,D,w,n.COLOR_ATTACHMENT0,ue,0);v(w)&&u(ue),t.unbindTexture()}D.depthBuffer&&tt(D)}function Et(D){const w=D.textures;for(let G=0,K=w.length;G<K;G++){const ie=w[G];if(v(ie)){const Z=g(D),Ie=i.get(ie).__webglTexture;t.bindTexture(Z,Ie),u(Z),t.unbindTexture()}}}const qe=[],Be=[];function Te(D){if(D.samples>0){if(we(D)===!1){const w=D.textures,G=D.width,K=D.height;let ie=n.COLOR_BUFFER_BIT;const Z=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ie=i.get(D),ue=w.length>1;if(ue)for(let Ce=0;Ce<w.length;Ce++)t.bindFramebuffer(n.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ce,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ie.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ce,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer);const Re=D.texture.mipmaps;Re&&Re.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let Ce=0;Ce<w.length;Ce++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(ie|=n.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(ie|=n.STENCIL_BUFFER_BIT)),ue){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ie.__webglColorRenderbuffer[Ce]);const ae=i.get(w[Ce]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ae,0)}n.blitFramebuffer(0,0,G,K,0,0,G,K,ie,n.NEAREST),l===!0&&(qe.length=0,Be.length=0,qe.push(n.COLOR_ATTACHMENT0+Ce),D.depthBuffer&&D.resolveDepthBuffer===!1&&(qe.push(Z),Be.push(Z),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Be)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,qe))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ue)for(let Ce=0;Ce<w.length;Ce++){t.bindFramebuffer(n.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ce,n.RENDERBUFFER,Ie.__webglColorRenderbuffer[Ce]);const ae=i.get(w[Ce]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ie.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ce,n.TEXTURE_2D,ae,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&l){const w=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[w])}}}function It(D){return Math.min(r.maxSamples,D.samples)}function we(D){const w=i.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function je(D){const w=o.render.frame;h.get(D)!==w&&(h.set(D,w),D.update())}function tn(D,w){const G=D.colorSpace,K=D.format,ie=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||G!==ws&&G!==Ki&&(dt.getTransfer(G)===bt?(K!==ei||ie!==pi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),w}function Ht(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=F,this.resetTextureUnits=L,this.setTexture2D=q,this.setTexture2DArray=W,this.setTexture3D=J,this.setTextureCube=X,this.rebindTextures=Kt,this.setupRenderTarget=U,this.updateRenderTargetMipmap=Et,this.updateMultisampleRenderTarget=Te,this.setupDepthRenderbuffer=tt,this.setupFrameBufferTexture=Me,this.useMultisampledRTT=we}function ry(n,e){function t(i,r=Ki){let s;const o=dt.getTransfer(r);if(i===pi)return n.UNSIGNED_BYTE;if(i===Fu)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ou)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Qd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===ep)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Kd)return n.BYTE;if(i===Jd)return n.SHORT;if(i===ao)return n.UNSIGNED_SHORT;if(i===zu)return n.INT;if(i===Or)return n.UNSIGNED_INT;if(i===fi)return n.FLOAT;if(i===So)return n.HALF_FLOAT;if(i===tp)return n.ALPHA;if(i===np)return n.RGB;if(i===ei)return n.RGBA;if(i===co)return n.DEPTH_COMPONENT;if(i===uo)return n.DEPTH_STENCIL;if(i===Ja)return n.RED;if(i===ku)return n.RED_INTEGER;if(i===ip)return n.RG;if(i===Bu)return n.RG_INTEGER;if(i===Hu)return n.RGBA_INTEGER;if(i===oa||i===aa||i===la||i===ca)if(o===bt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===oa)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===aa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===la)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ca)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===oa)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===aa)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===la)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ca)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===bc||i===Ec||i===Tc||i===wc)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===bc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ec)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Tc)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===wc)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ac||i===Rc||i===Cc)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Ac||i===Rc)return o===bt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Cc)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Pc||i===Ic||i===Dc||i===Lc||i===Uc||i===Nc||i===zc||i===Fc||i===Oc||i===kc||i===Bc||i===Hc||i===Gc||i===Vc)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Pc)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ic)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Dc)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Lc)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Uc)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Nc)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===zc)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Fc)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Oc)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===kc)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Bc)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Hc)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Gc)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Vc)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Wc||i===Xc||i===qc)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Wc)return o===bt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Xc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===qc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Yc||i===$c||i===jc||i===Zc)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Yc)return s.COMPRESSED_RED_RGTC1_EXT;if(i===$c)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===jc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Zc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===lo?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const sy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,oy=`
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

}`;class ay{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new pp(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new ki({vertexShader:sy,fragmentShader:oy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new jt(new Wn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class ly extends Is{constructor(e,t){super();const i=this;let r=null,s=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,d=null,p=null,m=null;const x=typeof XRWebGLBinding<"u",v=new ay,u={},g=t.getContextAttributes();let _=null,M=null;const E=[],b=[],A=new et;let T=null;const y=new On;y.viewport=new kt;const S=new On;S.viewport=new kt;const C=[y,S],L=new Rv;let F=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let ne=E[Q];return ne===void 0&&(ne=new Fl,E[Q]=ne),ne.getTargetRaySpace()},this.getControllerGrip=function(Q){let ne=E[Q];return ne===void 0&&(ne=new Fl,E[Q]=ne),ne.getGripSpace()},this.getHand=function(Q){let ne=E[Q];return ne===void 0&&(ne=new Fl,E[Q]=ne),ne.getHandSpace()};function q(Q){const ne=b.indexOf(Q.inputSource);if(ne===-1)return;const Me=E[ne];Me!==void 0&&(Me.update(Q.inputSource,Q.frame,c||o),Me.dispatchEvent({type:Q.type,data:Q.inputSource}))}function W(){r.removeEventListener("select",q),r.removeEventListener("selectstart",q),r.removeEventListener("selectend",q),r.removeEventListener("squeeze",q),r.removeEventListener("squeezestart",q),r.removeEventListener("squeezeend",q),r.removeEventListener("end",W),r.removeEventListener("inputsourceschange",J);for(let Q=0;Q<E.length;Q++){const ne=b[Q];ne!==null&&(b[Q]=null,E[Q].disconnect(ne))}F=null,V=null,v.reset();for(const Q in u)delete u[Q];e.setRenderTarget(_),p=null,d=null,f=null,r=null,M=null,it.stop(),i.isPresenting=!1,e.setPixelRatio(T),e.setSize(A.width,A.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){s=Q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){a=Q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Q){c=Q},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(r,t)),f},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(Q){if(r=Q,r!==null){if(_=e.getRenderTarget(),r.addEventListener("select",q),r.addEventListener("selectstart",q),r.addEventListener("selectend",q),r.addEventListener("squeeze",q),r.addEventListener("squeezestart",q),r.addEventListener("squeezeend",q),r.addEventListener("end",W),r.addEventListener("inputsourceschange",J),g.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(A),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Me=null,Oe=null,Ae=null;g.depth&&(Ae=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Me=g.stencil?uo:co,Oe=g.stencil?lo:Or);const tt={colorFormat:t.RGBA8,depthFormat:Ae,scaleFactor:s};f=this.getBinding(),d=f.createProjectionLayer(tt),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),M=new sr(d.textureWidth,d.textureHeight,{format:ei,type:pi,depthTexture:new ju(d.textureWidth,d.textureHeight,Oe,void 0,void 0,void 0,void 0,void 0,void 0,Me),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const Me={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,Me),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new sr(p.framebufferWidth,p.framebufferHeight,{format:ei,type:pi,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),it.setContext(r),it.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function J(Q){for(let ne=0;ne<Q.removed.length;ne++){const Me=Q.removed[ne],Oe=b.indexOf(Me);Oe>=0&&(b[Oe]=null,E[Oe].disconnect(Me))}for(let ne=0;ne<Q.added.length;ne++){const Me=Q.added[ne];let Oe=b.indexOf(Me);if(Oe===-1){for(let tt=0;tt<E.length;tt++)if(tt>=b.length){b.push(Me),Oe=tt;break}else if(b[tt]===null){b[tt]=Me,Oe=tt;break}if(Oe===-1)break}const Ae=E[Oe];Ae&&Ae.connect(Me)}}const X=new O,re=new O;function he(Q,ne,Me){X.setFromMatrixPosition(ne.matrixWorld),re.setFromMatrixPosition(Me.matrixWorld);const Oe=X.distanceTo(re),Ae=ne.projectionMatrix.elements,tt=Me.projectionMatrix.elements,Kt=Ae[14]/(Ae[10]-1),U=Ae[14]/(Ae[10]+1),Et=(Ae[9]+1)/Ae[5],qe=(Ae[9]-1)/Ae[5],Be=(Ae[8]-1)/Ae[0],Te=(tt[8]+1)/tt[0],It=Kt*Be,we=Kt*Te,je=Oe/(-Be+Te),tn=je*-Be;if(ne.matrixWorld.decompose(Q.position,Q.quaternion,Q.scale),Q.translateX(tn),Q.translateZ(je),Q.matrixWorld.compose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldInverse.copy(Q.matrixWorld).invert(),Ae[10]===-1)Q.projectionMatrix.copy(ne.projectionMatrix),Q.projectionMatrixInverse.copy(ne.projectionMatrixInverse);else{const Ht=Kt+je,D=U+je,w=It-tn,G=we+(Oe-tn),K=Et*U/D*Ht,ie=qe*U/D*Ht;Q.projectionMatrix.makePerspective(w,G,K,ie,Ht,D),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert()}}function xe(Q,ne){ne===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(ne.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(r===null)return;let ne=Q.near,Me=Q.far;v.texture!==null&&(v.depthNear>0&&(ne=v.depthNear),v.depthFar>0&&(Me=v.depthFar)),L.near=S.near=y.near=ne,L.far=S.far=y.far=Me,(F!==L.near||V!==L.far)&&(r.updateRenderState({depthNear:L.near,depthFar:L.far}),F=L.near,V=L.far),L.layers.mask=Q.layers.mask|6,y.layers.mask=L.layers.mask&3,S.layers.mask=L.layers.mask&5;const Oe=Q.parent,Ae=L.cameras;xe(L,Oe);for(let tt=0;tt<Ae.length;tt++)xe(Ae[tt],Oe);Ae.length===2?he(L,y,S):L.projectionMatrix.copy(y.projectionMatrix),De(Q,L,Oe)};function De(Q,ne,Me){Me===null?Q.matrix.copy(ne.matrixWorld):(Q.matrix.copy(Me.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(ne.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(ne.projectionMatrix),Q.projectionMatrixInverse.copy(ne.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=fo*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(Q){l=Q,d!==null&&(d.fixedFoveation=Q),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Q)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(L)},this.getCameraTexture=function(Q){return u[Q]};let ot=null;function mt(Q,ne){if(h=ne.getViewerPose(c||o),m=ne,h!==null){const Me=h.views;p!==null&&(e.setRenderTargetFramebuffer(M,p.framebuffer),e.setRenderTarget(M));let Oe=!1;Me.length!==L.cameras.length&&(L.cameras.length=0,Oe=!0);for(let U=0;U<Me.length;U++){const Et=Me[U];let qe=null;if(p!==null)qe=p.getViewport(Et);else{const Te=f.getViewSubImage(d,Et);qe=Te.viewport,U===0&&(e.setRenderTargetTextures(M,Te.colorTexture,Te.depthStencilTexture),e.setRenderTarget(M))}let Be=C[U];Be===void 0&&(Be=new On,Be.layers.enable(U),Be.viewport=new kt,C[U]=Be),Be.matrix.fromArray(Et.transform.matrix),Be.matrix.decompose(Be.position,Be.quaternion,Be.scale),Be.projectionMatrix.fromArray(Et.projectionMatrix),Be.projectionMatrixInverse.copy(Be.projectionMatrix).invert(),Be.viewport.set(qe.x,qe.y,qe.width,qe.height),U===0&&(L.matrix.copy(Be.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Oe===!0&&L.cameras.push(Be)}const Ae=r.enabledFeatures;if(Ae&&Ae.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){f=i.getBinding();const U=f.getDepthInformation(Me[0]);U&&U.isValid&&U.texture&&v.init(U,r.renderState)}if(Ae&&Ae.includes("camera-access")&&x){e.state.unbindTexture(),f=i.getBinding();for(let U=0;U<Me.length;U++){const Et=Me[U].camera;if(Et){let qe=u[Et];qe||(qe=new pp,u[Et]=qe);const Be=f.getCameraImage(Et);qe.sourceTexture=Be}}}}for(let Me=0;Me<E.length;Me++){const Oe=b[Me],Ae=E[Me];Oe!==null&&Ae!==void 0&&Ae.update(Oe,ne,c||o)}ot&&ot(Q,ne),ne.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ne}),m=null}const it=new xp;it.setAnimationLoop(mt),this.setAnimationLoop=function(Q){ot=Q},this.dispose=function(){}}}const vr=new Vn,cy=new yt;function uy(n,e){function t(v,u){v.matrixAutoUpdate===!0&&v.updateMatrix(),u.value.copy(v.matrix)}function i(v,u){u.color.getRGB(v.fogColor.value,up(n)),u.isFog?(v.fogNear.value=u.near,v.fogFar.value=u.far):u.isFogExp2&&(v.fogDensity.value=u.density)}function r(v,u,g,_,M){u.isMeshBasicMaterial||u.isMeshLambertMaterial?s(v,u):u.isMeshToonMaterial?(s(v,u),f(v,u)):u.isMeshPhongMaterial?(s(v,u),h(v,u)):u.isMeshStandardMaterial?(s(v,u),d(v,u),u.isMeshPhysicalMaterial&&p(v,u,M)):u.isMeshMatcapMaterial?(s(v,u),m(v,u)):u.isMeshDepthMaterial?s(v,u):u.isMeshDistanceMaterial?(s(v,u),x(v,u)):u.isMeshNormalMaterial?s(v,u):u.isLineBasicMaterial?(o(v,u),u.isLineDashedMaterial&&a(v,u)):u.isPointsMaterial?l(v,u,g,_):u.isSpriteMaterial?c(v,u):u.isShadowMaterial?(v.color.value.copy(u.color),v.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function s(v,u){v.opacity.value=u.opacity,u.color&&v.diffuse.value.copy(u.color),u.emissive&&v.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(v.map.value=u.map,t(u.map,v.mapTransform)),u.alphaMap&&(v.alphaMap.value=u.alphaMap,t(u.alphaMap,v.alphaMapTransform)),u.bumpMap&&(v.bumpMap.value=u.bumpMap,t(u.bumpMap,v.bumpMapTransform),v.bumpScale.value=u.bumpScale,u.side===Sn&&(v.bumpScale.value*=-1)),u.normalMap&&(v.normalMap.value=u.normalMap,t(u.normalMap,v.normalMapTransform),v.normalScale.value.copy(u.normalScale),u.side===Sn&&v.normalScale.value.negate()),u.displacementMap&&(v.displacementMap.value=u.displacementMap,t(u.displacementMap,v.displacementMapTransform),v.displacementScale.value=u.displacementScale,v.displacementBias.value=u.displacementBias),u.emissiveMap&&(v.emissiveMap.value=u.emissiveMap,t(u.emissiveMap,v.emissiveMapTransform)),u.specularMap&&(v.specularMap.value=u.specularMap,t(u.specularMap,v.specularMapTransform)),u.alphaTest>0&&(v.alphaTest.value=u.alphaTest);const g=e.get(u),_=g.envMap,M=g.envMapRotation;_&&(v.envMap.value=_,vr.copy(M),vr.x*=-1,vr.y*=-1,vr.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(vr.y*=-1,vr.z*=-1),v.envMapRotation.value.setFromMatrix4(cy.makeRotationFromEuler(vr)),v.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,v.reflectivity.value=u.reflectivity,v.ior.value=u.ior,v.refractionRatio.value=u.refractionRatio),u.lightMap&&(v.lightMap.value=u.lightMap,v.lightMapIntensity.value=u.lightMapIntensity,t(u.lightMap,v.lightMapTransform)),u.aoMap&&(v.aoMap.value=u.aoMap,v.aoMapIntensity.value=u.aoMapIntensity,t(u.aoMap,v.aoMapTransform))}function o(v,u){v.diffuse.value.copy(u.color),v.opacity.value=u.opacity,u.map&&(v.map.value=u.map,t(u.map,v.mapTransform))}function a(v,u){v.dashSize.value=u.dashSize,v.totalSize.value=u.dashSize+u.gapSize,v.scale.value=u.scale}function l(v,u,g,_){v.diffuse.value.copy(u.color),v.opacity.value=u.opacity,v.size.value=u.size*g,v.scale.value=_*.5,u.map&&(v.map.value=u.map,t(u.map,v.uvTransform)),u.alphaMap&&(v.alphaMap.value=u.alphaMap,t(u.alphaMap,v.alphaMapTransform)),u.alphaTest>0&&(v.alphaTest.value=u.alphaTest)}function c(v,u){v.diffuse.value.copy(u.color),v.opacity.value=u.opacity,v.rotation.value=u.rotation,u.map&&(v.map.value=u.map,t(u.map,v.mapTransform)),u.alphaMap&&(v.alphaMap.value=u.alphaMap,t(u.alphaMap,v.alphaMapTransform)),u.alphaTest>0&&(v.alphaTest.value=u.alphaTest)}function h(v,u){v.specular.value.copy(u.specular),v.shininess.value=Math.max(u.shininess,1e-4)}function f(v,u){u.gradientMap&&(v.gradientMap.value=u.gradientMap)}function d(v,u){v.metalness.value=u.metalness,u.metalnessMap&&(v.metalnessMap.value=u.metalnessMap,t(u.metalnessMap,v.metalnessMapTransform)),v.roughness.value=u.roughness,u.roughnessMap&&(v.roughnessMap.value=u.roughnessMap,t(u.roughnessMap,v.roughnessMapTransform)),u.envMap&&(v.envMapIntensity.value=u.envMapIntensity)}function p(v,u,g){v.ior.value=u.ior,u.sheen>0&&(v.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),v.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(v.sheenColorMap.value=u.sheenColorMap,t(u.sheenColorMap,v.sheenColorMapTransform)),u.sheenRoughnessMap&&(v.sheenRoughnessMap.value=u.sheenRoughnessMap,t(u.sheenRoughnessMap,v.sheenRoughnessMapTransform))),u.clearcoat>0&&(v.clearcoat.value=u.clearcoat,v.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(v.clearcoatMap.value=u.clearcoatMap,t(u.clearcoatMap,v.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,t(u.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(v.clearcoatNormalMap.value=u.clearcoatNormalMap,t(u.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===Sn&&v.clearcoatNormalScale.value.negate())),u.dispersion>0&&(v.dispersion.value=u.dispersion),u.iridescence>0&&(v.iridescence.value=u.iridescence,v.iridescenceIOR.value=u.iridescenceIOR,v.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],v.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(v.iridescenceMap.value=u.iridescenceMap,t(u.iridescenceMap,v.iridescenceMapTransform)),u.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=u.iridescenceThicknessMap,t(u.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),u.transmission>0&&(v.transmission.value=u.transmission,v.transmissionSamplerMap.value=g.texture,v.transmissionSamplerSize.value.set(g.width,g.height),u.transmissionMap&&(v.transmissionMap.value=u.transmissionMap,t(u.transmissionMap,v.transmissionMapTransform)),v.thickness.value=u.thickness,u.thicknessMap&&(v.thicknessMap.value=u.thicknessMap,t(u.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=u.attenuationDistance,v.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(v.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(v.anisotropyMap.value=u.anisotropyMap,t(u.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=u.specularIntensity,v.specularColor.value.copy(u.specularColor),u.specularColorMap&&(v.specularColorMap.value=u.specularColorMap,t(u.specularColorMap,v.specularColorMapTransform)),u.specularIntensityMap&&(v.specularIntensityMap.value=u.specularIntensityMap,t(u.specularIntensityMap,v.specularIntensityMapTransform))}function m(v,u){u.matcap&&(v.matcap.value=u.matcap)}function x(v,u){const g=e.get(u).light;v.referencePosition.value.setFromMatrixPosition(g.matrixWorld),v.nearDistance.value=g.shadow.camera.near,v.farDistance.value=g.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function fy(n,e,t,i){let r={},s={},o=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(g,_){const M=_.program;i.uniformBlockBinding(g,M)}function c(g,_){let M=r[g.id];M===void 0&&(m(g),M=h(g),r[g.id]=M,g.addEventListener("dispose",v));const E=_.program;i.updateUBOMapping(g,E);const b=e.render.frame;s[g.id]!==b&&(d(g),s[g.id]=b)}function h(g){const _=f();g.__bindingPointIndex=_;const M=n.createBuffer(),E=g.__size,b=g.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,E,b),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,_,M),M}function f(){for(let g=0;g<a;g++)if(o.indexOf(g)===-1)return o.push(g),g;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(g){const _=r[g.id],M=g.uniforms,E=g.__cache;n.bindBuffer(n.UNIFORM_BUFFER,_);for(let b=0,A=M.length;b<A;b++){const T=Array.isArray(M[b])?M[b]:[M[b]];for(let y=0,S=T.length;y<S;y++){const C=T[y];if(p(C,b,y,E)===!0){const L=C.__offset,F=Array.isArray(C.value)?C.value:[C.value];let V=0;for(let q=0;q<F.length;q++){const W=F[q],J=x(W);typeof W=="number"||typeof W=="boolean"?(C.__data[0]=W,n.bufferSubData(n.UNIFORM_BUFFER,L+V,C.__data)):W.isMatrix3?(C.__data[0]=W.elements[0],C.__data[1]=W.elements[1],C.__data[2]=W.elements[2],C.__data[3]=0,C.__data[4]=W.elements[3],C.__data[5]=W.elements[4],C.__data[6]=W.elements[5],C.__data[7]=0,C.__data[8]=W.elements[6],C.__data[9]=W.elements[7],C.__data[10]=W.elements[8],C.__data[11]=0):(W.toArray(C.__data,V),V+=J.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,L,C.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(g,_,M,E){const b=g.value,A=_+"_"+M;if(E[A]===void 0)return typeof b=="number"||typeof b=="boolean"?E[A]=b:E[A]=b.clone(),!0;{const T=E[A];if(typeof b=="number"||typeof b=="boolean"){if(T!==b)return E[A]=b,!0}else if(T.equals(b)===!1)return T.copy(b),!0}return!1}function m(g){const _=g.uniforms;let M=0;const E=16;for(let A=0,T=_.length;A<T;A++){const y=Array.isArray(_[A])?_[A]:[_[A]];for(let S=0,C=y.length;S<C;S++){const L=y[S],F=Array.isArray(L.value)?L.value:[L.value];for(let V=0,q=F.length;V<q;V++){const W=F[V],J=x(W),X=M%E,re=X%J.boundary,he=X+re;M+=re,he!==0&&E-he<J.storage&&(M+=E-he),L.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=M,M+=J.storage}}}const b=M%E;return b>0&&(M+=E-b),g.__size=M,g.__cache={},this}function x(g){const _={boundary:0,storage:0};return typeof g=="number"||typeof g=="boolean"?(_.boundary=4,_.storage=4):g.isVector2?(_.boundary=8,_.storage=8):g.isVector3||g.isColor?(_.boundary=16,_.storage=12):g.isVector4?(_.boundary=16,_.storage=16):g.isMatrix3?(_.boundary=48,_.storage=48):g.isMatrix4?(_.boundary=64,_.storage=64):g.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",g),_}function v(g){const _=g.target;_.removeEventListener("dispose",v);const M=o.indexOf(_.__bindingPointIndex);o.splice(M,1),n.deleteBuffer(r[_.id]),delete r[_.id],delete s[_.id]}function u(){for(const g in r)n.deleteBuffer(r[g]);o=[],r={},s={}}return{bind:l,update:c,dispose:u}}class hy{constructor(e={}){const{canvas:t=qg(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;const m=new Uint32Array(4),x=new Int32Array(4);let v=null,u=null;const g=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=tr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const M=this;let E=!1;this._outputColorSpace=Mn;let b=0,A=0,T=null,y=-1,S=null;const C=new kt,L=new kt;let F=null;const V=new Ke(0);let q=0,W=t.width,J=t.height,X=1,re=null,he=null;const xe=new kt(0,0,W,J),De=new kt(0,0,W,J);let ot=!1;const mt=new Qa;let it=!1,Q=!1;const ne=new yt,Me=new O,Oe=new kt,Ae={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let tt=!1;function Kt(){return T===null?X:1}let U=i;function Et(R,k){return t.getContext(R,k)}try{const R={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Uu}`),t.addEventListener("webglcontextlost",de,!1),t.addEventListener("webglcontextrestored",Se,!1),t.addEventListener("webglcontextcreationerror",se,!1),U===null){const k="webgl2";if(U=Et(k,R),U===null)throw Et(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let qe,Be,Te,It,we,je,tn,Ht,D,w,G,K,ie,Z,Ie,ue,Re,Ce,ae,ve,ke,Pe,me,Ye;function z(){qe=new S1(U),qe.init(),Pe=new ry(U,qe),Be=new m1(U,qe,e,Pe),Te=new ny(U,qe),Be.reversedDepthBuffer&&d&&Te.buffers.depth.setReversed(!0),It=new T1(U),we=new VM,je=new iy(U,qe,Te,we,Be,Pe,It),tn=new v1(M),Ht=new y1(M),D=new Iv(U),me=new d1(U,D),w=new b1(U,D,It,me),G=new A1(U,w,D,It),ae=new w1(U,Be,je),ue=new g1(we),K=new GM(M,tn,Ht,qe,Be,me,ue),ie=new uy(M,we),Z=new XM,Ie=new KM(qe),Ce=new h1(M,tn,Ht,Te,G,p,l),Re=new ey(M,G,Be),Ye=new fy(U,It,Be,Te),ve=new p1(U,qe,It),ke=new E1(U,qe,It),It.programs=K.programs,M.capabilities=Be,M.extensions=qe,M.properties=we,M.renderLists=Z,M.shadowMap=Re,M.state=Te,M.info=It}z();const le=new ly(M,U);this.xr=le,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const R=qe.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=qe.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(R){R!==void 0&&(X=R,this.setSize(W,J,!1))},this.getSize=function(R){return R.set(W,J)},this.setSize=function(R,k,Y=!0){if(le.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=R,J=k,t.width=Math.floor(R*X),t.height=Math.floor(k*X),Y===!0&&(t.style.width=R+"px",t.style.height=k+"px"),this.setViewport(0,0,R,k)},this.getDrawingBufferSize=function(R){return R.set(W*X,J*X).floor()},this.setDrawingBufferSize=function(R,k,Y){W=R,J=k,X=Y,t.width=Math.floor(R*Y),t.height=Math.floor(k*Y),this.setViewport(0,0,R,k)},this.getCurrentViewport=function(R){return R.copy(C)},this.getViewport=function(R){return R.copy(xe)},this.setViewport=function(R,k,Y,j){R.isVector4?xe.set(R.x,R.y,R.z,R.w):xe.set(R,k,Y,j),Te.viewport(C.copy(xe).multiplyScalar(X).round())},this.getScissor=function(R){return R.copy(De)},this.setScissor=function(R,k,Y,j){R.isVector4?De.set(R.x,R.y,R.z,R.w):De.set(R,k,Y,j),Te.scissor(L.copy(De).multiplyScalar(X).round())},this.getScissorTest=function(){return ot},this.setScissorTest=function(R){Te.setScissorTest(ot=R)},this.setOpaqueSort=function(R){re=R},this.setTransparentSort=function(R){he=R},this.getClearColor=function(R){return R.copy(Ce.getClearColor())},this.setClearColor=function(){Ce.setClearColor(...arguments)},this.getClearAlpha=function(){return Ce.getClearAlpha()},this.setClearAlpha=function(){Ce.setClearAlpha(...arguments)},this.clear=function(R=!0,k=!0,Y=!0){let j=0;if(R){let H=!1;if(T!==null){const oe=T.texture.format;H=oe===Hu||oe===Bu||oe===ku}if(H){const oe=T.texture.type,ge=oe===pi||oe===Or||oe===ao||oe===lo||oe===Fu||oe===Ou,be=Ce.getClearColor(),_e=Ce.getClearAlpha(),Fe=be.r,He=be.g,Ue=be.b;ge?(m[0]=Fe,m[1]=He,m[2]=Ue,m[3]=_e,U.clearBufferuiv(U.COLOR,0,m)):(x[0]=Fe,x[1]=He,x[2]=Ue,x[3]=_e,U.clearBufferiv(U.COLOR,0,x))}else j|=U.COLOR_BUFFER_BIT}k&&(j|=U.DEPTH_BUFFER_BIT),Y&&(j|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",de,!1),t.removeEventListener("webglcontextrestored",Se,!1),t.removeEventListener("webglcontextcreationerror",se,!1),Ce.dispose(),Z.dispose(),Ie.dispose(),we.dispose(),tn.dispose(),Ht.dispose(),G.dispose(),me.dispose(),Ye.dispose(),K.dispose(),le.dispose(),le.removeEventListener("sessionstart",ri),le.removeEventListener("sessionend",pf),cr.stop()};function de(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function Se(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;const R=It.autoReset,k=Re.enabled,Y=Re.autoUpdate,j=Re.needsUpdate,H=Re.type;z(),It.autoReset=R,Re.enabled=k,Re.autoUpdate=Y,Re.needsUpdate=j,Re.type=H}function se(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function ee(R){const k=R.target;k.removeEventListener("dispose",ee),Ee(k)}function Ee(R){We(R),we.remove(R)}function We(R){const k=we.get(R).programs;k!==void 0&&(k.forEach(function(Y){K.releaseProgram(Y)}),R.isShaderMaterial&&K.releaseShaderCache(R))}this.renderBufferDirect=function(R,k,Y,j,H,oe){k===null&&(k=Ae);const ge=H.isMesh&&H.matrixWorld.determinant()<0,be=fm(R,k,Y,j,H);Te.setMaterial(j,ge);let _e=Y.index,Fe=1;if(j.wireframe===!0){if(_e=w.getWireframeAttribute(Y),_e===void 0)return;Fe=2}const He=Y.drawRange,Ue=Y.attributes.position;let rt=He.start*Fe,St=(He.start+He.count)*Fe;oe!==null&&(rt=Math.max(rt,oe.start*Fe),St=Math.min(St,(oe.start+oe.count)*Fe)),_e!==null?(rt=Math.max(rt,0),St=Math.min(St,_e.count)):Ue!=null&&(rt=Math.max(rt,0),St=Math.min(St,Ue.count));const Ft=St-rt;if(Ft<0||Ft===1/0)return;me.setup(H,j,be,Y,_e);let Pt,Tt=ve;if(_e!==null&&(Pt=D.get(_e),Tt=ke,Tt.setIndex(Pt)),H.isMesh)j.wireframe===!0?(Te.setLineWidth(j.wireframeLinewidth*Kt()),Tt.setMode(U.LINES)):Tt.setMode(U.TRIANGLES);else if(H.isLine){let ze=j.linewidth;ze===void 0&&(ze=1),Te.setLineWidth(ze*Kt()),H.isLineSegments?Tt.setMode(U.LINES):H.isLineLoop?Tt.setMode(U.LINE_LOOP):Tt.setMode(U.LINE_STRIP)}else H.isPoints?Tt.setMode(U.POINTS):H.isSprite&&Tt.setMode(U.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)ho("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Tt.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(qe.get("WEBGL_multi_draw"))Tt.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{const ze=H._multiDrawStarts,Dt=H._multiDrawCounts,ht=H._multiDrawCount,En=_e?D.get(_e).bytesPerElement:1,Hr=we.get(j).currentProgram.getUniforms();for(let Tn=0;Tn<ht;Tn++)Hr.setValue(U,"_gl_DrawID",Tn),Tt.render(ze[Tn]/En,Dt[Tn])}else if(H.isInstancedMesh)Tt.renderInstances(rt,Ft,H.count);else if(Y.isInstancedBufferGeometry){const ze=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Dt=Math.min(Y.instanceCount,ze);Tt.renderInstances(rt,Ft,Dt)}else Tt.render(rt,Ft)};function At(R,k,Y){R.transparent===!0&&R.side===ui&&R.forceSinglePass===!1?(R.side=Sn,R.needsUpdate=!0,Po(R,k,Y),R.side=rr,R.needsUpdate=!0,Po(R,k,Y),R.side=ui):Po(R,k,Y)}this.compile=function(R,k,Y=null){Y===null&&(Y=R),u=Ie.get(Y),u.init(k),_.push(u),Y.traverseVisible(function(H){H.isLight&&H.layers.test(k.layers)&&(u.pushLight(H),H.castShadow&&u.pushShadow(H))}),R!==Y&&R.traverseVisible(function(H){H.isLight&&H.layers.test(k.layers)&&(u.pushLight(H),H.castShadow&&u.pushShadow(H))}),u.setupLights();const j=new Set;return R.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;const oe=H.material;if(oe)if(Array.isArray(oe))for(let ge=0;ge<oe.length;ge++){const be=oe[ge];At(be,Y,H),j.add(be)}else At(oe,Y,H),j.add(oe)}),u=_.pop(),j},this.compileAsync=function(R,k,Y=null){const j=this.compile(R,k,Y);return new Promise(H=>{function oe(){if(j.forEach(function(ge){we.get(ge).currentProgram.isReady()&&j.delete(ge)}),j.size===0){H(R);return}setTimeout(oe,10)}qe.get("KHR_parallel_shader_compile")!==null?oe():setTimeout(oe,10)})};let vt=null;function xi(R){vt&&vt(R)}function ri(){cr.stop()}function pf(){cr.start()}const cr=new xp;cr.setAnimationLoop(xi),typeof self<"u"&&cr.setContext(self),this.setAnimationLoop=function(R){vt=R,le.setAnimationLoop(R),R===null?cr.stop():cr.start()},le.addEventListener("sessionstart",ri),le.addEventListener("sessionend",pf),this.render=function(R,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),le.enabled===!0&&le.isPresenting===!0&&(le.cameraAutoUpdate===!0&&le.updateCamera(k),k=le.getCamera()),R.isScene===!0&&R.onBeforeRender(M,R,k,T),u=Ie.get(R,_.length),u.init(k),_.push(u),ne.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),mt.setFromProjectionMatrix(ne,hi,k.reversedDepth),Q=this.localClippingEnabled,it=ue.init(this.clippingPlanes,Q),v=Z.get(R,g.length),v.init(),g.push(v),le.enabled===!0&&le.isPresenting===!0){const oe=M.xr.getDepthSensingMesh();oe!==null&&ll(oe,k,-1/0,M.sortObjects)}ll(R,k,0,M.sortObjects),v.finish(),M.sortObjects===!0&&v.sort(re,he),tt=le.enabled===!1||le.isPresenting===!1||le.hasDepthSensing()===!1,tt&&Ce.addToRenderList(v,R),this.info.render.frame++,it===!0&&ue.beginShadows();const Y=u.state.shadowsArray;Re.render(Y,R,k),it===!0&&ue.endShadows(),this.info.autoReset===!0&&this.info.reset();const j=v.opaque,H=v.transmissive;if(u.setupLights(),k.isArrayCamera){const oe=k.cameras;if(H.length>0)for(let ge=0,be=oe.length;ge<be;ge++){const _e=oe[ge];gf(j,H,R,_e)}tt&&Ce.render(R);for(let ge=0,be=oe.length;ge<be;ge++){const _e=oe[ge];mf(v,R,_e,_e.viewport)}}else H.length>0&&gf(j,H,R,k),tt&&Ce.render(R),mf(v,R,k);T!==null&&A===0&&(je.updateMultisampleRenderTarget(T),je.updateRenderTargetMipmap(T)),R.isScene===!0&&R.onAfterRender(M,R,k),me.resetDefaultState(),y=-1,S=null,_.pop(),_.length>0?(u=_[_.length-1],it===!0&&ue.setGlobalState(M.clippingPlanes,u.state.camera)):u=null,g.pop(),g.length>0?v=g[g.length-1]:v=null};function ll(R,k,Y,j){if(R.visible===!1)return;if(R.layers.test(k.layers)){if(R.isGroup)Y=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(k);else if(R.isLight)u.pushLight(R),R.castShadow&&u.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||mt.intersectsSprite(R)){j&&Oe.setFromMatrixPosition(R.matrixWorld).applyMatrix4(ne);const ge=G.update(R),be=R.material;be.visible&&v.push(R,ge,be,Y,Oe.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||mt.intersectsObject(R))){const ge=G.update(R),be=R.material;if(j&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Oe.copy(R.boundingSphere.center)):(ge.boundingSphere===null&&ge.computeBoundingSphere(),Oe.copy(ge.boundingSphere.center)),Oe.applyMatrix4(R.matrixWorld).applyMatrix4(ne)),Array.isArray(be)){const _e=ge.groups;for(let Fe=0,He=_e.length;Fe<He;Fe++){const Ue=_e[Fe],rt=be[Ue.materialIndex];rt&&rt.visible&&v.push(R,ge,rt,Y,Oe.z,Ue)}}else be.visible&&v.push(R,ge,be,Y,Oe.z,null)}}const oe=R.children;for(let ge=0,be=oe.length;ge<be;ge++)ll(oe[ge],k,Y,j)}function mf(R,k,Y,j){const H=R.opaque,oe=R.transmissive,ge=R.transparent;u.setupLightsView(Y),it===!0&&ue.setGlobalState(M.clippingPlanes,Y),j&&Te.viewport(C.copy(j)),H.length>0&&Co(H,k,Y),oe.length>0&&Co(oe,k,Y),ge.length>0&&Co(ge,k,Y),Te.buffers.depth.setTest(!0),Te.buffers.depth.setMask(!0),Te.buffers.color.setMask(!0),Te.setPolygonOffset(!1)}function gf(R,k,Y,j){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[j.id]===void 0&&(u.state.transmissionRenderTarget[j.id]=new sr(1,1,{generateMipmaps:!0,type:qe.has("EXT_color_buffer_half_float")||qe.has("EXT_color_buffer_float")?So:pi,minFilter:Lr,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:dt.workingColorSpace}));const oe=u.state.transmissionRenderTarget[j.id],ge=j.viewport||C;oe.setSize(ge.z*M.transmissionResolutionScale,ge.w*M.transmissionResolutionScale);const be=M.getRenderTarget(),_e=M.getActiveCubeFace(),Fe=M.getActiveMipmapLevel();M.setRenderTarget(oe),M.getClearColor(V),q=M.getClearAlpha(),q<1&&M.setClearColor(16777215,.5),M.clear(),tt&&Ce.render(Y);const He=M.toneMapping;M.toneMapping=tr;const Ue=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),u.setupLightsView(j),it===!0&&ue.setGlobalState(M.clippingPlanes,j),Co(R,Y,j),je.updateMultisampleRenderTarget(oe),je.updateRenderTargetMipmap(oe),qe.has("WEBGL_multisampled_render_to_texture")===!1){let rt=!1;for(let St=0,Ft=k.length;St<Ft;St++){const Pt=k[St],Tt=Pt.object,ze=Pt.geometry,Dt=Pt.material,ht=Pt.group;if(Dt.side===ui&&Tt.layers.test(j.layers)){const En=Dt.side;Dt.side=Sn,Dt.needsUpdate=!0,vf(Tt,Y,j,ze,Dt,ht),Dt.side=En,Dt.needsUpdate=!0,rt=!0}}rt===!0&&(je.updateMultisampleRenderTarget(oe),je.updateRenderTargetMipmap(oe))}M.setRenderTarget(be,_e,Fe),M.setClearColor(V,q),Ue!==void 0&&(j.viewport=Ue),M.toneMapping=He}function Co(R,k,Y){const j=k.isScene===!0?k.overrideMaterial:null;for(let H=0,oe=R.length;H<oe;H++){const ge=R[H],be=ge.object,_e=ge.geometry,Fe=ge.group;let He=ge.material;He.allowOverride===!0&&j!==null&&(He=j),be.layers.test(Y.layers)&&vf(be,k,Y,_e,He,Fe)}}function vf(R,k,Y,j,H,oe){R.onBeforeRender(M,k,Y,j,H,oe),R.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),H.onBeforeRender(M,k,Y,j,R,oe),H.transparent===!0&&H.side===ui&&H.forceSinglePass===!1?(H.side=Sn,H.needsUpdate=!0,M.renderBufferDirect(Y,k,j,H,R,oe),H.side=rr,H.needsUpdate=!0,M.renderBufferDirect(Y,k,j,H,R,oe),H.side=ui):M.renderBufferDirect(Y,k,j,H,R,oe),R.onAfterRender(M,k,Y,j,H,oe)}function Po(R,k,Y){k.isScene!==!0&&(k=Ae);const j=we.get(R),H=u.state.lights,oe=u.state.shadowsArray,ge=H.state.version,be=K.getParameters(R,H.state,oe,k,Y),_e=K.getProgramCacheKey(be);let Fe=j.programs;j.environment=R.isMeshStandardMaterial?k.environment:null,j.fog=k.fog,j.envMap=(R.isMeshStandardMaterial?Ht:tn).get(R.envMap||j.environment),j.envMapRotation=j.environment!==null&&R.envMap===null?k.environmentRotation:R.envMapRotation,Fe===void 0&&(R.addEventListener("dispose",ee),Fe=new Map,j.programs=Fe);let He=Fe.get(_e);if(He!==void 0){if(j.currentProgram===He&&j.lightsStateVersion===ge)return _f(R,be),He}else be.uniforms=K.getUniforms(R),R.onBeforeCompile(be,M),He=K.acquireProgram(be,_e),Fe.set(_e,He),j.uniforms=be.uniforms;const Ue=j.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Ue.clippingPlanes=ue.uniform),_f(R,be),j.needsLights=dm(R),j.lightsStateVersion=ge,j.needsLights&&(Ue.ambientLightColor.value=H.state.ambient,Ue.lightProbe.value=H.state.probe,Ue.directionalLights.value=H.state.directional,Ue.directionalLightShadows.value=H.state.directionalShadow,Ue.spotLights.value=H.state.spot,Ue.spotLightShadows.value=H.state.spotShadow,Ue.rectAreaLights.value=H.state.rectArea,Ue.ltc_1.value=H.state.rectAreaLTC1,Ue.ltc_2.value=H.state.rectAreaLTC2,Ue.pointLights.value=H.state.point,Ue.pointLightShadows.value=H.state.pointShadow,Ue.hemisphereLights.value=H.state.hemi,Ue.directionalShadowMap.value=H.state.directionalShadowMap,Ue.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Ue.spotShadowMap.value=H.state.spotShadowMap,Ue.spotLightMatrix.value=H.state.spotLightMatrix,Ue.spotLightMap.value=H.state.spotLightMap,Ue.pointShadowMap.value=H.state.pointShadowMap,Ue.pointShadowMatrix.value=H.state.pointShadowMatrix),j.currentProgram=He,j.uniformsList=null,He}function xf(R){if(R.uniformsList===null){const k=R.currentProgram.getUniforms();R.uniformsList=ua.seqWithValue(k.seq,R.uniforms)}return R.uniformsList}function _f(R,k){const Y=we.get(R);Y.outputColorSpace=k.outputColorSpace,Y.batching=k.batching,Y.batchingColor=k.batchingColor,Y.instancing=k.instancing,Y.instancingColor=k.instancingColor,Y.instancingMorph=k.instancingMorph,Y.skinning=k.skinning,Y.morphTargets=k.morphTargets,Y.morphNormals=k.morphNormals,Y.morphColors=k.morphColors,Y.morphTargetsCount=k.morphTargetsCount,Y.numClippingPlanes=k.numClippingPlanes,Y.numIntersection=k.numClipIntersection,Y.vertexAlphas=k.vertexAlphas,Y.vertexTangents=k.vertexTangents,Y.toneMapping=k.toneMapping}function fm(R,k,Y,j,H){k.isScene!==!0&&(k=Ae),je.resetTextureUnits();const oe=k.fog,ge=j.isMeshStandardMaterial?k.environment:null,be=T===null?M.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:ws,_e=(j.isMeshStandardMaterial?Ht:tn).get(j.envMap||ge),Fe=j.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,He=!!Y.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Ue=!!Y.morphAttributes.position,rt=!!Y.morphAttributes.normal,St=!!Y.morphAttributes.color;let Ft=tr;j.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(Ft=M.toneMapping);const Pt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,Tt=Pt!==void 0?Pt.length:0,ze=we.get(j),Dt=u.state.lights;if(it===!0&&(Q===!0||R!==S)){const pn=R===S&&j.id===y;ue.setState(j,R,pn)}let ht=!1;j.version===ze.__version?(ze.needsLights&&ze.lightsStateVersion!==Dt.state.version||ze.outputColorSpace!==be||H.isBatchedMesh&&ze.batching===!1||!H.isBatchedMesh&&ze.batching===!0||H.isBatchedMesh&&ze.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&ze.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&ze.instancing===!1||!H.isInstancedMesh&&ze.instancing===!0||H.isSkinnedMesh&&ze.skinning===!1||!H.isSkinnedMesh&&ze.skinning===!0||H.isInstancedMesh&&ze.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&ze.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&ze.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&ze.instancingMorph===!1&&H.morphTexture!==null||ze.envMap!==_e||j.fog===!0&&ze.fog!==oe||ze.numClippingPlanes!==void 0&&(ze.numClippingPlanes!==ue.numPlanes||ze.numIntersection!==ue.numIntersection)||ze.vertexAlphas!==Fe||ze.vertexTangents!==He||ze.morphTargets!==Ue||ze.morphNormals!==rt||ze.morphColors!==St||ze.toneMapping!==Ft||ze.morphTargetsCount!==Tt)&&(ht=!0):(ht=!0,ze.__version=j.version);let En=ze.currentProgram;ht===!0&&(En=Po(j,k,H));let Hr=!1,Tn=!1,Fs=!1;const Lt=En.getUniforms(),Nn=ze.uniforms;if(Te.useProgram(En.program)&&(Hr=!0,Tn=!0,Fs=!0),j.id!==y&&(y=j.id,Tn=!0),Hr||S!==R){Te.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Lt.setValue(U,"projectionMatrix",R.projectionMatrix),Lt.setValue(U,"viewMatrix",R.matrixWorldInverse);const xn=Lt.map.cameraPosition;xn!==void 0&&xn.setValue(U,Me.setFromMatrixPosition(R.matrixWorld)),Be.logarithmicDepthBuffer&&Lt.setValue(U,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&Lt.setValue(U,"isOrthographic",R.isOrthographicCamera===!0),S!==R&&(S=R,Tn=!0,Fs=!0)}if(H.isSkinnedMesh){Lt.setOptional(U,H,"bindMatrix"),Lt.setOptional(U,H,"bindMatrixInverse");const pn=H.skeleton;pn&&(pn.boneTexture===null&&pn.computeBoneTexture(),Lt.setValue(U,"boneTexture",pn.boneTexture,je))}H.isBatchedMesh&&(Lt.setOptional(U,H,"batchingTexture"),Lt.setValue(U,"batchingTexture",H._matricesTexture,je),Lt.setOptional(U,H,"batchingIdTexture"),Lt.setValue(U,"batchingIdTexture",H._indirectTexture,je),Lt.setOptional(U,H,"batchingColorTexture"),H._colorsTexture!==null&&Lt.setValue(U,"batchingColorTexture",H._colorsTexture,je));const zn=Y.morphAttributes;if((zn.position!==void 0||zn.normal!==void 0||zn.color!==void 0)&&ae.update(H,Y,En),(Tn||ze.receiveShadow!==H.receiveShadow)&&(ze.receiveShadow=H.receiveShadow,Lt.setValue(U,"receiveShadow",H.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(Nn.envMap.value=_e,Nn.flipEnvMap.value=_e.isCubeTexture&&_e.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&k.environment!==null&&(Nn.envMapIntensity.value=k.environmentIntensity),Tn&&(Lt.setValue(U,"toneMappingExposure",M.toneMappingExposure),ze.needsLights&&hm(Nn,Fs),oe&&j.fog===!0&&ie.refreshFogUniforms(Nn,oe),ie.refreshMaterialUniforms(Nn,j,X,J,u.state.transmissionRenderTarget[R.id]),ua.upload(U,xf(ze),Nn,je)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(ua.upload(U,xf(ze),Nn,je),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&Lt.setValue(U,"center",H.center),Lt.setValue(U,"modelViewMatrix",H.modelViewMatrix),Lt.setValue(U,"normalMatrix",H.normalMatrix),Lt.setValue(U,"modelMatrix",H.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){const pn=j.uniformsGroups;for(let xn=0,cl=pn.length;xn<cl;xn++){const ur=pn[xn];Ye.update(ur,En),Ye.bind(ur,En)}}return En}function hm(R,k){R.ambientLightColor.needsUpdate=k,R.lightProbe.needsUpdate=k,R.directionalLights.needsUpdate=k,R.directionalLightShadows.needsUpdate=k,R.pointLights.needsUpdate=k,R.pointLightShadows.needsUpdate=k,R.spotLights.needsUpdate=k,R.spotLightShadows.needsUpdate=k,R.rectAreaLights.needsUpdate=k,R.hemisphereLights.needsUpdate=k}function dm(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(R,k,Y){const j=we.get(R);j.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),we.get(R.texture).__webglTexture=k,we.get(R.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:Y,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,k){const Y=we.get(R);Y.__webglFramebuffer=k,Y.__useDefaultFramebuffer=k===void 0};const pm=U.createFramebuffer();this.setRenderTarget=function(R,k=0,Y=0){T=R,b=k,A=Y;let j=!0,H=null,oe=!1,ge=!1;if(R){const _e=we.get(R);if(_e.__useDefaultFramebuffer!==void 0)Te.bindFramebuffer(U.FRAMEBUFFER,null),j=!1;else if(_e.__webglFramebuffer===void 0)je.setupRenderTarget(R);else if(_e.__hasExternalTextures)je.rebindTextures(R,we.get(R.texture).__webglTexture,we.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const Ue=R.depthTexture;if(_e.__boundDepthTexture!==Ue){if(Ue!==null&&we.has(Ue)&&(R.width!==Ue.image.width||R.height!==Ue.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");je.setupDepthRenderbuffer(R)}}const Fe=R.texture;(Fe.isData3DTexture||Fe.isDataArrayTexture||Fe.isCompressedArrayTexture)&&(ge=!0);const He=we.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(He[k])?H=He[k][Y]:H=He[k],oe=!0):R.samples>0&&je.useMultisampledRTT(R)===!1?H=we.get(R).__webglMultisampledFramebuffer:Array.isArray(He)?H=He[Y]:H=He,C.copy(R.viewport),L.copy(R.scissor),F=R.scissorTest}else C.copy(xe).multiplyScalar(X).floor(),L.copy(De).multiplyScalar(X).floor(),F=ot;if(Y!==0&&(H=pm),Te.bindFramebuffer(U.FRAMEBUFFER,H)&&j&&Te.drawBuffers(R,H),Te.viewport(C),Te.scissor(L),Te.setScissorTest(F),oe){const _e=we.get(R.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+k,_e.__webglTexture,Y)}else if(ge){const _e=k;for(let Fe=0;Fe<R.textures.length;Fe++){const He=we.get(R.textures[Fe]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Fe,He.__webglTexture,Y,_e)}}else if(R!==null&&Y!==0){const _e=we.get(R.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,_e.__webglTexture,Y)}y=-1},this.readRenderTargetPixels=function(R,k,Y,j,H,oe,ge,be=0){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _e=we.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&ge!==void 0&&(_e=_e[ge]),_e){Te.bindFramebuffer(U.FRAMEBUFFER,_e);try{const Fe=R.textures[be],He=Fe.format,Ue=Fe.type;if(!Be.textureFormatReadable(He)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Be.textureTypeReadable(Ue)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=R.width-j&&Y>=0&&Y<=R.height-H&&(R.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+be),U.readPixels(k,Y,j,H,Pe.convert(He),Pe.convert(Ue),oe))}finally{const Fe=T!==null?we.get(T).__webglFramebuffer:null;Te.bindFramebuffer(U.FRAMEBUFFER,Fe)}}},this.readRenderTargetPixelsAsync=async function(R,k,Y,j,H,oe,ge,be=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _e=we.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&ge!==void 0&&(_e=_e[ge]),_e)if(k>=0&&k<=R.width-j&&Y>=0&&Y<=R.height-H){Te.bindFramebuffer(U.FRAMEBUFFER,_e);const Fe=R.textures[be],He=Fe.format,Ue=Fe.type;if(!Be.textureFormatReadable(He))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Be.textureTypeReadable(Ue))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const rt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,rt),U.bufferData(U.PIXEL_PACK_BUFFER,oe.byteLength,U.STREAM_READ),R.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+be),U.readPixels(k,Y,j,H,Pe.convert(He),Pe.convert(Ue),0);const St=T!==null?we.get(T).__webglFramebuffer:null;Te.bindFramebuffer(U.FRAMEBUFFER,St);const Ft=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Yg(U,Ft,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,rt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,oe),U.deleteBuffer(rt),U.deleteSync(Ft),oe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,k=null,Y=0){const j=Math.pow(2,-Y),H=Math.floor(R.image.width*j),oe=Math.floor(R.image.height*j),ge=k!==null?k.x:0,be=k!==null?k.y:0;je.setTexture2D(R,0),U.copyTexSubImage2D(U.TEXTURE_2D,Y,0,0,ge,be,H,oe),Te.unbindTexture()};const mm=U.createFramebuffer(),gm=U.createFramebuffer();this.copyTextureToTexture=function(R,k,Y=null,j=null,H=0,oe=null){oe===null&&(H!==0?(ho("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),oe=H,H=0):oe=0);let ge,be,_e,Fe,He,Ue,rt,St,Ft;const Pt=R.isCompressedTexture?R.mipmaps[oe]:R.image;if(Y!==null)ge=Y.max.x-Y.min.x,be=Y.max.y-Y.min.y,_e=Y.isBox3?Y.max.z-Y.min.z:1,Fe=Y.min.x,He=Y.min.y,Ue=Y.isBox3?Y.min.z:0;else{const zn=Math.pow(2,-H);ge=Math.floor(Pt.width*zn),be=Math.floor(Pt.height*zn),R.isDataArrayTexture?_e=Pt.depth:R.isData3DTexture?_e=Math.floor(Pt.depth*zn):_e=1,Fe=0,He=0,Ue=0}j!==null?(rt=j.x,St=j.y,Ft=j.z):(rt=0,St=0,Ft=0);const Tt=Pe.convert(k.format),ze=Pe.convert(k.type);let Dt;k.isData3DTexture?(je.setTexture3D(k,0),Dt=U.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(je.setTexture2DArray(k,0),Dt=U.TEXTURE_2D_ARRAY):(je.setTexture2D(k,0),Dt=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,k.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,k.unpackAlignment);const ht=U.getParameter(U.UNPACK_ROW_LENGTH),En=U.getParameter(U.UNPACK_IMAGE_HEIGHT),Hr=U.getParameter(U.UNPACK_SKIP_PIXELS),Tn=U.getParameter(U.UNPACK_SKIP_ROWS),Fs=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,Pt.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Pt.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Fe),U.pixelStorei(U.UNPACK_SKIP_ROWS,He),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Ue);const Lt=R.isDataArrayTexture||R.isData3DTexture,Nn=k.isDataArrayTexture||k.isData3DTexture;if(R.isDepthTexture){const zn=we.get(R),pn=we.get(k),xn=we.get(zn.__renderTarget),cl=we.get(pn.__renderTarget);Te.bindFramebuffer(U.READ_FRAMEBUFFER,xn.__webglFramebuffer),Te.bindFramebuffer(U.DRAW_FRAMEBUFFER,cl.__webglFramebuffer);for(let ur=0;ur<_e;ur++)Lt&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,we.get(R).__webglTexture,H,Ue+ur),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,we.get(k).__webglTexture,oe,Ft+ur)),U.blitFramebuffer(Fe,He,ge,be,rt,St,ge,be,U.DEPTH_BUFFER_BIT,U.NEAREST);Te.bindFramebuffer(U.READ_FRAMEBUFFER,null),Te.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(H!==0||R.isRenderTargetTexture||we.has(R)){const zn=we.get(R),pn=we.get(k);Te.bindFramebuffer(U.READ_FRAMEBUFFER,mm),Te.bindFramebuffer(U.DRAW_FRAMEBUFFER,gm);for(let xn=0;xn<_e;xn++)Lt?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,zn.__webglTexture,H,Ue+xn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,zn.__webglTexture,H),Nn?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,pn.__webglTexture,oe,Ft+xn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,pn.__webglTexture,oe),H!==0?U.blitFramebuffer(Fe,He,ge,be,rt,St,ge,be,U.COLOR_BUFFER_BIT,U.NEAREST):Nn?U.copyTexSubImage3D(Dt,oe,rt,St,Ft+xn,Fe,He,ge,be):U.copyTexSubImage2D(Dt,oe,rt,St,Fe,He,ge,be);Te.bindFramebuffer(U.READ_FRAMEBUFFER,null),Te.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Nn?R.isDataTexture||R.isData3DTexture?U.texSubImage3D(Dt,oe,rt,St,Ft,ge,be,_e,Tt,ze,Pt.data):k.isCompressedArrayTexture?U.compressedTexSubImage3D(Dt,oe,rt,St,Ft,ge,be,_e,Tt,Pt.data):U.texSubImage3D(Dt,oe,rt,St,Ft,ge,be,_e,Tt,ze,Pt):R.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,oe,rt,St,ge,be,Tt,ze,Pt.data):R.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,oe,rt,St,Pt.width,Pt.height,Tt,Pt.data):U.texSubImage2D(U.TEXTURE_2D,oe,rt,St,ge,be,Tt,ze,Pt);U.pixelStorei(U.UNPACK_ROW_LENGTH,ht),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,En),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Hr),U.pixelStorei(U.UNPACK_SKIP_ROWS,Tn),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Fs),oe===0&&k.generateMipmaps&&U.generateMipmap(Dt),Te.unbindTexture()},this.initRenderTarget=function(R){we.get(R).__webglFramebuffer===void 0&&je.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?je.setTextureCube(R,0):R.isData3DTexture?je.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?je.setTexture2DArray(R,0):je.setTexture2D(R,0),Te.unbindTexture()},this.resetState=function(){b=0,A=0,T=null,Te.reset(),me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return hi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=dt._getDrawingBufferColorSpace(e),t.unpackColorSpace=dt._getUnpackColorSpace()}}function dy(n,e,t){const i=n.clone(),r=e.clone().multiplyScalar(-Math.max(0,n.max.y+4)/e.y);return i.union(n.clone().translate(r)).expandByScalar(t)}function Bh(n,e,t,i){const r=n.min,s=n.max,o=new O;let a=t,l=i,c=0,h=0;for(const f of[r.x,s.x])for(const d of[r.y,s.y])for(const p of[r.z,s.z]){if(o.set(f,d,p).applyMatrix4(e.matrixWorldInverse),o.z>=-e.near)return;o.applyMatrix4(e.projectionMatrix);const m=(o.x+1)*t/2,x=(o.y+1)*i/2;a=Math.min(a,Math.floor(m)-2),l=Math.min(l,Math.floor(x)-2),c=Math.max(c,Math.ceil(m)+2),h=Math.max(h,Math.ceil(x)+2)}return a=Math.max(0,a),l=Math.max(0,l),{x:a,y:l,w:Math.max(0,Math.min(t,c)-a),h:Math.max(0,Math.min(i,h)-l)}}let Je=96,Hh=Vt.crossing.id,Bn=new Uint8Array(Je*Je),bp=Float64Array.from({length:Je*Je},(n,e)=>Ne(e%Je-48,Math.floor(e/Je)-48));const py=Array.from({length:192},(n,e)=>[Math.sin(e*Math.PI/96),Math.cos(e*Math.PI/96)]);let Ii=new Uint8Array(Je*Je),Qc=new Uint8Array(Ii.length),Rs=0,eu,Gh;const tf=new WeakMap;let fs;function tu(n){n?Bn.set(n):Bn.fill(0),fs=void 0}function Ep(n,e,t){const i=tf.get(n);return i&&i.x===n.x&&i.z===n.z&&i.sign===t&&i.range===e&&i.generation===Rs?i:void 0}let fa=new Uint32Array(Ii.length),ha=new Uint8Array(Ii.length);function Tp(n){Hh===n.id&&Je===n.fog||(Hh=n.id,Je=n.fog,Bn=new Uint8Array(Je*Je),bp=Float64Array.from({length:Je*Je},(e,t)=>Ne(t%Je-Je/2,Math.floor(t/Je)-Je/2)),Ii=new Uint8Array(Je*Je),Qc=new Uint8Array(Je*Je),fa=new Uint32Array(Je*Je),ha=new Uint8Array(Je*Je),eu=void 0,fs=void 0,Rs++)}function my(n,e,t){if(!(t!==void 0&&n===eu&&t===Gh)){eu=n,Gh=t,Ii.fill(0);for(const i of n)if(!(i.hp<=0||i.kind==="wall"||i.kind==="fence"))for(let r=Math.max(-e,Math.ceil(i.z-i.d/2));r<e&&r<i.z+i.d/2;r++)for(let s=Math.max(-e,Math.ceil(i.x-i.w/2));s<e&&s<i.x+i.w/2;s++)mi(B(s,r),i)&&(Ii[s+e+Je*(r+e)]=1);Ii.some((i,r)=>i!==Qc[r])&&(Rs++,Qc.set(Ii))}}function gy(n,e,t){Tp(nt(e));const i=Je/2;my(e,i,t);const r=n.flatMap(s=>$(s).map(o=>({man:o,range:vu(s.vehicle?.kind),sign:o.port?.sign??0})));return fs?.generation===Rs&&fs.observers.length===r.length&&r.every(({man:s,range:o,sign:a},l)=>Ep(s,o,a)===fs?.observers[l])?!1:(vy(n,i),fs={generation:Rs,observers:r.map(({man:s})=>tf.get(s))},!0)}function vy(n,e){for(let t=0;t<Bn.length;t++)Bn[t]=Bn[t]>50?108:48;for(const t of n)for(let i of $(t)){const r=vu(t.vehicle?.kind),s=i.port?.sign??0,o=Ep(i,r,s);if(o){for(let c=0;c<o.cells.length;c++)Bn[o.cells[c]]=255;continue}let a=0;const l=Ne(i.x,i.z);for(const[c,h]of py)if(!(i.port&&(h*i.port.sign<=0||Math.abs(c)>=3*Math.abs(h))))for(let f=0;f<r;f++){let d=Math.round(i.x+f*c),p=Math.round(i.z+f*h);if(d<-e||d>=e||p<-e||p>=e)break;let m=d+e+Je*(p+e);if(ha[m]||(ha[m]=1,fa[a++]=m,Bn[m]=255),Ii[m]&&(!i.port||f>1)||bp[m]>l+1.55)break}for(let c=0;c<a;c++)ha[fa[c]]=0;tf.set(i,{x:i.x,z:i.z,range:r,sign:s,generation:Rs,cells:fa.slice(0,a)})}}let zi=Vt.crossing;const Zt=new $u,Wt=new On(41,1,.3,230),_t=new hy({antialias:!1});document.body.append(_t.domElement);Zt.background=new Ke(14145216);Zt.fog=new Yu(14998212,.006);const ln=new Av(16772559,2.35);ln.position.set(-32,47,-18);ln.castShadow=!0;Object.assign(ln.shadow.camera,{left:-48,right:48,top:48,bottom:-48,far:140});ln.shadow.mapSize.set(2048,2048);ln.shadow.normalBias=.045;_t.shadowMap.enabled=!0;_t.shadowMap.autoUpdate=!1;_t.shadowMap.needsUpdate=!0;_t.shadowMap.type=Za;const wp=new Ev(14872063,9606013,1.72),ii=new $u;ii.background=Zt.background;ii.fog=Zt.fog;Zt.background=null;const Ap=ln.clone();Ap.castShadow=!1;Zt.add(Ap,wp);ii.add(ln,wp.clone());const zt=new O(0,0,5);let Fi=.27,Jt=46;function hn(n=0,e=1){Fi+=n,Jt=Xg.clamp(Jt*e,10,zi.id==="crossing"?80:120),zt.clampScalar(-zi.bound,zi.bound),Wt.position.set(Math.sin(Fi)*.73,.69,Math.cos(Fi)*.73).multiplyScalar(Jt).add(zt),Wt.lookAt(zt),Wt.updateMatrixWorld()}let Rp=1;function Cp(n=1,e=1){Rp=e;const t=e<=1?G0:Za;if(_t.shadowMap.type!==t){_t.shadowMap.type=t;const r=new Set;ii.traverse(s=>{if(s instanceof jt&&s.receiveShadow)for(const o of Array.isArray(s.material)?s.material:[s.material])r.add(o)});for(const s of r)s.needsUpdate=!0;wo()}const i=[512,1024,1536,2048][e];ln.shadow.mapSize.x!==i&&(ln.shadow.map?.dispose(),ln.shadow.map=null,ln.shadow.mapSize.set(i,i),_t.shadowMap.needsUpdate=!0,vs=""),_t.setPixelRatio(n),_t.setSize(innerWidth,innerHeight),Wt.aspect=innerWidth/innerHeight,Wt.updateProjectionMatrix(),hn()}const Xs=new Cv,xy=new $i(new O(0,1,0),0);function Rn(n,e){Xs.setFromCamera(new et(n/innerWidth*2-1,1-e/innerHeight*2),Wt);const t=Xs.ray.intersectPlane(xy,new O);for(let i=0;i<5;i++)Xs.ray.at((Ne(t.x,t.z)-Xs.ray.origin.y)/Xs.ray.direction.y,t);return t}const Ia=new sr(1,1);Ia.depthTexture=new ju(1,1);let vs="",Da=0,ro="";const La=new $u;La.background=ii.background;La.fog=ii.fog;const Di=new dp(Bn,Je,Je,Ja);Di.magFilter=Di.minFilter=Qn;const Pp=new yt,kr=new jt(new Wn(2,2),new ki({uniforms:{vision:{value:Di},fogSpan:{value:Je},playableBound:{value:35.5},inverseVP:{value:Pp},img:{value:Ia.texture},depth:{value:Ia.depthTexture}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`uniform mat4 inverseVP;uniform sampler2D img,depth,vision;uniform float fogSpan,playableBound;varying vec2 v;void main(){
gl_FragDepth=texture2D(depth,v).r;
vec4 world=inverseVP*vec4(v*2.-1.,gl_FragDepth*2.-1.,1.);
vec2 pos=world.xz/world.w;
float visibility=texture2D(vision,(pos+fogSpan*.5+.5)/fogSpan).r;
if(max(abs(pos.x),abs(pos.y))>playableBound)visibility*=.56;
gl_FragColor=texture2D(img,v);
gl_FragColor.rgb=mix(vec3(.009,.019,.026),gl_FragColor.rgb,visibility);
#include <colorspace_fragment>
}`}));kr.frustumCulled=!1;kr.renderOrder=-100;Zt.add(kr);let Er,Ip=96;function _y(n){if(zi.id===n.id&&Di.image.width===n.fog)return;zi=n,Tp(n),Di.dispose(),Di.image={data:Bn,width:Je,height:Je},Di.needsUpdate=!0,kr.material.uniforms.fogSpan.value=Je,kr.material.uniforms.playableBound.value=n.bound+.5;const e=n.id==="crossing"?48:n.extent*4/3;Ip=e*2,Object.assign(ln.shadow.camera,{left:-e,right:e,top:e,bottom:-e,far:n.id==="crossing"?140:n.extent*5}),ln.position.set(-32,47,-18).multiplyScalar(e/48),ln.shadow.camera.updateProjectionMatrix(),Wt.far=Math.max(230,n.extent*4),Wt.updateProjectionMatrix(),hn(),wo()}function wo(n){if(n&&vs&&!_t.shadowMap.needsUpdate){Er=n,_t.shadowMap.needsUpdate=!0;return}Er=void 0,vs="",_t.shadowMap.needsUpdate=!0}const nf=()=>[zt.x,zt.z,Fi,Jt].join();function Dp(){ro=nf(),Da=0}function My(){return performance.now()<Da||ro!==nf()}let nu=!1;function yy(){nu=!1;let{width:n,height:e}=_t.domElement;const t=nf(),i=performance.now();ro&&t!==ro&&(Da=i+220),ro=t;const r=i<Da,s=[n,e,t].join();if(vs!==s||Er||!r&&_t.shadowMap.needsUpdate){nu=!0;const a=Ia,l=1;a.setSize(Math.round(n*l),Math.round(e*l));const c=ii.userData.cutaway?.();c&&(_t.shadowMap.needsUpdate=!0);const h=ln.shadow.map;if(Er&&!r&&!c&&vs===s&&h){const d=4*Ip/h.width,p=Bh(Er,ln.shadow.camera,h.width,h.height);p&&(h.scissor.set(p.x,p.y,p.w,p.h),h.scissorTest=!0);const m=Bh(dy(Er,ln.position,d),Wt,a.width,a.height);m&&(a.scissor.set(m.x,m.y,m.w,m.h),a.scissorTest=!0)}Er=void 0;const f=_t.shadowMap.needsUpdate;r&&(_t.shadowMap.needsUpdate=!1),_t.setRenderTarget(a),_t.render(ii,Wt),a.scissorTest=!1,h&&(h.scissorTest=!1),_t.setRenderTarget(null),r&&(_t.shadowMap.needsUpdate=f),kr.material.uniforms.img.value=a.texture,kr.material.uniforms.depth.value=a.depthTexture,Pp.multiplyMatrices(Wt.matrixWorld,Wt.projectionMatrixInverse),vs=s}const o=_t.shadowMap.needsUpdate;return _t.shadowMap.needsUpdate=!1,_t.render(Zt,Wt),_t.shadowMap.needsUpdate=o,r}const Ti=document.createElementNS("http://www.w3.org/2000/svg","svg");Ti.id="fireArc";Ti.innerHTML='<path id="fan"/><path id="axis"/><path id="tip"/>';let Vh="",Wh=[],Xh;function Sy(n,e,t,i,r){Ti.parentElement||document.getElementById("hud").prepend(Ti);const s=n?.mg?$(n):[],o=n&&lr(n);if(!n||!o||s.length<2||n.boarding!=null||s.some(C=>C.route.length||C.walk>.2)){Ti.style.display="none";return}Ti.style.display="block",Ti.classList.toggle("ready",xu(n));const a=[o.x,o.z,n.axis,o.port?.sign,t].join();(Xh!==e||a!==Vh)&&(Xh=e,Vh=a,Wh=Fm(o,n.axis,e));const l=C=>C.x.toFixed(1)+" "+C.z.toFixed(1),c=C=>new O(C.x,Ne(C.x,C.z)+.18,C.z).applyMatrix4(Wt.matrixWorldInverse),h=C=>{const L=C.clone().applyMatrix4(Wt.projectionMatrix);return{x:(L.x+1)*i/2,z:(1-L.y)*r/2}},f=c(o),d=Wh.map(c),p=-Wt.near,m=(C,L)=>C.clone().lerp(L,(p-C.z)/(L.z-C.z)),x=[f,...d],v=[];let u=x[x.length-1];for(const C of x)C.z<=p!=u.z<=p&&v.push(m(u,C)),C.z<=p&&v.push(C),u=C;if(v.length<3){Ti.style.display="none";return}const g=(C,L)=>{const F=Ti.children[C];F.getAttribute("d")!==L&&F.setAttribute("d",L)};g(0,"M"+v.map(C=>l(h(C))).join("L")+"Z");const _=d[32];if(f.z>p&&_.z>p){g(1,""),g(2,"");return}const M=h(f.z>p?m(f,_):f),E=h(_.z>p?m(f,_):_),b=P(M,E);g(1,"M"+l(M)+"L"+l(E));const A=(E.x-M.x)/(b||1),T=(E.z-M.z)/(b||1),y=(C,L)=>l({x:M.x+A*C-T*L,z:M.z+T*C+A*L}),S=Math.min(b-3,58);g(2,b<22?"":"M"+y(S-11,6)+"L"+y(S,0)+"L"+y(S-11,-6))}function Ua(n){return n instanceof Uint8Array?n.slice():Array.isArray(n)?n.map(Ua):n&&typeof n=="object"?Object.fromEntries(Object.entries(n).map(([e,t])=>[e,Ua(t)])):n}function by(n,e){const{random:t,...i}=n;return Ua({schema:n.armies.includes(2)||n.worldId!=="crossing"?2:1,state:i,view:e,at:Date.now()})}function Ey(n){const e=Vt[n.state?.worldId??"crossing"];if(!e||n.schema!==1&&n.schema!==2||!Array.isArray(n.state?.squads)||!n.state.blocks?.length||n.view.fog.length!==e.fog*e.fog||n.state.winner!==-1)throw new Error("Несовместимое сохранение");const t=Ua(n.state),i=new Tu(t.blocks);Object.assign(i,t),_s(i.blocks,i.worldId),i.supply&&(i.supply.worldId??=i.worldId);for(const r of i.squads){r.army??=i.armies[r.team],r.axis??=r.men[r.gunner]?.angle??(r.team?0:Math.PI),r.morale??=1,r.regroupUntil??=0;const s=r.men[r.gunner];r.beltTime??=r.mg&&r.belt===24&&s?.reload>0?Math.max(0,s.cool):0,r.strength??=r.men.filter(o=>o.hp>0).length,r.byRush??=!1,r.bounding??=!1,r.leg??=0,r.wave??=0,r.stance??=0,r.entry??=1,r.inside??=!1;for(const o of r.men)o.covering??=!1,o.fireteam??=r.men.indexOf(o)%2,o.pose??=0,o.alert??=0,o.fatigue??=0}return i}let xr;function Lp(){if(xr)return xr;const n=new Promise((e,t)=>{let i=!1;const r=indexedDB.open("pereprava",1),s=o=>{i=!0,t(o)};r.onupgradeneeded=()=>r.result.createObjectStore("matches"),r.onsuccess=()=>{const o=r.result;if(i){o.close();return}const a=()=>{xr===n&&(xr=void 0)};o.onversionchange=()=>{o.close(),a()},o.onclose=a,e(o)},r.onerror=()=>s(r.error),r.onblocked=()=>s(new Error("Хранилище занято"))});return xr=n,n.catch(()=>{xr===n&&(xr=void 0)}),n}async function Ty(n,e){const t=await Lp();await new Promise((i,r)=>{const s=t.transaction("matches","readwrite");s.oncomplete=()=>i(),s.onabort=()=>r(s.error),s.objectStore("matches").put(e,n)})}async function wy(n){const e=await Lp();return new Promise((t,i)=>{const r=e.transaction("matches").objectStore("matches").get(n);r.onsuccess=()=>t(r.result),r.onerror=()=>i(r.error)})}const qh=n=>document.getElementById(n);let qs=0;function Up(n,e,t,i,r){return Ty(t,by(n,{x:zt.x,z:zt.z,yaw:Fi,zoom:Jt,selected:[...e],groups:i.map(s=>[...s]),reports:[...r.values()],fog:Bn.slice()}))}function Np(n,e,t,i,r){const s=++qs,o=qh("save");o&&(o.onclick=async()=>{try{await Up(n,e,"manual",t,i),qs===s&&(o.textContent="Сохранено",Np(n,e,t,i,r))}catch{qs===s&&(o.textContent="Ошибка записи")}});for(const a of["manual","auto"]){const l=qh(a);wy(a).then(c=>{if(!c||qs!==s)return;l.hidden=!1;const h=(a==="auto"?"Авто":"Загрузить")+" · "+(c.state.player===1?"ГЕР":_a[c.state.armies?.[c.state.player]??c.state.player])+" "+Math.floor(c.state.time)+" с",f=Vt[c.state.worldId??"crossing"]?.name??"Неизвестная карта",d=document.createElement("span"),p=document.createElement("span");d.className="saveSummary",d.textContent=h,p.className="saveWorld",p.textContent=f,l.replaceChildren(d,p),l.title=l.ariaLabel=h+" · "+f,l.onclick=()=>{try{r(Ey(c),c.view)}catch{l.textContent="Ошибка чтения",l.title=l.ariaLabel="Ошибка чтения сохранения"}}}).catch(()=>{o&&qs===s&&(o.textContent="Нет доступа")})}}let po=[];const rf=new Map,Ao=new Map;let mo=0,Ur=0,iu=[];function Ay(n,e){if(mo!==n||Ur!==e){iu=[];const t=Math.max(70,(n-160)/10),i=Math.max(36,(e-158)/8);for(let r=84;r<=e-74;r+=i)for(let s=80;s<=n-80;s+=t)iu.push(B(s,r))}mo=n,Ur=e,po=[],rf.clear(),Ao.clear()}function ea(n,e,t){po.push({...n,w:e,h:t})}function Ry(n,e){po.push({...n,w:e*1.35,h:e})}const sf=[[0,0],[0,-29],[0,29],[-48,0],[48,0],[-48,-29],[48,-29],[0,-58],[-90,0],[90,0],[0,58]],Cy=[...sf,[-140,0],[140,0],[-140,-29],[140,-29],[-140,29],[140,29]],Py=[[0,0],[-140,0],[140,0],[0,-36],[0,36],[-140,-36],[140,-36],[-140,36],[140,36],[0,-72],[0,72]];function Na(n,e,t,i=sf){if(!(n.x<0||n.x>mo||n.z<0||n.z>Ur-45))for(const[r,s]of i){const o=n.x+r,a=n.z+s;if(!(a<t+54||a>Ur-74||o<e/2||o>mo-e/2)&&!(o<Math.min(153,Ur*.22+18)+e/2&&a<Ur*.22+48)&&!po.some(l=>Math.abs(l.x-o)<(l.w+e)/2+4&&Math.abs(l.z-a)<(l.h+t)/2+4))return po.push({x:o,z:a,w:e,h:t}),B(o,a)}}function Iy(n,e,t){const i=Na(B(e.x,e.z-13),t?107:50,23,Ao.size?Cy:sf);return i&&rf.set(n,i),i}function Dy(n,e){return Na(n,Math.max(48,e.length*7+10),14)}function Ly(n,e){let t=Na(e,132,30,Py);if(!t&&e.x>=0&&e.x<=mo&&e.z>=0&&e.z<=Ur-45){const i=iu.map(r=>[r.x-e.x,r.z-e.z]).sort((r,s)=>r[0]*r[0]+r[1]*r[1]-s[0]*s[0]-s[1]*s[1]);t=Na(e,132,30,i)}return t&&Ao.set(n,t),t}const Yh=.32;function zp(n,e){return Math.abs(e)>(Math.abs(n)<3.8?3.85:3.15)}function Uy(){let n=new Map,e=-1;return{reset(){n.clear(),e=-1},update(t,i,r){const s=new Map;(i<e||i-e>.5)&&n.clear(),e=i;for(const o of t){const a=o.men[0];if(!o.vehicle||!a?.hp)continue;const l=o.vehicle.kind,c=l==="scout",h=c?1:l==="carrier"?1.04:l==="light"?1.06:l==="heavy"?1.19*1.16:1.19,f=c?.32:l==="heavy"?.69:l==="carrier"||l==="light"?.46:.59;for(const d of[-1,1]){const p=o.id*2+(d===1?1:0),m=a.x+Math.cos(a.angle)*h*d,x=a.z-Math.sin(a.angle)*h*d,v=n.get(p),u={x:m,z:x,remaining:Yh};if(s.set(p,u),!v)continue;const g=m-v.x,_=x-v.z,M=Math.hypot(g,_);if(M>5)continue;let E=v.remaining;for(;E<=M;E+=Yh){const b=v.x+g*E/M,A=v.z+_*E/M;zp(b,A)&&r({x:b,z:A,width:f,tire:c,angle:Math.atan2(g,_)})}u.remaining=E-M}}n=s}}}function Ny(n){return{clouds:n?Math.min(10,Math.floor(80/n)):0,fragments:n?Math.min(9,Math.floor(96/n)):0}}function zy(n,e,t,i,r){const s=n.createBufferSource(),o=n.createGain(),a=n.createStereoPanner();let l=!1;function c(h){l||(l=!0,s.onended=null,h&&s.stop(),s.disconnect(),o.disconnect(),a.disconnect(),r())}return s.buffer=e,s.loop=i,o.gain.value=0,s.connect(o).connect(a).connect(t),s.onended=()=>c(!1),s.start(),{source:s,gain:o,pan:a,dispose:()=>c(!0)}}let Dn,go;const Ji={},$h=new WeakSet,ql=new WeakMap,jh=new WeakMap,oi=new Map,za=new Set;let Yl=0,Zh=-1;function of(){if(!Dn){let n;try{n=new AudioContext;const e=n.createGain();e.gain.value=0,e.connect(n.destination),Dn=n,go=e,Dn.suspend().catch(console.warn)}catch(e){return n?.close().catch(console.warn),console.warn(e),!1}for(let e of["rifle","impact","cannon","motor","reload","stride","crash","breeze","distant"])fetch("./"+e+".wav").then(t=>t.arrayBuffer()).then(t=>Dn.decodeAudioData(t)).then(t=>Ji[e]=t).catch(console.warn)}return!0}function Fy(){of()&&Dn.resume().catch(console.warn)}function Oy(){if(Dn){go.gain.cancelScheduledValues(Dn.currentTime),go.gain.value=0;for(const n of za)n.dispose();for(const n of oi.values())n.dispose();oi.clear(),Dn.suspend().catch(console.warn)}}function ru(n,e){const t=zy(Dn,n,go,e,()=>za.delete(t));return e||za.add(t),t}function Fp(n,e,t){const i=e.x-zt.x,r=e.z-zt.z,s=t/(1+Math.hypot(i,r,Jt*.25)*.075);n.gain.gain.setTargetAtTime(s,Dn.currentTime,.012),n.pan.pan.value=Math.max(-1,Math.min(1,(i*Math.cos(Fi)-r*Math.sin(Fi))/Math.max(8,Jt*.43)))}function Ys(n,e,t,i=10){if(!Ji[n]||za.size>=i)return;const r=ru(Ji[n],!1);Fp(r,e,t)}function ky(n,e,t,i){if(!Dn)return;go.gain.setTargetAtTime(i?0:1,Dn.currentTime,.016),t<Zh&&(Yl=0),Zh=t;const r=new Set;if(!i){Ji.breeze&&(oi.has(-1)||oi.set(-1,ru(Ji.breeze,!0)),oi.get(-1).gain.gain.setTargetAtTime(.33,Dn.currentTime,.4),r.add(-1)),t>=Yl&&Ji.distant&&(Ys("distant",{x:-20,z:0},.5,5),Yl=t+18+6*Math.sin(t));for(const s of n)if(!$h.has(s)){if($h.add(s),s.age>.2)continue;const o=s.kind==="rocket"?"cannon":s.kind==="bounce"?"impact":s.kind??"rifle";Ys(o,s.from,s.kind?.66:.32,s.kind?10:7),s.breakage&&Ys("crash",s.from,.75)}for(const s of e)if(s.vehicle&&s.men[0].hp>0&&Ji.motor){const o=s.men[0];oi.has(s.id)||oi.set(s.id,ru(Ji.motor,!0));const a=oi.get(s.id);r.add(s.id),a.source.playbackRate.value=.79+o.walk*.08,Fp(a,o,.08+o.walk*.025)}else if(!s.vehicle){for(const o of s.men)if(o.hp>0){const a=Math.floor(o.phase/Math.PI);o.walk>.15&&ql.has(o)&&ql.get(o)!==a&&Ys("stride",o,.095,3),ql.set(o,a),o.reload>0&&o.reload>(jh.get(o)??0)&&Ys("reload",o,.35,6),jh.set(o,o.reload)}}}for(const[s,o]of oi)r.has(s)||(o.dispose(),oi.delete(s))}const ji=new vi(new gi,new vn({color:16768914}),64);ji.frustumCulled=!1;const rl=new jt(new Us(4.27,4.36,72),new vn({color:16766856,transparent:!0,opacity:.76}));rl.rotation.x=-Math.PI/2;rl.position.y=.21;Zt.add(ji,rl);function By(){const n=document.createElement("canvas");n.width=n.height=64;const e=n.getContext("2d");let t=e.createRadialGradient(32,32,1,32,32,31);return t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.48,"rgba(255,255,255,.62)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,64,64),new el(n)}const af=By(),Jn=new vi(new Wn(2.4,2.4),new vn({transparent:!0,map:af,opacity:.87,depthWrite:!1}),100);Jn.frustumCulled=!1;Zt.add(Jn);const Hy=new Ke;let su=100;function as(n,e,t,i,r){Jn.count>=su||(gt.quaternion.copy(Wt.quaternion),gt.position.set(n,e,t),gt.scale.setScalar(i),gt.updateMatrix(),Jn.setMatrixAt(Jn.count,gt.matrix),Jn.setColorAt(Jn.count++,Hy.setHex(r)))}const Tr=new vi(new gi,new vn({color:5982517}),96);Tr.frustumCulled=!1;Zt.add(Tr);const Gy=[0,1].map(()=>{const n=new jt(new Us(bn-.17,bn,48),new vn({color:16734262,transparent:!0,depthTest:!1,depthWrite:!1}));return n.rotation.x=-Math.PI/2,n.renderOrder=8,Zt.add(n),n}),gt=new Xt;function lf(n,e,t,i,r){ky(n,i,r,e),Tr.count=0,Jn.count=0;const s=Math.max(0,n.length-32);let o=0;for(let c=s;c<n.length;c++){const h=n[c].kind;(h==="impact"||h==="bounce")&&o++}const{clouds:a,fragments:l}=Ny(o);su=100-o*a,Xy(i,r),Gy.forEach((c,h)=>{const f=t.find(d=>d.team===h&&d.kind==="barrage");c.visible=!!f,f&&(c.material.opacity=.6+.3*Math.sin(r*8),c.position.set(f.from.x,Ne(f.from.x,f.from.z)+.1,f.from.z))});for(const c of t){if(c.kind==="barrage"){const p=c.duration-c.age;p<.55&&as(c.to.x,Ne(c.to.x,c.to.z)+p*30,c.to.z,.24,16766618);continue}const h=c.age/c.duration,f=c.from.x+(c.to.x-c.from.x)*h,d=c.from.z+(c.to.z-c.from.z)*h;as(f,Ne(f,d)+2-h+.7*Math.sin(Math.PI*h),d,.165,16768132)}for(const c of i)if(c.vehicle&&c.men[0].hp<60){const h=c.men[0];for(let f=0;f<9;f++){const d=(r*.45+f/9)%1;as(h.x+1.6*d,Ne(h.x,h.z)+1.6+d*4,h.z+.28*Math.sin(f),.25+d*.55,h.hp<=0&&d<.18?16748327:3552305)}}ji.count=0;for(let c=s;c<n.length;c++){const h=n[c];let f=h.from,d=h.to;if(h.kind==="impact"||h.kind==="bounce"){su+=a;const x=h.age;for(let v=0;v<l;v++){const u=Math.floor(v*9/l),g=.18+(2+u*.47)*x-6*x*x;g<=0||(gt.position.set(f.x+Math.cos(u*2.4)*x*3,Ne(f.x,f.z)+g,f.z+Math.sin(u*2.4)*x*3),gt.rotation.set(u+x*8,u-x*4,x*9),gt.scale.set(.12,.1,.27),gt.updateMatrix(),Tr.count<96&&Tr.setMatrixAt(Tr.count++,gt.matrix))}for(let v=0;v<a;v++){const u=a===10?v:v*2*Math.PI/a;as(f.x+Math.cos(u)*Math.min(.25,x)*7+x,Ne(f.x,f.z)+.3+x*(u+2)*.28,f.z+Math.sin(u)*Math.min(.25,x)*7,(.55+Math.sqrt(x)*1.7)*(1-x/1.2),h.age<.1?16758849:8680284)}continue}if(h.kind==="cannon"){const x=4/Math.max(1,Math.hypot(f.x-d.x,f.z-d.z));as(f.x+(d.x-f.x)*x,Ne(f.x,f.z)+2,f.z+(d.z-f.z)*x,.6-h.age*2,16760649);continue}let p=new O(f.x,Ne(f.x,f.z)+(h.muzzle??1.4),f.z),m=new O(d.x,Ne(d.x,d.z)+(h.chest??1),d.z);gt.position.copy(p).lerp(m,.17+h.age*4),gt.lookAt(m),gt.scale.set(.042,.042,p.distanceTo(m)*.23),gt.updateMatrix(),ji.setMatrixAt(ji.count++,gt.matrix),gt.position.copy(p).lerp(m,Math.min(1,1.3/Math.max(.01,p.distanceTo(m)))),gt.scale.setScalar(.17),gt.updateMatrix(),ji.setMatrixAt(ji.count++,gt.matrix)}Tr.instanceMatrix.needsUpdate=!0,Jn.instanceMatrix.needsUpdate=!0,Jn.instanceColor&&(Jn.instanceColor.needsUpdate=!0),ji.instanceMatrix.needsUpdate=!0}const wr=new vi(new Wn(2.9,2.9),new vn({map:af,color:1904904,transparent:!0,opacity:.72,depthWrite:!1}),96);wr.frustumCulled=!1;Zt.add(wr);let Kh;function Vy(n){if(!(wr.count===n.length&&Kh===n.at(-1))){Kh=n.at(-1),wr.count=0;for(const{x:e,z:t}of n)gt.rotation.set(-Math.PI/2+Math.atan((Ne(e,t-1)-Ne(e,t+1))*.5),Math.atan((Ne(e-1,t)-Ne(e+1,t))*.5),0),gt.position.set(e,Ne(e,t)+.055,t),gt.scale.set(1.15,.92,1),gt.updateMatrix(),wr.setMatrixAt(wr.count++,gt.matrix);wr.instanceMatrix.needsUpdate=!0}}const Ar=new vi(new Wn(1,1),new vn({map:af,transparent:!0,color:1511689,opacity:.66,depthWrite:!1}),160);function Op(n,e){const t=document.createElement("canvas");t.width=64,t.height=48;const i=t.getContext("2d"),r=(l,c,h,f,d)=>{i.fillStyle="rgba(255,255,255,"+d+")",i.fillRect(l,c,h,f)},s=i.createLinearGradient(0,0,64,0);for(const[l,c]of[[0,0],[.15,.42],[.85,.42],[1,0]])s.addColorStop(l,"rgba(255,255,255,"+c+")");if(i.fillStyle=s,i.fillRect(0,0,64,48),n){for(const l of[7,21,35,49])r(l,0,7,48,.58);for(let l=0;l<4;l++)r(4,12*l,56,4,.45)}else for(const l of[2,24]){r(5,l,54,14,.62),r(12,l+4,40,5,.88);for(const c of[0,56])r(c,l+5,8,13,.68)}const o=new vi(new Wn(1,.34),new vn({map:new el(t),color:3548953,transparent:!0,opacity:.48,depthWrite:!1}),e);o.count=0,o.name=n?"tire-marks":"tread-marks",o.frustumCulled=!1,o.renderOrder=-12,Zt.add(o);let a=0;return{clear(){a=o.count=0},stamp(l){o.setMatrixAt(a,Gp(l.x,l.z,l.angle,l.width,1)),a=(a+1)%e,o.count=Math.min(o.count+1,e),o.instanceMatrix.needsUpdate=!0}}}const kp=Op(!1,640),Bp=Op(!0,240),Hp=Uy();Ar.frustumCulled=!1;Zt.add(Ar);let da=-1;function Wy(n,e){return Math.abs(n)<3.5&&Math.abs(e)<3.54?.17:Ne(n,e)+.055}function Gp(n,e,t,i,r){const s=Math.atan((Ne(n,e-1)-Ne(n,e+1))*.5),o=Math.atan((Ne(n+1,e)-Ne(n-1,e))*.5);return gt.position.set(n,Wy(n,e),e),gt.rotation.set(s,0,o),gt.rotateY(t),gt.rotateX(-Math.PI/2),gt.scale.set(i,r,1),gt.updateMatrix(),gt.matrix}function ou(){Hp.reset(),kp.clear(),Bp.clear(),da=-1}function Xy(n,e){(e<da||da<0)&&ou(),da=e,Hp.update(n,e,t=>(t.tire?Bp:kp).stamp(t)),Ar.count=0;for(const t of n)for(const i of t.men)if(!(i.hp<=0)){if(!t.vehicle){Ar.count<160&&Ar.setMatrixAt(Ar.count++,Gp(i.x+.2,i.z+.11,i.angle,1.08,1.35));continue}if(!(i.walk<.08))for(let r=0;r<3;r++){const s=(e*1.4+r/3)%1,o=i.x-1.9*Math.sin(i.angle)*Math.sign(t.vehicle.speed)+.35*r,a=i.z-1.9*Math.cos(i.angle)*Math.sign(t.vehicle.speed);zp(o,a)&&as(o,Ne(o,a)+s*.8,a,.16*i.walk*(1-s),11639672)}}Ar.instanceMatrix.needsUpdate=!0}const xt=n=>document.getElementById(n);function Fa(){const n=Qi?.armies[Qi.player]??0;return{heavy:"Тяжёлый "+Qe(n,"heavy").name,destroyer:"ПТ-САУ "+Qe(n,"destroyer").name,carrier:"БТР",scout:"Бронеавтомобиль",light:"Лёгкий танк",barrage:"Артобстрел",mg:"Пулемёт · 3",infantry:"Стрелки",armor:"Средний танк",drill:"Меткость +12%",replace:"Пополнение +1",repair:"Ремонт",rally:"Снять подавление"}}const au=["infantry","mg","scout","light","carrier","armor","heavy","destroyer","barrage","replace","repair","drill","rally"];function Vp(n){const e=Ci[n];return Fa()[n]+"<span>"+[e.men?e.men+" рез.":"",e.ammo?e.ammo+" боеп.":"",e.fuel?e.fuel+" топл.":"",e.time?e.time+" с":""].filter(Boolean).join(" · ")+"</span>"}const Jh=[7983871,16482405,16241034,10066312],Qh=Array.from({length:11},(n,e)=>{const i=new Us(4.25,4.4,64);i.rotateX(-Math.PI/2);const r=new jt(i,new vn({transparent:!0,opacity:.9,depthWrite:!1}));return r.visible=!1,Zt.add(r),r});let Qi,lu=[],$l;function qy(n,e){const t=n.supply,i=t.nodes[e];return i.contested||i.owner===-1?2:i.owner===n.player?Ot(t,n.player,e)?0:3:1}function Yy(n){zt.set(n.x,0,n.z),hn(),xt("hq").hidden=!0}function $y(n){xt("hud").insertAdjacentHTML("beforeend",`
<button id="openHQ"></button>
<div id="sites"></div>
<section hidden id="hq">
<div class="head"><strong>Штаб</strong><b id="limit"></b><button id="closeHQ">Закрыть</button></div>
<p id="hqLesson" hidden></p>
<div id="holdings"></div><div id="income"></div><div id="queue"></div>
<div id="orders"></div>
<p id="why">Удерживайте склад и переправы. Серый сектор отрезан.</p>
<nav id="jumps"></nav>
</section>`),xt("openHQ").onclick=()=>{xt("hq").hidden=!xt("hq").hidden},xt("closeHQ").onclick=()=>xt("hq").hidden=!0;for(const e of au){const t=document.createElement("button"),i=Ci[e];t.id="buy-"+e,kn(t,Vp(e)),t.onclick=()=>{const r=lu.length===1?Qi.squads[lu[0]]:void 0;if(e==="barrage"){const o=bu(Qi,Qi.player,e);if(o){xt("why").textContent=o;return}xt("hq").hidden=!0,n();return}const s=_n(Qi,Qi.player,e,r);xt("why").textContent=s||(e==="mg"?"Заказ принят. Остановите двух или трёх бойцов на 1,6 с для огня очередями.":Fa()[e]+(i.time?" — заказ принят":" — выполнено"))},xt("orders").append(t)}}function jy(n,e,t,i){Qi=n,lu=e;const r=n.supply;if(rl.visible=!r&&!n.annihilation,xt("hud").classList.toggle("supply",!!r),xt("openHQ").hidden=xt("sites").hidden=!r,(i||!r||$l!==n)&&(xt("hq").hidden=!0),$l!==n){$l=n,xt("buy-heavy").hidden=!ic(n.armies[n.player],"heavy"),xt("buy-destroyer").hidden=!ic(n.armies[n.player],"destroyer");for(const f of au)kn(xt("buy-"+f),Vp(f));if(xt("why").textContent="Удерживайте склад и переправы. Серый сектор отрезан.",xt("jumps").replaceChildren(),r)for(const f of[r.nodes.length,...r.nodes.keys()]){const d=document.createElement("button");d.id="go-"+f,d.textContent=f===r.nodes.length?"База":r.nodes.length===5?["Юг","Сев.","З","Мост","В"][f]:Cf(r)[f],d.onclick=()=>Yy(f===r.nodes.length?ti(r)[n.player]:r.nodes[f]),xt("jumps").append(d)}Qh.forEach((f,d)=>{if(f.visible=!!r&&d<r.nodes.length+2,!r||!f.visible)return;f.geometry.dispose();const p=d>=r.nodes.length?5.95:4.4;f.geometry=new Us(p-.15,p,64),f.geometry.rotateX(-Math.PI/2);const m=d>=r.nodes.length?ti(r)[d-r.nodes.length]:r.nodes[d];f.position.set(m.x,0,m.z);const x=f.geometry.attributes.position;for(let v=0;v<x.count;v++)x.setY(v,Ne(m.x+x.getX(v),m.z+x.getZ(v))+(d===3?.21:.12));x.needsUpdate=!0})}if(!r)return;const s=n.player,o=r.teams[s],a=Ea(r,s),l=Ea(r,1-s),c=o.queue;kn(xt("openHQ"),"<b>ШТАБ"+(c?" · "+Math.max(0,Math.ceil(c.due-n.time))+" с":"")+"</b><span>"+Math.floor(o.men)+" Р　"+Math.floor(o.ammo)+" Б　"+Math.floor(o.fuel)+" Т</span>"),kn(xt("score"),"<span>"+Math.ceil(n.score[s])+"</span><small>ФЛАГИ　"+a.flags+" / "+l.flags+"</small><span>"+Math.ceil(n.score[1-s])+"</span>");let h="";for(const f of[0,1]){const d=n.shells.find(m=>m.kind==="barrage"&&m.team===f);if(!d)continue;const p=Ao.get(f);p&&(h+='<b class="incoming" style="left:'+p.x+"px;top:"+p.z+'px">'+(f===s?"Залп":"Обстрел")+" · "+Math.ceil(d.duration-d.age)+" с</b>")}if(Qh.forEach((f,d)=>{if(!f.visible)return;const p=d>=r.nodes.length?ti(r)[d-r.nodes.length]:r.nodes[d],m=d>=r.nodes.length?d-r.nodes.length===s?0:1:qy(n,d);f.material.color.setHex(Jh[m]);const x=t({x:p.x,z:p.z+(n.player?3.1:-3.1)},.3),v=r.nodes[d],u=v?Math.floor(Math.abs(v.progress)*100):0;let g=d>=r.nodes.length?"База":Cf(r)[d];v?.contested?g+=" · бой":u>0&&u<100?g+=" "+u+"%":m===3&&(g+=" ×");const _=Dy(x,g);_&&(h+='<span style="left:'+_.x+"px;top:"+_.z+"px;color:#"+Jh[m].toString(16)+'">'+g+"</span>")}),kn(xt("sites"),h),!xt("hq").hidden){xt("limit").textContent="Армия "+Cd(n,s)+" / "+Rd,xt("holdings").textContent="Резервы "+Math.floor(o.men)+"　 Боеприпасы "+Math.floor(o.ammo)+"　 Топливо "+Math.floor(o.fuel),xt("income").textContent="В минуту　+"+Math.round(a.men*60)+" резервов　+"+Math.round(a.ammo*60)+" боепр.　+"+Math.round(a.fuel*60)+" топлива",xt("queue").textContent=c?Fa()[c.unit]+" · "+Math.max(0,Math.ceil(c.due-n.time))+" с":o.trained?"Подготовка завершена":"Производство свободно";for(const f of au){const d=bu(n,s,f,e.length===1?n.squads[e[0]]:void 0),p=xt("buy-"+f);p.classList.toggle("unavailable",!!d),p.title=d||Fa()[f]}}}const nr=document.createElement("canvas");nr.width=nr.height=216;nr.id="mini";const ye=nr.getContext("2d");function Zy(){document.getElementById("hud").append(nr),nr.onpointerdown=n=>{let e=nr.getBoundingClientRect();zt.set(((n.clientX-e.left)/e.width-.5)*zi.extent*2,0,((n.clientY-e.top)/e.height-.5)*zi.extent*2),hn()}}const Oa=document.createElement("canvas");Oa.width=Oa.height=nr.width;const sn=Oa.getContext("2d",{alpha:!1});let ed,td=-1,nd=-1;function Ky(n,e,t){if(n===ed&&e===td&&t===nd)return;const i=nt(n),r=i.extent,s=108/r;if(sn.setTransform(s,0,0,s,108,108),sn.fillStyle="#4b503e",sn.fillRect(-r,-r,r*2,r*2),i.id!=="crossing"){sn.strokeStyle="#938468",sn.lineWidth=4;for(const[a,l,c,h]of i.roads)sn.beginPath(),sn.moveTo(a,l),sn.lineTo(c,h),sn.stroke()}sn.fillStyle="#365761",i.river&&sn.fillRect(-r,-3,r*2,6),sn.fillStyle="#938468";for(let a of i.crossings)sn.fillRect(a-3,-3,6,6);for(let a of n)sn.fillStyle=a.hp<=0?"#514336":a.kind==="tree"?"#252d1c":"#a49479",sn.fillRect(a.x-a.w/2,a.z-a.d/2,a.w,a.d);const o=r/18;for(let a=0;a<36;a++)for(let l=0;l<36;l++){const c=-r+a*o,h=-r+l*o;let f=Bn[Math.floor(c+Je/2)+Math.floor(h+Je/2)*Je];f!=255&&(sn.fillStyle=f<60?"#111821bb":"#11182170",sn.fillRect(c,h,o,o))}ed=n,td=e,nd=t}function Jy(n,e,t,i,r,s,o,a,l,c){const h=nt(n),f=h.extent,d=108/f,p=f/36;if(Ky(n,l,c),ye.setTransform(1,0,0,1,0,0),ye.drawImage(Oa,0,0),ye.setTransform(d,0,0,d,108,108),ye.lineWidth=.64*p,i){for(let m of[0,1]){const x=i.nodes[m];ye.strokeStyle=m===t?"#8dbddb98":"#e0937998",ye.beginPath(),ye.moveTo(ti(i)[m].x,ti(i)[m].z),ye.lineTo(x.x,x.z);for(const v of nt(n).links?[]:i.nodes.slice(2))ye.moveTo(x.x,x.z),ye.lineTo(v.x,v.z);ye.stroke()}for(const[m,x]of nt(n).links??[]){const v=i.nodes[m],u=i.nodes[x];ye.strokeStyle=Ot(i,t,m)&&Ot(i,t,x)?"#77dcff":"#a79c7877",ye.beginPath(),ye.moveTo(v.x,v.z),ye.lineTo(u.x,u.z),ye.stroke()}i.nodes.forEach((m,x)=>{ye.strokeStyle=m.owner===-1||m.contested?"#ffdf93":m.owner===t?Ot(i,t,x)?"#77dcff":"#888":"#ff7055",ye.beginPath(),ye.arc(m.x,m.z,4*p,0,7),ye.stroke()})}else r||(ye.strokeStyle="#ffdf93",ye.beginPath(),ye.arc(0,0,4*p,0,7),ye.stroke());for(const m of o)ye.strokeStyle="#ffd3a4",ye.lineWidth=.85*p,ye.beginPath(),m.vehicle?ye.rect(m.x-2.4*p,m.z-2.4*p,4.8*p,4.8*p):ye.arc(m.x,m.z,2.5*p,0,Math.PI*2),ye.stroke();for(const m of e){if(m.team!==t||!a.includes(m.id))continue;const x=jd(m);if(!x)continue;if(x.mover){ye.beginPath(),ye.moveTo(x.mover.x,x.mover.z);for(const _ of x.path)ye.lineTo(_.x,_.z);ye.lineWidth=p,ye.strokeStyle="#b7ebff",ye.stroke()}const{x:v,z:u}=x.goal,g=2.8*p;ye.beginPath(),ye.moveTo(v,u-g),ye.lineTo(v+g,u),ye.lineTo(v,u+g),ye.lineTo(v-g,u),ye.closePath(),ye.fillStyle=x.pending?"#ffd68a":"#b7ebff",ye.fill(),ye.lineWidth=.6*p,ye.strokeStyle="#142326",ye.stroke()}for(let m of e){const x=ce(m);ye.fillStyle=m.team==t?"#77dcff":"#ff7055",ye.beginPath(),ye.arc(x.x,x.z,2*p,0,7),ye.fill()}for(const m of[0,1]){const x=s.find(v=>v.kind==="barrage"&&v.team===m);x&&(ye.beginPath(),ye.arc(x.from.x,x.from.z,bn,0,Math.PI*2),ye.fillStyle=m===t?"#ffbb473f":"#ff462050",ye.strokeStyle=m===t?"#ffda82":"#ff5636",ye.lineWidth=1.1*p,ye.fill(),ye.stroke())}ye.lineWidth=.64*p,ye.strokeStyle="#ffffffa6",ye.beginPath();for(let[m,x]of[[0,0],[innerWidth,0],[innerWidth,innerHeight],[0,innerHeight]]){let v=Rn(m,x);ye.lineTo(v.x,v.z)}ye.closePath(),ye.stroke()}function Qy(n,e,t,i=16){const r=n.index,s=n.getAttribute("position");if(![e,t,i].every(l=>Number.isInteger(l)&&l>0)||!r||r.count!==e*t*6||s.count!==(e+1)*(t+1))throw new Error("Некорректная сетка земли");const o=[],a=new O;for(let l=0;l<t;l+=i)for(let c=0;c<e;c+=i){const h=new cn,f=[],d=new an;for(const[p,m]of Object.entries(n.attributes))h.setAttribute(p,m);for(let p=l;p<Math.min(t,l+i);p++)for(let m=c;m<Math.min(e,c+i);m++)for(let x=0;x<6;x++){const v=r.getX((p*e+m)*6+x);f.push(v),d.expandByPoint(a.fromBufferAttribute(s,v))}h.setIndex(f),h.boundingBox=d,h.boundingSphere=d.getBoundingSphere(new Bi),o.push(h)}return o}function e2(n){const e=new Map,t=new an;for(const[i,r]of n){if(!r.length)continue;i.boundingBox||i.computeBoundingBox();const s=new an;for(const o of r)s.union(t.copy(i.boundingBox).applyMatrix4(o.matrix));e.set(i,s)}return e}function t2(n,e,t=new Bi){return t.center.copy(e),t.radius=Math.hypot(Math.max(Math.abs(n.min.x-e.x),Math.abs(n.max.x-e.x)),Math.max(Math.abs(n.min.y-e.y),Math.abs(n.max.y-e.y)),Math.max(Math.abs(n.min.z-e.z),Math.abs(n.max.z-e.z)))+1e-4,t}function n2(n,e=0){const t=new WeakMap,i=new Map;return r=>{const s=oc(r);let o=t.get(r);if(!o||o.level!==s){if(e>0){const a=JSON.stringify([r.kind,r.x,r.z,r.w,r.d,s]);o=i.get(a),o?i.delete(a):o={level:s,data:n(r)},i.set(a,o),i.size>e&&i.delete(i.keys().next().value)}else o={level:s,data:n(r)};t.set(r,o)}return o.data}}const i2=new gi,r2=new Ku(.55),s2=new O(-32,47,-18).normalize(),o2=new vn({vertexColors:!0}),cu=new jt(new cn,o2);function a2(n){const e=[],t=[],i=[],r=new O,s=new O,o=new Ke,a=new yt,l=new Vn;function c(f,d,p,m,x,v,u,g=0,_=i2){const M=e.length/3;a.makeRotationFromEuler(l.set(g,0,0)),o.setHex(u);const{position:E,normal:b}=_.attributes;for(let A=0;A<E.count;A++){r.fromBufferAttribute(E,A),r.set(r.x*m,r.y*x,r.z*v).applyMatrix4(a),e.push(r.x+f,r.y+d,r.z+p),s.fromBufferAttribute(b,A).applyMatrix4(a);const T=.64+.65*Math.max(0,s.dot(s2));t.push(o.r*T,o.g*T,o.b*T)}for(let A=0;A<(_.index?.count??E.count);A++)i.push(M+(_.index?.getX(A)??A))}for(const{x:f,z:d,w:p,d:m,kind:x,hp:v}of n){const u=Ne(f,d);if(v<=0){x!=="tree"&&c(f,u+.12,d,p,.36,m,7365201);continue}if(x==="house"){c(f,u+1.74,d,p,4.6,m,12298634);const g=(17123+(f+60)*541+(d+60)*173)*16807%2147483647/2147483647>.45?8669491:5001296;for(const _ of[-1,1]){v>130&&c(f,u+4.96,d+_*1.57,p+.65,.22,4.05,g,_*.53);for(let M=-1;M<=1;M++)c(f+M*p*.32,u+2,d+_*m/2,1,2.7,.13,4801593)}}else if(x==="tree")c(f,u+2.6,d,.45,5.4,.45,5718832),c(f,u+6,d,5,7,5,5660724,0,r2);else if(x==="wall"){const g=v>60?.94:.4;c(f,u+g/2-.12,d,p,g,m,9865843)}else c(f,u+.62,d,m>p?.14:p,.64,m>p?m:.14,8941132)}for(const f of nt(n).bridges){c(f,.035,0,6.9,.13,7,7953732);for(const d of[-1,1])c(f+d*3.46,.78,0,.14,.16,7,5326136)}const h=new cn;h.setAttribute("position",new Ct(e,3)),h.setAttribute("color",new Ct(t,3)),h.setIndex(i),cu.geometry.dispose(),cu.geometry=h}function l2(){let n=document.createElement("canvas");n.width=n.height=256;let e=n.getContext("2d"),t=431;const i=()=>(t=t*16807%2147483647)/2147483647;for(let s=0;s<100;s++){let o=i()*6.28,a=Math.sqrt(i())*102,l=128+a*Math.sin(o),c=128+a*Math.cos(o),h=110+85*i()+.38*(128-c);for(let f=0;f<65;f++){let d=i()*6.28,p=i()*23,m=Math.floor(h+i()*64-32);e.fillStyle="rgb("+m+","+m+","+m+")",e.beginPath(),e.ellipse(l+Math.cos(d)*p,c+Math.sin(d)*p,2+i()*4,1+i()*2,d,0,7),e.fill()}}const r=new el(n);return r.colorSpace=Mn,new Qu({map:r,alphaTest:.43,side:ui})}const cf=6.9,Wp=.13,Xp=.465,ka=.48,uu=7,qp=.035,Yp=qp+Wp/2,$p=uu*ka+Xp/2;function c2(n,e,t,i){return Math.abs(e)<=$p&&t.bridges.some(r=>Math.abs(n-r)<=cf/2)?Math.max(i,Yp):i}let vo=23;const at=()=>(vo=vo*16807%2147483647)/2147483647,Ba=new Wn,u2=l2(),Rr=new gi,pa=new Zu(.55),ls=new Eo(.38,.55,1,7),jp=new mp({roughness:.94,flatShading:!0});function sl(){return{parts:new Map,groups:new Map([Rr,ls,Ba,pa].map(n=>[n,[]]))}}let di=sl();const $s=new Xt,f2=n2(n=>{di=sl(),h2(n);const e=e2(di.parts),t=new an;for(const i of e.values())t.union(i);return{...di,bounds:t,byGeometry:e}},1024),jl=new Map,fu=new Ju(.55);function wi(n,e,t,i,r,s,o,a,l=0,c=0,h=0){$s.position.set(t,i,r),$s.rotation.set(l,c,h),$s.scale.set(s,o,a),$s.updateMatrix(),di.parts.has(n)||di.parts.set(n,[]),di.parts.get(n).push({matrix:$s.matrix.clone(),color:new Ke(e)})}const ut=wi.bind(null,Rr),xo=new cs;ii.add(xo);function h2({x:n,z:e,w:t,d:i,kind:r,hp:s}){const o=di.parts,a=di.groups,l=a.get(Rr);vo=Math.abs(17123+(n+60)*541+(e+60)*173)||1;let c=Ne(n,e);if(s<=0){if(r==="tree"&&wi(ls,4863266,n,c+.27,e,.55,.85,.54),r==="house")for(let f=0;f<16;f++)ut(7759443,n+(at()-.5)*t,c+.15,e+(at()-.5)*i,1.4,.58,.42,at(),at()*3);const h=r==="tree"||r==="fence";for(let f=0;f<(r==="house"?85:16);f++)wi(h?Rr:pa,h?7888963:7497814,n+(at()-.5)*t,c+.15,e+(at()-.5)*i,h?.3+at()*1.1:.7,h?.1:.65*at(),h?.14:.65,at(),at());return}if(r==="fence"){const h=i>t,f=Math.max(t,i);for(let d=0;d<=f;d+=1.5){const p=h?n:n-t/2+d,m=h?e-i/2+d:e;ut(6377532,p,Ne(p,m)+.58,m,.13,1.25,.14)}for(let d of[.36,.91])ut(8941132,n,c+d,e,h?.08:t,.15,h?i:.08)}else if(r=="house"){c=md({x:n,z:e,w:t,d:i})-.115,ut(6116679,n,c-.49,e,t,1.17,i);for(let d=0;d<12;d++)ut(d%3===0?8678736:9533785,n,c+.108,e-i/2+(d+.5)*i/12,t,.014,i/12-.025);for(const d of[-1,1]){for(const p of[-.32,0,.32])ut(12101513,n+p*t,c+.4,e+d*i/2,1.08,.13,.33);ut(5588021,n+d*(t/2-.2),c+.135,e,.47,.04,1.18)}for(const d of[-1,1])ut(9733224,n+d*t/2,c+.17,e,.18,.38,i),ut(9733224,n,c+.17,e+d*i/2,t,.38,.18);const h={start:o.get(Rr).length,end:0,cut:!1,bounds:new an(new O(n-t/2-1.6,c-.5,e-i/2-1.6),new O(n+t/2+1.6,c+(s<=130?4.1:6),e+i/2+1.6))};l.push(h);const f=at()>.45?8669491:5001296;ut(at()>.4?12891285:10061938,n,c+1.74,e,t,4.6,i);for(let d of[-1,1]){if(s>130){ut(f,n,c+4.96,e+d*1.57,t+.65,.22,4.05,d*.53);for(let m=0;m<10;m++)ut(3747113,n,c+5.99-m*.203,e+d*(.07+m*.345),t+.72,.042,.065)}for(let m=-1;m<=1;m++)for(let x=0;x<2;x++){const v=n+m*t*.32,u=c+1.03+1.93*x,g=e+d*(i/2+.05);ut(2631977,v,u,g,.88,1.28,.12),ut(11708043,v,u-.67,g,1.19,.11,.36),ut(8550241,v,u,g,.07,1.32,.17);for(let _ of[-1,1])ut(4543046,v+_*.68,u,g,.35,1.31,.1)}let p=n+d*(t/2+.035);ut(5060652,p,c+1.01,e,.12,2.19,1.22),ut(7561806,p+d*.23,c+.04,e,.64,.3,1.69),ut(6178102,p+d*.16,c+2.22,e,.49,.14,1.65);for(let m of[-1,1])ut(3223335,p,c+2.98,e+m*1.5,.11,1.15,.87),ut(12297866,p+d*.04,c+2.98,e+m*1.5,.13,1.15,.07),ut(12297866,p+d*.04,c+2.98,e+m*1.5,.13,.07,.87),ut(9668471,p+d*.04,c+2.37,e+m*1.5,.27,.1,1.1);if(s>130)for(let m=0;m<7;m++)ut(11903876,n+d*(t/2-.1),c+4+m*.29,e,.2,.32,6-m*.86)}if(s<=130){ut(4142123,n,c+4.06,e,t,.1,i),h.end=o.get(Rr).length;return}ut(8611410,n+1.9,c+5.8,e-.55,.74,2,.78),ut(4799281,n+1.9,c+6.82,e-.55,.88,.21,.88),h.end=o.get(Rr).length}else if(r=="wall"){let h=Math.ceil(Math.max(t,i));for(let f=0;f<h;f++)for(let d=0;d<(s<=60?2:4);d++){let p=f+.5-h/2+d%2*.18,m=n+(t>i?p:0),x=e+(i>t?p:0);ut([9865843,7958369,10853255][Math.floor(at()*3)],m,Ne(m,x)+d*.28-.025,x,t>i?.99:.64,.29,i>t?.99:.64,0,at()*.08)}}else{let h=5+at()*3;const f=[Ba,pa,ls].map(d=>{const p={start:o.get(d)?.length??0,end:0,cut:!1,bounds:new an(new O(n-4.1,c+.4,e-4.1),new O(n+4.1,c+h+3.5,e+4.1))};return a.get(d).push(p),()=>{p.end=o.get(d).length}});wi(ls,5718832,n,c+h*.4,e,.56,h*.95,.56,.08);for(let d=0;d<42;d++){let p=d*2.4,m=Math.sqrt(at())*2.35,x=at()*2.6-m*.76,v=n+m*Math.sin(p),u=e+m*Math.cos(p);d<12&&wi(pa,3620900,v,c+h+x,u,1.8,1.7,1.8,p,x),d<8&&wi(ls,5522482,n+m*.4*Math.sin(p),c+h-1.9,e+m*.4*Math.cos(p),.18,2.7,.18,.65,p),wi(Ba,[8622913,7701564,9738322,7702321,8753475][d%5],v,c+h+x,u,3.2+at(),3.7+at(),1,-.6+at()*.9,p)}for(const d of f)d();wi(ls,5718832,n,c+.2,e,.55,.6,.55)}}function d2(n){if(n.id==="railway")for(const e of[-16,-8,8,16]){for(let t=-88;t<=88;t+=1.6)ut(5325619,e,Ne(e,t)+.04,t,3.2,.09,.3);for(const t of[-.9,.9])for(let i=-88;i<88;i+=4)ut(9800053,e+t,Ne(e+t,i)+.12,i+2,.12,.12,4)}for(const e of n.bridges){for(let t=-uu;t<=uu;t++)ut(7953732,e,qp,t*ka,cf,Wp,Xp);for(let t of[-1,1]){ut(5326136,e+3.46*t,.78,0,.14,.16,7);for(let i=-3;i<=3;i+=2)ut(6639932,e+t*3.46,.1,i,.24,1.85,.24)}}vo=714;for(let e=0;e<(n.id==="crossing"?2400:4500);e++){let t=n.id==="crossing"?at()*86-43:(at()*2-1)*(n.extent+4),i=n.id==="crossing"?at()*80-40:(at()*2-1)*(n.extent+4);if(n.id==="crossing"?Math.abs(t)<3||Math.abs(i)<3:n.roads.some(s=>Vd(t,i,s)<3)||n.river&&Math.abs(i)<3)continue;let r=at()*.32;wi(fu,e%2?8551485:6645550,t,Ne(t,i),i,.12+at()*.33,r,.24)}}let Yi=[],hu=0;function du(n){const e=n.map(f2);if(e.length===Yi.length&&e.every((f,d)=>f===Yi[d]))return;const t=new an;for(let f=0;f<Math.max(e.length,Yi.length);f++)e[f]!==Yi[f]&&(Yi[f]&&t.union(Yi[f].bounds),e[f]&&t.union(e[f].bounds));Yi=e,a2(n);const i=new Map,r=new Map,s=new Map;for(let f=0;f<e.length;f++){const d=n[f],p=`${Math.floor(d.x/32)}/${Math.floor(d.z/32)}`;let m=i.get(p);m||(m=sl(),i.set(p,m),r.set(p,new an),s.set(p,new Map)),r.get(p).union(e[f].bounds);for(const[x,v]of e[f].parts){const u=s.get(p);u.has(x)||u.set(x,new an),u.get(x).union(e[f].byGeometry.get(x)),m.parts.has(x)||m.parts.set(x,[]);const g=m.parts.get(x);for(const _ of e[f].groups.get(x))m.groups.get(x).push({..._,start:_.start+g.length,end:_.end+g.length});g.push(...v)}}for(const f of jl.values())f.visible=!1;const o=new Xu,a=new O,l=new yt().makeTranslation(0,-100,0),c=[];let h=!1;ii.userData.cutaway=()=>{const f=Jt<26;if(!f&&!h)return!1;h=f,f&&(o.origin.copy(zt),o.origin.y=Ne(zt.x,zt.z)+.9,o.direction.subVectors(Wt.position,o.origin).normalize());let d=!1;for(const p of c)p(f)&&(d=!0);return d};for(const[f,{parts:d,groups:p}]of i)for(const[m,x]of d){const v=m.uuid+"/"+f,u=jl.get(v),g=u&&u.instanceMatrix.count>=x.length?u:new vi(m,m===Ba?u2:jp,Math.ceil(x.length*1.2));g!==u&&(u&&(xo.remove(u),u.dispose()),g.castShadow=!0,g.receiveShadow=!0,jl.set(v,g),xo.add(g)),g.visible=!0,g.count=x.length,x.forEach((M,E)=>{g.setMatrixAt(E,M.matrix),g.setColorAt(E,M.color)}),g.instanceMatrix.needsUpdate=!0,g.instanceColor.needsUpdate=!0,g.boundingSphere=r.get(f).getBoundingSphere(new Bi),t2(s.get(f).get(m),g.boundingSphere.center,g.boundingSphere);const _=p.get(m);if(_?.length){const M=new an;for(const b of _)M.union(b.bounds);let E=!1;c.push(b=>{const A=b&&(M.containsPoint(o.origin)||!!o.intersectBox(M,a));if(!A&&!E)return!1;E=!1;let T=!1;for(const y of _){const S=A&&(y.bounds.containsPoint(o.origin)||!!o.intersectBox(y.bounds,a)&&o.origin.distanceTo(a)<Jt);if(E||=S,S!==y.cut){y.cut=S,T=!0;for(let C=y.start;C<y.end;C++)g.setMatrixAt(C,S?l:x[C].matrix)}}return T&&(g.instanceMatrix.needsUpdate=!0),T})}}return hu++,t.isEmpty()?void 0:t}let id,rd="",ta;const hs=new cs;hs.name="terrain-ground";ii.add(hs);let rs;const Zl=[];function Zp(n){const e=nt(n),t=R0(n);if(id===e.id&&rd===t)return du(n);if(id=e.id,rd=t,ta){for(const u of hs.children)u.geometry.dispose();hs.clear(),ta.material.map?.dispose(),ta.material.dispose()}rs&&(La.remove(rs),rs.geometry.dispose(),rs.material.dispose());for(const u of Zl)xo.remove(u),u.dispose();Zl.length=0,Yi=[],vo=19440606+Math.round(e.extent*101);let i=document.createElement("canvas");i.width=i.height=2048;let r=i.getContext("2d");r.fillStyle=e.id==="forest"?"#69754c":e.id==="railway"?"#77715d":"#86834b",r.fillRect(0,0,2048,2048),r.translate(1024,1024);const s=2048/e.span,o=e.span/2;r.scale(s,s);for(let u=0;u<7e3;u++)r.fillStyle=u%2?"#32371512":"#c0ac6319",r.beginPath(),r.arc(at()*e.span-o,at()*e.span-o,at()*2.3,0,7),r.fill();if(e.id==="farmland")for(let u=-100;u<=100;u+=40)for(let g of[-82,-34,22,70]){r.fillStyle=(u+g)%3?"#a68b4c":"#737d45",r.fillRect(u-14,g-10,28,20),r.fillStyle="#55452c55";for(let _=0;_<32;_++)r.fillRect(u-14+_*.88,g-10,.15,20)}if(e.id==="railway"){r.fillStyle="#77695b",r.fillRect(-24,-90,48,180);for(const u of[-16,-8,8,16]){r.fillStyle="#5c5650",r.fillRect(u-2.3,-90,4.6,180),r.fillStyle="#40332b";for(let g=-88;g<=88;g+=1.6)r.fillRect(u-1.6,g,3.2,.3);r.fillStyle="#c8bfaa";for(const g of[-.9,.9])r.fillRect(u+g,-90,.16,180)}}if(e.id==="crossing"){for(let u of[-1,1]){r.fillStyle="#ae884e",r.fillRect(12*u,20*u,30*u,19*u);for(let g=0;g<52;g++)r.fillStyle="#71583066",r.fillRect(u*(12+g*.57),20*u,.18,19*u)}for(let u=-10;u<=10;u++){r.lineWidth=u==0?4.9:.22,r.strokeStyle=u==0?"#bc9f72":Math.abs(u)==5?"#77543799":"#b09770aa",r.beginPath();for(let g=-65;g<=65;g++)r.lineTo(u*.24+1.32*Math.sin(g*.18)+at()*.19,g);r.stroke();for(let g of[-1,1]){r.beginPath();for(let _=-50;_<50;_++)r.lineTo(_,g*(4.6+Math.sin(_*.21))+u*.168+at()*.2);r.stroke()}}}else{if(e.id==="valley")for(const[u,g]of e.villages){r.fillStyle="#99844f",r.fillRect(u-11,g-8,22,16),r.fillStyle="#645a3566";for(let _=0;_<18;_++)r.fillRect(u-11+_*1.25,g-8,.18,16)}for(const[u,g,_,M]of e.roads){for(const[T,y]of[[6,"#78623f"],[4.9,"#b7a078"]])r.lineWidth=T,r.strokeStyle=y,r.beginPath(),r.moveTo(u,g),r.lineTo(_,M),r.stroke();const E=Math.hypot(_-u,M-g),b=(M-g)/E,A=(u-_)/E;r.lineWidth=.16,r.strokeStyle="#705f4366";for(const T of[-1,1])r.beginPath(),r.moveTo(u+b*T,g+A*T),r.lineTo(_+b*T,M+A*T),r.stroke()}}for(let u of n){let g=r.createRadialGradient(u.x,u.z,0,u.x,u.z,Math.max(u.w,u.d)*.6+1.8);g.addColorStop(0,"#1f2317bb"),g.addColorStop(1,"#34362200"),r.fillStyle=g,r.fillRect(u.x-8,u.z-8,16,16)}for(let u=0;u<(e.river?95:0);u++)r.fillStyle=u%2?"#d3dec414":"#39565e25",r.fillRect(-o,at()*5.7-2.85,e.span,.14);const a=new Float32Array(2048);for(let u=0;u<a.length;u++)a[u]=Math.sin(u/(s*5.7));let l=r.getImageData(0,0,2048,2048),c=l.data,h=0;for(let u=0;u<c.length;u+=4){const g=u>>>13;(u&8191)===0&&(h=Math.sin(g/(s*6.3)));let _=Math.abs(g/s-o),M=u%8192/4/s-o,E=(at()-.5)*42;if(e.river&&_<2.72+at()*.27&&!e.crossings.some(b=>!e.bridges.includes(b)&&Math.abs(M-b)<=3))c[u]=68+E*.36,c[u+1]=97+E*.36,c[u+2]=95+E*.36;else{const b=a[(u&8191)>>>2]*h;c[u]+=E+b*7,c[u+1]+=E+b*9,c[u+2]+=E+b*5}}r.putImageData(l,0,0);const f=new el(i);f.colorSpace=Mn,f.anisotropy=4;const d=new Wn(e.span,e.span,160,160);d.rotateX(-Math.PI/2);let p=d.attributes.position;for(let u=0;u<p.count;u++)p.setY(u,Ne(p.getX(u),p.getZ(u)));d.computeVertexNormals();const m=new Qu({map:f});for(const u of Qy(d,160,160)){const g=new jt(u,m);g.name="ground",g.receiveShadow=!0,hs.add(g)}ta=hs.children[0];const x=new Wn(e.span,e.span,48,48);x.rotateX(-Math.PI/2);const v=x.attributes.position;for(let u=0;u<v.count;u++)v.setY(u,Ne(v.getX(u),v.getZ(u)));rs=new jt(x,new vn({map:f,color:15392713})),La.add(cu,rs),di=sl(),d2(e);for(const[u,g]of di.parts){const _=new Map;for(const M of g){const E=M.matrix.elements,b=`${Math.floor(E[12]/32)}/${Math.floor(E[14]/32)}`;_.has(b)||_.set(b,[]),_.get(b).push(M)}for(const M of _.values()){const E=new vi(u,jp,M.length);E.name=u===fu?"grass":"bridge",E.castShadow=u!==fu,E.receiveShadow=!0,M.forEach((b,A)=>{E.setMatrixAt(A,b.matrix),E.setColorAt(A,b.color)}),E.computeBoundingSphere(),xo.add(E),Zl.push(E)}}du(n)}const p2=2*Math.PI;function m2(n,e,t){const i=n/p2,r=Math.min(1,Math.max(0,e/.65)),s=Math.min(1,t),o=Math.max(0,t-1),a=.38-.12*s-.08*o,l=.19-.06*s-.08*o,c=(.5-.5*Math.cos(2*n))*r,h=.91-.37*s-.34*o+(.031-.022*o)*c,f=-.14*s-.08*o,d=r*(.07+.24*s)*(1-o);function p(m){const x=i+(m===1?0:.5),v=x-Math.floor(x),u=Math.max(0,2*v-1),g=v<.5?1-4*v:2*u*u*(3-2*u)-1,_=l*Math.sin(Math.PI*u)**2*r,M=m===1,E=(.485-(M?.035:.36)*s)*(1-o)+.124*o,b=(.065+(M?.24:-.08)*s)*(1-o)-.62*o,A=(M?.29:-.47)*s*(1-o)-1.04*o,T=(.49-.23*s)*(1-o)+.124*o,y=(.1+.04*s)*(1-o)-.62*o;return{kneeY:E+(T-E)*r+.66*_,kneeZ:b+(y-b+a*g*.6)*r+_*.46,footY:.095+_,footZ:A*(1-r)+(f-.82*o+a*g)*r,toe:.38*o+_*(.9-2*u)}}return{hip:h,back:f,lean:d,kneel:s,prone:o,leg:p}}const uf=.3,Kp=.04,Jp=.165,Kl=uf/2;function g2(n,e,t,i,r){const s=Math.sin(i),o=Math.cos(i);function a(l,c){const h=e+l*o+c*s,f=t-l*s+c*o;return c2(h,f,n,Ne(h,f))}return(l,c,h)=>{const f=c+Kp,d=a(l,f-Kl),p=a(l,f+Kl),m=-Math.atan2(p-d,uf),x=Math.abs(Math.sin(h))*Kl+(Math.cos(h)-1)*(Jp/2);return{lift:(d+p)/2-r-.045+x,pitch:h+m}}}const jn=6,Nr=10,Ha=(jn+1)*(Nr+1);function sd(n){const e=new cn,t=[],i=[];for(let r=0;r<n;r++)for(let s=0;s<=Nr;s++)for(let o=0;o<=jn;o++){const a=Math.min(o,jn-o),l=Math.min(s,Nr-s),c=Math.min(1,a/1.5,l/1.7);if(t.push(.012,.009,.006,c*.59),o<jn&&s<Nr){const h=r*Ha+s*(jn+1)+o;i.push(h,h+jn+1,h+1,h+1,h+jn+1,h+jn+2)}}return e.setAttribute("color",new Ct(t,4)),e.setAttribute("position",new Hn(new Float32Array(Ha*n*3),3).setUsage(Rg)),e.setIndex(i),e}function v2(n){let e=8,t=0;const i=new jt(sd(e),new vn({transparent:!0,vertexColors:!0,depthWrite:!1,fog:!1}));return i.frustumCulled=!1,i.renderOrder=-10,i.name="vehicle-contact",n.add(i),{begin(){t=0},add(r,s){if(t===e){const m=i.geometry;i.geometry=sd(e*=2),i.geometry.attributes.position.array.set(m.attributes.position.array),m.dispose()}const o=r.men[0],a=r.vehicle.kind,l=Math.sin(o.angle),c=Math.cos(o.angle),h=a==="heavy"?2.42:a==="scout"||a==="carrier"||a==="light"?1.76:2.08,f=a==="heavy"?3.8:a==="scout"||a==="light"?2.8:3.37,d=i.geometry.attributes.position;let p=t++*Ha;for(let m=0;m<=Nr;m++)for(let x=0;x<=jn;x++){const v=h*(2*x/jn-1),u=f*(2*m/Nr-1),g=o.x+v*c+u*l,_=o.z-v*l+u*c;d.setXYZ(p++,g,s(g,_)+.034,_)}},finish(){if(i.visible=t>0,i.geometry.setDrawRange(0,t*jn*Nr*6),!t)return;const r=i.geometry.getAttribute("position");r.clearUpdateRanges(),r.addUpdateRange(0,t*Ha*3),r.needsUpdate=!0}}}function Qp(n,e,t=Vt.crossing){const i=Ne(n,e),r=$p-Math.abs(e);if(r<=-ka/2)return i;let s=-1/0;for(const o of t.bridges)s=Math.max(s,Math.min(cf/2-Math.abs(n-o),r));return i+Math.max(0,Yp-i)*Math.min(1,Math.max(0,.5+s/ka))}function x2(n,e,t,i="armor",r=Qp){const s=i==="heavy",o=i==="scout",a=i==="light",l=i==="carrier",c=s?1.16:1,h=s?1.08:1,f=s?1.14:1,d=(o?1:l?1.04:a?1.06:1.19)*c,p=(o?1.4:a?1.6:l?1.9:2.16)*f,m=Math.sin(t),x=Math.cos(t),v=(L,F)=>r(n+L*x+F*m,e-L*m+F*x),u=[],g=[];let _=0,M=0,E=0;const b=p/3;for(let L=-3;L<=3;L++){const F=v(-d,L*b),V=v(d,L*b);u.push(F),g.push(V),_+=F+V,M+=V-F,E+=(F+V)*L}const A=_/14;M/=14*d,E/=56*b;const T=-Math.atan(E),y=Math.atan(M*Math.cos(T));for(const L of[-1,1]){const F=L<0?u:g;for(let V=0;V<7;V++){const q=F[V]-A-M*L*d-E*(V-3)*b;F[V]=Math.max(-.14,Math.min(.14,q/h))}}function S(L,F){const V=Math.max(0,Math.min(6,3+F*f/b)),q=Math.min(5,Math.floor(V)),W=L<0?u:g;return W[q]+(W[q+1]-W[q])*(V-q)}function C(L,F){const V=(1+Math.cos(F.angle))/2;if(V<1e-6)return;const q=(S(L,F.z+.1)-S(L,F.z-.1))/.2;F.y+=V*S(L,F.z),F.angle-=Math.atan(q)*V}return{y:A,pitch:T,roll:y,offset:S,flex:C}}function _2(n,e,t,i,r){return(n-t*1.19*i*e)/r}function em(n,e,t,i){const r=2*n,s=Math.PI*e,o=2*(r+s);return{count:i,length:o,pitch:o/i,pose(a){let l=(a%o+o)%o;if(l<r)return{z:n-l,y:t-e,angle:0};if(l-=r,l<s){const h=l/e;return{z:-n-e*Math.sin(h),y:t-e*Math.cos(h),angle:h}}if(l-=s,l<r)return{z:l-n,y:t+e,angle:Math.PI};const c=(l-r)/e;return{z:n+e*Math.sin(c),y:t+e*Math.cos(c),angle:Math.PI+c}}}}const M2=em(2.16,.47,.54,50),{count:y2,pitch:od,pose:S2}=M2,na=em(1.73,.42,.46,42),_r=n=>{const e=Math.max(0,Math.min(1,n));return e*e*(3-2*e)};function b2(n,e,t,i,r=n.reload*sc/2.6,s=!1){const o=Math.min(1,n.walk/2.6),a=n.port?0:(1-_r(e/(Cr*.38)))*(1-_r(n.pose-1)),l=a*o*Math.sin(n.phase),c=s?0:a*.265+l*.045,h=s?1-_r((e-.4)/(ps-.4))+_r((e-ps)/(yu-ps)):1,f=.2+(t-.148*a+.014*l-.2)*h,d=(i-.055*a-.027*n.kick)*h,p=Math.sin(c),m=Math.cos(c),x=1-Math.max(0,Math.min(1,r/sc)),v=(A,T)=>_r((x-A)/(T-A)),u=(v(0,.15)-v(.81,1))*(1-a),g=(v(.18,.43)-v(.49,.74))*(1-a),_=(v(.04,.18)-v(.74,.9))*(1-a),M={x:-.05-.29*g,distance:.54-.235*g,up:-.09-.093*g,fresh:x>=.46||r<=0,lid:_};function E(A,T=0){return{y:f-A*p+T*m,z:d+A*m+T*p}}function b(A){const T=A>0,y=T?E(.26,-.105):E(.575+u*(M.distance-.575),-.063+u*(M.up+.063)),S={x:T?.11:.04+u*(M.x-.135-.04),...y},C=S.x-A*.2,L=S.y-t,F=S.z-i,V=Math.hypot(C,L,F),q=C/V,W=L/V,J=F/V,X=A*(.55+.5*_r(n.pose-1)),re=-1+.55*_r(n.pose-1),he=q*X+W*re,xe=X-he*q,De=re-he*W,ot=-he*J,mt=Math.sqrt(Math.max(0,.343**2-V**2/4))/Math.hypot(xe,De,ot),it={x:A*.2+C/2+xe*mt,y:t+L/2+De*mt,z:i+F/2+ot*mt};return{hand:S,elbow:it}}return{y:f,z:d,lower:c,point:E,arm:b,box:M}}function E2(n,e,t,i,r,s=0){const o=Math.min(1,Math.max(0,(t/Cr-.38)/.62)),a=o*o*(3-2*o),l=i+.32*Math.sin(s)-.055*Math.cos(s),c=.083+e*(.045+.155*a),h=r-(.32*Math.cos(s)+.055*Math.sin(s))*(1-a)+.055*a,f=Math.sin(n.angle),d=Math.cos(n.angle),p=Ne(n.x+c*d+h*f,n.z-c*f+h*d)-Ne(n.x,n.z)-.05,m=l+a*(p+.02-l);return{x:c,y:m,z:h,opened:a}}function zs(n,e=!1){const t=[],i=[],r=n[0].points.length;for(const a of n)for(const[l,c]of a.points)t.push(l,a.y,c);for(let a=0;a<n.length-1;a++)for(let l=0;l<r;l++){const c=a*r+l,h=a*r+(l+1)%r;i.push(c,c+r,h,h,c+r,h+r)}for(const a of[!1,!0]){const l=n[a?n.length-1:0],c=a?(n.length-1)*r:0,h=t.length/3;t.push(l.points.reduce((f,d)=>f+d[0],0)/r,l.y,l.points.reduce((f,d)=>f+d[1],0)/r);for(let f=0;f<r;f++){const d=c+f,p=c+(f+1)%r;i.push(...a?[h,p,d]:[h,d,p])}}const s=new cn;s.setAttribute("position",new Ct(t,3)),s.setIndex(i);const o=e?s:s.toNonIndexed();return e||s.dispose(),o.computeVertexNormals(),o.computeBoundingBox(),o.computeBoundingSphere(),o}function T2(){return zs([{y:.87,points:[[-1.11,-2.36],[1.11,-2.36],[1.26,-2.08],[1.26,2.1],[1.02,2.48],[-1.02,2.48],[-1.26,2.1],[-1.26,-2.08]]},{y:1.59,points:[[-.91,-2.09],[.91,-2.09],[1.04,-1.89],[1.04,1.12],[.87,1.39],[-.87,1.39],[-1.04,1.12],[-1.04,-1.89]]}])}function w2(){return zs([{y:1.65,points:[[-.72,-.91],[.72,-.91],[.98,.28],[.58,1.01],[-.58,1.01],[-.98,.28]]},{y:2.21,points:[[-.59,-.74],[.59,-.74],[.81,.23],[.49,.85],[-.49,.85],[-.81,.23]]},{y:2.29,points:[[-.54,-.69],[.54,-.69],[.75,.22],[.45,.78],[-.45,.78],[-.75,.22]]}])}function A2(){const n=(e,t,i,r)=>({y:e,points:Array.from({length:16},(s,o)=>{const a=-Math.PI/2+o*Math.PI/8,l=Math.sin(a),c=Math.cos(a);return[t*c,l*(l>0?i:r)-.08]})});return zs([n(1.63,.87,.86,.95),n(1.89,1.12,1.09,1.19),n(2.28,1.01,.96,1.14),n(2.47,.77,.64,.94)],!0)}function R2(){return zs([{y:.61,points:[[-.64,-1.78],[.64,-1.78],[.82,-1.33],[.83,1.43],[.5,1.99],[-.5,1.99],[-.83,1.43],[-.82,-1.33]]},{y:1.03,points:[[-.71,-1.62],[.71,-1.62],[.92,-1.18],[.91,1.37],[.49,1.88],[-.49,1.88],[-.91,1.37],[-.92,-1.18]]},{y:1.46,points:[[-.48,-1.22],[.48,-1.22],[.65,-.92],[.64,.85],[.4,1.06],[-.4,1.06],[-.64,.85],[-.65,-.92]]}])}function C2(){return zs([{y:1.47,points:[[-.34,-.52],[.34,-.52],[.54,-.16],[.5,.36],[.28,.55],[-.28,.55],[-.5,.36],[-.54,-.16]]},{y:2.06,points:[[-.28,-.48],[.28,-.48],[.45,-.15],[.42,.33],[.24,.49],[-.24,.49],[-.42,.33],[-.45,-.15]]}])}function P2(){return zs([{y:1.58,points:[[-.65,-.68],[.56,-.68],[.72,.13],[.43,.78],[-.43,.78],[-.69,.19]]},{y:2.18,points:[[-.47,-.55],[.43,-.55],[.56,.12],[.32,.61],[-.33,.61],[-.51,.15]]}])}const Jl=v2(Zt),Ai=[new gi,new tl(.5,9,7),new Eo(.46,.52,1,9),new nl(.54,.023,5,26),T2(),w2(),A2(),R2(),C2(),P2()],I2=[Ai[0],new tl(.5,6,4),new Eo(.46,.52,1,5),new nl(.54,.023,3,16),Ai[4],Ai[5],Ai[6],Ai[7],Ai[8],Ai[9]],tm=new Qa,Ql=new Bi,D2=new Qu,nm=new mp;let $t=!1;function ec(n,e,t){return Ql.center.set(n,Ne(n,e)+1,e),Ql.radius=t,tm.intersectsSphere(Ql)}const Ga=Ai.map((n,e)=>{let t=new vi(n,e===3?new vn:nm,2048);return t.castShadow=!1,t.frustumCulled=!1,Zt.add(t),t}),Ut=new Xt,js=new Xt,im=new yt,ad=new Ke;function N(n,e,t,i,r,s,o,a,l=0,c=0,h=0){js.position.set(t,i,r),js.scale.set(s,o,a),js.rotation.set(l,h,c,"YXZ"),js.updateMatrix();let f=Ga[n];if(f.count===f.instanceMatrix.count){const d=new vi(f.geometry,f.material,f.count*2);d.frustumCulled=!1,d.instanceMatrix.array.set(f.instanceMatrix.array),d.setColorAt(0,ad),d.instanceColor.array.set(f.instanceColor.array),d.count=f.count,Zt.remove(f),f.dispose(),Zt.add(d),f=Ga[n]=d}f.setMatrixAt(f.count,im.multiplyMatrices(Ut.matrix,js.matrix)),f.setColorAt(f.count++,ad.setHex(e))}function ss(n,e,t,i,r,s,o,a){const l=s-t,c=o-i,h=a-r;N(2,n,(t+s)/2,(i+o)/2,(r+a)/2,e,Math.hypot(l,c,h)+.05,e,Math.atan2(h,c),-Math.atan2(l,Math.hypot(c,h)))}function L2(n,e){tm.setFromProjectionMatrix(im.multiplyMatrices(Wt.projectionMatrix,Wt.matrixWorldInverse)),$t=Jt>54||Jt>30&&Rp<=1;const t=$t&&_t.domElement.height/(Jt*.748)<16;Ga.forEach((i,r)=>{i.count=0,i.geometry=($t?I2:Ai)[r],r!==3&&(i.material=$t?D2:nm)}),Jl.begin();for(const i of n)i.vehicle&&ec(i.men[0].x,i.men[0].z,5)&&(Jl.add(i,rm),U2(i,e.includes(i.id)));Jl.finish();for(const i of n){const r=i.retrieval;if(!(!r||i.gunner<0||i.setup>=ps||!ec(r.x,r.z,1.65))){Ut.position.set(r.x,Ne(r.x,r.z)+.25,r.z),Ut.rotation.set(0,r.angle,0),Ut.updateMatrix(),N(0,3684658,.083,0,.43,.081,.104,.87),N(0,2698797,.083,0,.45,.15,.17,.48),N(0,6579007,-.05,-.09,.54,.18,.21,.26),N(2,2631202,.083,.022,.94,.055,.48,.055,Math.PI/2);for(const s of[-1,1])ss(2501414,.035,.083+s*.032,0,.8,.083+s*.2,-.22,.855)}}for(let i of n)for(let r of $(i)){if(i.vehicle||!ec(r.x,r.z,1.65))continue;Ut.rotation.set(0,0,0,"XYZ");const s=r.port?.floor??Ne(r.x,r.z);Ut.position.set(r.x,s+.05,r.z),Ut.rotation.x=r.hit>0?-.13:0,Ut.rotation.y=r.angle,Ut.updateMatrix();const o=Le(i)===1,a=Le(i)===2;let l=a?7566922:o?5527894:8418375,c=a?4673330:o?3949380:4868657,h=3024159;const{prone:f,hip:d,back:p,lean:m,leg:x}=m2(r.phase,r.walk,r.pose),v=!$t&&!r.port&&r.hit<=0?g2(zi,r.x,r.z,r.angle,s):void 0,u=i.retrieval&&r===i.men[i.gunner]&&i.setup<ps,g=!u&&i.mg&&i.strength>=2&&r===i.men[i.gunner],_=g&&!r.port&&f>.85&&i.setup>0,M=Math.sin(Math.PI*r.reload/2.6),E=i.retrieval?.lifting&&r===i.men[i.gunner]?Math.max(0,1-Math.abs(i.setup-ps)/.4):0,b=.14+f*1.14+m+E*(1-f)*1.14,A=d+.5*Math.cos(b),T=p+.5*Math.sin(b),y=g||u&&i.retrieval?.lifting&&i.setup>.4?b2(r,i.setup,A,T,i.beltTime,!!i.retrieval&&i.setup<yu):void 0,S=y?.lower??(.5-.29*f)*M,C=y?0:.092*r.kick,L=y?.y??A,F=y?.z??T-C;e.includes(i.id)&&N(3,7988470,0,.035,0,1,1,1,Math.PI/2);for(const W of[-1,1]){const J=W===1,{kneeY:X,kneeZ:re,footY:he,footZ:xe,toe:De}=x(W),ot=W*(.115+.09*f),mt=v?.(ot,xe,De),it=mt?.lift??0,Q=X+it*.38;ss(c,.2,W*.1,d,p,ot,Q,re),ss(c,.166,ot,Q,re,ot,he+it,xe),N(0,h,ot,he+it,xe+Kp,.17,Jp,uf,mt?.pitch??De);const ne=y?.arm(W),Me=J?.28:.61,Oe=ne?.hand.x??.077,Ae=ne?.hand.z??T+Me*Math.cos(S)-C,tt=ne?.hand.y??A-Me*Math.sin(S)-.055,Kt=ne?.elbow.x??W*.3,U=ne?.elbow.y??A-.245-S*.16+.065*f,Et=ne?.elbow.z??T+(J?.04:.31);ss(l,.174,W*.2,A,T,Kt,U,Et),ss(l,.142,Kt,U,Et,Oe,tt,Ae),!t&&(N(1,11765347,Oe,tt,Ae,.13,.14,.15),N(0,5919029,.17*W,d+.105,p+.165,.146,.18,.09,b))}N(2,l,0,(d+A)/2,(p+T)/2,.505,.62,.37,b),t||N(2,h,0,d+.058,p,.51,.09,.39,b),N(0,c,0,A-.15*Math.cos(b)+.214*Math.sin(b),T-.15*Math.sin(b)-.214*Math.cos(b),.385,.41,.225,b);const V=A+.197-.068*f,q=T+.062+.139*f;if(N(1,11897960,-.025,V,q,.275,.37,.29),N(1,c,-.025,V+.13,q-.025,.406,.279,.413),t||N(2,c,-.025,V+.083,q,.42,.05,.445),!(u&&i.retrieval?.lifting)){if(N(0,g?3684658:5256479,.083,L-.43*Math.sin(S),F+.43*Math.cos(S),.081,.104,.87,S),y){if(!t){const X=y.point(.26,-.09);N(0,3156e3,.083,X.y,X.z,.072,.16,.065,S-.16);const{y:re,z:he}=y.point(.8,-.025);N(0,2435362,.083,re,he,.128,.095,.087,S);for(const xe of[-1,1]){const De=E2(r,xe,_?i.setup:0,re,he,S);ss(2501414,.035,.083+xe*.032,re,he,De.x,De.y,De.z),De.opened>.5&&N(0,1514777,De.x,De.y,De.z,.076,.034,.1)}N(0,1777180,.083,y.point(.99,.09).y,y.point(.99,.09).z,.034,.097,.041,S)}N(0,2698797,.083,y.point(.45).y,y.point(.45).z,.15,.17,.48,S);const W=y.box,J=y.point(W.distance,W.up);if(N(0,W.fresh?6579007:4736817,W.x,J.y,J.z,.18,.21,.26,S),!t){const X=y.point(.66,.09),re=S+W.lid*1.12;N(0,4475202,.083,X.y+.135*Math.sin(re),X.z-.135*Math.cos(re),.155,.034,.27,re);const he=y.point(W.distance,W.up+.103);if(N(0,3685416,W.x,he.y,he.z,.19,.026,.27,S),W.fresh)for(let xe=0;xe<Math.min(4,i.belt);xe++){const De=y.point(W.distance,W.up+.13+.013*xe);N(0,11766595,W.x-.055+.038*xe,De.y,De.z,.029,.03,.13,S)}}N(2,3684918,.083,y.point(.87,.022).y,y.point(.87,.022).z,.09,.54,.09,Math.PI/2+S)}N(2,2631202,.083,L+.022-.94*Math.sin(S),F+.94*Math.cos(S),.047,.48,.047,Math.PI/2+S)}}for(let i of Ga)if(i.count)for(const r of[i.instanceMatrix,i.instanceColor])r&&(r.clearUpdateRanges(),r.addUpdateRange(0,i.count*r.itemSize),r.needsUpdate=!0)}const rm=(n,e)=>Qp(n,e,zi);function U2(n,e){const t=n.men[0],i=n.vehicle,r=t.hp<=0,s=Le(n)===1,o=Le(n)===2,a=r?3156258:o?5005371:s?10061669:5594424,l=r?2235931:3422001,c=2105117,h=x2(t.x,t.z,t.angle,i.kind,rm);Ut.scale.setScalar(1),Ut.position.set(t.x,h.y+(i.kind==="light"?.03:.008),t.z),Ut.rotation.set(h.pitch,t.angle,h.roll,"YXZ"),Ut.updateMatrix();function f(){Ut.rotateY(i.turret-t.angle),r&&(Ut.rotateX(.18),Ut.rotateZ(.16)),Ut.updateMatrix()}function d(u,g,_){const M=t.phase-u*t.angle;for(let E=0;E<_;E++){const b=g+E*.22+(-M%.22+.22)%.22;N(0,l,u,.1+h.offset(u,b),b,.48,.15,.13)}}if(e&&!r&&N(3,9100534,0,.09,0,5.7,5.7,1,Math.PI/2),i.kind==="carrier"){const u=s?.33:0;N(0,l,0,.62,0,1.73,.54,4.76),N(0,a,0,.92,-.6,2.1,.38,3.8),N(0,a,0,1.03,1.78,1.73,.64,1.48,-.1),N(0,l,0,1.02,2.53,1.55,.61,.09);for(let g=-4;g<=4;g++)N(0,a,g*.16,1.04,2.59,.07,.53,.06);N(0,a,0,1.51,.94,2,.75,.19,-.36),N(0,a,0,1.39,-2.46,2.02,.92,.16,.12),N(0,l,0,1.13,-.98,1.89,.1,2.75);for(const g of[-1,1]){const _=g*1.04;N(0,a,_,1.42,-.75,.14,.95,3.55,0,g*u),N(0,l,g*.47,1.65,.99,.59,.13,.09,-.36),N(0,a,_,1.04,1.68,.56,.11,1.32),N(1,13547653,g*.79,1.31,2.31,.24,.21,.23),N(0,5654328,g*.68,1.24,-1.07,.42,.18,2.48),N(0,a,_*1.08,.96,-.84,.5,.1,3.07);for(const M of[.075,.78])N(0,c,_,M,-.85,.44,.14,2.78);$t||d(_,-2.18,13);for(const M of[-2,-1.41,-.82,-.23,.36,1.76]){const E=M>1?.97:.66,b=(M>1?.48:.42)+h.offset(g,M);N(2,c,_,b,M,E,.41,E,0,Math.PI/2),N(2,a,_+g*.22,b,M,E*.71,.05,E*.71,0,Math.PI/2),N(2,l,_+g*.26,b,M,.19,.07,.19,0,Math.PI/2),$t||N(0,l,_+g*.25,b+.16*Math.cos((t.phase-_*t.angle)*2/E),M+.16*Math.sin((t.phase-_*t.angle)*2/E),.04,.07,.07)}}if(!$t){for(const g of[-1,1]){N(0,l,1.14*g,1.55,.65,.045,.36,.15),N(0,a,1.06*g,1.89,-.75,.11,.08,3.55),N(0,l,g*.93,.93,-2.47,.15,.22,.12),N(0,8535085,g*.93,.99,-2.54,.12,.08,.05);for(let _=0;_<3;_++){const M=-1.98+_*.47;N(0,6709833,g*1.14,1.34,M,.21,.53,.42),N(0,l,g*1.26,1.33,M,.025,.54,.055),N(0,l,g*1.26,1.33,M,.025,.048,.42)}for(let _=0;_<8;_++)N(1,9932145,1.14*g,1.73,.79-_*.42,.044,.044,.044);N(0,l,g*.86,1.04,2.52,.11,.07,.29),N(2,l,g*.55,1.43,1.81,.06,1.31,.06,Math.PI/2)}N(2,l,-.94,2.69,-2.01,.028,1.93,.028),N(0,5983287,0,1.44,-2.61,1.55,.37,.31);for(const g of[-1,1])N(0,l,g*.51,1.44,-2.62,.08,.4,.34)}if(i.passenger!=null&&!r)for(let g=0;g<(i.riders??0);g++){const _=g%2?.63:-.63,M=-.31-.7*Math.floor(g/2);if(N(0,s?5527894:8418375,_,1.59,M,.43,.57,.45),N(1,11766377,_,1.9,M,.28,.31,.28),!$t){const E=Math.sign(_),b=s?5527894:8418375;for(const A of[-1,1])N(2,b,_-E*.14,1.61,M+A*.22,.15,.43,.15,0,-E*.49),N(2,4537904,_-E*.28,1.46,M+A*.11,.17,.42,.17,0,Math.PI/2);N(0,5849902,_-E*.22,1.82,M+.16,.065,.83,.09,-.22),N(2,l,_-E*.22,2.31,M+.05,.041,.32,.041,-.22),N(2,s?4014654:5461559,_,1.96,M,.43,.04,.43)}N(1,s?4014654:5461559,_,2.01,M,.42,.27,.42)}N(0,l,0,1.92,0,.09,.83,.09),f(),N(0,l,0,2.28,.08,.21,.19,.68),N(2,l,0,2.28,.93,.075,1.06,.075,Math.PI/2),s&&N(0,a,0,2.18,.35,.87,.49,.08,-.24);return}if(i.kind==="scout"||i.kind==="light"){const u=i.kind==="scout",g=u?1.39:1.55;N(0,l,0,.68,0,1.52,.62,3.8),o&&u?(N(7,a,0,0,0,1,1,1),N(0,l,0,1.37,.97,.58,.11,.06,-.48),$t||N(0,a,0,1.46,.93,.71,.045,.17)):o?(N(4,a,0,.17,0,.84,.88,.84),N(0,a,-.37,1.46,.93,.55,.1,.48,-.16),N(0,l,-.37,1.52,1.11,.24,.055,.08)):(N(0,a,0,g-.34,-.16,u?1.88:2.08,.67,3.58),N(0,a,0,g-.5,1.78,u?1.88:2.08,.86,.27,-.7),N(0,a,0,g-.37,-1.92,1.77,.62,.22,.38));for(const E of[-1,1]){const b=E*(u?1:1.06);if(o&&u)for(const T of[-1.28,1.28])N(0,a,b,.96,T,.48,.095,1.25);else N(0,a,b,1.01,0,.49,.11,4.14);if(!u)if(o&&!$t&&Jt<31){const T=t.phase-b*t.angle;for(let y=0;y<na.count;y++){const S=na.pose(y*na.pitch+T);h.flex(E,S),N(0,i.tracks&&E===1&&y%10===0?6766375:l,b,S.y,S.z,.46,.1,na.pitch*.88,S.angle)}}else{for(const T of[.04,.87])N(0,c,b,T,0,.46,.14,3.73);!o&&!$t&&d(b,-1.85,17)}const A=u?s||o?[-1.28,1.28]:[-1.51,-.47,1.38]:s||o?[-1.59,-.76,0,.76,1.59]:[-1.6,-.94,-.32,.32,.94,1.6];for(const T of A){const y=u?.94:s||o?.82:.68,S=(u?.47:y*.5+.075)+h.offset(E,T),C=o&&u&&T>0&&!$t&&!r?Vm(i,b):0,L=Math.cos(C),F=Math.sin(C),V=(q,W,J,X)=>N(2,q,b+W*L,S,T-W*F,J,X,J,0,Math.PI/2,C);if(V(c,0,y,.41),V(a,E*.217,y*.68,.055),V(l,E*.257,.22,.08),!$t)for(let q=0;q<4;q++){const W=2*(t.phase-b*t.angle)/y+q*Math.PI/2,J=E*.25,X=.21*Math.sin(W);N(0,l,b+J*L+X*F,S+.21*Math.cos(W),T-J*F+X*L,.04,.054,.054,0,0,C)}}N(1,14863509,E*.74,g-.14,1.64,.18,.18,.15),N(0,l,E*.47,g+.02,1.11,.44,.07,.29),N(0,a,E*.93,g-.16,-.74,.23,.47,.86)}for(let E=0;E<6;E++)N(0,l,0,g+.015,-1.05-E*.13,1.15,.048,.077);f();const _=o&&!u?.16:0;o&&u?(N(8,a,0,0,0,1,1,1),N(0,l,0,2.065,-.035,.54,.025,.64),N(0,l,0,g+.43,.49,.2,.18,.37)):o?(N(9,a,_,0,0,1,1,1),N(0,a,_,2.2,-.18,.72,.065,.68),N(0,l,_,g+.43,.69,.45,.32,.26),$t||N(2,l,_-.42,2.43,-.4,.027,.58,.027)):(N(2,l,0,g+.06,0,1.58,.14,1.58),N(u||!s?2:0,a,0,g+.43,0,1.47,.66,1.53),u?(N(2,c,0,g+.77,0,1.15,.045,1.18),N(1,a,.29,g+.84,-.15,.38,.32,.38),N(0,l,0,g+.94,.37,.11,.14,.95)):(N(2,l,.26,g+.79,-.26,.62,.11,.62),N(2,a,.26,g+.89,-.26,.58,.11,.58),N(0,a,0,g+.43,-.69,1.18,.54,.42)),N(2,l,-.56,g+1.24,-.39,.027,1.65,.027),N(0,l,0,g+.43,.75,.66,.42,.26));const M=o?u?.65:1.7:s?1.29:1.67;N(2,a,_,g+.43,.78+M/2-i.recoil,.13,M,.13,Math.PI/2),N(2,l,_,g+.43,.78+M-i.recoil,.15,.22,.15,Math.PI/2);return}const p=i.kind==="heavy",m=p&&!o,x=i.kind==="destroyer";p&&(Ut.scale.set(1.16,1.08,1.14),Ut.updateMatrix()),N(0,l,0,.78,0,2,.85,4.8),o?N(4,a,0,0,0,1,1,1):(N(0,a,0,1.23,-.12,2.56,.68,4.47),N(0,a,0,1.13,2.14,2.48,.94,.35,-.62));for(let u of[-1,1]){let g=u*1.19;const _=_2(t.phase,t.angle,u,Ut.scale.x,Ut.scale.z),M=!$t&&Jt<31;if(N(0,c,g,.94,0,.54,.15,4.5),!M)N(0,c,g,.08,0,.54,.15,4.5);else for(let b=0;b<6;b++){const A=-2.16+.72*b,T=h.offset(u,A),y=h.offset(u,A+.72);N(0,c,g,.08+(T+y)/2,A+.36,.54,.12,Math.hypot(.72,y-T)+.008,-Math.atan2(y-T,.72))}let E=o?p?6:5:s?8:6;for(let b=0;b<E;b++){const A=-1.69+3.38*b/(E-1),T=o||m?.79:s?.48:.64;m&&(g=u*(b%2?1.25:1.13));const y=_*2/T,S=T*.5+.112+h.offset(u,A);if(N(2,c,g,S,A,T,.5,T,0,Math.PI/2),M)for(const C of[-1,1])N(0,l,g+u*.292,S+C*T*.26*Math.cos(y),A+C*T*.26*Math.sin(y),.04,.066,.066,y);N(2,a,g+u*.26,S,A,T*.76,.05,T*.76,0,Math.PI/2),N(2,l,g+u*.29,S,A,.19,.06,.19,0,Math.PI/2)}g=u*1.19;for(let b of[-1,1]){const A=.54+.5*h.offset(u,b*2.16);N(2,c,g,A,2.16*b,.97,.53,.97,0,Math.PI/2),N(2,a,g+.26*u,A,2.16*b,.74,.07,.74,0,Math.PI/2)}if(g=u*1.19,M)for(let b=0;b<y2;b++){const A=S2(b*od+_);h.flex(u,A);const T=i.tracks&&u===1&&b%10===0;N(0,T?6766375:b%3===0?4933952:l,g,A.y,A.z,.606,.108,od*.86,A.angle)}if(N(0,a,g,1.08,0,.66,.12,5.04),N(1,13942937,u*.93,1.43,2.18,.21,.21,.16),N(0,l,u*.97,1.64,-1.85,.42,.3,.59),m){N(2,l,.64*u,1.26,-2.46,.36,.95,.36),N(2,a,.64*u,1.76,-2.46,.41,.07,.41),N(0,a,u*1.49,1.06,0,.18,.32,4.52);for(let b=0;b<6;b++)N(0,l,u*1.59,1.06,-1.86+.74*b,.04,.25,.042)}else if(s)for(let b=0;b<4;b++)N(0,a,u*1.54,1,-1.58+b*1.03,.08,.95,1)}for(let u=0;u<8;u++)N(0,l,0,1.58,-1.19-u*.14,1.44,.045,.076);if(!$t&&Jt<31){const u=r?l:s?11903094:7502162;for(const g of[-1,1]){o||(N(2,l,g*.59,1.58,1.54,.64,.06,.65),N(2,a,g*.59,1.64,1.54,.59,.08,.61),N(0,u,g*.59,1.72,1.66,.25,.12,.15),N(0,c,g*.59,1.73,1.742,.18,.052,.025)),N(0,l,g*.93,1.55,2.18,.34,.043,.24),N(0,l,g*1.36,1.16,-.54,.25,.08,1.5);for(const _ of[-1.12,-.07])N(0,u,g*1.36,1.23,_,.29,.066,.087);if(m){N(2,l,g*.45,1.63,-1.7,.78,.1,.78),N(2,a,g*.45,1.69,-1.7,.32,.08,.32);for(let _=0;_<5;_++)N(0,u,g*.45,1.69,-1.94+_*.12,.58,.04,.039)}}if(!s){N(2,6774852,.03,1.76,-2.09,.39,1.51,.39,0,Math.PI/2);for(const g of[-1,1])N(2,4209198,.45*g,1.76,-2.09,.43,.075,.43,0,Math.PI/2)}}if((i.engine||t.hp<70)&&N(1,1644826,-.62,1.63,-1.52,.84,.15,.8),o){x||(N(0,l,-.48,1.37,1.84,.68,.065,.61,.59),N(0,a,-.48,1.41,1.81,.59,.055,.53,.59),N(0,l,-.48,1.6,1.61,.32,.1,.07,.59),N(1,l,.68,1.36,1.84,.23,.22,.24));for(const g of[-1,1]){N(2,a,g*1.23,1.51,-1.32,.43,1.24,.43,Math.PI/2);for(const _ of[-1.97,-.67])N(2,l,g*1.23,1.51,_,.43,.055,.43,Math.PI/2);if(!$t)for(const _ of[-1.73,-.91])N(2,l,g*1.23,1.51,_,.45,.045,.45,Math.PI/2)}if(x)N(0,a,0,1.93,.22,2.08,.82,2.7),N(0,a,0,2.01,1.52,2.02,.77,.22,-.34),N(0,l,-.55,2.37,-.32,.62,.08,.6),N(2,a,.53,2.4,-.3,.52,.08,.52),f(),N(1,l,0,2.03,1.45,.86,.76,.43);else{if(f(),N(p?6:5,a,0,0,0,1,1,1),p)N(2,l,-.43,2.48,-.45,.58,.19,.58),N(2,a,-.43,2.61,-.45,.62,.075,.62),N(2,a,.43,2.47,-.12,.54,.06,.54),N(1,a,0,2.03,.98,1.05,.7,.69);else{for(const g of[-1,1])N(2,l,g*.36,2.305,-.16,.51,.04,.55),N(2,a,g*.36,2.34,-.16,.46,.04,.49);N(0,a,0,2.02,.91,.88,.48,.33)}if(!$t){N(0,l,-.37,p?2.67:2.39,.17,.2,.12,.11),N(2,l,.47,p?2.48:2.3,-.56,.035,.47,.035);for(const g of[-1,1]){N(0,l,g*(p?1.01:.85),2.02,-.19,.04,.055,.63);for(const _ of[-.46,.08])N(0,a,g*(p?1.01:.85),1.96,_,.06,.15,.055)}}}const u=p?3.8:x?3.55:2.85;if(N(2,a,0,2.03,1.14+u/2-i.recoil,p?.24:.18,u,p?.24:.18,Math.PI/2),p){const g=1.14+u-i.recoil;N(0,l,0,2.03,g+.1,.39,.31,.5);for(const _ of[-1,1])for(const M of[-.04,.2])N(0,1316370,_*.198,2.03,g+M,.012,.17,.13)}else N(2,l,0,2.03,1.14+u-i.recoil,.23,.2,.23,Math.PI/2);N(2,1382163,0,2.03,1.14+u+(p?.355:.106)-i.recoil,.13,.025,.13,Math.PI/2),Ut.scale.setScalar(1);return}if(f(),N(2,l,0,1.66,0,1.92,.23,1.92),x){N(2,c,0,1.79,0,1.84,.08,1.88),N(0,a,0,2.1,.88,1.9,.84,.22,-.26),N(0,l,0,2,1.08,.88,.71,.45,-.14);for(const u of[-1,1])N(0,a,u*.94,2.08,-.07,.16,.83,1.93,0,u*.27),N(0,a,u*.54,2.15,-1.08,.92,.69,.48),N(0,l,u*.55,2.5,-1.09,.8,.05,.39),r||(N(1,4474930,u*.48,2.11,-.18,.53,.6,.45),N(1,11305823,u*.48,2.43,-.15,.29,.33,.3),N(1,4343857,u*.48,2.57,-.15,.41,.28,.43));N(0,l,0,2.16,.35-i.recoil,.38,.41,1.26),N(2,l,-.65,2.77,-1,.06,.61,.06),N(0,l,-.65,3.05,-.7,.12,.14,1.28),N(0,a,-.78,3.04,-.99,.24,.23,.32)}else if(m){N(2,a,0,2.07,0,2.12,.95,2.19),N(0,a,0,2.05,-1.1,1.88,.72,.57),N(0,l,0,2.44,-1.1,1.9,.045,.55),N(2,l,.48,2.6,-.42,.77,.24,.77),N(2,a,.48,2.76,-.42,.81,.11,.81),N(2,a,-.42,2.58,.04,.59,.08,.59),N(0,a,0,2.04,.93,1.66,.81,.45);for(let u of[-1,1])for(let g=-1;g<=1;g++)N(0,l,u*1.04,2.13,g*.24,.14,.55,.18);N(2,l,0,2,1.21,.49,.45,.49,Math.PI/2),N(2,l,0,2,4.5-i.recoil,.31,.43,.31,Math.PI/2)}else N(s?0:2,a,0,2,-.02,1.92,.85,2.19),N(0,a,0,2.02,-1.04,1.5,.69,.55),N(2,l,.48,2.44,-.31,.76,.2,.76),N(2,a,.48,2.58,-.31,.8,.12,.8),N(2,l,-.45,2.44,-.15,.57,.08,.57),N(2,l,-.79,3.01,-.73,.026,1.8,.026),N(0,l,0,2.01,1.02,.97,.6,.32);if(!$t&&Jt<31){if(x)for(const u of[-1,1]){N(0,l,u*.79,2.29,-.47,.15,.19,.66);for(let g=0;g<4;g++)N(2,11571797,u*.79,2.4,-.68+g*.137,.085,.12,.085)}else{const u=m?2.82:2.64,g=m?-.42:-.31;N(0,l,.48,u,g,.24,.078,.073);for(let _=0;_<8;_++){const M=_*Math.PI/4;N(2,a,.48+.338*Math.cos(M),u-.146,g+.338*Math.sin(M),.092,.147,.092)}}N(2,i.gun?c:l,0,2,1.39-i.recoil,.29,.55,.29,Math.PI/2)}let v=m?3.72:x?3.68:s?3.24:2.76;N(2,a,0,2,1+v/2-i.recoil,.18,v,.18,Math.PI/2),N(2,l,0,2,1+v-i.recoil,.23,.24,.23,Math.PI/2),N(2,1447446,0,2,1.13+v-i.recoil,.14,.03,.14,Math.PI/2),Ut.scale.setScalar(1)}function N2(n,e,t,i){let r=new Map,s=!1,o=!1,a;const l=_t.domElement;l.onpointerdown=c=>{window.clearTimeout(a),l.setPointerCapture(c.pointerId),r.set(c.pointerId,c),s=r.size>1,s&&t(),o=!s&&e(c.clientX,c.clientY),!o&&!s&&(a=window.setTimeout(()=>{!s&&r.has(c.pointerId)&&(o=i(c.clientX,c.clientY))},380))},l.onpointermove=c=>{let h=r.get(c.pointerId);if(!h)return;if(o){e(c.clientX,c.clientY),r.set(c.pointerId,c);return}const f=[...r.values()].find(d=>d!==h);if(f){let d=f.clientX,p=f.clientY,m=v=>Math.atan2(v.clientY-p,v.clientX-d),x=v=>Math.max(10,Math.hypot(v.clientY-p,v.clientX-d));hn(m(c)-m(h),x(h)/x(c))}else{if(!s&&Math.hypot(c.clientX-h.clientX,c.clientY-h.clientY)<7)return;s=!0,zt.add(Rn(h.clientX,h.clientY).sub(Rn(c.clientX,c.clientY))),hn()}r.set(c.pointerId,c)},l.onpointerup=c=>{window.clearTimeout(a),!s&&r.has(c.pointerId)&&(!o||e(c.clientX,c.clientY))&&n(c.clientX,c.clientY),o=!1,t(),r.delete(c.pointerId)},l.onpointercancel=c=>{window.clearTimeout(a),o=!1,t(),r.delete(c.pointerId),s=!0},l.onwheel=c=>hn(0,Math.exp(c.deltaY*.001)),l.oncontextmenu=c=>c.preventDefault(),onresize=()=>Cp(),onkeydown=c=>{(c.key=="q"||c.key=="e")&&hn(c.key=="q"?-.15:.15)}}let ct=-1,lt=-1,qt=!1,_o=!0,ol=!1,Xe=gd(),Mo=0;Zp(Xe);const sm=D0();let I=new Tu(Xe,0,1,Math.random,!0),fe=[0],ir=cc(),xs=Aa(),Ge=!0,Ln=!1,ai=sm.muted,Js=sm.quality,Ri=!1;document.body.insertAdjacentHTML("beforeend",'<div id="hud"><div id="slotsPreview"></div><div id="tags"></div><div id="score"></div><div id="fps"></div><button id="pause" aria-label="Пауза"></button><div id="hint"></div><div id="squadsBar"></div><div id="cards"></div><button id="lessonTarget" hidden></button><div id="actions"><div id="maneuvers"><button id="turn" hidden></button><button id="bounds" hidden></button><button id="house" hidden></button><button id="stance" hidden></button><button id="bomb" hidden>По цели</button><button id="antiTank" hidden>ПТ</button></div><button id="repair" hidden>Ремонт</button><button id="reverse" hidden>Назад</button><button id="group">Группа</button><button id="stop">Стоп</button><button id="back">Отход</button></div><section id="menu"></section></div>');const te=n=>document.getElementById(n),ma=te("menu");Zy();$y(B2);const Qs=n=>n.vehicle?Qe(Le(n),n.vehicle.kind).name:n.mg?"ПЛ"+(n.id-4):n.id<4?["А","Б"][n.id%2]:"П"+(n.id-4);function pu(){const n=hu;_y(nt(Xe)),Zp(Xe),hu!==n&&wo()}let Va=15;function ff(){Ri&&I.winner<0&&Up(I,fe,"auto",ir,xs).catch(()=>{Gt="Автосохранение недоступно",Rt=I.time+3})}function Ro(){Oy(),on=void 0,Wa=void 0,pt=!1,ct=-1,lt=-1,qt=!1,_o=!0;for(const[s,o]of[["bomb","По цели"],["repair","Ремонт"],["reverse","Назад"],["group","Группа"],["stop","Стоп"],["back","Отход"]])te(s).textContent=o;Ge=!0,ma.hidden=!1,ma.setAttribute("aria-labelledby","menuTitle"),ma.innerHTML=`<small id="theatre">РУБЕЖ 1944 · ${I.armies[I.player]===2?"ЕВРОПА":"НОРМАНДИЯ"}</small><h1 id="menuTitle">${I.winner<0?Ri?"Пауза":"Переправа":I.winner===2?"Ничья":I.winner==I.player?"Победа":"Поражение"}</h1><p id="brief">${I.winner<0?"Займите круг у моста. Удерживайте его 90 секунд или уничтожьте врага. Нажмите на стену, чтобы укрыться.":Math.floor(I.time)+" с боя · Выжило "+I.squads.filter(s=>s.team===I.player&&!s.vehicle).flatMap(s=>s.men).filter(s=>s.hp>0).length+(I.supply?" бойцов · Захватов "+I.supply.teams[I.player].captured:" из 10")}</p><p id="mapBrief" hidden></p>${O0(I)}
<div id="setup"><label class="setupField"><span>Режим</span><select id="mode" aria-label="Режим"><option>Пехота и танки</option><option>Только пехота</option><option>Снабжение</option><option>Уничтожение</option><option>Обучение</option><option>Прорыв</option></select></label><label class="setupField"><span>Карта</span><select id="mapSelect" aria-label="Карта"><option value="crossing">Переправа</option><option value="valley">Речная долина</option><option value="forest">Лесной узел</option><option value="farmland">Поля и переправы</option><option value="railway">Железнодорожный район</option></select></label><label class="setupField"><span>Армия</span><select id="side" aria-label="Армия"><option>США</option><option>Германия</option><option>СССР</option></select></label><label class="setupField"><span>Сложность</span><select id="level" aria-label="Сложность"><option>Новичок</option><option>Тактик</option><option>Ветеран</option></select></label><label class="setupField" hidden><span>Тема обучения</span><select id="lesson" hidden aria-label="Тема обучения"><option value="infantry">Пехота</option><option value="armor">Танк</option><option value="supply">Снабжение</option><option value="transport">БТР</option><option value="recovery">Восстановление</option></select></label></div>
<div class="menuSettings"><button id="mute">${ai?"Без звука":"Звук вкл."}</button><label class="setupField"><span>Графика</span><select id="quality"><option>Низкое</option><option>Среднее</option><option>Высокое</option><option>Ультра</option></select></label><button id="help" aria-label="Управление" title="Управление">?</button></div>
<div class="menuActions">${Ri&&I.winner<0?'<button id="resume">Продолжить</button>':""}<button class="gold" id="new">${Ri?"Новый бой":"Начать бой"}</button></div>
<div id="saves">${Ri&&I.winner<0?'<button id="save">Сохранить</button>':""}<button hidden id="manual"></button><button hidden id="auto"></button></div>`,te("help").onclick=L0,Np(I,fe,ir,xs,(s,o)=>{I=s,Xe=I.blocks,Mo=I.revision,pu(),ou(),te("cards").replaceChildren(),Nt=void 0,tu(o.fog),Br=-1,so=0,fe=o.selected,ir=cc(o.groups),xs=Aa(o.reports),Ri=!0,Ln=Bt=pt=!1,Rt=0,te("group").className="",zt.set(o.x,0,o.z),hn(o.yaw-Fi,o.zoom/Jt),Dp(),Va=I.time+15,tc()});for(let[s,o]of[["side",I.armies[I.player]],["mode",P0(I)],["level",I.level],["quality",Js]])te(s).selectedIndex=o;const n=te("mapSelect");n.value=I.worldId;const e=te("mode"),t=te("lesson");t.value=I0(I);const i=te("brief").textContent;function r(){const s=e.selectedIndex===4;if(n.disabled=s,s&&(n.value="crossing"),z2(),t.hidden=!s,te("level").hidden=s,t.parentElement.hidden=!s,te("level").parentElement.hidden=s,I.winner>=0)return;te("theatre").textContent="РУБЕЖ 1944",Ri||(te("menuTitle").textContent=Vt[n.value].name);const o={recovery:"Пополните неполный отряд и отремонтируйте танк у связанного склада. Пополнение стоит 19 резервов, ремонт — 12 топлива. До конца урока враг удерживает свой берег.",infantry:"Освойте стрельбу с колена и перебежки к стене. Когда будете готовы, отправьте отряд к мосту.",armor:"Освойте разворот лобовой брони, задний ход и прицельный выстрел. До конца урока враг удерживает свой берег.",supply:"Закажите стрелков, дождитесь подкрепления и захватите связанный мост. До окончания урока враг удерживает свой берег.",transport:"Посадите пехоту в подготовленный БТР, перевезите к метке и высадите после остановки. До конца урока враг удерживает свой берег."};te("brief").textContent=s?o[t.value]:e.selectedIndex===5?"Удерживайте переправы и склад. В бою участвуют "+Qe(te("side").selectedIndex===2?2:0,"destroyer").name+" и Тигр I.":e.selectedIndex===3?"Уничтожьте все вражеские подразделения. Счётчик врага показывает видимые отряды. Знак «?» отмечает последнюю позицию на 9 секунд.":e.selectedIndex===2?"Захватите переправы и удерживайте свой склад. Перевес по связанным флагам снимает очки противника. Заказывайте войска в штабе.":i;const a=C0(te("side").selectedIndex,e.selectedIndex,Vt[n.value].allies);a&&(te("brief").textContent+=" "+a);const l=te("mapBrief");if(l.hidden=n.value==="crossing",n.value!=="crossing"){n.value==="valley"&&(te("brief").textContent=te("brief").textContent.replace("Займите круг у моста.","Займите круг у центрального брода."));const c=Vt[n.value];l.textContent=c.description??(c.id==="valley"?"144 × 144 м · Два моста, центральный брод и шесть деревень.":"192 × 192 м · Три направления наступления и восемь деревень."),Vt[n.value].links&&[2,5].includes(e.selectedIndex)&&(te("brief").textContent="Захватывайте арсеналы и топливо. Соединяйте сектора со штабом для получения ресурсов и удерживайте передовые позиции, чтобы снимать очки противника."),Vt[n.value].river||(te("brief").textContent=te("brief").textContent.replaceAll("переправы","узлы дорог").replaceAll("моста","перекрёстка").replaceAll("мосту","перекрёстку").replaceAll("Мост","Узел"))}}te("side").onchange=te("level").onchange=r,e.onchange=t.onchange=n.onchange=r,r(),te("mute").onclick=()=>{ai=!ai,ai||of(),Uf({quality:Js,muted:ai}),te("mute").textContent=ai?"Без звука":"Звук вкл."},te("quality").onchange=()=>{Js=te("quality").selectedIndex,Uf({quality:Js,muted:ai}),al()},te("new").onclick=()=>{ou(),Xe=Lu(e.selectedIndex===4?"crossing":n.value),Rt=0,pu(),Mo=0,I=Wd(Xe,te("side").selectedIndex,te("level").selectedIndex,e.selectedIndex,t.value),Va=15,te("cards").replaceChildren(),Nt=void 0,tu(),Br=-1,so=0,fe=[I.player*2],ir=cc(),xs=Aa(),Ri=!0,Ln=!1,Rt=0,Bt=pt=!1,te("group").className="",om(I.player),tc()},te("resume")&&(te("resume").onclick=tc)}let Cn=innerWidth,Pn=innerHeight;function al(){Cn=innerWidth,Pn=innerHeight;const n=Js;Cp(k0(n,innerWidth,innerHeight,devicePixelRatio),n),_o=!0}function om(n){zt.set(0,0,(n?-1:1)*(nt(Xe).hub-4)),hn(.27+Math.PI*n-Fi,46/Jt),Dp()}function z2(){Ri||(Xe=Lu(te("mode").selectedIndex===4?"crossing":te("mapSelect").value),I=Wd(Xe,te("side").selectedIndex,te("level").selectedIndex,te("mode").selectedIndex,te("lesson").value),Mo=I.revision,pu(),fe=[I.player*2],xs=Aa(),tu(),Br=-1,ga=0,te("cards").replaceChildren(),om(I.player),_o=!0)}function tc(){ol||(va=0,xa=performance.now(),Xa=performance.now(),ai||Fy(),ma.hidden=!0,Ge=!1)}function am(n){ct=-1,lt=-1,qt=!1,I.armorCourse?.step===0&&n.id===I.armorCourse.unit&&(I.armorCourse.step=1),I.supplyCourse?.step===3&&n.id===I.supplyCourse.unit&&(I.supplyCourse.step=4),I.recoveryCourse?.step===0&&n.id===I.recoveryCourse.infantry&&(I.recoveryCourse.step=1),I.recoveryCourse?.step===4&&n.id===I.recoveryCourse.armor&&(I.recoveryCourse.step=5),I.transportCourse?.step===0&&n.id===I.transportCourse.infantry&&(I.transportCourse.step=1),I.tutorial===0&&!I.armorCourse&&!I.supplyCourse&&!I.transportCourse&&!I.recoveryCourse&&(I.tutorial=1,I.trainee=n.id),Bt=pt=!1,Ln?fe.includes(n.id)&&fe.length>1?fe=fe.filter(e=>e!=n.id):fe.includes(n.id)||fe.push(n.id):fe=[n.id]}const F2=new O;function rn(n,e=0){let t=F2.set(n.x,Ne(n.x,n.z)+e,n.z).project(Wt);return B((t.x+1)*Cn/2,(1-t.y)*Pn/2)}let Zn=[],Nt,ld=0,Br=-1,ga=0,cd;function O2(){const n=I.side(I.player);I.time>=Br&&(gy(n,Xe,I.revision)&&(ld++,Di.needsUpdate=!0),Br=I.time+.3);const e=I.contacts(I.player),t=z0(xs,e,n,Xe,I.time);Zn=[...n,...e],fe=[...new Set(fe.map(u=>I.squads[u].carrier??u))].filter(u=>$(I.squads[u]).length),!fe.length&&n.length&&(fe=[n[0].id],Bt=pt=!1);for(const[u,g]of ud.entries()){const _=$d(I,ir[u]);if(g.hidden=!Ln&&!_.length,g.hidden)continue;const M=(Ln?_.length?"↻ ":"+ ":"")+(u+1);g.textContent!==M&&(g.textContent=M),g.title=(Ln?"Назначить группу ":"Выбрать группу ")+(u+1),g.classList.toggle("active",_.length===fe.length&&_.every(E=>fe.includes(E)))}(I.time>=ga||cd!==Xe||I.time<ga-.1)&&(Jy(Xe,Zn,I.player,I.supply,I.annihilation,I.shells,t,fe,I.revision,ld),ga=I.time+.1,cd=Xe);const i=I.armies.map(u=>u===1?"ГЕР":_a[u]);I.annihilation?kn(te("score"),"<span>"+i[I.player]+"　"+n.length+"</span><small>ОТРЯДЫ</small><span>"+i[1-I.player]+"　видно "+e.length+"</span>"):I.supply||kn(te("score"),`<span>${i[I.player]}　${Math.ceil(I.score[I.player])}</span><small>${nt(Xe).river?"МОСТ":"УЗЕЛ"}　${I.zone==0?"◇":i[I.zone>0?0:1]+" "+Math.round(Math.abs(I.zone)*100)+"%"}</small><span>${Math.ceil(I.score[1-I.player])}　${i[1-I.player]}</span>`);const r=Zn.filter(u=>u.team!==I.player).flatMap($);for(let u of n){let g="s"+u.id;if(!te(g)){let T=document.createElement("button");T.id=g,te("cards").append(T),T.onclick=()=>{if(!Ge){if(fe.includes(u.id)&&!Ln){let y=ce(u);zt.set(y.x,0,y.z),hn()}am(u)}}}let _=te(g),M=u.vehicle?[]:$(u).map(T=>Dd(T,u.team,r,Xe)),E=M.filter(Boolean).length,b=M.filter(T=>T>=.5).length;_.classList.toggle("active",fe.includes(u.id));const A=String(fe.includes(u.id));if(_.getAttribute("aria-pressed")!==A&&_.setAttribute("aria-pressed",A),u.vehicle){const T=u.vehicle;kn(_,Qs(u)+(T.passenger!=null?" + "+Qs(I.squads[T.passenger]):"")+(u.marchContact?" · Бой":"")+" · "+(T.repair?"Ремонт":T.traffic?"Уступает":T.tracks?"Ходовая":T.engine?"Мотор":T.gun?"Башня":Math.ceil(u.men[0].hp)+"%")+'<i style="background:linear-gradient(90deg,#91caa2 '+u.men[0].hp+'%,#454b47 0)"></i>');continue}kn(_,Qs(u)+(u.marchContact?" · Бой":"")+"　"+$(u).length+"/"+u.men.length+"　"+(u.house!=null?u.inside?"В доме":"К дому":u.boarding!=null?"Посадка":u.stress>.5?"Подавлен":u.mg?$(u).length<2?"Один":u.retrieval&&u.setup<yu?"Подбор":u.beltTime>0?"Лента "+Math.ceil(u.beltTime):xu(u)?"Готов":u.setup>0?"Установка":"Перенос":u.bounding?"Рывок":u.morale<.38?"Дух низок":E?b?"Тяж. "+b+(E>b?" + "+(E-b):""):"Лёгк. "+E:$(u).some(T=>T.fatigue>.6)?"Усталость":"Стрелки")+'<i style="background:linear-gradient(90deg,#91caa2 '+$(u).reduce((T,y)=>T+y.hp,0)/u.men.length+'%,#454b47 0)"></i><small class="spirit">Дух '+Math.round(u.morale*100)+"%　Опыт "+u.xp+(ya(u)?" · "+["","I","II"][ya(u)]:"")+"</small>")}for(let u of[...te("cards").children])n.some(g=>"s"+g.id==u.id)||u.remove();U0(te("cards"),fe);const s=fe.length===1?I.squads[fe[0]]:void 0,o=te("turn");o.classList.toggle("hull",!!s?.vehicle),o.hidden=!s?.vehicle&&(!s?.mg||$(s).length<2||s.boarding!=null||s.house!=null&&!s.inside),(o.hidden||s?.id!==ct)&&(ct=-1),o.hidden||(o.textContent=ct>=0?"Отмена":s?.vehicle?"Корпус":"Сектор"),o.classList.toggle("active",ct>=0||s?.vehicle?.facing!=null),Sy(o.hidden?void 0:s,Xe,I.revision,Cn,Pn);const a=te("antiTank");if(a.hidden=!s||!Hd(I,s),(a.hidden||s?.id!==lt)&&(lt=-1),!a.hidden&&s){const u=Iu[Le(s)],g=Math.ceil((s.nextAntiTank??0)-I.time),_=lt>=0?"Отмена":g>0?`ПТ · ${g} с`:"ПТ";a.textContent!==_&&(a.textContent=_),a.title=u+(I.supply?` · ${Pu} боеп.`:""),a.setAttribute("aria-label",lt>=0?"Отменить противотанковый приказ":a.title)}a.classList.toggle("active",lt>=0);const l=te("stance"),c=te("house");c.hidden=!s||!!s.vehicle||s.boarding!=null||!s.inside&&s.house==null&&!yd(I,s),!c.hidden&&s&&(c.textContent=s.inside?"Выйти":s.house!=null?"Отмена":"Занять дом"),l.hidden=s?.house!=null||!s||!!s.vehicle||s.boarding!=null,!l.hidden&&s&&(l.textContent=["Поза · авто","С колена","Лёжа "+$(s).filter(u=>u.pose>1.8).length+"/"+$(s).length][s.stance],l.classList.toggle("active",s.stance>0));const h=te("bounds");h.hidden=l.hidden||!s||$(s).length<2,!h.hidden&&s&&(h.textContent=s.bounding?"Вместе":s.byRush?"Отменить":"Перебежки",h.classList.toggle("active",s.byRush||s.bounding));const f=s?.vehicle?.kind==="carrier"||s&&!s.vehicle&&n.some(u=>u.vehicle?.kind==="carrier"&&u.vehicle.passenger==null);te("bomb").hidden=s?.house!=null||!s?.vehicle&&!f||!!s?.vehicle&&s.vehicle.kind!=="carrier"&&ys(Le(s),s.vehicle.kind);const d=f?s?.vehicle?.passenger!=null?"Высадить":s?.boarding!=null?"Отмена":"Посадка":"По цели";if(te("bomb").textContent!==d&&(te("bomb").textContent=d),te("bomb").classList.toggle("ride",!!f&&!s?.vehicle),te("bomb").classList.toggle("active",pt||!!s?.vehicle?.aim),te("repair").hidden=te("reverse").hidden=!s?.vehicle,te("repair").classList.toggle("active",!!s?.vehicle?.repair),te("reverse").classList.toggle("active",Bt&&!!s?.vehicle),te("hint").hidden=!!I.supply||Ge||I.time>5||Pn<450||!!s?.vehicle,te("hint").textContent="Касание — приказ · Удерживайте для проверки укрытия",Ay(Cn,Pn),I.tutorial>=0&&!Ge){ea(B(Cn/2,80),Cn*.8,64);const u=te("lessonTarget");u.hidden||ea(B(parseFloat(u.style.left),parseFloat(u.style.top)),155,60)}if(ud.some(u=>!u.hidden)){const u=te("squadsBar").getBoundingClientRect();ea(B(u.x+u.width/2,u.y+u.height/2),u.width,u.height)}if(I.shells.some(u=>u.kind==="barrage"))for(const u of["score","pause","openHQ","actions","maneuvers","cards","mini"]){const g=te(u).getBoundingClientRect();g.width&&g.height&&ea(B(g.x+g.width/2,g.y+g.height/2),g.width,g.height)}for(const u of[0,1]){const g=I.shells.find(_=>_.kind==="barrage"&&_.team===u);if(g){const _=rn(g.from,.6);Ly(u,B(_.x,_.z-32))}}for(const u of Zn)if(u.vehicle){const g=ce(u);Ry(rn(g,1.2),Math.min(160,Pn*3.1/Jt))}const p=fe.length===1?I.squads[fe[0]]:void 0,m=p?.team===I.player?jd(p)?.pending:void 0,x=m&&rn(m.goal),v=x&&x.x>=65&&x.x<=Cn-65&&x.z>=65&&x.z<=Pn-80;kn(te("tags"),(Ao.size?[...Zn].sort((u,g)=>+!!g.vehicle-+!!u.vehicle):Zn).map(u=>{const g=Iy(u.id,rn(ce(u),u.inside?6.5:u.vehicle?3.3:2.25),!!u.vehicle);return g?`<div class="tag ${u.team!=I.player?"enemy":fe.includes(u.id)?"sel":""}" style="left:${g.x}px;top:${g.z+13}px">${Qs(u)}　${u.vehicle?Math.ceil(u.men[0].hp)+"%":$(u).length}</div>`:""}).join("")+t.map(u=>{const g=rn(u,1.5);if(g.x<16||g.x>Cn-16||g.z<64||g.z>Pn-58)return"";const _=Math.min(1,(Yd-I.time+u.time)/3);return`<div class="memory ${u.vehicle?"armoured":""}" aria-label="Последняя позиция" style="left:${Math.round(g.x)}px;top:${Math.round(g.z)}px;opacity:${_.toFixed(1)}"><b>?</b></div>`}).join("")+(m&&v?`<div class="tag pendingOrder" style="left:${x.x}px;top:${x.z}px">${m.caption}</div>`:Nt&&!m?'<div class="tag" style="left:'+rn(Nt).x+"px;top:"+rn(Nt).z+'px">⌖</div>':""))}let Wa,on;function hf(n){return fe.length===n.length&&n.every((e,t)=>I.squads[fe[t]]===e)}function k2(){const n=te("slotsPreview");if(!on||Ge||!hf(on.squads)||qt||ct>=0){on=void 0,kn(n,"");return}const e=Zn.filter(s=>s.team!==I.player).flatMap($);n.classList.toggle("multiple",on.squads.length>1);const t=Ld(on.squads,on.p,Xe,e,I.squads);if(kn(n,t?.map(({dest:s,quality:o,squad:a})=>{const l=rn(s,.15);return`<i data-unit="${a}" class="${o>=.5?"hard":o?"light":"open"}" style="left:${Math.round(l.x)}px;top:${Math.round(l.z)}px"></i>`}).join("")??""),!t)return"Здесь нельзя построиться";const i=t.filter(s=>s.quality>=.5).length,r=t.filter(s=>s.quality>0&&s.quality<.5).length;return(e.length?"От врага":"С фронта")+" · Тяж. "+i+" · Лёгк. "+r+" · Открыто "+(t.length-i-r)}let Bt=!1,pt=!1,Gt="",Rt=0;te("turn").onclick=()=>{Ge||(lt=-1,qt=pt=Bt=!1,ct=ct<0?fe[0]:-1,Rt=0)};function B2(){ct=-1,lt=-1,qt=!0,pt=Bt=!1}te("antiTank").onclick=()=>{const n=fe.length===1?I.squads[fe[0]]:void 0;if(Ge||!n)return;if(lt===n.id){lt=-1;return}ct=-1,qt=pt=Bt=!1,on=void 0;const e=Du(I,n);if(e){Gt=e,Rt=I.time+2.5;return}lt=n.id};te("bomb").onclick=()=>{ct=-1,lt=-1,qt=!1;const n=I.squads[fe[0]];if(!(!n||Ge)&&!(n.vehicle?.kind==="scout"&&ys(Le(n),"scout"))){if(!n.vehicle||n.vehicle.kind==="carrier"){pt=Bt=!1;const e=I.side(I.player).sort((i,r)=>P(ce(i),ce(n))-P(ce(r),ce(n))),t=n.vehicle?n:e.find(i=>i.vehicle?.kind==="carrier"&&i.vehicle.passenger==null);if(!t)return;if(n.boarding!=null){n.boarding=void 0;for(const i of $(n))i.route=[];Gt="Посадка отменена"}else if(t.vehicle.passenger!=null){const i=t.vehicle.passenger;Gt=Su(I,t),Gt||(fe=[i],Gt="Отряд высажен")}else{const i=n.vehicle?e.find(r=>!r.vehicle&&r.boarding==null&&r.house==null):n;Gt=i?wd(I,t,i)||"К машине · "+Qs(i):"Нет свободного отряда"}Rt=I.time+2.5;return}pt=!pt,Bt=!1}};te("repair").onclick=()=>{ct=-1,lt=-1,qt=!1;const n=I.squads[fe[0]];if(!(Ge||!n?.vehicle)){if(pt=!1,I.supply&&!n.vehicle.repair){const e=_n(I,I.player,"repair",n);e&&(Gt=e,Rt=I.time+2);return}n.marchContact=void 0,ar(n),n.vehicle.facing=void 0,n.vehicle.coverMove=void 0,n.vehicle.aim=void 0,n.vehicle.repair=!n.vehicle.repair,n.men[0].route=[],Bt=pt=!1}};te("reverse").onclick=()=>{ct=-1,lt=-1,qt=!1,pt=!1,Bt=!Bt};function lm(n,e,t=!1){const i=t?Zn.filter(r=>r.team!==I.player&&r.vehicle):Zn;return i.find(r=>{let s=rf.get(r.id);return s&&Math.abs(s.x-n)<(r.vehicle?43:25)&&Math.abs(s.z-e)<17})??i.find(r=>[rn(ce(r),r.vehicle?3.6:2.6),...$(r).map(s=>rn(s,1))].some(s=>P(B(n,e),s)<22))}function cm(n,e){if(on){const{squads:o,p:a}=on;!Ge&&hf(o)&&Ld(o,a,Xe,[],I.squads)&&(Df(o,a,Xe,I.squads),Nt=a,Rt=0);return}if(Ge)return;if(ct>=0){const o=I.squads[ct];if(ct=-1,lt=-1,o.vehicle){x0(o,Rn(n,e))?(dl(I,o.id,"hull",Rn(n,e)),Nt=void 0,Gt="Разворот корпуса"):Gt="Укажите точку дальше от машины",Rt=I.time+1.5;return}if(Ma(o,Rn(n,e))){o.marchContact=void 0,yn(o);for(const a of $(o))a.route=[];o.goal=ce(o),o.target=-1,Nt=void 0}else Gt=o.inside?"Выберите направление перед окном":"Укажите точку дальше от расчёта",Rt=I.time+2;return}if(qt){const o=Rn(n,e);ct=-1,lt=-1,qt=!1,Gt=_n(I,I.player,"barrage",void 0,B(o.x,o.z))||"Батарея открывает огонь",Rt=I.time+2;return}if(pt&&fe.length===1&&I.squads[fe[0]].vehicle){const o=I.squads[fe[0]];pt=!1,g0(o,Rn(n,e),Xe)?(Nt=o.vehicle.aim,dl(I,o.id,"fire",Rn(n,e))):(Gt="Цель вне допустимой дальности",Rt=I.time+2);return}const t=lm(n,e,lt>=0);if(lt>=0){const o=I.squads[lt];lt=-1;const a=t&&I.squads[t.id];Gt=Gd(I,o,a)||`${Iu[Le(o)]} · ${a?.vehicle?.engine?"двигатель повреждён":"машина поражена"}`,Rt=I.time+2.5;return}if(t?.team===I.player){am(t);return}let i=Rn(n,e);if(Math.max(Math.abs(i.x),Math.abs(i.z))>nt(Xe).bound)return;if(!t&&fe.length===1){const o=I.squads[fe[0]],a=Xe.find(l=>l.kind==="house"&&l.hp>0&&mi(i,l));if(a&&!o.vehicle&&o.house==null){Gt=Mu(I,o,a)||"К боковому входу",Nt=o.goal,Rt=I.time+2;return}}const r=fe.map(o=>I.squads[o]);if(!t&&I.tutorial<0&&r.length>1&&r.some(o=>o.vehicle)){Nt=B(i.x,i.z);const o=N0(r,Nt,Xe,I.squads);Bt=pt=!1,o?(Gt="Машинам тесно. Выберите другую точку",Rt=I.time+2.5):Rt=0;return}if(!t&&I.tutorial<0&&Eu(r)){Nt=B(i.x,i.z),Df(r,Nt,Xe,I.squads),Bt=pt=!1,Rt=0;return}const s=I.tutorial<0?yo(r,I.squads):[];for(let[o,a]of fe.entries()){let l=I.squads[a];if(t){if(l.marchContact=void 0,l.vehicle&&(ar(l),l.vehicle.repair=!1,l.vehicle.facing=void 0,l.vehicle.coverMove=void 0,l.vehicle.aim=void 0),yn(l),l.target=t.id,l.mg&&!t.vehicle&&$(l).length>=2){const c=lr(l),h=$(t).find(f=>P(c,f)<ja.range&&ft(c,f,Xe));if(h&&Ma(l,h)){$(l).forEach(f=>f.route=[]),l.goal=ce(l);continue}}P(ce(l),ce(t))<(l.vehicle?Qe(Le(l),l.vehicle.kind).range-.5:t.vehicle?8:16)?$(l).forEach(c=>c.route=[]):(Mt(l,ce(t),Xe,!1,s),l.target=t.id)}else{if(I.tutorial<=1&&I.tutorial>=0&&!I.armorCourse&&!I.supplyCourse&&!I.transportCourse&&!I.recoveryCourse){const c=I.player?-1:1;l.byRush&&P(i,B(-6*c,6*c))<3.8?(I.tutorial=1,I.lesson=2,I.trainee=l.id):I.tutorial=2}Rt=0,Nt=B(i.x,i.z),Mt(l,B(i.x+3*o,i.z),Xe,l.byRush,s),l.vehicle&&(l.vehicle.reverse=Bt,Bt&&dl(I,l.id,"reverse",i))}}Bt=pt=!1}N2(cm,(n,e)=>{if(on){if(Ge||!hf(on.squads)||qt||lt>=0||ct>=0)return!1;const i=Rn(n,e);return on.p=B(i.x,i.z),!0}if(Ge||fe.length!==1||!I.squads[fe[0]]?.vehicle||!pt&&ct!==fe[0])return!1;const t=Rn(n,e);return Wa=B(t.x,t.z),!0},()=>{Wa=void 0,on=void 0},(n,e)=>{const t=fe.map(r=>I.squads[r]);if(Ge||I.tutorial>=0||qt||lt>=0||ct>=0||!Eu(t)||lm(n,e))return!1;const i=Rn(n,e);return Xe.some(r=>r.hp>0&&r.kind==="house"&&mi(i,r))?!1:(on={squads:t,p:B(i.x,i.z)},!0)});te("house").onclick=()=>{ct=-1,lt=-1;const n=I.squads[fe[0]];if(Ge||!n||n.vehicle||fe.length!==1)return;if(n.house!=null){Ss(n,Xe);return}const e=yd(I,n);e&&(Gt=Mu(I,n,e)||"К боковому входу",Rt=I.time+2,Nt=n.goal)};te("bounds").onclick=()=>{const n=I.squads[fe[0]];if(!(Ge||!n||n.vehicle||fe.length!==1)){if(ct=-1,lt=-1,qt=!1,n.bounding){yn(n);return}n.byRush=!n.byRush,n.marchContact&&(n.marchContact.rush=n.byRush,n.marchContact.bounds=n.byRush),n.byRush||(Rt=0),n.byRush&&I.tutorial<0&&(Gt="Укажите цель перебежек",Rt=I.time+2)}};te("stance").onclick=()=>{ct=-1,lt=-1;const n=I.squads[fe[0]];Ge||!n||n.vehicle||fe.length!==1||(n.stance=(n.stance+1)%3)};function um(n,e){if(Ge||I.winner>=0)return;const t=$d(I,e?fe:ir[n]);if(t.length){if(e)ir[n]=t,Gt="Группа "+(n+1)+" сохранена",Rt=I.time+2;else{if(t.length===fe.length&&t.every(i=>fe.includes(i))){const i=t.map(r=>ce(I.squads[r]));zt.set(i.reduce((r,s)=>r+s.x,0)/t.length,0,i.reduce((r,s)=>r+s.z,0)/t.length),hn()}fe=t,Rt=0}ct=-1,lt=-1,qt=Bt=pt=Ln=!1,te("group").classList.remove("active")}}const ud=ir.map((n,e)=>{const t=document.createElement("button");return t.id="squadKey"+(e+1),t.hidden=!0,t.onclick=()=>um(e,Ln),te("squadsBar").append(t),t});addEventListener("keydown",n=>{Ge||n.repeat||n.altKey||n.metaKey||n.shiftKey||!/^[123]$/.test(n.key)||(n.preventDefault(),um(Number(n.key)-1,n.ctrlKey))});te("group").onclick=()=>{ct=-1,lt=-1,qt=!1,Ge||(Ln=!Ln,Bt=pt=!1,Gt="Выберите отряды и номер · ↻ заменить",Rt=Ln?I.time+4:0,te("group").classList.toggle("active",Ln))};te("stop").onclick=()=>{if(on){on=void 0;return}if(qt||pt||ct>=0||lt>=0){pt=!1,ct=-1,lt=-1,qt=!1;return}if(!Ge)for(let n of fe){Nt=void 0,I.squads[n].inside||Ss(I.squads[n],Xe),I.squads[n].retrieval&&ni(I.squads[n]),I.squads[n].marchContact=void 0,yn(I.squads[n]),I.squads[n].boarding=void 0,I.squads[n].target=-1,pt=Bt=!1;const e=I.squads[n].vehicle;e&&(ar(I.squads[n]),e.facing=void 0,e.coverMove=void 0,e.aim=void 0,e.repair=!1),$(I.squads[n]).forEach(t=>t.route=[])}};te("back").onclick=()=>{if(ct=-1,lt=-1,qt=!1,!Ge)for(let n of fe)Mt(I.squads[n],B(n%2*4,(I.player?-1:1)*(nt(Xe).base-5)),Xe),I.squads[n].forceMarch=!0};te("pause").onclick=()=>{Ge||Ro()};function df(){Ge||(lf([],!0,[],[],I.time),ff(),Ro())}document.addEventListener("visibilitychange",()=>{document.hidden&&df()});document.addEventListener("freeze",df);window.addEventListener("pagehide",df);_t.domElement.addEventListener("webglcontextlost",n=>{n.preventDefault(),ol=!0,Ge||(ff(),Ro()),lf([],!0,[],[],I.time)});_t.domElement.addEventListener("webglcontextrestored",()=>{ol=!1,wo(),Di.needsUpdate=!0,Br=-1,al()});onresize=al;al();Ro();ai||of();let Xa=performance.now(),so=0,va=0,xa=Xa,nc;function si(n){const e=n?te(n):void 0;e!==nc&&(nc?.classList.remove("lessonFocus"),e?.classList.add("lessonFocus"),nc=e,n?.startsWith("buy-")&&e?.scrollIntoView({block:"center"}))}function H2(){const n=te("lessonTarget");n.hidden=!0;const e=te("hint");if(e.classList.toggle("practice",I.tutorial>=0),te("hqLesson").hidden=!0,(Ge||!I.supplyCourse&&!I.transportCourse&&!I.recoveryCourse)&&si(),Ge||I.tutorial<0)return;e.hidden=!1;const t=I.squads[fe[0]],i=I.player?-1:1,r=I.recoveryCourse;if(r){const l=r,c=I.squads[l.infantry],h=I.squads[l.armor],f=te("hq");if(l.step<9&&(!c.men.some(m=>m.hp>0)||!$(h).length)){si(),e.textContent="Учебное подразделение потеряно. Начните новый урок через паузу.";return}const d=l.step<=3?c:h,p=fe.length===1&&t?.id===d.id;if(e.textContent=["1 / 6　Выберите выделенный неполный отряд","2 / 6　Нажмите «К складу», чтобы подвести стрелков","2 / 6　Дождитесь прибытия стрелков к складу","3 / 6　Откройте штаб. «Пополнение +1» стоит 19 резервов.","4 / 6　Выберите выделенную карточку повреждённого танка","4 / 6　Нажмите «К складу», чтобы подвести танк","4 / 6　Дождитесь прибытия и остановки танка","5 / 6　Нажмите «Ремонт». Будет списано 12 топлива.","5 / 6　Дождитесь ремонта · "+Math.ceil(h.men[0].hp)+"%","6 / 6　Урок пройден. Отряд пополнен, танк исправен. Удерживайте связь со складом."][l.step],l.step===4&&(f.hidden=!0),l.step===0||l.step===4||l.step<9&&!p){f.hidden=!0,si("s"+d.id),l.step>0&&l.step!==4&&(e.textContent=d===c?"Выберите выделенный неполный отряд":"Выберите выделенную карточку танка");return}if(si(l.step===3?f.hidden?"openHQ":"buy-replace":l.step===7?"repair":void 0),l.step===3&&!f.hidden&&(te("hqLesson").hidden=!1,te("hqLesson").textContent=e.textContent,e.hidden=!0),(l.step===1||l.step===5)&&f.hidden){const m=ba(I,l.step===1?"infantry":"armor"),x=rn(m,.6);n.hidden=!1,n.classList.remove("wallTarget"),n.textContent="К складу",n.style.left=Math.max(70,Math.min(Cn-90,x.x))+"px",n.style.top=Math.max(119,Math.min(Pn-184,x.z))+"px",n.onclick=()=>{Ge||fe.length!==1||fe[0]!==d.id||(Mt(d,m,Xe),Nt=m,zt.set(m.x,0,m.z+4*i),hn())}}return}const s=I.transportCourse;if(s){const l=I.squads[s.infantry],c=I.squads[s.carrier];if(!l.men.some(d=>d.hp>0)||!$(c).length){si(),e.textContent="Учебный отряд или БТР потерян. Начните новый урок через паузу.";return}if(s.step<6&&c.vehicle.passenger!=null&&c.vehicle.passenger!==l.id){const d=fe.length===1&&t?.id===c.id;si(d?"bomb":"s"+c.id),e.textContent=d?"Высадите другой отряд, чтобы освободить учебный БТР":"Выберите учебный БТР. В нём другой отряд.";return}const h=s.step<=2?l:c,f=fe.length===1&&t?.id===h.id;if(si(s.step===0||!f&&s.step<6?"s"+h.id:s.step===1||s.step===5?"bomb":void 0),e.textContent=["1 / 5　Выберите выделенную карточку стрелков","2 / 5　Нажмите «Посадка». Отряд подойдёт к БТР.","2 / 5　Дождитесь посадки. «Отмена» прерывает её.","3 / 5　Нажмите метку «Позиция» для перевозки","3 / 5　Дождитесь прибытия и остановки БТР","4 / 5　Нажмите «Высадить»","5 / 5　Урок пройден. Пехота высажена. Продолжайте бой за мост."][s.step],s.step>0&&s.step<6&&!f){e.textContent=h===c?"Выберите выделенную карточку БТР":"Выберите выделенную карточку стрелков";return}if(s.step===3&&f){const d=Ed(I),p=rn(d);n.hidden=!1,n.classList.remove("wallTarget"),n.textContent="Позиция",n.style.left=Math.max(70,Math.min(Cn-90,p.x))+"px",n.style.top=Math.max(119,Math.min(Pn-184,p.z))+"px",n.onclick=()=>{Ge||fe.length!==1||fe[0]!==c.id||(Mt(c,d,Xe),Nt=d,zt.set(d.x,0,d.z+4*i),hn())}}return}const o=I.supplyCourse;if(o){const l=o,c=te("hq");if(l.step===0&&!c.hidden&&(l.step=1),si(l.step===0||l.step===1&&c.hidden?"openHQ":l.step===1?"buy-infantry":l.step===3?"s"+l.unit:void 0),e.textContent=["1 / 6　Откройте выделенный «Штаб»","2 / 6　Закажите «Стрелки» за 115 резервов","3 / 6　Дождитесь производства. Резервы уже списаны.","4 / 6　Выберите выделенную карточку подкрепления","5 / 6　Нажмите «Мост», чтобы отправить подкрепление","5 / 6　Войдите в круг и дождитесь захвата моста","6 / 6　Мост связан со складом. Наблюдайте за очками врага.","6 / 6　Урок пройден. Связанные флаги дают доход и снимают очки. Удерживайте склад."][l.step],!c.hidden&&l.step<=2){const h=te("hqLesson");h.hidden=!1,h.textContent=e.textContent,e.hidden=!0}if(l.step===1&&c.hidden&&(e.textContent="2 / 6　Откройте штаб и закажите «Стрелки»"),l.step===3&&(c.hidden=!0),l.step>=3&&l.step<7&&!$(I.squads[l.unit]).length){si(),e.textContent="Подкрепление потеряно. Начните новый урок через паузу.";return}if(l.step>=4&&l.step<=5){const h=I.squads[l.unit];if(!h||!$(h).length)e.textContent="Подкрепление потеряно. Начните новый урок через паузу.";else if(fe.length!==1||t?.id!==l.unit)si("s"+l.unit),e.textContent="Выберите карточку учебного подкрепления";else if(c.hidden){const f=I.supply.nodes[3],d=rn(f,.6);n.hidden=!1,n.classList.remove("wallTarget"),n.textContent="Мост",n.style.left=Math.max(70,Math.min(Cn-90,d.x))+"px",n.style.top=Math.max(119,Math.min(Pn-184,d.z))+"px",n.onclick=()=>{Ge||fe.length!==1||fe[0]!==l.unit||(Mt(h,f,Xe),Nt=f,zt.set(f.x,0,f.z+4*i),hn())}}}return}const a=I.armorCourse;if(a&&a.step<7){if(I.squads[a.unit].men[0].hp<=0){e.textContent="Учебный танк потерян. Начните новый урок через паузу.";return}if(a.step===0||fe.length!==1||t?.id!==a.unit){e.textContent="1 / 5　Выберите карточку танка";return}e.textContent=["","2 / 5　Нажмите «Корпус», затем метку «Направление»","2 / 5　Дождитесь разворота лобовой брони","3 / 5　Нажмите «Назад», затем метку «Позиция»","3 / 5　Танк отходит, сохраняя лоб к угрозе","4 / 5　Нажмите «По цели», затем метку «Мишень»","4 / 5　Дождитесь поворота башни и выстрела"][a.step];const c=a.step===1&&ct===a.unit?"hull":a.step===3&&Bt?"reverse":a.step===5&&pt?"fire":void 0;if(c){const h=to(I,c),f=rn(h);n.hidden=!1,n.classList.remove("wallTarget"),n.textContent=c==="hull"?"Направление":c==="reverse"?"Позиция":"Мишень",n.style.left=Math.max(70,Math.min(Cn-90,f.x))+"px",n.style.top=Math.max(119,Math.min(Pn-184,f.z))+"px",n.onclick=()=>{if(Ge||fe.length!==1||fe[0]!==a.unit)return;const d=rn(h);cm(d.x,d.z)}}return}if(a?.step===7){e.textContent="5 / 5　Урок пройден. Подведите пехоту и танк к мосту.";return}if(I.tutorial===1&&t){if(t.house!=null)e.textContent="Выйдите из дома, чтобы продолжить";else if(fe.length!==1||$(t).length<2)e.textContent="Выберите один полный отряд";else{const l=B(-6*i,6*i);t.id!==I.trainee&&(I.trainee=t.id,I.lesson=0),I.lesson===0&&t.stance===1&&(I.lesson=1),I.lesson===2&&P(ce(t),l)<2.7&&!t.bounding&&(I.lesson=3);const c=I.lesson===3?4:I.lesson===2?3:t.byRush?2:I.lesson?1:0;if(e.textContent=["2 / 6　Нажмите «Поза · авто», чтобы встать на колено","3 / 6　Нажмите «Перебежки»","4 / 6　Нажмите метку «Стена»","4 / 6　Одна группа бежит, вторая прикрывает","5 / 6　За стеной есть защита. Нажмите «Мост»"][c],I.lesson===2&&!t.bounding&&P(ce(t),l)>=2.7&&(I.lesson=1),c===2||c===4){const h=c===2?l:B(0,0),f=rn(h,.6);n.hidden=!1,n.classList.toggle("wallTarget",c===2),n.textContent=c===2?"Стена":"Мост",n.style.left=Math.max(50,Math.min(Cn-76,f.x+(c===2?84:0)))+"px",n.style.top=Math.max(119,Math.min(Pn-184,f.z))+"px",n.onclick=()=>{Ge||(Mt(t,h,Xe,c===2),Nt=h,c===2?I.lesson=2:I.tutorial=2,zt.set(h.x,0,h.z+4*i),hn())}}}return}e.textContent=I.tutorial===0?"1 / 6　Выберите карточку стрелков":I.tutorial===2?"6 / 6　Войдите в круг у моста":"Удерживайте мост. Подведите второй отряд."}const yr=new URLSearchParams(location.search).has("profile"),mu=[];yr&&Object.assign(window,{frameCosts:mu});let fd=!0,hd=!1;function gu(n){if(ol||Ge&&!_o&&!hd&&!My()){requestAnimationFrame(gu);return}const e=yr?performance.now():0;for(_o=!1,Ge||(so+=Math.max(0,Math.min(.5,(n-Xa)/1e3))),Xa=n;so>=.05;)I.step(),so-=.05;!Ge&&I.time>=Va&&(Va=I.time+15,ff()),I.winner>=0&&!Ge&&Ro(),Nt&&!fe.some(d=>I.squads[d].vehicle?.aim||I.squads[d].vehicle?.traffic||I.squads[d].marchContact||$(I.squads[d]).some(p=>p.route.length))&&(Nt=void 0);const t=yr?performance.now():0;let i=-1;I.revision!==Mo&&(wo(du(Xe)),Mo=I.revision,yr&&(i=performance.now()-t),Br=-1),Vy(I.craters),O2(),jy(I,fe,rn,Ge),H2();const r=F0(!Ge&&fe.length===1&&(pt||ct===fe[0])?I.squads[fe[0]]:void 0,pt,Wa,Xe,rn),s=k2();te("hint").classList.toggle("direction",ct>=0||lt>=0||pt||!!s),!Ge&&ct>=0?(te("hint").hidden=!1,te("hint").textContent=I.squads[ct].vehicle?"Укажите направление лобовой брони":"Коснитесь карты для поворота · 90° / 23 м"):!Ge&&lt>=0?(te("hint").hidden=!1,te("hint").textContent=`${Iu[Le(I.squads[lt])]} · выберите машину в пределах ${kd} м`):!Ge&&(qt||pt||I.time<Rt)&&(te("hint").hidden=!1,te("hint").textContent=qt?"Укажите видимую точку · Стоп для отмены":pt?"Ведите прицел · 3–"+Qe(I.squads[fe[0]]?.army??I.armies[I.player],I.squads[fe[0]]?.vehicle?.kind).range+" м":Gt),r&&(te("hint").textContent=r),s&&(te("hint").hidden=!1,te("hint").textContent=s);const o=yr?performance.now():0,a=I.side(I.player),l=I.squads.filter(d=>d.vehicle&&!$(d).length&&(d.team===I.player||Ui(d.men[0],a,Xe))),c=l.length?[...Zn,...l]:Zn;L2(c,fe),lf(I.shots.filter(d=>Ui(d.from,a,Xe)),ai||Ge,I.shells.filter(d=>d.kind==="barrage"||Ui(d.from,a,Xe)),c,I.time);const h=yr?performance.now():0,f=yy();hd=f,fd&&(fd=!1,window.dispatchEvent(new Event("game-ready"))),yr&&!Ge&&mu.length<1e3&&mu.push([t-e,o-t,h-o,performance.now()-h,i,I.time,n,Number(f),Number(nu)]),va++,n-xa>=1500&&(te("fps").textContent=(va*1e3/(n-xa)).toFixed(1)+" кадр/с",va=0,xa=n),requestAnimationFrame(gu)}requestAnimationFrame(gu);(location.protocol==="https:"||location.hostname==="localhost")&&"serviceWorker"in navigator&&!document.querySelector('script[src*="@vite/client"]')&&navigator.serviceWorker.register("./sw.js").catch(n=>console.warn("Автономная загрузка",n));
