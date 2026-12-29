(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();const kp=["Южный склад","Северный склад","Брод З","Мост","Брод В"],Bp=[[0,5],[0,6],[1,7],[1,8],[5,2],[5,3],[6,3],[6,4],[7,3],[7,4],[8,2],[8,3]],Wt={farmland:sh("farmland",120,72),railway:sh("railway",144,84),crossing:{id:"crossing",name:"Переправа",extent:36,bound:35,fog:96,span:128,base:30,hub:15,river:!0,crossings:[-23,0,23],bridges:[0],allies:0,roads:[[0,-50,0,50],[-50,-5,50,-5],[-50,5,50,5]],villages:[],sites:kp},valley:{id:"valley",name:"Речная долина",extent:72,bound:71,fog:192,span:192,base:64,hub:48,river:!0,crossings:[-42,0,42],bridges:[-42,42],allies:0,roads:[[0,-70,0,70],[-42,-64,-42,64],[42,-64,42,64],[-66,22,66,22],[-66,-22,66,-22],[-58,46,58,46],[-58,-46,58,-46]],villages:[[-24,32],[25,32],[-56,-32],[24,-30],[56,32],[-22,-54]],sites:["Южный склад","Северный склад","Западный мост","Центральный брод","Восточный мост"]},forest:{id:"forest",name:"Лесной узел",extent:96,bound:95,fog:256,span:256,base:88,hub:70,river:!1,crossings:[-52,0,52],bridges:[],allies:2,roads:[[0,-92,0,92],[-52,-84,-52,84],[52,-84,52,84],[-90,0,90,0],[-86,36,86,36],[-86,-36,86,-36],[-76,62,76,62],[-76,-62,76,-62]],villages:[[-22,20],[23,-20],[-70,46],[70,-46],[-25,-50],[25,50],[-68,-24],[67,24]],sites:["Южный склад","Северный склад","Западный узел","Перекрёсток","Восточный узел"]}};function sh(n,e,t){const i=e-24,r=e===120?52:68;return{id:n,name:n==="farmland"?"Поля и переправы":"Железнодорожный район",extent:e,bound:e-1,fog:e===120?320:384,span:e===120?320:384,base:e-10,hub:i,river:n==="farmland",crossings:[-t,0,t],bridges:n==="farmland"?[-t,t]:[],allies:2,roads:[[0,-e+8,0,e-8],[-t,-i,-t,i],[t,-i,t,i],[-e+10,r,e-10,r],[-e+10,-r,e-10,-r],[-t,0,t,0],[-40,i,-40,-i],[40,i,40,-i]],villages:[[-24,22],[24,-22],[-t-15,r],[t+15,-r],[-t+20,-r],[t-20,r],[-22,i-7],[22,-i+7],[-t-15,-22],[t+15,22]],sites:["Южный штаб","Северный штаб","Западная позиция","Центральная позиция","Восточная позиция","Южный арсенал · боеприпасы","Южная база · топливо","Северный арсенал · боеприпасы","Северная база · топливо"],sectors:[{x:0,z:i,resource:"manpower"},{x:0,z:-i,resource:"manpower"},{x:-t,z:0,resource:"victory"},{x:0,z:0,resource:"victory"},{x:t,z:0,resource:"victory"},{x:-40,z:r,resource:"ammo"},{x:40,z:r,resource:"fuel"},{x:40,z:-r,resource:"ammo"},{x:-40,z:-r,resource:"fuel"}],links:Bp.map(([s,o])=>[s,o]),description:n==="farmland"?"Карта 240 × 240 м: поля, сады, деревни, два моста и брод.":"Карта 288 × 288 м: железнодорожный двор, кварталы у складов и лесные обходы."}}const jf=new WeakMap,it=n=>jf.get(n)??Wt.crossing;function vs(n,e){return jf.set(n,typeof e=="string"?Wt[e]:e),n}const ws=(n,e)=>vs(e,it(n)),Hp=n=>[{x:0,z:n.base},{x:0,z:-n.base}];class Vp{items=[];serial=0;get length(){return this.items.length}less(e,t){return e.value.f<t.value.f||e.value.f===t.value.f&&e.serial<t.serial}push(e){const t={value:e,serial:this.serial++},i=this.items;let r=i.length;for(i.push(t);r>0;){const s=r-1>>1;if(!this.less(t,i[s]))break;i[r]=i[s],r=s}i[r]=t}pop(){const e=this.items,t=e[0],i=e.pop();if(e.length){let r=0;for(;r*2+1<e.length;){let s=r*2+1;if(s+1<e.length&&this.less(e[s+1],e[s])&&s++,!this.less(e[s],i))break;e[r]=e[s],r=s}e[r]=i}return t.value}}const B=(n,e)=>({x:n,z:e}),P=(n,e)=>Math.hypot(n.x-e.x,n.z-e.z);function Le(n,e){return Math.min(1,Math.max(0,(Math.abs(e)-3)/7))*(.55*Math.sin(n*.19)*Math.sin(e*.22)+2*Math.exp(-((n+22)**2+(e-18)**2)/130))}function Kf(n,e,t=0,i=Wt.crossing){return i.river&&Math.abs(e)<2.7+t&&!i.crossings.some(r=>Math.abs(n-r)<=(i.bridges.includes(r)?3.4:3)-t)}function Zf(n){let e=Le(n.x,n.z);for(const t of[-1,0,1])for(const i of[-1,0,1])e=Math.max(e,Le(n.x+t*n.w/2,n.z+i*n.d/2));return e+.12}function Jf(){let n=[];function e(t,i,r,s,o,a){n.push({kind:t,x:i,z:r,w:s,d:o,hp:a})}for(let t of[-1,1]){e("fence",14*t,20*t,8,.32,42),e("fence",-12*t,20*t,5,.32,42);for(let[i,r,s,o]of[[-12,9,7,6],[13,16,8,6],[-21,24,9,6],[28,9,6,6],[8,31,7,6]])e("house",i*t,r*t,s,o,300);for(let[i,r,s,o]of[[-6,6,6,.6],[7,10,6,.6],[-6,18,7,.6],[17,8,4,.6],[5,23,6,.6],[-18,13,5,.6],[17,24,.6,7]])e("wall",i*t,r*t,s,o,105);for(let[i,r]of[[-18,10],[12,9],[20,14],[-10,15],[-15,17],[27,20],[26,22],[-29,9],[7,19],[-27,17],[-26,18],[-28,17],[30,14],[-32,10]])e("tree",i*t,r*t,1,1,65)}return n}const di=(n,e,t=0)=>Math.abs(n.x-e.x)<e.w/2+t&&Math.abs(n.z-e.z)<e.d/2+t;function ft(n,e,t){const i=n.port,r=e.port,s=e.x-n.x,o=e.z-n.z;for(const f of t){if(f.hp<=0||f.kind==="wall"||f.kind==="fence"||i&&t[i.index]===f&&(e.z-n.z)*i.sign>0&&Math.abs(e.x-n.x)<3*Math.abs(e.z-n.z)||r&&t[r.index]===f&&(n.z-e.z)*r.sign>0&&Math.abs(n.x-e.x)<3*Math.abs(n.z-e.z))continue;const h=f.x-n.x,u=f.z-n.z,p=f.w/2,m=f.d/2;if(!s&&Math.abs(h)>=p||!o&&Math.abs(u)>=m)continue;const _=s?(h-Math.sign(s)*p)/s:0,g=s?(h+Math.sign(s)*p)/s:1,d=o?(u-Math.sign(o)*m)/o:0,v=o?(u+Math.sign(o)*m)/o:1;if(Math.max(0,_,d)<Math.min(1,g,v))return!1}if(Math.min(n.x,e.x)>-7||Math.max(n.z,e.z)<3)return!0;const a=Math.ceil(P(n,e)*2),l=Le(n.x,n.z)+1.5,c=Le(e.x,e.z)+1.5;for(let f=1;f<a;f++){const h=f/a;if(Le(n.x+h*s,n.z+h*o)>l+(c-l)*h)return!1}return!0}const oh=new WeakMap,Gp=[];function Va(n,e,t){if(t>2||e.length<12)return e;let i=oh.get(e);if(!i||i.length!==e.length){const r=new Map;for(const s of e)for(let o=Math.floor((s.x-s.w/2-2)/6);o<=Math.floor((s.x+s.w/2+2)/6);o++)for(let a=Math.floor((s.z-s.d/2-2)/6);a<=Math.floor((s.z+s.d/2+2)/6);a++){const l=o+a*256;r.has(l)||r.set(l,[]),r.get(l).push(s)}i={cells:r,length:e.length},oh.set(e,i)}return i.cells.get(Math.floor(n.x/6)+Math.floor(n.z/6)*256)??Gp}function Et(n,e,t=.32){return Math.max(Math.abs(n.x),Math.abs(n.z))<=it(e).bound&&!Kf(n.x,n.z,t,it(e))&&!Va(n,e,t).some(i=>i.hp>0&&di(n,i,t))}function Ga(n,e){return e.some(t=>P(t,n)<(t.clearance??.95))}function Ur(n,e,t=[],i=.32,r){const s=Math.round(n.x),o=Math.round(n.z);for(let a=0;a<=10;a++){let l;for(let c=-a;c<=a;c++)for(let f=-a;f<=a;f++){if(Math.max(Math.abs(c),Math.abs(f))!==a)continue;const h=B(s+c,o+f);Et(h,e,i)&&!Ga(h,t)&&(!l||P(h,n)<P(l,n)||r&&P(h,n)===P(l,n)&&P(h,r)<P(l,r))&&(l=h)}if(l)return l}return n}function Nr(n,e,t,i=.32,r=1/0){const s=p=>p.z*1024+p.x,o=Ur(n,t,[],i),a=r===1/0?0:P(n,o);if(a>r)return[];e=Ur(e,t,[],i);const l=new Vp,c=new Map,f=new Map([[s(o),a]]);let h=o;for(l.push({p:o,g:a,f:a});l.length;){const{p,g:m}=l.pop();if(!(m>f.get(s(p)))){if(P(p,e)<P(h,e)&&(h=p),P(h,e)<.72||i<1&&m>P(n,e)+22&&P(h,e)<6)break;for(let _=-1;_<=1;_++)for(let g=-1;g<=1;g++){const d=B(p.x+_,p.z+g),v=m+Math.hypot(_,g);r!==1/0&&v+P(d,e)>r||(f.get(s(d))??1/0)<=v||!Et(d,t,i)||_*g&&(!Et(B(p.x,d.z),t,i)||!Et(B(d.x,p.z),t,i))||(c.set(s(d),p),f.set(s(d),v),l.push({p:d,g:v,f:v+P(d,e)}))}}}let u=[];for(;c.has(s(h));)u.unshift(h),h=c.get(s(h));return P(n,o)>.42&&u.unshift(o),u}function Qf(n,e,[t,i,r,s]){const o=r-t,a=s-i,l=Math.max(0,Math.min(1,((n-t)*o+(e-i)*a)/(o*o+a*a)));return Math.hypot(n-t-l*o,e-i-l*a)}function Wp(n){if(n==="crossing")return[];const e=[];for(const t of Wt[n].crossings)for(const i of[-1,1]){const r=n==="railway"&&t===0?20:0;e.push({x:t+i*(10+r),z:i*7,w:6,d:6,hp:300,kind:"house"},{x:t+i*(5+r),z:i*6,w:4,d:.6,hp:105,kind:"wall"},{x:t+i*(15+r),z:i*7,w:.6,d:6,hp:105,kind:"wall"})}return e}const Xp=n=>JSON.stringify(n.map(({kind:e,x:t,z:i,w:r,d:s})=>[e,t,i,r,s]));function cu(n="crossing"){if(n==="crossing")return vs(Jf(),n);const e=Wt[n],t=vs([],n);let i={valley:19440714,forest:19440623,farmland:19440814,railway:19440723}[n];const r=()=>(i=i*16807%2147483647)/2147483647,s=(h,u,p=4.5)=>e.roads.some(m=>Qf(h,u,m)<p),o=(h,u)=>n==="railway"&&Math.abs(h)<25&&Math.abs(u)<94||!!e.sectors?.some(p=>Math.hypot(p.x-h,p.z-u)<9)||Math.abs(h)<12&&Math.abs(u)>e.hub-4&&Math.abs(u)<e.base+2||Math.hypot(h,u-e.hub)<8||Math.hypot(h,u+e.hub)<8||Math.hypot(h,u-e.base)<10||Math.hypot(h,u+e.base)<10||e.crossings.some(p=>Math.hypot(h-p,u)<7),a=(h,u,p,m,_,g)=>t.push({...B(u,p),kind:h,w:m,d:_,hp:g});for(const[h,u]of e.villages)for(const[p,m]of[[-7,-7],[7,-6],[-7,7],[7,7]]){const _=h+p,g=u+m;s(_,g,7)||o(_,g)||Math.max(Math.abs(_),Math.abs(g))>e.bound-7||(a("house",_,g,6+Math.floor(r()*3),5+Math.floor(r()*3),300),s(_,g+6,3)||a("wall",_,g+6,6,.6,105),s(_-6,g,3)||a("fence",_-6,g,.32,7,42))}const l=Wp(n),c=l.filter(h=>h.kind==="house");for(let h=t.length-1;h>=0;h--){const u=t[h];(u.kind==="wall"||u.kind==="fence")&&c.some(p=>Math.abs(p.x-u.x)<(p.w+u.w)/2+2&&Math.abs(p.z-u.z)<(p.d+u.d)/2+2)&&t.splice(h,1)}t.push(...l);const f={valley:190,forest:330,farmland:250,railway:420}[n];for(let h=0,u=0;h<f&&u<8e3;u++){const p=Math.round((r()*2-1)*(e.bound-3)),m=Math.round((r()*2-1)*(e.bound-3));s(p,m)||o(p,m)||e.river&&Math.abs(m)<7||t.some(_=>di(B(p,m),_,2.4))||(a("tree",p,m,1,1,65),h++)}return t}const va=["США","Германия","СССР"];function ze(n){return n.army??n.team}function Jl(n,e){return n===2||e===(n===1?"heavy":"destroyer")}const Pi=9,Wa=79,Bn={min:.74,width:.55},_s=[{range:17,delay:1.6,damage:29,mag:8},{range:17.6,delay:1.88,damage:35,mag:5},{range:17.4,delay:1.85,damage:34,mag:5}],qp=[{name:"M4",speed:5.5,turn:1.02,slew:1.22,delay:4.2,armor:[74,42,34],penetration:82,damage:39,range:19.8},{name:"Pz IV",speed:4.9,turn:.92,slew:.96,delay:5.1,armor:[80,35,30],penetration:93,damage:45,range:20.2},{name:"Т-34-76",speed:6.3,turn:1.14,slew:1.12,delay:4.8,armor:[71,45,38],penetration:78,damage:40,range:19.5}],Yp=n=>n===1?"heavy":"destroyer",xs=(n,e)=>e==="carrier"||n===2&&e==="scout",$p={armor:qp,carrier:[{name:"M3",speed:7.6,turn:1.28,slew:1.9,delay:.48,armor:[15,9,7],penetration:0,damage:18,range:15},{name:"Sd 251",speed:7.2,turn:1.32,slew:2.1,delay:.38,armor:[18,12,8],penetration:0,damage:15,range:14.5},{name:"М3 · ленд-лиз",speed:7.6,turn:1.28,slew:1.9,delay:.48,armor:[15,9,7],penetration:0,damage:18,range:15}],scout:[{name:"M8",speed:8.6,turn:1.75,slew:1.85,delay:2.7,armor:[21,13,9],penetration:43,damage:19,range:16},{name:"Sd 222",speed:8.2,turn:1.84,slew:2.05,delay:1.95,armor:[26,12,8],penetration:34,damage:14,range:15},{name:"БА-64",speed:8.8,turn:1.95,slew:2,delay:.3,armor:[17,9,7],penetration:0,damage:12,range:15.5}],light:[{name:"M5A1",speed:6.8,turn:1.4,slew:1.55,delay:3.1,armor:[49,29,25],penetration:56,damage:27,range:18},{name:"Лукс",speed:7.1,turn:1.46,slew:1.75,delay:2.1,armor:[35,22,18],penetration:39,damage:18,range:17},{name:"Т-70",speed:6.9,turn:1.5,slew:1.6,delay:2.9,armor:[43,25,20],penetration:52,damage:25,range:18}]};function Qe(n,e="armor"){return n===2&&e==="heavy"?{name:"ИС-2",speed:4,turn:.72,slew:.7,delay:7.4,armor:[115,76,58],penetration:132,damage:72,range:22}:n===2&&e==="destroyer"?{name:"СУ-85",speed:6.1,turn:1.05,slew:.54,delay:4.8,armor:[63,35,25],penetration:104,damage:50,range:24.5}:e==="heavy"?{name:"Тигр I",speed:3.85,turn:.68,slew:.65,delay:5.9,armor:[108,76,68],penetration:118,damage:58,range:22}:e==="destroyer"?{name:"M10",speed:5.9,turn:1.04,slew:.46,delay:4.7,armor:[51,25,19],penetration:102,damage:51,range:25.5}:$p[e][n]}const ed=n=>n==="scout"?40:30,Ve=n=>n==="heavy"?1.83:n==="destroyer"?1.59:n==="scout"?1.26:n==="light"?1.38:n==="carrier"?1.45:1.64,qs={heavy:11,destroyer:8,carrier:5,armor:8,light:6,scout:4,infantry:5,mg:4},td={heavy:{splash:4.1,damage:86,blast:138},destroyer:{splash:2.55,damage:54,blast:74},carrier:{splash:0,damage:0,blast:0},armor:{splash:3.7,damage:76,blast:108},light:{splash:2.8,damage:57,blast:54},scout:{splash:2.1,damage:43,blast:28},barrage:{splash:4.7,damage:91,blast:145}},ai={delay:4,interval:.8,rounds:4,spread:3.6,cooldown:48,armorDamage:46,armorRadius:3,trackRadius:1.6},yn=ai.spread+td.barrage.splash,jp={scout:0,carrier:1,light:1,armor:2,heavy:2,destroyer:2},Kp=1.2;function ol(n,e,t,i){const r=e-n;if(Math.abs(r)<1e-12)return n>t&&n<i?[-1/0,1/0]:[1,0];const s=(t-n)/r,o=(i-n)/r;return[Math.min(s,o),Math.max(s,o)]}function hs(n,e,t,i,r=()=>!1){const s=it(t);if(Math.max(Math.abs(e.x),Math.abs(e.z))>s.bound)return!1;if(s.river){const[h,u]=ol(n.z,e.z,-2.7-i,2.7+i),p=Math.max(0,h),m=Math.min(1,u);if(m>p+1e-10){const _=n.x+(e.x-n.x)*p,g=n.x+(e.x-n.x)*m;if(!s.crossings.some(d=>{const v=(s.bridges.includes(d)?3.4:3)-i;return Math.abs(_-d)<=v&&Math.abs(g-d)<=v}))return!1}}const o=Math.min(n.x,e.x),a=Math.max(n.x,e.x),l=Math.min(n.z,e.z),c=Math.max(n.z,e.z),f=Va(B((n.x+e.x)/2,(n.z+e.z)/2),t,i+P(n,e)/2);for(const h of f){if(h.hp<=0||a<=h.x-h.w/2-i||o>=h.x+h.w/2+i||c<=h.z-h.d/2-i||l>=h.z+h.d/2+i)continue;const[u,p]=ol(n.x,e.x,h.x-h.w/2-i,h.x+h.w/2+i),[m,_]=ol(n.z,e.z,h.z-h.d/2-i,h.z+h.d/2+i);if(Math.min(1,p,_)>Math.max(0,u,m)+1e-10)return!1}return!r(n,e)}function Zp(n,e,t,i,r,s=()=>!1){for(;e.length&&P(n,e[0])<.19&&(!e[1]||hs(n,e[1],i,r));)e.shift();const o=Math.min(5,2.2+Math.abs(t)*.45);let a=0;for(let l=1;l<Math.min(e.length,7)&&!(P(n,e[l])>o);l++)a=l;for(let l=a;l>0;l--)if(hs(n,e[l],i,r,s)){e.splice(0,l);break}return e[0]}function Jp(n,e,t,i,r=i){const s=Math.abs(t);return s>=1.4?0:Math.min(n*Math.cos(s)**2,Math.sqrt(8*Math.max(0,r-.02)),e*i/(2*Math.max(.05,Math.sin(s))))}function Qp(n,e){if(!e.length)return 0;let t=n,i=0;const r=e[0].x-n.x,s=e[0].z-n.z,o=Math.hypot(r,s);for(const a of e){const l=a.x-t.x,c=a.z-t.z,f=Math.hypot(l,c);if(i&&(l*r+c*s<=0||Math.abs(l*s-c*r)>.06*f*o))break;i+=f,t=a}return i}function em(n,e,t){const i=t.x-e.x,r=t.z-e.z,s=Math.max(0,Math.min(1,((n.x-e.x)*i+(n.z-e.z)*r)/(i*i+r*r||1)));return Math.hypot(n.x-e.x-i*s,n.z-e.z-r*s)}function nd(n="armor",e){const t=jp[n];return e.kind==="fence"&&t>=1||e.kind==="tree"&&t>=2&&Math.max(e.w,e.d)<=Kp}const ah=new WeakMap;function nr(n,e="armor"){let t=ah.get(n);(!t||t.length!==n.length)&&(t={length:n.length,types:new Map},ah.set(n,t));let i=t.types.get(e);return i||(i=ws(n,n.filter(r=>!nd(e,r))),t.types.set(e,i)),i}function Ui(n,e,t,i,r,s=1/0){const o=nr(t,i),a=Nr(n,e,o,r,s),l=Ur(n,o,[],r);if(P(n,l)>.19&&(!a.length||P(a[0],l)>.001)&&P(n,l)<=s&&a.unshift(l),a.length&&!hs(n,a[0],o,r-.12)){const c=a[0],h=[B(n.x,c.z),B(c.x,n.z)].find(u=>P(n,u)>.001&&hs(n,u,o,r-.12)&&hs(u,c,o,r-.12));h&&a.unshift(h)}if(s!==1/0){let c=n,f=0;for(const h of a)f+=P(c,h),c=h;if(f>s+1e-8)return[]}return a}function Qo(n,e){if(!e)return n;const t=n.x-e.origin.x,i=n.z-e.origin.z;return B(t*e.forward.z-i*e.forward.x,t*e.forward.x+i*e.forward.z)}function tm(n,e){return B(e.origin.x+n.x*e.forward.z+n.z*e.forward.x,e.origin.z-n.x*e.forward.x+n.z*e.forward.z)}function lh(n){const e=n.men[0],t=e.route.find(r=>P(e,r)>1)??e.route.at(-1);if(!t)return;const i=P(e,t);return i>.1?B((t.x-e.x)/i,(t.z-e.z)/i):void 0}function al(n,e,t){const i=n.men[0],r=lh(n),s=n.vehicle;if(!r)return!1;const o=e.find(b=>{if(b===n||b.team!==n.team||!b.vehicle||b.vehicle.traffic||b.vehicle.repair||(b.vehicle.trafficDelay??0)>0||b.men[0].hp<=0)return!1;const A=b.men[0],T=lh(b),y=P(i,A),S=Ve(s.kind)+Ve(b.vehicle.kind);return!!T&&y<S+3&&y>.1&&r.x*T.x+r.z*T.z<-.85&&((A.x-i.x)*r.x+(A.z-i.z)*r.z)/y>.85&&Math.abs((A.x-i.x)*r.z-(A.z-i.z)*r.x)<Math.min(Ve(s.kind),Ve(b.vehicle.kind))&&(n.goal.x-A.x)*r.x+(n.goal.z-A.z)*r.z>1});if(!o)return!1;const a=n.id>o.id?n:o,l=a===n?o:n,c=a.men[0],f=l.men[0],h=Ve(a.vehicle.kind),u=P(c,f),p={origin:B((c.x+f.x)/2,(c.z+f.z)/2),forward:B((c.x-f.x)/u,(c.z-f.z)/u)},m=e.filter(b=>b!==a&&b!==l&&b.team===n.team&&b.vehicle),_=ws(t,[...t,...m.map(b=>({x:b.men[0].x,z:b.men[0].z,w:2*(Ve(b.vehicle.kind)+.24),d:2*(Ve(b.vehicle.kind)+.24),kind:"hull",hp:1}))]),g=Math.ceil(h+Ve(l.vehicle.kind)+.7);let d,v=[],x=1/0;const M=b=>Et(b,nr(t,a.vehicle.kind),h)&&!e.some(A=>A.team===n.team&&!A.vehicle&&A.carrier==null&&A.men.some(T=>T.hp>0&&P(T,b)<h+.5))&&!m.some(A=>P(b,A.men[0])<h+Ve(A.vehicle.kind)+.3||A.vehicle.traffic&&P(b,A.vehicle.traffic.bay)<h+Ve(A.vehicle.kind)+.3);for(const b of[-1,1])for(const A of[4,8,12,16,20]){const T=tm(B(b*g,A),p);if(!M(T))continue;const y=Ui(c,T,_,a.vehicle.kind,h,28),S=y.at(-1);if(!S||!M(S)||P(S,T)>.5||y.some(L=>Qo(L,p).z<-.1))continue;const C=y.length+P(c,T);C<x&&(d={...S},v=y,x=C)}if(!d)return a.vehicle.trafficDelay=1,!1;a.vehicle.traffic={other:l.id,lane:0,goal:{...a.goal},bay:d,sign:1,reverse:a.vehicle.reverse,phase:"back",elapsed:0,frame:p},c.route=v;const E=v[0]??d;return a.vehicle.reverse=(E.x-c.x)*Math.sin(c.angle)+(E.z-c.z)*Math.cos(c.angle)<0,n===l}function ir(n){const e=n.vehicle;e&&(e.trafficDelay=0,e.recovery=void 0),e?.traffic&&(e.reverse=e.traffic.reverse,e.traffic=void 0)}function ch(n,e,t){return ws(e,[...e,...t.filter(i=>i!==n&&i.team===n.team&&i.vehicle).map(i=>{const r=i.men[0],s=Ve(i.vehicle.kind);return{x:r.x,z:r.z,w:s*2,d:s*2,kind:"hull",hp:1}})])}function uh(n,e,t){ir(n),n.vehicle.recovery={...n.goal},n.men[0].route=t??Ui(n.men[0],n.goal,e,n.vehicle.kind,Ve(n.vehicle.kind))}function nm(n,e,t,i,r){const s=n.vehicle,o=n.men[0],a=Ve(s.kind),l=o.z>=0?1:-1,c=Math.ceil(a+Ve(e.vehicle.kind)+.7),f=r.filter(d=>d!==n&&d!==e&&d.team===n.team&&d.vehicle),h=ws(t,[...t,...f.map(d=>({x:d.men[0].x,z:d.men[0].z,w:2*Ve(d.vehicle.kind),d:2*Ve(d.vehicle.kind),kind:"hull",hp:1}))]),u=d=>f.some(v=>{const x=a+Ve(v.vehicle.kind)+.3;return P(d,v.men[0])<x||v.vehicle.traffic&&P(d,v.vehicle.traffic.bay)<x});let p,m=[],_=1/0;for(const d of[-1,1])for(const v of[5,7,9,11]){const x=B(i+d*c,l*v);if(u(x)||!Et(x,nr(t,s.kind),a))continue;const M=Ui(o,x,h,s.kind,a);if(P(M.at(-1)??o,x)>.5||M.some(b=>b.z*l<0))continue;const E=M.length+P(o,x);E<_&&(_=E,p=x,m=M)}if(!p)return!1;s.traffic={other:e.id,lane:i,goal:{...n.goal},bay:p,sign:l,reverse:s.reverse,phase:"back",elapsed:0},o.route=m;const g=m[0]??p;return s.reverse=(g.x-o.x)*Math.sin(o.angle)+(g.z-o.z)*Math.cos(o.angle)<0,!0}function im(n,e,t,i){const r=n.vehicle,s=n.men[0],o=Ve(r.kind);r.trafficDelay=Math.max(0,(r.trafficDelay??0)-i),r.recovery&&!r.traffic&&(P(r.recovery,n.goal)>.1||P(s,n.goal)<.75?r.recovery=void 0:!s.route.length&&!n.marchContact&&!r.repair&&r.trafficDelay<=0&&(s.route=Ui(s,n.goal,ch(n,t,e),r.kind,o),r.trafficDelay=1));const a=r.traffic;if(a){const p=e.find(m=>m.id===a.other&&m.vehicle);if(a.elapsed+=i,a.retry=(a.retry??0)-i,P(n.goal,a.goal)>.1||!p||p.men[0].hp<=0||r.repair||a.elapsed>28)return uh(n,t),r.trafficDelay=2,!1;if(a.phase==="back"&&P(s,a.bay)<.4&&(a.phase="wait",s.route=[]),a.phase==="wait"){const m=Qo(p.men[0],a.frame).z*a.sign>=Qo(a.bay,a.frame).z*a.sign+Ve(p.vehicle.kind)-.1;if(a.retry<=0&&(m||!p.men[0].route.length)&&P(s,p.men[0])>o+Ve(p.vehicle.kind)+.3){a.retry=.35;const _=Ui(s,n.goal,ch(n,t,e),r.kind,o),g=_.find(d=>Math.abs(Qo(d,a.frame).z)<3);if(g&&(a.frame||Math.abs(g.x-a.lane)<3)&&P(_.at(-1)??s,n.goal)<.75)return uh(n,t,_),!1}return!0}return!1}if(e.find(p=>p.men[0].hp>0&&p.vehicle?.traffic?.other===n.id&&p.vehicle.traffic.phase==="back"))return!0;if(!s.route.length||r.repair||r.trafficDelay>0)return!1;if(Math.abs(s.z)>7)return al(n,e,t);const c=it(t).crossings.find(p=>Math.abs(s.x-p)<2);if(c==null)return al(n,e,t);const f=e.find(p=>p!==n&&p.team===n.team&&p.vehicle&&!p.vehicle.traffic&&(p.vehicle.trafficDelay??0)<=0&&!p.vehicle.repair&&p.men[0].hp>0&&p.men[0].route.length&&Math.abs(p.men[0].x-c)<2&&p.men[0].z*s.z<0&&s.z*n.goal.z<0&&p.men[0].z*p.goal.z<0&&(n.goal.z-s.z)*(p.goal.z-p.men[0].z)<0&&P(s,p.men[0])<o+Ve(p.vehicle.kind)+3);if(!f)return al(n,e,t);const h=n.id>f.id?n:f,u=h===n?f:n;return nm(h,u,t,c,e)?n===u:(h.vehicle.trafficDelay=1,!1)}const Xa={range:23,damage:15,mag:24,delay:1.75},Tr=1.6,Ql=3.7;function rr(n){const e=n.men[n.gunner];return e?.hp>0?e:n.men.find(t=>t.hp>0)}function uu(n){return n.setup>=Tr&&n.beltTime<=0&&n.men[n.gunner]?.hp>0}function ei(n){if(n.retrieval){const e=n.men[n.gunner];e&&(e.route=[]),n.retrieval=void 0}n.setup=0,n.burst=0}function rm(n,e){if(!n.mg||(n.beltTime=Math.max(0,n.beltTime-e),n.retrieval&&!n.retrieval.lifting))return;const t=n.men.filter(s=>s.hp>0),i=rr(n),r=i?n.men.indexOf(i):-1;if(r!==n.gunner&&(ei(n),n.gunner=r),!i||t.length<2||n.carrier!=null||n.boarding!=null||n.bounding||t.some(s=>s.route.length||s.walk>.2)){ei(n);return}if(n.setup<Tr){const s=i,o=n.axis-s.angle;s.angle+=Math.atan2(Math.sin(o),Math.cos(o))*Math.min(1,e/Math.max(e,Tr-n.setup))}return n.setup=Math.min(Tr,n.setup+e),n.setup>=Tr&&(n.retrieval=void 0),uu(n)?i:void 0}const id=Math.PI/4;function hu(n,e,t){const i=P(e,t);return i>0&&(t.x-e.x)*Math.sin(n)+(t.z-e.z)*Math.cos(n)>=i*Math.cos(id)-1e-9}function _a(n,e){const t=n.men.filter(a=>a.hp>0),i=rr(n);if(!i||!n.mg||t.length<2||n.carrier!=null||n.boarding!=null||!n.inside&&n.house!=null||P(i,e)<.25)return!1;const r=e.x-i.x,s=e.z-i.z;if(i.port&&(s*i.port.sign<=0||Math.abs(r)>=3*Math.abs(s)))return!1;const o=Math.atan2(r,s);return(n.retrieval||Math.cos(o-n.axis)<.999999)&&ei(n),n.axis=o,!0}function sm(n,e,t){const i=[];for(let r=-32;r<=32;r++){const s=e+r*id/32,o=Math.sin(s),a=Math.cos(s),l=f=>B(n.x+f*o,n.z+f*a);let c=Xa.range;if(!ft(n,l(c),t)){let f=0;for(let h=0;h<9;h++){const u=(f+c)/2;ft(n,l(u),t)?f=u:c=u}c=f}i.push(l(c))}return i}function xa(n){return n.xp>=12?2:n.xp>=5?1:0}function om(n,e,t=!1){const i=n.men.filter(l=>l.hp>0).length,r=Math.max(0,n.strength-i);n.strength=i;const s=xa(n),o=n.stress<.18&&!n.men.some(l=>l.hp>0&&l.alert>0),a=t?.085:o?n.inside?.05:.03:n.stress>.62?-.062:0;n.morale=Math.min(1,Math.max(0,n.morale-r*(.175-.025*s)+e*a)),n.stress=Math.max(0,n.stress-e*(t?.42:.095)*(1+.12*s)*(.72+.28*n.morale))}function am(n){return(1+.045*xa(n))*(.7+.3*n.morale)}function xn(n){n.byRush=!1,n.bounding=!1,n.leg=0;for(const e of n.men)e.covering=!1}function lm(n,e){const t=n.men.filter(r=>r.hp>0),i=t.filter(r=>r.route.length);if(!n.bounding||n.house!=null||n.boarding!=null||t.length<2||!i.length){xn(n);return}n.leg||(n.wave=0,t.forEach((r,s)=>r.fireteam=s%2)),(n.leg>=1.65||!i.some(r=>r.fireteam===n.wave))&&(n.wave=1-n.wave,n.leg=0),n.leg+=e;for(const r of t)r.covering=r.fireteam!==n.wave&&r.route.length>0,r.covering&&(r.walk=0,r.alert=Math.max(r.alert,.35),r.kick<=0&&r.cool<=0&&P(r,n.goal)>.1&&(r.angle=Math.atan2(n.goal.x-r.x,n.goal.z-r.z)))}function rd(n,e){const t=ce(e);return n.blocks.filter(i=>i.kind==="house"&&i.hp>0&&P(t,i)<17).sort((i,r)=>P(t,i)-P(t,r))[0]}function wr(n,e){return B(n.x+e*(n.w/2+1),n.z)}function fu(n,e,t){const i=n.blocks.indexOf(t);if(i<0||t.kind!=="house"||t.hp<=0||e.vehicle||e.carrier!=null||e.house!=null||!j(e).length)return"Вход недоступен";if(n.squads.some(l=>l.house===i&&j(l).length&&l.team===e.team))return"Дом занят";const r=ce(e),s=[1,-1].filter(l=>Et(wr(t,l),n.blocks)).sort((l,c)=>P(r,wr(t,l))-P(r,wr(t,c)))[0];if(!s)return"Вход закрыт";const o=wr(t,s),a=j(e).map(l=>Nr(l,o,n.blocks));return a.some((l,c)=>P(l.at(-1)??j(e)[c],o)>1.3)?"Нет пути":(xn(e),e.mg&&ei(e),e.boarding=void 0,e.house=i,e.entry=s,e.goal=o,e.target=-1,e.deadline=n.time+30,j(e).forEach((l,c)=>l.route=a[c]),"")}function Ms(n,e,t){if(n.house==null)return;n.mg&&ei(n);const i=e[n.house],r=n.inside;n.house=void 0,n.inside=!1;const s=[];if(i&&t&&r){const o=t.x>i.x?1:-1;Et(wr(i,o),e)&&(n.entry=o)}for(const o of j(n))if(o.route=[],o.port=void 0,!(!r||!i))if(i.hp<=0)o.hp=Math.max(0,o.hp-36),o.hit=.4,n.stress=1,o.cool=Math.max(2,o.cool);else{const a=Ur(wr(i,n.entry),e,s);s.push(a),Object.assign(o,a),o.cool=Math.max(1,o.cool)}n.goal=ce(n)}function hh(n){for(const e of n.squads){if(e.house==null)continue;const t=n.blocks[e.house],i=j(e);if(!t||t.hp<=0||!i.length){Ms(e,n.blocks);continue}if(e.inside)continue;const r=i.every(s=>P(s,e.goal)<1.9);if(n.time>=e.deadline||r&&n.squads.some(s=>s.inside&&s.house===e.house&&j(s).length)){Ms(e,n.blocks);continue}!r||e.stress>.75||(e.inside=!0,i.forEach((s,o)=>{const a=(o<3?1:-1)*(e.team?1:-1);s.port={index:e.house,sign:a,floor:Zf(t)},s.x=t.x+[0,-1,1,-1,1][o]*.32*t.w,s.z=t.z+a*(t.d/2-.18),s.walk=0,s.route=[],s.angle=a>0?0:Math.PI,e.mg&&o===0&&(e.axis=s.angle),s.pose=1,s.cool=Math.max(s.cool,1.1)}),e.goal=ce(e))}}function cm(n,e,t,i){if(n.level!==2||e.vehicle||e.boarding!=null)return!1;if(e.house!=null)return n.blocks[e.house].hp>130&&n.time<e.holdUntil&&(!e.inside||t.some(o=>j(e).some(a=>j(o).some(l=>P(a,l)<17&&ft(a,l,n.blocks)))))?!0:(Ms(e,n.blocks),e.nextHold=n.time+5,!1);if(!t.length||n.time<e.nextHold||e.stress>.6||j(e).length<3)return!1;const r=ce(e);if(P(i,r)<4.4)return!1;for(const[s,o]of n.blocks.entries()){if(o.kind!=="house"||o.hp<=130||P(o,i)>13||P(r,o)>8||![1,-1].some(c=>P(r,wr(o,c))<4.2))continue;const a=e.team?1:-1,l={x:o.x,z:o.z+a*(o.d/2-.18),port:{index:s,sign:a}};if(t.some(c=>!c.vehicle&&j(c).some(f=>P(l,f)<15&&ft(l,f,n.blocks)))&&!fu(n,e,o))return e.holdUntil=n.time+9,e.nextHold=n.time+16,!0}return!1}function um(n,e,t,i){const r=n.route.length>0&&!n.covering;n.fatigue=Math.min(1,Math.max(0,n.fatigue+i*(n.walk>2?e.bounding?.06:.037:r?-.009:-.077)));const s=e.mg&&e.men[e.gunner]===n&&e.strength>=2&&e.setup>0&&!e.bounding&&e.boarding==null;let o=0;if(e.inside)o=1;else if(r)o=e.stress>.27||e.stance!==0?.55:0;else if((s||e.stance||e.stress>.16||n.alert>0)&&(o=Va(n,t,1.25).some(c=>c.hp>0&&(c.kind==="wall"||c.kind==="fence")&&di(n,c,1.25))?1:e.stance||(s||e.stress>.57?2:1),o===2)){const c=Math.sin(n.angle),f=Math.cos(n.angle);e.men.some(h=>h!==n&&h.hp>0&&Math.abs((h.x-n.x)*f-(h.z-n.z)*c)<.48&&Math.abs((h.x-n.x)*c+(h.z-n.z)*f)<1.85)&&(o=1);for(const h of[-1,-.5,.5])if(!Et(B(n.x+h*c,n.z+h*f),t,.22)){o=1;break}}n.alert=Math.max(0,n.alert-i);const a=i*(r?4:2.55+.28*Math.sin(n.phase));n.pose+=Math.max(-a,Math.min(a,o-n.pose))}function sd(n){return(n.walk?.8:1)*(1-.085*Math.min(n.pose,1)-.165*Math.max(0,n.pose-1))}function hm(n){return 1.43-.37*Math.min(1,n)-.64*Math.max(0,n-1)}function ea(n){return hm(n.pose)+(n.port?n.port.floor-Le(n.x,n.z):0)}function fh(n){return n.port?{...B(n.x,n.z),port:n.port}:B(n.x,n.z)}function fm(n,e,t,i,r=!0,s=i){const o=e.vehicle,a=e.men[0];if(n.level!==2)return o.coverMove=void 0,!1;const l=t.filter(x=>x.vehicle&&Qe(ze(x),x.vehicle.kind).penetration>0),c=x=>l.some(M=>{const E=M.men[0],b=Ve(o.kind)+.4;return[x,B(x.x+b,x.z),B(x.x-b,x.z),B(x.x,x.z+b),B(x.x,x.z-b)].some(A=>ft(A,E,n.blocks))}),f=o.coverMove;if(f){if(!f.service&&f.until>n.time&&n.blocks[f.block]?.hp>0&&P(e.goal,f.point)<1.3&&s(f.point)&&!a.route.some(x=>n.shells.some(M=>M.kind==="barrage"&&M.age>0&&P(x,M.from)<yn+1))&&!c(f.point)&&(a.route.length||P(a,f.point)<1.5))return e.target=-1,!0;o.coverMove=void 0}if(!r||n.time<(o.coverAfter??0))return!1;const h=Qe(ze(e),o.kind),u=h.penetration*(Bn.min+Bn.width*.5),p=l.filter(x=>{const M=x.men[0],E=Qe(ze(x),x.vehicle.kind);return M.hp>h.damage&&P(a,M)<E.range+2&&ft(a,M,n.blocks)&&E.armor[As(M,a)]>u}).sort((x,M)=>P(a,x.men[0])-P(a,M.men[0]))[0];if(!p)return!1;o.coverAfter=n.time+5;const m=n.blocks.map((x,M)=>({b:x,index:M})).filter(({b:x})=>x.kind==="house"&&x.hp>0&&P(a,x)<24).sort((x,M)=>P(a,x.b)-P(a,M.b)).slice(0,6),_=[];for(const{b:x,index:M}of m){const E=[];for(const A of[Ve(o.kind)+1.5,Ve(o.kind)+4])for(const T of[-1,0,1])for(const y of[-1,0,1])(T||y)&&E.push(B(x.x+T*(x.w/2+A),x.z+y*(x.d/2+A)));const b=P(x,p.men[0]);if(b>.1)for(const A of[1.5,4,7]){const T=Math.hypot(x.w,x.d)*.5+Ve(o.kind)+A;E.push(B(x.x+(x.x-p.men[0].x)*T/b,x.z+(x.z-p.men[0].z)*T/b))}for(const A of E){const T=B(Math.round(A.x),Math.round(A.z)),y=P(a,T);y<2||y>22||P(T,p.men[0])<8||c(T)||!s(T)||t.some(S=>!S.vehicle&&j(S).some(C=>P(T,C)<Pi+1.5))||_.push({point:T,block:M,cost:y+P(T,e.goal)*.15})}}_.sort((x,M)=>x.cost-M.cost);let g=0,d=!1;const v=_.slice(0,3).find(x=>{const M=Ui(a,x.point,n.blocks,o.kind,Ve(o.kind),24);if(!M.length||P(M.at(-1),x.point)>.1)return!1;let E=0,b=0,A=0,T=a.angle,y=a;const S=Math.cos(Math.atan2(M[0].x-a.x,M[0].z-a.z)-a.angle)<-.5;for(const C of M){const L=Math.atan2(C.x-y.x,C.z-y.z)+(S?Math.PI:0),O=Math.abs(Rn(L-T));if(T=L,A+=O/h.turn,O>.1&&b++,E+=P(y,C),y=C,P(C,p.men[0])<Math.min(P(a,p.men[0]),8)-.25||n.shells.some(H=>H.kind==="barrage"&&H.age>0&&P(C,H.from)<yn+1))return!1}return g=Math.max(8,4+E/(h.speed*(S?.53:1))+A+b*.6),d=S,E<=24&&g<=22});return v?(xt(e,v.point,n.blocks),o.reverse=d,o.coverMove={point:{...e.goal},block:v.block,until:n.time+g},o.coverAfter=n.time+g+10,!0):!1}function Ma(n,e,t){const i=e.vehicle,r=j(e)[0];if(!n.level||!i||i.kind!=="armor"||!r||i.repair)return i&&(i.coverMove=void 0),!1;if(i.traffic)return!!i.coverMove;const s=r.hp<45||i.engine||i.tracks||i.gun;if(s&&!i.coverMove)return!1;const o=Qe(ze(e),i.kind),a=Ve(i.kind),l=nr(n.blocks,i.kind),c=n.shells.filter(v=>v.kind==="barrage"&&v.age>0).map(v=>v.from),f=v=>Et(v,l,a)&&!c.some(x=>P(v,x)<yn+1)&&!n.squads.some(x=>x!==e&&(x.vehicle?P(v,x.men[0])<a+Ve(x.vehicle.kind)+.3:j(x).some(M=>P(v,M)<a+.5))),h=v=>{if(!f(v))return!1;const x=Math.ceil(P(r,v)*2);for(let M=1;M<=x;M++){const E=B(r.x+(v.x-r.x)*M/x,r.z+(v.z-r.z)*M/x);if(!Et(E,l,a)||c.some(b=>P(E,b)<yn+1))return!1}return!0};if(fm(n,e,t,h,!s,f))return!0;if(s)return!1;const u=t.filter(v=>{const x=j(v)[0];if(!v.vehicle||!x||!ft(r,x,n.blocks)||P(r,x)>o.range+3)return!1;const M=Qe(ze(v),v.vehicle.kind);return M.penetration>0&&M.armor[As(x,r)]<=o.penetration*(Bn.min+Bn.width)}).sort((v,x)=>P(r,v.men[0])-P(r,x.men[0]))[0];if(!u)return!1;const p=u.men[0],m=P(r,p),_=o.range-1;if(m<.1)return!1;let g,d=!1;if(m<_-2){const v=Math.min(6,_-m);g=B(r.x+(r.x-p.x)*v/m,r.z+(r.z-p.z)*v/m),d=!0}else m>o.range-.8&&(g=B(p.x+(r.x-p.x)*_/m,p.z+(r.z-p.z)*_/m));if(g&&h(g))(P(e.goal,g)>1.3||!r.route.length)&&xt(e,g,n.blocks),i.reverse=d;else{if(m>o.range)return!1;r.route=[],e.goal=B(r.x,r.z),i.reverse=!1}return i.facing=Math.atan2(p.x-r.x,p.z-r.z),e.target=u.id,!0}function od(n){return ze(n)===2&&n.vehicle?.kind==="destroyer"}function dm(n,e,t){const i=j(e),r=e.mg&&i.length>=2?rr(e):void 0;let s,o=1/0;for(const a of n.side(1-e.team))for(const l of j(a))for(const c of i){if(t&&c.cool>.2)continue;const f=c===r,h=e.vehicle?Qe(ze(e),e.vehicle.kind).range:f?Xa.range:_s[ze(e)].range,u=P(c,l);if(e.vehicle&&a.vehicle&&xs(ze(e),e.vehicle.kind)||u>=h||a.vehicle&&!e.vehicle&&(e.mg||c!==i[0]||u>Pi||Qe(ze(a),a.vehicle.kind).armor[As(l,c)]>Wa*(Bn.min+Bn.width)))continue;const p=u-(a.id===e.target?e.vehicle?40:35:0)-(e.vehicle&&a.vehicle?18:0);p>=o||!ft(c,l,n.blocks)||e.vehicle&&!xs(ze(e),e.vehicle.kind)&&xd(n,e,l)||(o=p,s={unit:a,point:l})}return s}function pm(n,e){const t=n.vehicle,i=n.men[0],r=e.point,s=Qe(ze(n),t.kind);if(od(n))return!0;const o=Math.abs(Rn(Math.atan2(r.x-i.x,r.z-i.z)-t.turret));if(o<.12)return!1;const a=o/(s.slew*(t.gun?.36:1)),l=e.unit.vehicle?.speed??r.walk,c=r.x+Math.sin(r.angle)*l*a-(i.x+Math.sin(i.angle)*t.speed*a),f=r.z+Math.cos(r.angle)*l*a-(i.z+Math.cos(i.angle)*t.speed*a);return Math.hypot(c,f)>s.range||Math.abs(Rn(Math.atan2(c,f)-t.turret))>o*1.45+.03}function ll(n,e,t){const i=e.marchContact;i&&(xt(e,i.goal,n.blocks,i.bounds),e.byRush=i.rush,e.vehicle&&(e.vehicle.reverse=i.reverse),e.target=i.target,e.nextMarchFire=n.time+t)}function mm(n){if(!(n.tutorial>=0&&n.tutorial<3))for(const e of n.squads){if(e.bounding)continue;let t=e.marchContact;const i=j(e),r=e.vehicle;if(!i.length){e.marchContact=void 0;continue}if(t&&P(e.goal,t.goal)>.1){e.marchContact=void 0;continue}if(e.forceMarch||e.carrier!=null||e.boarding!=null||e.house!=null||e.retrieval||r?.repair||r?.aim){e.marchContact=void 0;continue}if(n.shells.some(a=>a.kind==="barrage"&&a.age>0&&i.some(l=>P(l,a.from)<yn+(r?.passenger!=null?6.5:0)))||n.time<e.regroupUntil||e.stress>.75||e.morale<.35||!!r?.coverMove||!!r&&i[0].hp<35){t&&ll(n,e,.5);continue}if(r&&(r.traffic||n.squads.some(a=>a.vehicle?.traffic?.other===e.id))){e.marchContact=void 0,e.nextMarchFire=n.time+.5;continue}if(t)for(const a of i)a.route=[],a.walk=0;if(!t&&(!i.some(a=>a.route.length)||n.time<(e.nextMarchFire??0)))continue;if(t&&n.time>=t.until){ll(n,e,.75);continue}if(t&&n.time<t.checkAfter)continue;const o=dm(n,e,!t);if(!o){t?(t.checkAfter=n.time+.2,n.time-t.lastSeen>=.35&&ll(n,e,.15)):e.nextMarchFire=n.time+.2;continue}if(!t){if(r&&!pm(e,o)){e.nextMarchFire=n.time+.2;continue}if(!i.some(l=>l.cool<=.2)){e.nextMarchFire=n.time+.2;continue}t={goal:{...e.goal},bounds:e.bounding,rush:e.byRush,reverse:r?.reverse??!1,target:e.target,until:n.time+8,lastSeen:n.time,checkAfter:n.time+.2},xn(e);for(const l of i)l.route=[],l.walk=0;e.marchContact=t}if(t.lastSeen=n.time,t.checkAfter=n.time+.2,e.target=o.unit.id,r&&od(e))r.facing=Math.atan2(o.point.x-i[0].x,o.point.z-i[0].z);else if(!r&&e.mg){const a=rr(e);a&&!hu(e.axis,a,o.point)&&_a(e,o.point)}}}function ad(n){return B(0,n.player?-12:12)}function gm(n){const e=ba(n.player,n.squads.length,0,n.player?-30:30,"carrier",n.armies[n.player]);n.squads.push(e),n.transportCourse={step:0,infantry:n.player*2,carrier:e.id},n.tutorial=0,n.level=0}function vm(n){const e=n.transportCourse;if(!e||e.step===0||e.step===6)return;const t=n.squads[e.infantry],i=n.squads[e.carrier],r=i.vehicle;if(!j(i).length||!t.men.some(o=>o.hp>0))return;e.step===1&&t.boarding===i.id&&(e.step=2),e.step===2&&(t.carrier===i.id?e.step=3:t.boarding==null&&(e.step=1));const s=ad(n);if(e.step===3||e.step===4){if(r.passenger!==t.id){e.step=1;return}e.step===3&&P(i.goal,s)<1&&(e.step=4),e.step===4&&!i.men[0].route.length&&Math.abs(r.speed)<.05&&(e.step=P(i.men[0],s)<.8?5:3)}e.step===5&&r.passenger===t.id&&(i.men[0].route.length||Math.abs(r.speed)>.05||P(i.men[0],s)>=.8)&&(e.step=3),e.step===5&&t.carrier==null&&r.passenger==null&&P(ce(t),s)<8&&(e.step=6,n.tutorial=2)}function Js(n,e){const t=n.player?-1:1,i=e==="hull"?B(-6,9):e==="reverse"?B(5,18):B(-2,11);return B(i.x*t,i.z*t)}function _m(n){const e=n.squads.find(i=>i.team===n.player&&i.vehicle),t=e.men[0];t.x=0,t.z=n.player?-14:14,e.goal=B(t.x,t.z),n.armorCourse={step:0,unit:e.id},n.tutorial=0,n.level=0}function cl(n,e,t,i){const r=n.armorCourse,s=t==="hull"?1:t==="reverse"?3:5;r?.unit===e&&r.step===s&&P(i,Js(n,t))<2&&r.step++}function xm(n){const e=n.armorCourse;if(!e||e.step===0||e.step===7)return;const t=n.squads[e.unit],i=t.vehicle,r=t.men[0];if(!(r.hp<=0)){if(e.step===2&&i.facing==null){const s=Js(n,"hull");e.step=Math.abs(Rn(Math.atan2(s.x-r.x,s.z-r.z)-r.angle))<.25&&Math.abs(i.speed)<.05?3:1}e.step===4&&(i.reverse?!r.route.length&&Math.abs(i.speed)<.05&&(e.step=P(r,Js(n,"reverse"))<.8?5:3):e.step=3),e.step===6&&!i.aim&&(n.shells.some(s=>s.team===n.player&&P(s.from,r)<1&&P(s.to,Js(n,"fire"))<2)?(e.step=7,n.tutorial=2):e.step=5)}}const fs=.62,du=1.06;function Mm(n,e,t){if(!n.mg||n.retrieval||n.setup<=0||n.house!=null||n.boarding!=null||n.carrier!=null||n.bounding)return;const i=n.men[n.gunner];if(!i||i.hp>0||i.port)return;const r=n.men.filter(s=>s.hp>0);if(!(r.length<2||r.some(s=>s.route.length||s.walk>.2)))for(const s of r.sort((o,a)=>P(i,o)-P(i,a))){const o=P(i,s);if(o>3.5)break;const a=Math.max(1,Math.ceil(o/.15));let l=!0;for(let c=0;c<=a;c++){const f=B(s.x+(i.x-s.x)*c/a,s.z+(i.z-s.z)*c/a);if(!Et(f,e,.25)||t.some(h=>h.vehicle&&P(h.men[0],f)<1.85)){l=!1;break}}if(l){ei(n),n.gunner=n.men.indexOf(s),n.retrieval={x:i.x,z:i.z,angle:i.angle,left:3,lifting:!1},s.route=[B(i.x,i.z)];return}}}function ym(n,e){const t=n.retrieval;if(!t)return;const i=n.men[n.gunner];if(t.lifting||(t.left-=e),!i||i.hp<=0||n.men.filter(r=>r.hp>0).length<2||n.house!=null||n.boarding!=null||t.left<=0){i&&(i.route=[]),ei(n);return}if(P(i,t)>.16){(!i.route.length||t.lifting)&&ei(n);return}i.route=[],i.walk=0,t.lifting||(i.angle=t.angle),t.lifting=!0}function ld(n,e,t){const i=Math.ceil(P(n,e)/.24);for(let r=1;r<i;r++){const s=r/i;if(!Et(B(n.x+(e.x-n.x)*s,n.z+(e.z-n.z)*s),t,.18))return!1}return!0}function cd(n,e,t){const i=e.vehicle;if(i?.kind!=="carrier"||e.team!==t.team||!j(e).length||t.house!=null||t.vehicle||!j(t).length||i.passenger!=null||i.repair)return"Посадка недоступна";if(n.squads.some(s=>s!==t&&s.boarding===e.id))return"Уже идёт посадка";if(t.stress>.75)return"Отряд подавлен";const r=e.men[0];return e.marchContact=void 0,r.route=[],e.goal=B(r.x,r.z),i.reverse=!1,xt(t,B(r.x,r.z),n.blocks),t.boarding=e.id,t.deadline=n.time+24,""}function pu(n,e){const t=e.vehicle;if(t?.passenger==null)return"Нет пассажиров";const i=e.men[0],r=i.hp<=0,s=n.squads[t.passenger];if(!r&&(Math.abs(t.speed)>.1||i.route.length))return"Сначала остановитесь";const o=s.men.filter(c=>c.hp>0),a=[],l=n.squads.filter(c=>c!==e&&c!==s);for(let c=2.7;c<=6.5&&a.length<o.length;c+=.9)for(let f=0;f<20&&a.length<o.length;f++){const h=i.angle+Math.PI+(f%2?1:-1)*Math.ceil(f/2)*Math.PI/10,u=B(i.x+c*Math.sin(h),i.z+c*Math.cos(h));!Et(u,n.blocks,.32)||!ld(i,u,n.blocks)||a.some(p=>P(p,u)<.96)||l.some(p=>p.vehicle?P(p.men[0],u)<Ve(p.vehicle.kind)+.45:j(p).some(m=>P(m,u)<.88))||a.push(u)}return!r&&a.length<o.length?"Нет места для высадки":(delete t.passenger,delete t.riders,s.carrier=void 0,s.stress=r?1:Math.max(s.stress,.15),o.forEach((c,f)=>{r&&(c.hp=a[f]?Math.max(0,c.hp-45):0),a[f]&&Object.assign(c,a[f]),c.route=[],c.walk=0,c.cool=Math.max(c.cool,r?3:1)}),s.goal=ce(s),"")}function dh(n){for(const e of n.squads){if(e.boarding!=null){const r=n.squads[e.boarding],s=r?.vehicle;if(!s||!j(r).length||!j(e).length||s.passenger!=null||s.repair||n.time>=e.deadline||r.men[0].route.length){e.boarding=void 0;for(const a of j(e))a.route=[];continue}const o=r.men[0];if(Math.abs(s.speed)>.1||e.stress>.75||!j(e).every(a=>P(a,o)<4.3&&ld(a,o,n.blocks)))continue;s.riders=j(e).length,s.passenger=e.id,e.carrier=r.id,e.boarding=void 0,e.target=-1}if(e.carrier==null)continue;const t=n.squads[e.carrier],i=t.men[0];for(const r of e.men)r.hp>0&&(r.x=i.x,r.z=i.z,r.route.length=0,r.walk=0);i.hp<=0&&pu(n,t)}}function Sm(n,e){const t=n.contacts(e),i=e?-1:1,r=it(n.blocks),s=n.side(e),o=s.find(a=>a.vehicle);for(const[a,l]of s.entries()){const c=ce(l),f=p=>P(ce(p),c)-(p.vehicle&&l.vehicle?18:0)+(p.vehicle&&!l.vehicle?6:0),h=t.slice().sort((p,m)=>f(p)-f(m))[0],u=r.id==="crossing"?[B(0,i*2),B(0,-i*19),B(20,-i*23),B(23,0),B(20,i*24),B(0,i*28),B(-24,i*23),B(-23,0),B(-23,-i*22),B(-3,-i*30)]:[B(0,i*2),B(0,-i*r.hub),B(r.crossings[2],-i*(r.hub+6)),B(r.crossings[2],0),B(r.crossings[2],i*r.hub),B(0,i*(r.base-2)),B(r.crossings[0],i*r.hub),B(r.crossings[0],0),B(r.crossings[0],-i*r.hub),B(0,-i*r.base)];if(!(l.vehicle?.coverMove&&Ma(n,l,t))){if(n.level>0&&Qe(n.armies[e]).penetration<Qe(n.armies[1-e]).penetration&&n.time<40&&l.vehicle&&c.z*i>-8&&(!h||P(c,ce(h))>Qe(ze(l),l.vehicle?.kind).range)){const p=B(r.crossings[e?0:2],i*(Math.abs(c.x)<Math.abs(r.crossings[e?0:2])-4?6:-10));(P(l.goal,p)>1||!j(l)[0].route.length)&&xt(l,p,n.blocks);continue}if(h){if(Ma(n,l,t))continue;l.target=h.id;const p=ce(h),m=l.vehicle?Qe(ze(l),l.vehicle?.kind).range:h.vehicle?9:_s[ze(l)].range,_=P(c,p),d=(!l.vehicle&&h.vehicle?j(l).slice(0,1):j(l)).some(v=>j(h).some(x=>P(v,x)<m&&ft(v,x,n.blocks)));if(!l.vehicle&&n.level>0&&a===1&&_>16&&Math.abs(c.x)>12&&Math.sign(c.z)===i){const v=B(c.x<0?r.crossings[0]:r.crossings[2],-i*12);P(l.goal,v)>2&&xt(l,v,n.blocks);continue}if(n.level>0&&!l.vehicle&&a===0&&o&&n.time<23&&_>19&&(P(c,ce(o))>6||t.some(v=>v.vehicle&&v.men[0].hp>45))){for(const v of j(l))v.route=[];l.goal=c;continue}if(d&&_<m+1){for(const v of j(l))v.route=[];l.goal=c}else{const v=l.vehicle&&n.level>0&&n.time<80?B(p.x+(c.x-p.x)*.46,p.z+(c.z-p.z)*.46):p;(P(v,l.goal)>3||!j(l).some(x=>x.route.length))&&xt(l,v,n.blocks),l.target=h.id}}else j(l).some(p=>p.route.length)||(l.patrol===0&&(l.patrol=a===1?e?3:7:0),xt(l,u[l.patrol%u.length],n.blocks),l.patrol++)}}}function bm(n){n.supplyCourse={step:0,firstNew:n.squads.length,unit:-1,enemyScore:n.score[1-n.player]},n.tutorial=0,n.level=0}function Em(n){const e=n.supplyCourse,t=n.supply;if(!e||!t||e.step===7)return;const i=t.teams[n.player];if(e.step===1&&i.queue?.unit==="infantry"&&(e.step=2),e.step===2){const o=n.squads.find(a=>a.id>=e.firstNew&&a.team===n.player&&!a.vehicle&&!a.mg&&j(a).length);o&&(e.unit=o.id,e.step=3)}const r=n.squads[e.unit],s=t.nodes[3];!r||!j(r).length||(e.step===4&&P(r.goal,s)<2&&(e.step=5),e.step===5&&Ft(t,n.player,3)&&j(r).some(o=>P(o,s)<=4.4)&&(e.enemyScore=n.score[1-n.player],e.step=6),e.step===6&&(Ft(t,n.player,3)?n.score[1-n.player]<e.enemyScore-1&&(e.step=7,n.tutorial=2):e.step=5))}const ph=n=>Wt[n?.worldId??"crossing"].sites,Qn=n=>Hp(Wt[n?.worldId??"crossing"]),ud=4.4,hd=30,Ri={heavy:{men:205,ammo:0,fuel:84,time:22},destroyer:{men:145,ammo:0,fuel:52,time:15},mg:{men:105,ammo:0,fuel:0,time:11},infantry:{men:115,ammo:0,fuel:0,time:10},carrier:{men:95,ammo:0,fuel:24,time:9},scout:{men:85,ammo:0,fuel:20,time:8},light:{men:120,ammo:0,fuel:35,time:13},barrage:{men:0,ammo:45,fuel:0,time:0},armor:{men:150,ammo:0,fuel:65,time:17},replace:{men:19,ammo:0,fuel:0,time:0},repair:{men:0,ammo:0,fuel:12,time:0},drill:{men:55,ammo:45,fuel:0,time:0},rally:{men:0,ammo:30,fuel:0,time:0}};function Br(n,e,t=-1){return{x:n,z:e,owner:t,progress:t===-1?0:t===0?1:-1,contested:!1}}function mh(){return{men:160,ammo:45,fuel:38,opening:void 0,trained:!1,rallyUntil:0,nextRally:0,nextBarrage:0,fireSeed:0,queue:null,produced:0,replaced:0,captured:0}}function Tm(n="crossing"){const e=Wt[n];return{worldId:n,nodes:e.sectors?.map((t,i)=>({...Br(t.x,t.z,i<2?i:-1),resource:t.resource}))??[Br(0,e.hub,0),Br(0,-e.hub,1),Br(e.crossings[0],0),Br(0,0),Br(e.crossings[2],0)],teams:[mh(),mh()]}}function Ft(n,e,t){const i=Wt[n.worldId??"crossing"].links;if(i){const o=new Set,a=[e];for(const l of a){const c=n.nodes[l];if(!(!c||c.owner!==e||c.contested||o.has(l))){o.add(l);for(const[f,h]of i){const u=f===l?h:h===l?f:-1;u>=0&&!o.has(u)&&a.push(u)}}}return o.has(t)}const r=n.nodes[e];if(r.owner!==e||r.contested)return!1;const s=n.nodes[t];return s.owner!==e||s.contested?!1:t===e||t>=2||n.nodes.slice(2).some(o=>o.owner===e&&!o.contested)}function Ci(n,e,t){return P(t,Qn(n)[e])<=6||n.nodes.some((i,r)=>Ft(n,e,r)&&P(i,t)<=ud+1)}function ta(n,e){return Wt[n.worldId??"crossing"].sectors?.[e]?.resource??(e<2?"manpower":e===2?"ammo":e===4?"fuel":"victory")}function ya(n,e){let t=1,i=.1,r=.08,s=0;return n.nodes.forEach((o,a)=>{if(Ft(n,e,a))if(a<2)t+=1.1,i+=.22,r+=.2;else{const l=ta(n,a);(!Wt[n.worldId??"crossing"].links||l==="victory")&&s++,t+=.4,i+=l==="ammo"?1.15:.28,r+=l==="fuel"?1.05:.19}}),{men:t,ammo:i,fuel:r,flags:s}}function fd(n,e){const t=n.supply?.teams[e].queue;return n.squads.filter(i=>i.team===e&&i.men.some(r=>r.hp>0)).reduce((i,r)=>i+(r.vehicle?qs[r.vehicle.kind??"armor"]:r.mg?qs.mg:qs.infantry),0)+(t?qs[t.unit]:0)}function mu(n,e,t,i){if(!n.supply||n.winner>=0)return"Бой завершён";const r=n.supply.teams[e],s=Ri[t];if(t==="heavy"||t==="destroyer"||t==="carrier"||t==="armor"||t==="mg"||t==="infantry"||t==="scout"||t==="light"){if((t==="heavy"||t==="destroyer")&&!Jl(n.armies[e],t))return"Другая армия";if(r.queue)return"Штаб занят";if(fd(n,e)+qs[t]>hd)return"Лимит армии";if(t!=="mg"&&t!=="infantry"&&n.side(e).filter(o=>o.vehicle).length>=2)return"Максимум две машины"}if(t==="replace"||t==="repair"){if(!i||i.team!==e||!j(i).length)return"Выберите подразделение";if(t==="replace"&&i.house!=null)return"Покиньте дом";if(t==="replace"&&(i.vehicle||j(i).length===i.men.length))return"Нужен неполный отряд";if(t==="repair"&&(!i.vehicle||i.men[0].hp>=100||i.vehicle.repair))return"Ремонт не требуется";if(!Ci(n.supply,e,ce(i)))return"Нужна база или связанный сектор"}return t==="barrage"&&(r.nextBarrage??0)>n.time?"Орудия заняты · "+Math.ceil(r.nextBarrage-n.time)+" с":t==="rally"&&r.nextRally>n.time?"Связь восстанавливается":t==="drill"&&r.trained?"Подготовка завершена":r.men<s.men?"Не хватает резервов":r.ammo<s.ammo?"Не хватает боеприпасов":r.fuel<s.fuel?"Не хватает топлива":""}function vn(n,e,t,i,r){const s=mu(n,e,t,i);if(s)return s;const o=n.supply.teams[e],a=Ri[t];if(t==="barrage"){if(!r||!Number.isFinite(r.x+r.z)||Math.max(Math.abs(r.x),Math.abs(r.z))>it(n.blocks).bound||!Ii(r,n.side(e),n.blocks))return"Нужна видимая цель";o.nextBarrage=n.time+ai.cooldown,o.fireSeed||(o.fireSeed=(n.seed+(e+1)*7879)%2147483646+1);const l=()=>(o.fireSeed=o.fireSeed*16807%2147483647)/2147483647;for(let c=0;c<ai.rounds;c++){const f=l()*2*Math.PI,h=c===0?0:Math.sqrt(l())*ai.spread;n.shells.push({kind:"barrage",team:e,from:B(r.x,r.z),to:B(r.x+Math.cos(f)*h,r.z+Math.sin(f)*h),age:0,duration:ai.delay+c*ai.interval})}}if(o.men-=a.men,o.ammo-=a.ammo,o.fuel-=a.fuel,(t==="heavy"||t==="destroyer"||t==="carrier"||t==="mg"||t==="infantry"||t==="armor"||t==="light"||t==="scout")&&(o.queue={unit:t,due:n.time+a.time}),t==="drill"&&(o.trained=!0),t==="rally"){o.nextRally=n.time+35,o.rallyUntil=n.time+9;for(const l of n.side(e))l.stress=0,l.morale=Math.min(1,l.morale+.35)}if(t==="replace"&&i){const l=i.men.findIndex(f=>f.hp<=0),c=Ur(ce(i),n.blocks,n.squads.flatMap(j));i.mg&&i.men[i.gunner]?.hp<=0&&(ei(i),i.gunner=i.men.indexOf(rr(i))),i.men[l]={...Ar(e,c.x,c.z,i.id,!1,n.armies[e]).men[l],...c,arrivedAt:n.time,cool:1.5},i.strength=j(i).length,i.morale=Math.min(1,i.morale+.08),o.replaced++}return t==="repair"&&i?.vehicle&&(i.marchContact=void 0,ir(i),i.vehicle.facing=void 0,i.vehicle.coverMove=void 0,i.vehicle.aim=void 0,i.vehicle.repair=!0,i.men[0].route=[]),""}function wm(n,e){const t=n.supply.teams[e],i=t.queue;if(!i||n.time<i.due)return;const r=e?-1:1,s=n.squads.length;for(const o of[0,-5,4,-10,12,-14,16]){const a=B(o*r,Qn(n.supply)[e].z),l=i.unit!=="infantry"&&i.unit!=="mg"?ba(e,s,a.x,a.z,i.unit,n.armies[e]):Ar(e,a.x,a.z,s,i.unit==="mg",n.armies[e]);if(l.men.every(c=>Et(c,n.blocks,l.vehicle?Ve(l.vehicle.kind):.32))&&!n.squads.some(c=>c.men.some(f=>(f.hp>0||c.vehicle)&&l.men.some(h=>P(h,f)<(l.vehicle?Ve(l.vehicle.kind)+.06:.45)+(c.vehicle?Ve(c.vehicle.kind)+.06:.45))))){n.squads.push(l),t.queue=null,t.produced++;return}}}function Am(n,e){const t=n.supply,i=[0,1].map(o=>n.side(o).flatMap(j));for(const o of t.nodes){const[a,l]=i.map(f=>f.some(h=>P(o,h)<=ud));if(o.contested=a&&l,a===l)continue;const c=a?0:1;o.progress=Math.max(-1,Math.min(1,o.progress+(a?1:-1)*e/5)),o.owner!==-1&&o.owner!==c&&(a?o.progress>=0:o.progress<=0)&&(o.owner=-1),o.progress===(c===0?1:-1)&&o.owner!==c&&(o.owner=c,t.teams[c].captured++)}const r=[ya(t,0),ya(t,1)];for(const o of[0,1]){const a=t.teams[o],l=r[o];a.men=Math.min(480,a.men+e*l.men),a.ammo=Math.min(180,a.ammo+e*l.ammo),a.fuel=Math.min(150,a.fuel+e*l.fuel),wm(n,o);for(const f of n.side(o))f.vehicle?.repair&&!Ci(t,o,ce(f))&&(f.vehicle.repair=!1);const c=r[1-o].flags-l.flags;c>0&&(n.score[o]=Math.max(0,n.score[o]-e*c))}Em(n),qm(n),n.zone=t.nodes[3].progress;const s=[0,1].map(o=>n.score[o]<=0||!n.side(o).length&&!t.teams[o].queue);(s[0]||s[1])&&(n.winner=s[0]&&s[1]?2:s[0]?1:0)}function Rm(n,e,t){const i=e.vehicle,r=j(e)[0],s=i?.coverMove,o=n.supply;if(!i||!s)return!1;const a=r&&(r.hp<64||r.hp<100&&(i.engine||i.tracks||i.gun));if(n.level!==2||i.kind!=="armor"||!o||!a||i.repair||o.teams[e.team].fuel<Ri.repair.fuel||Ci(o,e.team,r))return s.service&&(i.coverMove=void 0),!1;const l=Ve(i.kind),c=nr(n.blocks,i.kind),f=[...n.squads.filter(d=>d!==e&&d.team===e.team),...t],h=d=>{if(!Et(d,c,l)||n.shells.some(x=>x.kind==="barrage"&&x.age>0&&P(d,x.from)<yn+1)||f.some(x=>x.vehicle&&P(d,x.men[0])<l+Ve(x.vehicle.kind)+.3))return!1;const v=[d,B(d.x+l+.4,d.z),B(d.x-l-.4,d.z),B(d.x,d.z+l+.4),B(d.x,d.z-l-.4)];return!t.some(x=>{const M=x.vehicle&&Qe(ze(x),x.vehicle.kind);return M&&M.penetration<=0?!1:j(x).some(E=>P(d,E)<(M?M.range+2:Pi+1.5)&&v.some(b=>ft(b,E,n.blocks)))})},u=d=>{let v=r,x=0;if(!h(v))return!1;for(const M of d){if(x+=P(v,M),x>40)return!1;const E=Math.ceil(P(v,M)*2);for(let b=1;b<=E;b++)if(!h(B(v.x+(M.x-v.x)*b/E,v.z+(M.z-v.z)*b/E)))return!1;v=M}return!0},p=d=>h(d)&&!f.some(v=>!v.vehicle&&j(v).some(x=>P(d,x)<l+.5));if(s.service)return s.until>n.time&&P(e.goal,s.point)<1.3&&Ci(o,e.team,s.point)&&p(s.point)&&u(r.route)&&(r.route.length||i.traffic||P(r,s.point)<1.5)?(e.target=-1,!0):(i.coverMove=void 0,!1);if(s.until<=n.time||P(r,s.point)>1.5||P(e.goal,s.point)>1.3||(s.serviceAfter??0)>n.time)return!1;s.serviceAfter=n.time+5;const _=[Qn(o)[e.team],...o.nodes.filter((d,v)=>Ft(o,e.team,v))].flatMap(d=>[[0,0],[3,0],[-3,0],[0,3],[0,-3],[2,2],[-2,2],[2,-2],[-2,-2]].map(([v,x])=>B(d.x+v,d.z+x))).filter(d=>P(r,d)<=40&&Ci(o,e.team,d)&&p(d)).sort((d,v)=>P(r,d)-P(r,v)),g=Qe(ze(e),i.kind);for(const d of _.slice(0,4)){const v=Ui(r,d,n.blocks,i.kind,l,40);if(!v.length||P(v.at(-1),d)>.1||!u(v))continue;const x=Math.cos(Math.atan2(v[0].x-r.x,v[0].z-r.z)-r.angle)<-.5;let M=0,E=0,b=r.angle,A=r;for(const y of v){M+=P(A,y);const S=Math.atan2(y.x-A.x,y.z-A.z)+(x?Math.PI:0);E+=Math.abs(Rn(S-b))/(g.turn*(i.tracks?.42:1)),b=S,A=y}const T=Math.max(8,6+M/(g.speed*(i.engine?.43:1)*(i.tracks?.52:1)*(x?.53:1))+E);if(!(M>40||T>40))return xt(e,d,n.blocks),i.reverse=x,i.coverMove={...s,point:{...e.goal},until:n.time+T,service:!0},!0}return!1}function ul(n,e,t,i){const r=n.supply.nodes[e],s=n.supply.nodes[t],o=s.x-r.x,a=s.z-r.z,l=Math.hypot(o,a);return l>.1?B(r.x+o*i/l,r.z+a*i/l):B(r.x,r.z)}function dd(n,e,t,i){const r=n.supply,s=it(n.blocks),o=j(e),a=r?.nodes[i];if(n.level!==2||!r||!s.links||i<5||i>8||!a||a.owner===e.team||e.vehicle||e.mg||e.house!=null||e.carrier!=null||e.boarding!=null||o.length<3||e.stress>.65||e.morale<.35||!Ft(r,e.team,e.team))return!1;const l=ce(e);if(P(l,a)>(e.fordTask?.index===i?30:13))return!1;const c=_u(n,a,t,o);if(!c.length)return!1;const f=o[0],h=c.find(E=>P(f,E.men[0])<=Pi&&f.cool<=.5&&ft(f,E.men[0],n.blocks)&&Qe(ze(E),E.vehicle.kind).armor[As(E.men[0],f)]<Wa*(Bn.min+Bn.width));if(h){xn(e);for(const E of o)E.route=[];return e.goal=l,e.target=h.id,!0}const u=[...n.squads.filter(E=>E!==e&&E.team===e.team),...t],p=vs([...n.blocks,...u.filter(E=>E.vehicle&&(E.team!==e.team||E.men[0].walk<.1)).map(E=>({x:E.men[0].x,z:E.men[0].z,w:2.96,d:2.96,hp:100,kind:"vehicle"}))],s.id),m=n.shells.filter(E=>E.kind==="barrage"&&E.age>0).map(E=>E.from),_=E=>!m.some(b=>P(b,E)<yn+1),g=E=>_(E)&&c.every(b=>P(E,b.men[0])>Qe(ze(b),b.vehicle.kind).range+1||!ft(E,b.men[0],n.blocks)),d=r.nodes[e.team],v=Math.atan2(d.x-l.x,d.z-l.z),x=[l];for(const E of[0,-.6,.6,-1.2,1.2])for(const b of[6,10,14,18])x.push(B(l.x+Math.sin(v+E)*b,l.z+Math.cos(v+E)*b));const M=x.filter(E=>Et(E,p,1.7)&&g(E)).sort((E,b)=>P(l,E)-P(l,b));for(const E of M.slice(0,2)){const b=u.filter(y=>!y.vehicle).flatMap(j).map(y=>({...B(y.x,y.z),clearance:.9})),A=yu(e,E,n.blocks,b),T=[];for(const{m:y,dest:S}of A){if(!g(S)||!Et(S,p))break;const C=Nr(y,S,p,.32,28),L=C.at(-1)??y;if(P(L,S)>.75||!g(L))break;let O=y,H=!0;for(const X of C){const $=Math.max(1,Math.ceil(P(O,X)*2));for(let J=1;J<=$;J++){const W=B(O.x+(X.x-O.x)*J/$,O.z+(X.z-O.z)*J/$);if(!Et(W,p)||!_(W)||c.some(re=>ft(W,re.men[0],n.blocks)&&P(W,re.men[0])<P(y,re.men[0])-1.5)){H=!1;break}}if(!H)break;O=X}if(!H)break;T.push({m:y,route:C})}if(T.length===o.length){xn(e),e.goal=B(E.x,E.z),e.target=-1;for(const{m:y,route:S}of T)y.route=S;return e.regroupUntil=n.time+5,e.fordTask?.index!==i&&(e.fordTask={index:i,until:n.time+22}),xu(n,e,t),!0}}return!1}const gh=new WeakMap;function Cm(n,e){let t=gh.get(n);return(!t||t.time!==n.time||t.used.has(e))&&(t={time:n.time,used:new Set,contacts:[0,1].map(i=>n.contacts(i).map(r=>({...r,vehicle:r.vehicle?{...r.vehicle}:void 0,men:r.men.filter(s=>s.arrivedAt!==n.time).map(s=>({...s}))})).filter(r=>r.men.length))},gh.set(n,t)),t.used.add(e),t.contacts[e]}function Pm(n,e,t,i,r){const s=n.supply,o=e.team,a=o?-1:1;if(!n.level||!Ft(s,o,o)||!e.vehicle&&!e.fordTask)return;const l=_=>_.fordTask&&_.fordTask.until>n.time&&_.house==null&&_.boarding==null&&j(_).length>=3&&s.nodes[_.fordTask.index].owner!==o,c=e.vehicle,f=c?t.filter(_=>l(_)&&!r.has(_.fordTask.index)).sort((_,g)=>P(ce(e),s.nodes[_.fordTask.index])-P(ce(e),s.nodes[g.fordTask.index]))[0]:l(e)?e:void 0;if(!f)return;const h=f.fordTask.index,u=s.nodes[h],p=h>=5?_u(n,u,i,j(f))[0]:Sa(n,u,i),m=f.fordTask.last;if(c){if(!["armor","heavy","destroyer"].includes(c.kind??"armor")||e.men[0].hp<45||P(ce(e),u)>25)return;if(r.add(h),p){const _=ce(p);return P(_,ce(e))<Qe(ze(e),c.kind).range-.4&&ft(_,ce(e),n.blocks)?(e.men[0].route=[],e.goal=ce(e),{index:h,target:p.id}):{index:h,point:h>=5?ul(n,h,o,6):B(u.x,a*6),target:p.id}}return{index:h,point:h>=5?ul(n,h,o,m?8:1.5):B(u.x,a*(m?8:1.5))}}if(p){if(h>=5){if(!dd(n,e,i,h)&&P(e.goal,u)<5){for(const _ of j(e))_.route=[];e.goal=ce(e)}return{index:h}}if(P(e.goal,u)<5&&!tc(n,e,i,u)){for(const _ of j(e))_.route=[];e.goal=ce(e)}return{index:h}}return m?{index:h}:e.stress>.55?{index:h}:{index:h,point:h>=5?ul(n,h,o,1.1):B(u.x,a*1.1)}}function pd(n,e){if(!n.supply||!n.breakthrough||!n.level||n.time>=14)return"bridge";const t=n.supply.teams[e];if(!t.opening){const i=(Math.imul(n.seed^(e?22883:10609),e?22695477:1664525)>>>0)/4294967296;t.opening=i<.34?"bridge":i<.67?"screen":"flank"}return t.opening}function Im(n,e){const t=e.team,i=n.supply;if(!i||e.id!==t*2||e.vehicle||e.house!=null||!Ft(i,t,t)||e.stress>.45)return;const r=pd(n,t),s=t?-1:1;if(r==="screen"&&n.time<8){const o=it(n.blocks).id==="crossing"?n.blocks.find(a=>a.kind==="wall"&&a.x===-6*s&&a.z===6*s&&a.hp>60):n.blocks.filter(a=>a.kind==="wall"&&a.hp>60&&a.z*s>0&&a.z*s<it(n.blocks).hub).sort((a,l)=>P(a,B(0,s*10))-P(l,B(0,s*10)))[0];if(o)return{point:o,index:3}}if(r==="flank"){const o=t?2:4,a=i.nodes[o];if(a.owner!==t&&!a.contested)return{point:a,index:o}}}function md(n,e,t,i){const r=t.length?t.reduce((s,o)=>P(s,n)<=P(o,n)?s:o):B(n.x,n.z+(e?5:-5));return io(n,r,i)}function _o(n,e){const t=[];for(const i of e)if(!(i.team!==n[0]?.team||n.includes(i)||i.inside||i.carrier!=null))if(i.vehicle){const r=i.men[0],s=r.hp>0?r.route.at(-1)??r:r,o=Math.max(2,Ve(i.vehicle.kind)+.5);t.push({...B(s.x,s.z),clearance:o}),s!==r&&t.push({...B(r.x,r.z),clearance:o})}else for(const r of j(i)){const s=r.route.at(-1)??r;t.push({...B(s.x,s.z),clearance:s===r?.82:.95})}return t}function gd(n,e,t,i,r=[]){const s=Array.isArray(n)?n:[n];if(!gu(s)||Math.max(Math.abs(e.x),Math.abs(e.z))>it(t).bound||t.some(a=>a.hp>0&&a.kind==="house"&&di(e,a)))return;const o=_o(s,r);return s.flatMap((a,l)=>yu(a,vd(a,e,l,t),t,o).map(({dest:c})=>({squad:a.id,dest:c,quality:md(c,a.team,i,t)})))}function gu(n){return n.length>0&&n.every(e=>!e.vehicle&&e.house==null&&e.carrier==null&&e.boarding==null&&j(e).length>0)}function vd(n,e,t,i){if(t===0||i.some(l=>l.kind==="wall"&&l.hp>0&&P(l,e)<3.8))return e;const r=ce(n).z-e.z,s=Math.abs(r)>1?Math.sign(r):n.team?-1:1,o=Math.abs(e.z)<3?3:2,a=e.z+s*o*t;return Math.abs(a)<=it(i).bound?B(e.x,a):B(e.x,e.z-s*o*t)}function vh(n,e,t,i=[]){const r=_o(n,i);n.forEach((s,o)=>xt(s,vd(s,e,o,t),t,s.byRush,r))}function Dm(n){const e=new Map;for(const t of n.shells)t.kind==="barrage"&&t.age>0&&e.set(`${t.from.x}/${t.from.z}`,t.from);return[...e.values()]}function Lm(n,e,t){const i=ce(e),r=yn+(e.vehicle?.passenger!=null?6.5:0),s=t.reduce((p,m)=>!p||P(i,m)<P(i,p)?m:p,void 0);if(!n.level||!s||P(i,s)>=r)return!1;const o=p=>t.every(m=>P(p,m)>r),a=e.vehicle?Ve(e.vehicle.kind):.32,l=e.vehicle?nr(n.blocks,e.vehicle.kind):n.blocks;if(!e.vehicle?.repair&&j(e).every(p=>{const m=p.route.at(-1)??p;return o(m)&&Et(m,l,a)}))return!0;const c=_o([e],n.squads),f=c.map(p=>({...p,clearance:(p.clearance??.95)+(e.vehicle?a:0)})),h=Math.atan2(i.x-s.x,i.z-s.z),u=[];for(const p of e.vehicle?.passenger!=null?[16,19,22]:[9,12,15])for(let m=0;m<16;m++){const _=h+m*Math.PI/8,g=B(Math.round(s.x+p*Math.sin(_)),Math.round(s.z+p*Math.cos(_)));o(g)&&Et(g,l,a)&&!Ga(g,f)&&u.push(g)}u.sort((p,m)=>P(i,p)-P(i,m));for(const p of u.slice(0,8)){const m=Nr(i,p,l,a);if(!(!m.length||P(m.at(-1),p)>.01))return xt(e,p,n.blocks,!1,[...c,...t.map(_=>({..._,clearance:yn+.25}))]),!0}return e.vehicle&&(xt(e,i,n.blocks),e.men[0].route=[]),!0}function hl(n){const e=n.vehicle;return n.men[0].hp<100&&!!e&&(e.engine||e.tracks||e.gun)}function Um(n,e){const t=n.supply,i=t.teams[e],r=n.side(e),s=e?-1:1,o=Cm(n,e);pd(n,e);const a=r.filter(m=>m.vehicle),l=r.filter(m=>!m.vehicle);if(n.level>0&&i.ammo>=45&&(i.nextBarrage??0)<=n.time){const m=o.flatMap(j),_=r.flatMap(j),g=m.filter(d=>d.walk<.35&&!_.some(v=>P(d,v)<yn+.2)).map(d=>({m:d,count:m.filter(v=>P(d,v)<4&&v.walk<.35).length})).sort((d,v)=>v.count-d.count)[0];g&&g.count>=4&&vn(n,e,"barrage",void 0,g.m)}if(!i.queue&&n.level>0&&a.length===1&&l.length>=2&&i.produced===0){const m=(Math.imul(n.seed^e*9973,48271)>>>0)%3,_=o.some(d=>d.vehicle)?"light":["carrier","light","scout"][m],g=!Ft(t,e,e)||a[0].men[0].hp<70||hl(a[0])?Ri.repair.fuel:0;i.fuel-Ri[_].fuel>=g?vn(n,e,_):i.fuel-Ri.scout.fuel>=g&&vn(n,e,"scout")}if(!i.queue&&n.level&&a.length===1&&l.length>=2&&l.some(m=>P(ce(m),Qn(t)[e])<11)&&i.produced>0&&vn(n,e,"carrier"),!i.queue){const m=n.level>0&&!a.length&&l.length>=2,_=m&&i.fuel>48&&Ft(t,e,4)&&l.length>=3;if(!(m&&(n.breakthrough||o.some(d=>d.vehicle))&&!vn(n,e,Yp(n.armies[e])))&&(!m||vn(n,e,"armor")&&!_)){const d=n.level>0&&l.length>=2&&!n.squads.some(v=>v.team===e&&v.mg&&v.men.some(x=>x.hp>0))&&o.some(v=>!v.vehicle);vn(n,e,d?"mg":"infantry")}}n.level&&r.some(m=>m.stress>.6||m.morale<.35)&&vn(n,e,"rally"),n.level&&l.length>=3&&i.ammo>60&&vn(n,e,"drill");const c=Dm(n),f=new Set(r.filter(m=>Lm(n,m,c)).map(m=>m.id)),h=new Map;for(const m of a.filter(_=>_.vehicle?.kind==="carrier")){if(f.has(m.id))continue;const _=ce(m);if(m.vehicle.passenger!=null){o.some(d=>P(_,ce(d))<13)||P(_,m.goal)<4||n.time>=m.holdUntil?(m.men[0].route=[],pu(n,m)):m.men[0].route.length||xt(m,m.goal,n.blocks);continue}const g=l.find(d=>!f.has(d.id)&&P(ce(d),_)<11&&P(_,Qn(t)[e])<10&&d.boarding==null&&(!n.level||j(d).length>(d.mg?1:2)));g&&!l.some(d=>d.boarding===m.id)&&!cd(n,m,g)&&(m.goal=B(t.nodes[2].owner!==e?t.nodes[2].x:t.nodes[4].x,s*5),m.holdUntil=n.time+32)}const u=new Set;for(const m of l){const _=m.fordTask;_&&xu(n,m,o),_&&(_.until<=n.time||t.nodes[_.index].owner===e||!Ft(t,e,e)||m.boarding!=null||m.house!=null||j(m).length<3)&&(_.until<=n.time&&(m.fordAvoid={index:_.index,until:n.time+10}),m.fordTask=void 0)}let p=!1;for(const m of[...l,...a]){let _=function(T){(m.vehicle?.traffic||m.marchContact)&&P(m.goal,T)<1.35||(P(m.goal,T)>1.35||!j(m).some(y=>y.route.length)&&P(g,T)>4.3)&&xt(m,T,n.blocks,n.level===2&&!m.vehicle&&m.stress>.22&&m.morale>=.4&&j(m).length>=3&&P(g,T)>7&&o.length>0&&!n.shells.some(y=>y.kind==="barrage"&&y.age>0&&P(g,y.from)<yn))};if(f.has(m.id)||m.boarding!=null||m.vehicle?.passenger!=null||l.some(T=>T.boarding===m.id))continue;m.vehicle&&(m.vehicle.facing=void 0);const g=ce(m),d=o.slice().sort((T,y)=>P(g,ce(T))-P(g,ce(y)))[0];n.level&&Ci(t,e,g)&&(!m.vehicle&&j(m).length<m.men.length&&vn(n,e,"replace",m),m.vehicle&&(m.men[0].hp<64||hl(m))&&vn(n,e,"repair",m));const v=!m.vehicle&&j(m).length<=(m.mg?1:2);if(n.level&&r.length>1&&v&&m.house==null&&Ci(t,e,g)){xn(m);for(const T of j(m))T.route=[];m.goal=g;continue}if(m.vehicle?.repair||Rm(n,m,o)||n.level&&m.stress>.65&&Ci(t,e,g)&&j(m).length<3)continue;if(n.level&&r.length>1&&(m.vehicle?(m.men[0].hp<32||hl(m)&&(!d||P(g,ce(d))>Qe(ze(m),m.vehicle.kind).range+2))&&i.fuel>=Ri.repair.fuel:v)&&!Ci(t,e,g)){m.marchContact=void 0,_(t.nodes[e].owner===e&&!t.nodes[e].contested?t.nodes[e]:Qn(t)[e]),m.forceMarch=!0,m.vehicle&&(m.vehicle.reverse=!0);continue}if(m.retrieval)continue;if(m.mg&&n.level&&m.boarding==null&&m.house==null&&j(m).length>=2){const T=rr(m),y=o.find(S=>!S.vehicle&&j(S).some(C=>P(T,C)<22.5&&ft(T,C,n.blocks)));if(y){for(const C of j(m))C.route=[];xn(m),m.goal=g,m.target=y.id;const S=j(y).filter(C=>P(T,C)<22.5&&ft(T,C,n.blocks));S.some(C=>hu(m.axis,T,C))||_a(m,S[0]);continue}}if(Ma(n,m,o))continue;if(n.level&&m.vehicle?.kind==="heavy"){const T=o.filter(y=>y.vehicle?.kind==="destroyer"&&ft(g,ce(y),n.blocks)).sort((y,S)=>P(g,ce(y))-P(g,ce(S)))[0];if(T){const y=ce(T),S=P(g,y),C=Qe(ze(m),"heavy").range-5;S>C+.5?xt(m,B(y.x+(g.x-y.x)*C/S,y.z+(g.z-y.z)*C/S),n.blocks):(m.men[0].route=[],m.goal=g),m.vehicle.facing=Math.atan2(y.x-g.x,y.z-g.z),m.target=T.id;continue}}if(m.vehicle?.kind==="destroyer"){const T=o.filter(y=>y.vehicle&&ft(g,ce(y),n.blocks)).sort((y,S)=>P(g,ce(y))-P(g,ce(S)))[0];if(T){const y=ce(T),S=P(g,y);if(S>.1&&S<Qe(ze(m),"destroyer").range+2){const C=Qe(ze(m),"destroyer").range-.8;S<C-1.1?(_(B(g.x+(g.x-y.x)*(C-S)/S,g.z+(g.z-y.z)*(C-S)/S)),m.vehicle.reverse=!0):S<=C+.6?(m.men[0].route=[],m.goal=g):xt(m,B(y.x+(g.x-y.x)*C/S,y.z+(g.z-y.z)*C/S),n.blocks),m.target=T.id;continue}}}if(m.id===4+e&&m.vehicle&&(p||n.breakthrough&&n.level&&n.time<8&&m.vehicle.kind==="heavy"&&i.opening==="bridge"&&Ft(t,e,e)&&l.some(T=>T.house==null&&T.boarding==null&&!T.mg&&T.stress<=.45&&j(T).length>=3&&P(T.goal,t.nodes[3])<7))){_(B(-s*2,s*10));continue}if(n.time<m.regroupUntil&&Ft(t,e,e))continue;const x=Pm(n,m,l,o,u);if(x){x.point&&_(x.point),x.target!=null&&(m.target=x.target),h.set(x.index,(h.get(x.index)??0)+1);continue}if(n.level&&!m.vehicle&&!m.mg&&m.house==null&&Ft(t,e,e)&&j(m).length>=3){const T=t.nodes.find((y,S)=>(S===2||S===4)&&y.owner===e&&P(y,g)<5.5&&Sa(n,y,o));if(T){const y=t.nodes.indexOf(T);h.set(y,(h.get(y)??0)+1);const S=Sa(n,T,o),C=j(m)[0];if(P(C,ce(S))<=Pi&&ft(C,ce(S),n.blocks)){xn(m);for(const L of j(m))L.route=[];m.goal=g,m.target=S.id}else _(B(T.x,s*2.7));continue}}const M=Im(n,m);if(M){if(M.index!==3&&tc(n,m,o,M.point))continue;M.index===3&&(p=!0),h.set(M.index,(h.get(M.index)??0)+1),(M.index===3||P(g,M.point)<7||!_h(n,m,o,M.point))&&_(M.point);continue}let E=-1/0,b=3;t.nodes.forEach((T,y)=>{let S=0;y===e?S=Ft(t,e,y)?-30:100:y===1-e?S=n.level===2&&t.nodes.slice(2).filter(L=>L.owner===e).length>=2&&T.owner!==e?35:-50:(S=T.owner===e?4:T.owner===-1?32:40,m.vehicle?.kind==="scout"&&y!==3&&(S+=10),y===3&&(S+=n.level?5:14),n.level===2&&(m.vehicle?.kind==="armor"||m.vehicle?.kind==="heavy"||m.vehicle?.kind==="destroyer")&&y===3&&T.owner===-1&&l.some(L=>P(L.goal,T)<7)&&(S+=12),ta(t,y)==="fuel"&&!a.length&&(S+=6),n.level===2&&y!==3&&Math.sign(T.x)===Math.sign(g.x)&&Math.abs(g.x)>3&&(S+=5),n.level===2&&ta(t,y)==="ammo"&&i.ammo<25&&(S+=5),n.level===2&&T.owner===e&&o.some(L=>P(ce(L),T)<10)&&(S+=21),m.vehicle&&l.some(L=>P(L.goal,T)<7)&&!a.some(L=>L!==m&&P(L.goal,T)<8)&&(S+=n.level?20:0));const C=it(n.blocks).links;if(C&&T.owner!==e&&y>=2){const L=C.some(([O,H])=>O===y&&Ft(t,e,H)||H===y&&Ft(t,e,O));S+=L?22:-18,ta(t,y)==="victory"&&(S+=8)}T.contested&&(S+=13),m.fordAvoid?.index===y&&m.fordAvoid.until>n.time&&(S-=100),S-=P(T,g)*.51,S-=(h.get(y)??0)*(n.level?24:11),n.level===2&&(S-=o.filter(L=>P(ce(L),T)<8).length*3),P(m.goal,T)<4.5&&(S+=7),S>E&&(E=S,b=y)}),h.set(b,(h.get(b)??0)+1);const A=t.nodes[b];(b===2||b===4)&&tc(n,m,o,A)||dd(n,m,o,b)||cm(n,m,o,A)||_h(n,m,o,A)||(m.vehicle&&b>=2&&l.some(T=>P(T.goal,A)<7)&&A.owner!==1-e?_(B(A.x,A.z+s*6)):_(B(A.x+s*(h.get(b)-1)*1.5,A.z+s*1.1)),d&&(m.target=o.find(T=>T.vehicle&&m.vehicle)?.id??d.id))}}function io(n,e,t){const i=n.port;if(i){const s=t[i.index];if(s?.hp>0&&(e.z-n.z)*i.sign>0)return s.hp>130?.76:.48}let r=P(n,e);if(!r)return 0;for(let s=.25;s<=Math.min(2,r);s+=.25){let o=B(n.x+s*(e.x-n.x)/r,n.z+s*(e.z-n.z)/r);for(let a of Va(o,t,.08))if(di(o,a,.08)){if(a.hp<=0)return .3;if(a.kind==="fence")return .19;if(a.kind=="wall")return a.hp<=60?.39:.62}}return 0}function Ii(n,e,t){return e.some(i=>j(i).some(r=>P(r,n)<ed(i.vehicle?.kind)&&ft(r,n,t)))}class vu{constructor(e,t=0,i=1,r=Math.random,s=!1,o=!1,a=!1,l=[0,1],c=it(e).id){this.blocks=e,this.player=t,this.level=i,this.mechanized=s,this.breakthrough=a,this.armies=l,this.worldId=c,vs(e,c);const f=it(e);for(const h of this.squads){const p=(h.team?-1:1)*(f.hub+(h.id%2?7:4)),m=p-h.men[0].z;for(const _ of h.men)_.z+=m;h.goal.z=p,h.army=l[h.team];for(const _ of h.men)_.ammo=_s[h.army].mag}this.random=r===Math.random?()=>(this.seed=this.seed*16807%2147483647)/2147483647:r,(o||a)&&(this.supply=Tm(c),this.score=[120,120],this.mechanized=!0),this.mechanized&&this.squads.push(ba(0,4,4,f.hub+5,a?"destroyer":"armor",l[0]),ba(1,5,-4,-f.hub-5,a?"heavy":"armor",l[1]))}blocks;player;level;mechanized;breakthrough;armies;worldId;supply;annihilation=!1;armorCourse;supplyCourse;recoveryCourse;transportCourse;tutorial=-1;lesson=0;trainee=-1;seed=Math.floor(Math.random()*2147483646)+1;random;revision=0;craters=[];time=0;zone=0;score=[90,90];winner=-1;shots=[];shells=[];next=0;squads=[Ar(0,0,19,0),Ar(0,-5,22,1),Ar(1,0,-19,2),Ar(1,5,-22,3)];side(e){return this.squads.filter(t=>t.team==e&&j(t).length)}contacts(e){const t=this.side(e);return this.side(1-e).map(i=>({...i,men:j(i).filter(r=>Ii(r,t,this.blocks))})).filter(i=>i.men.length>0).map(i=>i.mg?{...i,retrieval:i.retrieval&&Ii(i.retrieval,t,this.blocks)?i.retrieval:void 0,gunner:i.men.indexOf(this.squads[i.id].men[i.gunner])}:i)}seen(e,t){return j(e).some(i=>Ii(i,this.side(t),this.blocks))}think(e){if(this.annihilation)return Sm(this,e);if(this.supply)return Um(this,e);let t=this.contacts(e),i=this.side(e),r=e?-1:1;for(let[s,o]of i.entries()){if(o.vehicle){Gm(this,o);continue}let a=ce(o),l=t.slice().sort((h,u)=>P(ce(h),a)-P(ce(u),a))[0],c=!1,f=B(0,r*1.6);this.level&&s>0&&(f=B(-6*r,6*r)),this.level&&s===0&&this.time<4&&(f=B(1*r,5*r)),s>0&&this.level&&l&&j(o).length<=2&&i.length>1&&this.time<36?(f=B(0,r*(it(this.blocks).hub+3)),c=!0):this.level==2&&l&&s>0&&this.time<30&&io(ce(l),a,this.blocks)>0?f=B(it(this.blocks).crossings[2]*r,-r*5):s>0&&(this.zone*r<-.3||this.time>=36)&&(f=B(2*r,r*2)),c&&(o.marchContact=void 0),!(o.marchContact&&P(o.goal,f)<1.1)&&(P(o.goal,f)>1.1||!j(o).some(h=>h.route.length)&&P(a,f)>3)&&xt(o,f,this.blocks),c&&(o.forceMarch=!0),l&&(o.target=l.id)}}step(e=.05){if(this.winner>=0)return;this.time+=e,this.shots=this.shots.filter(s=>(s.age+=e)<(s.kind==="impact"||s.kind==="bounce"?1.2:.18)),this.time>=this.next&&(this.tutorial<0||this.tutorial>=2)&&(this.think(1-this.player),this.next=this.time+[5,2.5,1.25][this.level]),mm(this);for(const s of Wm(this.squads,this.blocks,e))this.revision++,this.shots.push({from:B(s.x,s.z),to:B(s.x,s.z),kind:"impact",age:0,hit:!1,breakage:!0});hh(this),dh(this),this.shells=this.shells.filter(s=>(s.age+=e)<s.duration?!0:(Vm(this,s),!1)),hh(this);const t=Math.round(this.time*20)%2;for(let s of[...this.side(t),...this.side(1-t)]){if(s.vehicle){j(s).length&&Hm(this,s,e);continue}om(s,e,(this.supply?.teams[s.team].rallyUntil??0)>this.time),s.mg&&(Mm(s,this.blocks,this.squads),ym(s,e));const o=rm(s,e),a=this.side(1-s.team).map(l=>({f:l,men:j(l)}));for(let l of j(s)){const c=l===o,f=c?Xa:_s[ze(s)];if(l.hit=Math.max(0,l.hit-e),l.reload=Math.max(0,l.reload-e),l.kick=Math.max(0,l.kick-e*5),(l.cool-=e)>0||s.mg&&l===s.men[s.gunner]&&s.strength>=2&&!c||l.walk>.2||l.route.length&&!l.covering)continue;let h=1/0,u,p;for(let{f:v,men:x}of a)for(let M of x){if(M.hp<=0||c&&!hu(s.axis,l,M))continue;let E=P(l,M),b=E-(s.target==v.id?35:0);v.vehicle&&(s.mg||l!==j(s)[0]||E>Pi)||E<f.range&&b<h&&ft(l,M,this.blocks)&&(h=b,u=M,p=v)}if(!u||!p){c&&(s.burst=0),l.cool=.2;continue}l.kick=1,l.alert=3.5;let m=u;if(l.angle=Math.atan2(m.x-l.x,m.z-l.z),p.vehicle){const v=Md(p,l,Wa,29,this.random);this.shots.push({from:fh(l),to:B(m.x,m.z),kind:"rocket",muzzle:ea(l),age:0,hit:v}),v&&(s.xp+=2),l.cool=6;continue}let _=io(m,l,this.blocks),g=(this.supply?.teams[s.team].trained?1.12:1)*(.84-.021*P(l,m))*(1-.62*s.stress)*(1-_)*sd(m)*(1-.12*l.fatigue)*am(s)*(c?.69:1),d=this.random()<g;if(m.alert=3.5,p.stress=Math.min(1,p.stress+(c?.108:.062)*(1-_)),d&&(m.hp-=f.damage*(1-_*.52),m.hit=.18,s.xp++),this.shots.push({from:fh(l),muzzle:ea(l),chest:ea(m)-.1,to:B(m.x+(d?0:this.random()*2-1),m.z),age:0,hit:d}),c){s.burst++,l.cool=.15,s.burst>=4&&(s.burst=0,l.cool=f.delay*(1+s.stress)),--s.belt<=0&&(s.belt=f.mag,s.burst=0,l.reload=2.6,s.beltTime=l.cool=Ql);continue}l.cool=(f.delay+this.random()*.5)*(1+s.stress),--l.ammo<=0&&(l.reload=2.6,l.cool+=2.6,l.ammo=f.mag)}}if(dh(this),vm(this),xm(this),this.supply)return Am(this,e);if(this.annihilation){const s=this.side(0).length,o=this.side(1).length;(!s||!o)&&(this.winner=s?0:o?1:2);return}this.tutorial===2&&this.side(this.player).some(s=>j(s).some(o=>Math.hypot(o.x,o.z)<4.4))&&(this.tutorial=3);let i=[0,1].map(s=>this.side(s).flatMap(j).filter(o=>Math.hypot(o.x,o.z)<4.4).length);(!i[0]||!i[1])&&(this.zone=Math.max(-1,Math.min(1,this.zone+Math.sign(i[0]-i[1])*e*.17)));for(let s of[0,1])this.zone==(s?1:-1)&&(this.score[s]=Math.max(0,this.score[s]-e));const r=[0,1].map(s=>!this.side(s).length||this.score[s]<=0);(r[0]||r[1])&&(this.winner=r[0]&&r[1]?2:r[0]?1:0)}}function Sa(n,e,t){return t.find(i=>i.vehicle&&P(ce(i),e)<Qe(ze(i),i.vehicle.kind).range&&ft(ce(i),e,n.blocks))}function _u(n,e,t,i=[]){const r=[...i];for(const s of[-3,0,3])for(const o of[-3,0,3])r.push(B(e.x+s,e.z+o));return t.filter(s=>s.vehicle&&r.some(o=>P(ce(s),o)<Qe(ze(s),s.vehicle.kind).range&&ft(ce(s),o,n.blocks)))}function xu(n,e,t){const i=e.fordTask;if(!i||!n.supply)return;const r=i.index>=5?_u(n,n.supply.nodes[i.index],t,j(e))[0]:Sa(n,n.supply.nodes[i.index],t);if(r){const o=ce(r);i.last={...B(o.x,o.z),id:r.id,until:n.time+9};return}const s=i.last;s&&(s.until<=n.time||t.some(o=>o.id===s.id)||Ii(s,n.side(e.team),n.blocks))&&(i.last=void 0)}function ec(n){return n.hp<=0?0:n.kind==="house"&&n.hp<=130||n.kind==="wall"&&n.hp<=60?1:2}function Nm(n,e,t=108){for(const i of n.blocks){if(i.hp<=0)continue;const r=Math.hypot(Math.max(0,Math.abs(e.x-i.x)-i.w/2),Math.max(0,Math.abs(e.z-i.z)-i.d/2));if(r>3.3)continue;const s=ec(i);i.hp=Math.max(0,i.hp-t*(1-r/3.4)),s!==ec(i)&&n.revision++}!Kf(e.x,e.z,0,it(n.blocks))&&(!it(n.blocks).river||Math.abs(e.z)>3.6)&&!n.craters.some(i=>P(e,i)<1.45)&&(n.craters.push(B(e.x,e.z)),n.craters.length>96&&n.craters.shift())}function Mu(n,e,t){const i=Math.ceil(P(n,e)*6);for(let r=1;r<=i;r++){let s=r/i,o=B(n.x+s*(e.x-n.x),n.z+s*(e.z-n.z));if(t.some(a=>a.hp>0&&a.kind!=="fence"&&di(o,a,.06))||Le(o.x,o.z)>Le(n.x,n.z)*(1-s)+Le(e.x,e.z)*s+1.4)return o}return B(e.x,e.z)}function _d(n,e,t){const i=n.vehicle,r=n.men[0];if(!i||xs(ze(n),i.kind)||!r.hp||Math.max(Math.abs(e.x),Math.abs(e.z))>it(t).bound)return;const s=Mu(r,e,t),o=P(r,s);return{hit:s,distance:o,blocked:P(s,e)>.01,valid:o>=3&&o<=Qe(ze(n),i.kind).range}}function zm(n,e,t){const i=n.vehicle,r=n.men[0],s=_d(n,e,t);if(!i||!s?.valid)return!1;const{hit:o}=s;return n.marchContact=void 0,ir(n),i.facing=void 0,i.coverMove=void 0,i.aim=o,i.repair=i.reverse=!1,n.target=-1,r.route=[],!0}function Fm(n,e,t,i){const r=ce(e);let s,o=1/0;for(const a of n.blocks){if(a.kind!=="wall"||a.hp<=0||P(r,a)>8||P(a,i)>12)continue;const l=a.w>a.d?B(a.x,a.z+Math.sign(r.z-a.z)):B(a.x+Math.sign(r.x-a.x),a.z);if(!Et(l,n.blocks)||!ft(l,t,n.blocks)||P(l,t)>_s[ze(e)].range-1||io(l,t,n.blocks)<.35)continue;const c=P(r,l)+P(l,i)*.4;c<o&&(s=a,o=c)}return s}function _h(n,e,t,i){if(!n.level||!t.length||e.vehicle)return!1;const r=ce(e);let s,o=1/0;for(const c of t){const f=ce(c),h=P(r,f);if(h>(c.vehicle?8:15)||!j(e).some(p=>ft(p,f,n.blocks)))continue;const u=h+(c.vehicle?-5:j(c).length);u<o&&(o=u,s=c)}if(!s)return!1;const a=ce(s);if(n.time<e.holdUntil)return e.target=s.id,!0;if(n.time<e.nextHold||P(r,i)<3.4)return!1;const l=s.vehicle?void 0:Fm(n,e,a,i);if(l)xt(e,l,n.blocks);else{if(s.vehicle&&P(a,r)>7)return!1;for(const c of j(e))c.route=[];e.goal=r}return e.target=s.id,e.holdUntil=n.time+(l?6:3),e.nextHold=e.holdUntil+4,!0}function xd(n,e,t){const i=Mu(e.men[0],t,n.blocks);return n.side(e.team).some(r=>r!==e&&!r.vehicle&&j(r).some(s=>P(s,i)<3.4))}function tc(n,e,t,i){if(!n.level||e.vehicle||e.mg||e.house!=null)return!1;const r=ce(e),s=e.team?-1:1;if(P(r,i)>13||r.z*s<-2)return!1;const o=j(e),a=o[0],l=t.filter(_=>{if(!_.vehicle)return!1;const g=_.men[0],d=Qe(ze(_),_.vehicle.kind).range;return P(g,i)<d&&ft(g,i,n.blocks)||o.some(v=>P(v,g)<d&&ft(v,g,n.blocks))});if(!l.length)return!1;const c=l.filter(_=>Qe(ze(_),_.vehicle.kind).armor[As(_.men[0],a)]<Wa*(Bn.min+Bn.width)),f=c.find(_=>P(a,_.men[0])<=Pi&&ft(a,_.men[0],n.blocks));if(f&&a.cool<=.5){xn(e);for(const _ of o)_.route=[];return e.goal=r,e.target=f.id,!0}if(l.length===1&&c.length&&!f&&a.cool<=.5&&e.stress<.3&&P(a,c[0].men[0])<Pi+4&&P(i,c[0].men[0])<Pi-1)return!1;let h,u=-1/0;for(const _ of[Math.abs(i.x),Math.abs(i.x)+5,Math.abs(i.x)-5,Math.abs(i.x)-11,Math.abs(i.x)+9])for(const g of[14,18,22]){const d=B(Math.sign(i.x)*_,s*g);if(!Et(d,n.blocks,1.5))continue;const x=Math.min(...l.map(M=>{const E=M.men[0],b=P(E,d);return b+(ft(E,d,n.blocks)?b>Qe(ze(M),M.vehicle.kind).range?12:0:30)}))-P(d,r)*1.1;x>u&&(h=d,u=x)}if(!h)return!1;xt(e,h,n.blocks),e.regroupUntil=n.time+5;const p=i.x<0?2:4,m=n.supply?.nodes[e.team];return m?.owner===e.team&&!m.contested&&n.supply?.nodes[p].owner!==e.team&&o.length>=3&&e.fordTask?.index!==p&&(e.fordTask={index:p,until:n.time+22}),xu(n,e,t),!0}function ba(n,e,t,i,r="armor",s=n){const o=Ar(n,t,i,e,!1,s);return o.men=[{...o.men[0],x:t,z:i}],o.vehicle={kind:r,speed:0,turret:o.men[0].angle,reverse:!1,engine:!1,gun:!1,tracks:!1,recoil:0,repair:!1,blocked:0},o}function Rn(n){return Math.atan2(Math.sin(n),Math.cos(n))}function na(n,e,t){return n+Math.max(-t,Math.min(t,e-n))}function Om(n,e){const t=n.vehicle,i=n.men[0];return!t||i.hp<=0||P(i,e)<.75?!1:(n.marchContact=void 0,ir(n),t.coverMove=void 0,i.route=[],n.goal=B(i.x,i.z),n.target=-1,t.aim=void 0,t.reverse=t.repair=!1,t.facing=Math.atan2(e.x-i.x,e.z-i.z),!0)}function km(n,e,t,i){const r=n.vehicle,s=n.men[0],o=Qe(ze(n),r.kind);r.recoil=Math.max(0,r.recoil-i*1.6),s.hit=Math.max(0,s.hit-i),s.cool-=i,r.repair&&s.hit<=0&&Math.abs(r.speed)<.05&&(s.hp=Math.min(100,s.hp+i*4),s.hp>=100&&(r.tracks=r.engine=r.gun=r.repair=!1));const a=im(n,t,e,i),l=nr(e,r.kind),c=Ve(r.kind);let f=Zp(s,s.route,r.speed,l,c-.12,(g,d)=>t.some(v=>v!==n&&v.vehicle&&em(v.men[0],g,d)<c+Ve(v.vehicle.kind)+.16)),h=0;if(!f&&r.facing!=null&&!r.repair&&Math.abs(r.speed)<.05&&(s.angle=na(s.angle,s.angle+Rn(r.facing-s.angle),o.turn*i*(r.tracks?.42:1))),r.facing!=null&&Math.abs(Rn(r.facing-s.angle))<1e-6&&(r.facing=void 0),f&&!a){const g=Math.atan2(f.x-s.x,f.z-s.z)+(r.reverse?Math.PI:0),d=Rn(g-s.angle);s.angle=na(s.angle,s.angle+d,o.turn*i*(r.tracks?.42:1));const v=o.speed*(r.engine?.43:1)*(r.tracks?.52:1)*(r.reverse?.53:1);h=Jp(v,o.turn*(r.tracks?.42:1),d,P(s,f),Qp(s,s.route))*(r.reverse?-1:1)}ze(n)===2&&r.kind==="destroyer"&&(r.turret=s.angle+Math.max(-.14,Math.min(.14,Rn(r.turret-s.angle)))),r.speed=na(r.speed,h,i*(Math.abs(h)>Math.abs(r.speed)?2.2:6));const u=Math.sign(r.speed)*Math.min(Math.abs(r.speed*i),f?P(s,f):1/0),p=B(s.x+Math.sin(s.angle)*u,s.z+Math.cos(s.angle)*u),m=t.find(g=>g!==n&&g.vehicle&&P(g.men[0],p)<c+Ve(g.vehicle.kind)+.12&&P(g.men[0],p)<P(g.men[0],s));if(s.walk=0,!hs(s,p,l,c-.12)||m){if(r.speed=0,++r.blocked>=6&&!n.marchContact){const g=m?ws(e,[...e,{...B(m.men[0].x,m.men[0].z),w:2*(Ve(m.vehicle.kind)+.24),d:2*(Ve(m.vehicle.kind)+.24),kind:"hull",hp:1}]):e;m&&(r.recovery={...n.goal}),s.route=Ui(s,r.traffic?.phase==="back"?r.traffic.bay:n.goal,g,r.kind,c),r.blocked=0}return[]}r.blocked=0;const _=[];if(Math.abs(u)>1e-4)for(const g of e)g.hp>0&&nd(r.kind,g)&&di(p,g,c-.12)&&(g.hp=0,_.push(g));return Object.assign(s,p),s.walk=Math.abs(r.speed),s.phase+=u,_}function As(n,e){const t=Math.cos(Math.atan2(e.x-n.x,e.z-n.z)-n.angle);return t>.64?0:t<-.64?2:1}function Md(n,e,t,i,r){const s=n.men[0],o=n.vehicle,a=Qe(ze(n),o.kind).armor[As(s,e)];if(t*(Bn.min+r()*Bn.width)<a)return!1;s.hp=Math.max(0,s.hp-i),s.hit=.45,o.repair=!1;let l=r();return l<.14?o.engine=!0:l<.28?o.tracks=!0:l<.42&&(o.gun=!0),s.hp||(o.speed=0,s.route=[]),!0}const yd=n=>Math.max(.1,n/55);function Bm(n,e,t=!1){const i=e.walk*(t?-1:1),r=Math.sin(e.angle)*i,s=Math.cos(e.angle)*i;let o=e;for(let a=0;a<3;a++){const l=yd(P(n,o));o=B(e.x+r*l,e.z+s*l)}return o}function Hm(n,e,t){const i=e.vehicle,r=e.men[0],s=Qe(ze(e),i.kind);if(i.repair)return;const o=xs(ze(e),i.kind),a=ze(e)===2&&i.kind==="destroyer";let l,c,f=1/0,h;for(const g of n.side(1-e.team))for(const d of j(g)){if(o&&g.vehicle)continue;const v=P(r,d),x=v-(g.vehicle?18:0)-(g.id===e.target?40:0);v<s.range&&x<f&&ft(r,d,n.blocks)&&(f=x,h=d,l=d,c=g)}if(i.aim?h=i.aim:l&&!o&&l.walk>.1&&(h=Bm(r,l,(c?.vehicle?.speed??0)<0)),!h)return;const u=Math.atan2(h.x-r.x,h.z-r.z);a&&(!r.route.length&&(i.aim||e.target>=0)&&i.facing==null&&(i.facing=u),i.turret=r.angle+Math.max(-.14,Math.min(.14,Rn(i.turret-r.angle))));const p=Rn(u-i.turret);if(i.turret=na(i.turret,i.turret+p,s.slew*t*(i.gun?.36:1)),a&&(i.turret=r.angle+Math.max(-.14,Math.min(.14,Rn(i.turret-r.angle)))),Math.abs(a?Rn(u-i.turret):p)>.07||r.cool>0)return;if(o&&c&&l){const g=io(l,r,n.blocks),d=n.random()<(r.walk>.2?.24:.51)*(1-g)*sd(l);l.alert=3.5,c.stress=Math.min(1,c.stress+.14*(1-g)),d&&(l.hp-=s.damage,l.hit=.16),n.shots.push({from:B(r.x,r.z),to:B(l.x,l.z),muzzle:1.98,chest:ea(l)-.1,age:0,hit:d}),r.cool=s.delay*(i.gun?1.7:1);return}const m=(.012+r.walk*.012)*P(r,h);let _=B(h.x+m*(n.random()*2-1),h.z+m*(n.random()*2-1));if(!(!i.aim&&xd(n,e,_))){if(i.aim){if(r.walk>.1)return;_=i.aim,i.aim=void 0}_=Mu(r,_,n.blocks),i.recoil=.37,r.cool=s.delay*(i.gun?1.7:1),n.shells.push({from:B(r.x,r.z),to:_,age:0,kind:i.kind,duration:yd(P(r,_)),team:e.team,army:ze(e)}),n.shots.push({from:B(r.x,r.z),to:_,hit:!1,age:0,kind:"cannon"})}}function Vm(n,e){const{from:t,to:i,team:r}=e,s=e.kind==="barrage",o=td[e.kind??"armor"],a=Qe(e.army??n.armies[r],e.kind==="barrage"?void 0:e.kind);let l=!1;for(let f of n.squads)for(let h of j(f)){const u=P(h,i);f.vehicle?s&&u<ai.armorRadius?(h.hp=Math.max(0,h.hp-Math.round(ai.armorDamage*(1-u/ai.armorRadius))),h.hit=.45,f.vehicle.repair=!1,u<ai.trackRadius&&(f.vehicle.tracks=!0),h.hp||(h.route=[],f.vehicle.speed=0)):!s&&u<Ve(f.vehicle.kind)+.04&&(l=!Md(f,t,a.penetration,a.damage,n.random)):u<o.splash&&ft(i,h,n.blocks)&&(h.hp-=(1-u/o.splash)*o.damage,h.hit=.18,f.stress=Math.min(1,f.stress+.17))}const c=n.revision;Nm(n,i,o.blast),n.shots.push({breakage:n.revision!==c,from:i,to:t,kind:l?"bounce":"impact",age:0,hit:!l})}function Gm(n,e){const t=e.vehicle,i=e.men[0],r=e.team?-1:1,s=n.side(1-e.team).filter(l=>n.seen(l,e.team)),o=n.level>0&&i.hp<35&&n.side(e.team).length>1;if(Ma(n,e,s))return;const a=o?B(0,r*(it(n.blocks).hub+3)):B(0,r*(n.side(e.team).length===1||n.time>42?1:7));if(o&&P(i,a)<3){t.repair=!0,i.route=[];return}P(e.goal,a)>1.2&&(xt(e,a,n.blocks),t.reverse=o),e.target=s.find(l=>l.vehicle)?.id??-1}function Ar(n,e,t,i,r=!1,s=n){return{team:n,army:s,carrier:void 0,boarding:void 0,deadline:0,vehicle:void 0,id:i,goal:B(e,t),target:-1,marchContact:void 0,nextMarchFire:0,forceMarch:!1,stress:0,stance:0,house:void 0,inside:!1,entry:1,xp:0,morale:1,mg:r,axis:n?0:Math.PI,gunner:0,retrieval:void 0,setup:0,belt:24,beltTime:0,burst:0,strength:r?3:5,byRush:!1,bounding:!1,wave:0,leg:0,patrol:0,holdUntil:0,regroupUntil:0,fordAvoid:void 0,fordTask:void 0,nextHold:0,men:Array.from({length:r?3:5},(o,a)=>({x:e+(n?-1:1)*(a%3-1)*1.35,z:t+(n?-1:1)*(a>=3?1.32:0),hp:100,arrivedAt:-1,covering:!1,fireteam:a%2,port:void 0,alert:0,pose:0,fatigue:0,angle:n?0:Math.PI,phase:a*1.7,walk:0,route:[],detour:void 0,cool:a*.17,ammo:_s[s].mag,hit:0,reload:0,kick:0}))}}const j=n=>n.carrier!=null?[]:n.men.filter(e=>e.hp>0);function ce(n){let e=j(n);return e.length?e.reduce((t,i)=>B(t.x+i.x/e.length,t.z+i.z/e.length),B(0,0)):n.goal}function xt(n,e,t,i=!1,r=[]){if(n.carrier==null){if(n.marchContact=void 0,n.nextMarchFire=0,n.forceMarch=!1,e=B(e.x,e.z),n.mg){ei(n);const s=ce(n);P(s,e)>.25&&(n.axis=Math.atan2(e.x-s.x,e.z-s.z))}if(Ms(n,t,e),xn(n),n.bounding=i&&!n.vehicle&&j(n).length>1,n.boarding=void 0,n.goal=e,n.target=-1,n.vehicle){ir(n),n.vehicle.coverMove=void 0,n.vehicle.aim=void 0,n.vehicle.facing=void 0,n.vehicle.reverse=n.vehicle.repair=!1,n.men[0].route=Ui(n.men[0],e,t,n.vehicle.kind,Ve(n.vehicle.kind));return}for(const{m:s,dest:o}of yu(n,e,t,r))s.route=Nr(s,o,t)}}function yu(n,e,t,i=[]){const r=t.find(o=>o.hp>0&&o.kind=="wall"&&P(e,o)<3.8),s=ce(n);return j(n).map((o,a)=>{let l=B(e.x+(n.team?-1:1)*(a%3-1)*1.3,e.z+(n.team?-1:1)*Math.floor(a/3)*(n.stance===2?2.45:1.45));if(r){const c=a-(n.mg?1:2),f=r.w>r.d,h=(f?s.z-r.z:s.x-r.x)>0?1:-1;l=f?B(r.x+c,r.z+h):B(r.x+h,r.z+c);for(let u=0;u<6&&Ga(l,i);u++)l=f?B(l.x,l.z+h):B(l.x+h,l.z)}return l=Ur(l,t,i),i.push(l),{m:o,dest:l}})}function Wm(n,e,t){const i=[];for(const o of n)o.vehicle&&j(o).length&&i.push(...km(o,e,n,t));for(const o of n)o.bounding&&lm(o,t);const r=n.filter(o=>o.vehicle).map(o=>o.men[0]);let s=n.filter(o=>!o.vehicle).flatMap(j);for(let o of n)for(let a of j(o)){if(o.vehicle||(um(a,o,e,t),o.inside||a.covering))continue;if(a.route.length&&a.pose>1){a.walk=0;continue}for(const g of r)if(P(a,g)<1.72){let v=Math.atan2(a.x-g.x,a.z-g.z),x=B(a.x+Math.sin(v)*.24,a.z+Math.cos(v)*.24);Et(x,e,.22)&&Object.assign(a,x)}for(;a.route.length&&P(a,a.route[0])<(a.route.length>1?.34:.13);)a.route.shift();const l=a.route[0];if(l&&a.detour!==l&&r.some(g=>g.walk<.1&&P(g,l)<1.76)){const g=r.filter(x=>x.walk<.1).map(x=>({x:x.x,z:x.z,kind:"hull",hp:1,w:2.96,d:2.96})),d=a.route.at(-1),v=Nr(a,d,ws(e,[...e,...g]));v.length&&P(v.at(-1),d)<.01&&(a.route=v),a.detour=a.route[0]}const c=a.route[0];if(a.walk=0,!c)continue;const f=P(a,c);let h=(c.x-a.x)/f,u=(c.z-a.z)/f;for(let g of s)if(g!==a){let d=P(a,g);d<.82&&d>.001&&(h+=(a.x-g.x)*(.82-d)*1.7/d,u+=(a.z-g.z)*(.82-d)*1.7/d)}const p=(h*(c.x-a.x)+u*(c.z-a.z))/f;p<.48&&(h+=(.48-p)*(c.x-a.x)/f+(c.z-a.z)*.35/f,u+=(.48-p)*(c.z-a.z)/f-(c.x-a.x)*.35/f);let m=(2.85+.14*Math.cos(a.phase))*(1-.72*o.stress)*(1-.21*a.fatigue)*(o.bounding?1.19:o.stance?.78:1),_=B(a.x+h*m*t,a.z+u*m*t);if((!Et(_,e,.24)||P(_,c)>=f)&&(_=B(a.x+(c.x-a.x)/f*Math.min(m*t,f),a.z+(c.z-a.z)/f*Math.min(m*t,f))),!Et(_,e,.21)){a.route=Nr(a,a.route.at(-1)??o.goal,e);continue}a.walk=P(a,_)/t,a.phase+=a.walk*t*4.1,a.angle=Math.atan2(h,u),Object.assign(a,_)}return i}function Ea(n,e){const t=n.player?-1:1;return e==="infantry"?B(-t,15*t):B(4*t,14*t)}function Xm(n){const e=n.squads[n.player*2],t=n.squads[4+n.player],i=n.player?-1:1;e.men.forEach(r=>{r.z+=3*i}),e.men[0].hp=0,e.strength=4,e.goal=ce(e),t.men[0].hp=60,t.vehicle.engine=!0,n.recoveryCourse={step:0,infantry:e.id,armor:t.id,replacements:n.supply.teams[n.player].replaced,repairStarted:!1},n.tutorial=0,n.level=0}function Ro(n,e,t){return Ft(n.supply,n.player,n.player)&&e.carrier==null&&e.house==null&&!j(e).some(i=>i.route.length)&&Math.abs(e.vehicle?.speed??0)<.05&&P(ce(e),Ea(n,t))<(t==="infantry"?1.8:.8)}function qm(n){const e=n.recoveryCourse;if(!e||!n.supply||e.step===9)return;const t=n.squads[e.infantry],i=n.squads[e.armor],r=i.vehicle;if(!(!t.men.some(s=>s.hp>0)||!j(i).length)&&(r.repair&&(e.repairStarted=!0),e.step===1&&P(t.goal,Ea(n,"infantry"))<1&&(e.step=2),e.step===2&&(Ro(n,t,"infantry")?e.step=3:j(t).some(s=>s.route.length)||(e.step=1)),e.step===3&&(Ro(n,t,"infantry")?j(t).length===t.men.length&&n.supply.teams[n.player].replaced>e.replacements&&(e.step=4):e.step=1),e.step===5&&P(i.goal,Ea(n,"armor"))<1&&(e.step=6),e.step===6&&(Ro(n,i,"armor")?e.step=7:!i.men[0].route.length&&Math.abs(r.speed)<.05&&(e.step=5)),e.step===7||e.step===8)){if(!Ro(n,i,"armor")){e.step=5;return}if(e.repairStarted&&i.men[0].hp>=100&&!r.engine&&!r.tracks&&!r.gun){e.step=9,n.tutorial=2;return}e.step=r.repair?8:7}}function Ym(n,e,t=0){return e===4?"":n===2?e===1?"СССР: поддерживайте стрелков пулемётом и занимайте укрытия.":e===5?"СССР: СУ-85 бьёт с дистанции. Для наведения разворачивайте корпус.":"СССР: подвижный Т-34-76 обходит цель с фланга. Прикрывайте танк пехотой.":e===1?n?"Германия: стрелки бьют сильнее. Закрепляйтесь у укрытий.":"США: стрелки стреляют чаще. Поддерживайте наступление огнём.":e===5?n?"Германия: Тигр I сильнее защищён спереди. Сближайтесь с "+(t===2?"СУ-85":"M10")+" под прикрытием пехоты.":"США: M10 стреляет дальше Тигра I. Держите дистанцию и бейте в борт.":n?"Германия: у Pz IV сильнее лобовая броня. Прикрывайте борта пехотой.":"США: M4 быстрее движется и поворачивает. Обходите бронетехнику с фланга."}function $m(n){return n.breakthrough?5:n.tutorial>=0?4:n.annihilation?3:n.supply?2:n.mechanized?0:1}function jm(n){return n.recoveryCourse?"recovery":n.transportCourse?"transport":n.supplyCourse?"supply":n.armorCourse?"armor":"infantry"}function Sd(n,e,t,i,r){const s=i===4;s&&it(n).id!=="crossing"&&(n=cu("crossing"));const o=e===1?1:0,a=new vu(n,o,t,Math.random,i!==1&&(!s||r!=="infantry"),i===2||s&&(r==="supply"||r==="recovery"),i===5,[e===2?2:e===1?it(n).allies:0,1]);return a.annihilation=i===3,a.tutorial=s?0:-1,s&&(a.level=0,r==="armor"&&_m(a),r==="supply"&&bm(a),r==="transport"&&gm(a),r==="recovery"&&Xm(a)),a}const bd="rubezh.preferences.v1",Ed=()=>localStorage;function Km(n=Ed){const e={quality:1,muted:!1};try{const t=JSON.parse(n().getItem(bd)??"null");t&&typeof t=="object"&&!Array.isArray(t)&&(Number.isInteger(t.quality)&&t.quality>=0&&t.quality<=4&&(e.quality=t.quality===4?1:t.quality),typeof t.muted=="boolean"&&(e.muted=t.muted))}catch{}return e}function xh(n,e=Ed){try{e().setItem(bd,JSON.stringify({quality:n.quality,muted:n.muted}))}catch{}}function Zm(){const n=document.createElement("dialog");n.id="controlsGuide",n.setAttribute("aria-labelledby","guideTitle");const e=[["Камера и выбор","Касание карточки или бойца выбирает отряд. Повторное касание карточки переносит камеру. Ведите пальцем по земле, чтобы двигать камеру. Два пальца меняют масштаб и поворачивают карту."],["Движение и укрытия","Коснитесь земли для движения, стены для занятия укрытия, видимого врага для атаки. Удерживайте землю для предпросмотра позиций пехоты. Зелёный квадрат означает тяжёлое укрытие, жёлтый круг — лёгкое, белое кольцо — открытую позицию. Отпустите палец для приказа или добавьте второе касание для отмены."],["Группы отрядов","«Группа» включает добавление отрядов в выделение. Выберите состав и коснитесь номера от 1 до 3 для сохранения. В обычном режиме номер выбирает группу, повторное касание переносит камеру. Ctrl + 1–3 сохраняет состав, цифра выбирает группу."],["Бронетехника","«Корпус» задаёт направление лобовой брони. «По цели» открывает прицел с дальностью и препятствиями. Ведите его пальцем и отпустите для выстрела. «Назад» включает задний ход для следующего приказа. В состоянии «Уступает» машина пропускает союзника и продолжает исходный маршрут. Тема «Танк» в «Обучении» позволяет отработать команды по шагам. Для БТР «Посадка» отправляет отряд к машине, «Отмена» прерывает посадку, «Высадить» работает после остановки. Для практики выберите «Обучение → БТР»."],["Отмена и отход","«Стоп» закрывает прицел или отменяет выбор направления. В обычном режиме он останавливает выбранные отряды с учётом торможения техники. «Отход» отправляет их к своему берегу. Машину в разъезде можно остановить или перенаправить новым приказом."],["Снабжение и подкрепления","Штаб показывает ресурсы, доход, лимит армии и очередь производства. Заказ списывает ресурсы сразу, отряд появляется на базе после отсчёта. Связанные со своим складом переправы дают доход и снимают очки при перевесе по флагам. В сером отрезанном секторе нельзя пополняться. Выберите «Обучение → Снабжение», чтобы освоить заказ и захват моста. Тема «Восстановление» учит пополнению отрядов и ремонту техники у связанного склада."],["Разведка и сохранения","Знак «?» отмечает последнюю известную позицию врага до 9 игровых секунд. Он не отслеживает скрытое перемещение. Пауза открывает сохранения. Для знакомства с пехотой выберите «Обучение» перед новым боем."]];n.innerHTML='<header><h2 id="guideTitle">Управление</h2><form method="dialog"><button autofocus>Закрыть</button></form></header><dl>'+e.map(([t,i])=>"<dt>"+t+"</dt><dd>"+i+"</dd>").join("")+"</dl>",n.addEventListener("close",()=>n.remove(),{once:!0}),document.body.append(n),n.showModal()}const Mh=new WeakMap;function Jm(n,e){const t=Mh.get(n),i=n.clientWidth,r=e.length!==t?.ids.length||e.some((u,p)=>u!==t?.ids[p]),s=r?(t?e.find(u=>!t.ids.includes(u)):void 0)??e[0]:t?Number(t.target.id.slice(1)):e[0],o=n.querySelector("#s"+s);if(!o)return;const a=document.activeElement,l=a instanceof HTMLElement&&n.contains(a),c=l&&!e.includes(Number(a.id.slice(1)));if(!r&&t?.width===i&&t.target===o&&!c)return;(r||c)&&l&&o.focus({preventScroll:!0}),Mh.set(n,{ids:[...e],width:i,target:o});const f=o.getBoundingClientRect(),h=n.getBoundingClientRect();f.left<h.left?n.scrollLeft+=f.left-h.left:f.right>h.right&&(n.scrollLeft+=f.right-h.right)}function Qm(n,e,t,i=[]){const r=_o(n,i),s=n.filter(h=>!h.vehicle),o=n.filter(h=>h.vehicle),a=[...s,...o],l=a.length?ce(a[0]).z-e.z:0,c=Math.abs(l)>1?Math.sign(l):n[0]?.team?-1:1;let f=0;for(const[h,u]of a.entries()){if(!j(u).length)continue;const p=u.vehicle?(s.length?(s.length-1)*3+5:0)+(h-s.length)*4.5:h*3,m=e.z+c*p,_=B(e.x,Math.abs(m)<=it(t).bound?m:e.z-c*p);if(!u.vehicle){xt(u,_,t,u.byRush,r);continue}const g=Ve(u.vehicle.kind),d=nr(t,u.vehicle.kind),v=Math.max(2,g+.5),x=r.map(E=>({...E,clearance:(E.clearance??.95)+g})),M=Ur(_,d,x,g,ce(u));if(Et(M,d,g)&&!Ga(M,x))xt(u,M,t),r.push({...M,clearance:v});else{f++;const E=u.men[0];r.push({...B(E.x,E.z),clearance:v});const b=E.route.at(-1);b&&r.push({...b,clearance:v})}}return f}const Td=9;function Ta(n=[]){return new Map(n.map(e=>[e.id,{...e}]))}function e0(n,e,t,i,r){const s=new Set;for(const a of e){if(!a.men.length)continue;s.add(a.id);const l=ce(a),c=a.men.reduce((f,h)=>P(f,l)<=P(h,l)?f:h);n.set(a.id,{id:a.id,x:c.x,z:c.z,time:r,vehicle:!!a.vehicle,port:c.port&&{index:c.port.index,sign:c.port.sign}})}const o=[];for(const[a,l]of n)s.has(a)||(r<l.time||r-l.time>=Td||Ii(l,t,i)?n.delete(a):o.push(l));return o}const qi=document.createElementNS("http://www.w3.org/2000/svg","svg");qi.id="sight";qi.innerHTML='<path class="reach"/><path class="minimum"/><path class="front"/><path class="bearing"/><path class="ray"/><path class="blocked"/><path class="reticle"/>';const Us=(n,e,t)=>B(n.x+e*Math.sin(t),n.z+e*Math.cos(t)),Gn=n=>n.x.toFixed(1)+" "+n.z.toFixed(1);function ar(n,e){const t=qi.children[n];t.getAttribute("d")!==e&&t.setAttribute("d",e)}function t0(n,e,t,i,r){if(!n?.vehicle){qi.style.display="none";return}qi.parentNode||document.getElementById("hud").prepend(qi),qi.style.display="block";const s=n.men[0],o=n.vehicle,a=Qe(ze(n),o.kind).range,l=g=>r(g,.22),c=l(s),f=(g,d=0,v=Math.PI,x=96)=>{let M="",E=!1;for(let b=0;b<=x;b++){const A=Us(s,g,d+v*(2*b/x-1)),T=l(A);if(!Number.isFinite(T.x+T.z)||Math.abs(T.z)>innerHeight*4||Math.abs(T.x)>innerWidth*4||Math.max(Math.abs(A.x),Math.abs(A.z))>it(i).bound){E=!1;continue}M+=(E?"L":"M")+Gn(T),E=!0}return M};ar(0,e?f(a):""),ar(1,e?f(3,0,Math.PI,36):"");const h=Us(s,4,s.angle);ar(2,f(3.35,s.angle,Math.acos(.64),24)+"M"+Gn(l(Us(s,3.35,s.angle-.18)))+"L"+Gn(l(h))+"L"+Gn(l(Us(s,3.35,s.angle+.18)))),ar(3,e?"M"+Gn(c)+"L"+Gn(l(Us(s,6,o.turret))):"");const u=t&&e?_d(n,t,i):void 0,p=!!t&&(e?!u?.valid:P(s,t)<.75);qi.dataset.state=p?"invalid":u?.blocked?"blocked":"clear";const m=t&&l(u?.hit??t);return ar(4,m?"M"+Gn(c)+"L"+Gn(m):""),ar(5,u?.blocked&&m&&t?"M"+Gn(m)+"L"+Gn(l(t)):""),ar(6,m?"M"+Gn(m)+"m-11 0a11 11 0 1 0 22 0a11 11 0 1 0 -22 0m-6 0h10m14 0h10m-17 -17v10m0 14v10":""),t?e?u?(p?u.distance<3?"Слишком близко":"Вне дальности":u.blocked?"Преграда":"До цели")+" · "+u.distance.toFixed(1)+" м":"За границей карты":p?"Слишком близко":"Отпустите для разворота":void 0}function nc(n){return Array.from({length:3},(e,t)=>Array.isArray(n?.[t])?[...n[t]]:[])}function wd(n,e){const t=new Set;for(const i of e){if(!Number.isSafeInteger(i))continue;const r=n.squads[i];if(!r||r.team!==n.player||!r.men.some(o=>o.hp>0))continue;const s=n.squads[r.carrier??i];s?.team===n.player&&j(s).length&&t.add(s.id)}return[...t]}function n0(n){if(n.winner<0)return"";const e=n.supply?.teams[1-n.player].opening,t=e==="flank"?"Обход через брод":e==="screen"?"Прикрытие у стены":"Бросок к мосту",i=(o,a)=>"<tr><th>"+o+"</th>"+a.map(l=>"<td>"+l+"</td>").join("")+"</tr>",r=[0,1].map(o=>(n.supply?.teams[o].replaced??0)+n.squads.filter(a=>a.team===o&&!a.vehicle).reduce((a,l)=>a+l.men.filter(c=>c.hp<=0).length,0)),s=[0,1].map(o=>n.squads.filter(a=>a.team===o&&!a.vehicle).reduce((a,l)=>a+l.men.filter(c=>c.hp>0).length,0));return'<section id="debrief"><table><thead><tr><th>Итоги боя</th><td>'+va[n.armies[0]]+"</td><td>"+(n.armies[1]===1?"ГЕР":va[n.armies[1]])+"</td></tr></thead><tbody>"+(n.annihilation?"":i("Очки",n.score.map(Math.ceil)))+(n.supply?i("Захваты",n.supply.teams.map(o=>o.captured)):"")+i("Потери пехоты",r)+i("Бойцов осталось",s)+(n.squads.some(o=>o.vehicle)?i("Потери техники",[0,1].map(o=>n.squads.filter(a=>a.team===o&&a.vehicle&&a.men[0].hp<=0).length)):"")+"</tbody></table>"+(e?"<small>Первый приказ ИИ · "+t+"</small>":"")+"</section>"}function i0(n,e,t,i){return Math.min(Math.min(i,1.6)*[.58,.85,1,1.25][n],Math.sqrt([38e4,85e4,16e5,26e5][n]/(e*t)))}const yh=new WeakMap;function zn(n,e){yh.get(n)!==e&&(yh.set(n,e),n.innerHTML=e)}const Su="180",r0=0,Sh=1,s0=2,o0=0,qa=1,a0=2,Si=3,er=0,Mn=1,li=2,Zi=0,ds=1,bh=2,Eh=3,Th=4,l0=5,_r=100,c0=101,u0=102,h0=103,f0=104,d0=200,p0=201,m0=202,g0=203,ic=204,rc=205,v0=206,_0=207,x0=208,M0=209,y0=210,S0=211,b0=212,E0=213,T0=214,sc=0,oc=1,ac=2,ys=3,lc=4,cc=5,uc=6,hc=7,bu=0,w0=1,A0=2,Ji=0,R0=1,C0=2,P0=3,I0=4,D0=5,L0=6,U0=7,Ad=300,Ss=301,bs=302,fc=303,dc=304,Ya=306,pc=1e3,Rr=1001,mc=1002,In=1003,N0=1004,Co=1005,Zn=1006,fl=1007,Cr=1008,fi=1009,Rd=1010,Cd=1011,ro=1012,Eu=1013,zr=1014,ci=1015,xo=1016,Tu=1017,wu=1018,so=1020,Pd=35902,Id=35899,Dd=1021,Ld=1022,Jn=1023,oo=1026,ao=1027,$a=1028,Au=1029,Ud=1030,Ru=1031,Cu=1033,ia=33776,ra=33777,sa=33778,oa=33779,gc=35840,vc=35841,_c=35842,xc=35843,Mc=36196,yc=37492,Sc=37496,bc=37808,Ec=37809,Tc=37810,wc=37811,Ac=37812,Rc=37813,Cc=37814,Pc=37815,Ic=37816,Dc=37817,Lc=37818,Uc=37819,Nc=37820,zc=37821,Fc=36492,Oc=36494,kc=36495,Bc=36283,Hc=36284,Vc=36285,Gc=36286,z0=3200,F0=3201,Pu=0,O0=1,Yi="",_n="srgb",Es="srgb-linear",wa="linear",St="srgb",Hr=7680,wh=519,k0=512,B0=513,H0=514,Nd=515,V0=516,G0=517,W0=518,X0=519,Ah=35044,q0=35048,Rh="300 es",ui=2e3,Aa=2001;class Rs{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Ch=1234567;const Qs=Math.PI/180,lo=180/Math.PI;function Cs(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(sn[n&255]+sn[n>>8&255]+sn[n>>16&255]+sn[n>>24&255]+"-"+sn[e&255]+sn[e>>8&255]+"-"+sn[e>>16&15|64]+sn[e>>24&255]+"-"+sn[t&63|128]+sn[t>>8&255]+"-"+sn[t>>16&255]+sn[t>>24&255]+sn[i&255]+sn[i>>8&255]+sn[i>>16&255]+sn[i>>24&255]).toLowerCase()}function nt(n,e,t){return Math.max(e,Math.min(t,n))}function Iu(n,e){return(n%e+e)%e}function Y0(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function $0(n,e,t){return n!==e?(t-n)/(e-n):0}function eo(n,e,t){return(1-t)*n+t*e}function j0(n,e,t,i){return eo(n,e,1-Math.exp(-t*i))}function K0(n,e=1){return e-Math.abs(Iu(n,e*2)-e)}function Z0(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function J0(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Q0(n,e){return n+Math.floor(Math.random()*(e-n+1))}function eg(n,e){return n+Math.random()*(e-n)}function tg(n){return n*(.5-Math.random())}function ng(n){n!==void 0&&(Ch=n);let e=Ch+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function ig(n){return n*Qs}function rg(n){return n*lo}function sg(n){return(n&n-1)===0&&n!==0}function og(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function ag(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function lg(n,e,t,i,r){const s=Math.cos,o=Math.sin,a=s(t/2),l=o(t/2),c=s((e+i)/2),f=o((e+i)/2),h=s((e-i)/2),u=o((e-i)/2),p=s((i-e)/2),m=o((i-e)/2);switch(r){case"XYX":n.set(a*f,l*h,l*u,a*c);break;case"YZY":n.set(l*u,a*f,l*h,a*c);break;case"ZXZ":n.set(l*h,l*u,a*f,a*c);break;case"XZX":n.set(a*f,l*m,l*p,a*c);break;case"YXY":n.set(l*p,a*f,l*m,a*c);break;case"ZYZ":n.set(l*m,l*p,a*f,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function rs(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function fn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const cg={DEG2RAD:Qs,RAD2DEG:lo,generateUUID:Cs,clamp:nt,euclideanModulo:Iu,mapLinear:Y0,inverseLerp:$0,lerp:eo,damp:j0,pingpong:K0,smoothstep:Z0,smootherstep:J0,randInt:Q0,randFloat:eg,randFloatSpread:tg,seededRandom:ng,degToRad:ig,radToDeg:rg,isPowerOfTwo:sg,ceilPowerOfTwo:og,floorPowerOfTwo:ag,setQuaternionFromProperEuler:lg,normalize:fn,denormalize:rs};class et{constructor(e=0,t=0){et.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(nt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(nt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Mo{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let l=i[r+0],c=i[r+1],f=i[r+2],h=i[r+3];const u=s[o+0],p=s[o+1],m=s[o+2],_=s[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=f,e[t+3]=h;return}if(a===1){e[t+0]=u,e[t+1]=p,e[t+2]=m,e[t+3]=_;return}if(h!==_||l!==u||c!==p||f!==m){let g=1-a;const d=l*u+c*p+f*m+h*_,v=d>=0?1:-1,x=1-d*d;if(x>Number.EPSILON){const E=Math.sqrt(x),b=Math.atan2(E,d*v);g=Math.sin(g*b)/E,a=Math.sin(a*b)/E}const M=a*v;if(l=l*g+u*M,c=c*g+p*M,f=f*g+m*M,h=h*g+_*M,g===1-a){const E=1/Math.sqrt(l*l+c*c+f*f+h*h);l*=E,c*=E,f*=E,h*=E}}e[t]=l,e[t+1]=c,e[t+2]=f,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,r,s,o){const a=i[r],l=i[r+1],c=i[r+2],f=i[r+3],h=s[o],u=s[o+1],p=s[o+2],m=s[o+3];return e[t]=a*m+f*h+l*p-c*u,e[t+1]=l*m+f*u+c*h-a*p,e[t+2]=c*m+f*p+a*u-l*h,e[t+3]=f*m-a*h-l*u-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),f=a(r/2),h=a(s/2),u=l(i/2),p=l(r/2),m=l(s/2);switch(o){case"XYZ":this._x=u*f*h+c*p*m,this._y=c*p*h-u*f*m,this._z=c*f*m+u*p*h,this._w=c*f*h-u*p*m;break;case"YXZ":this._x=u*f*h+c*p*m,this._y=c*p*h-u*f*m,this._z=c*f*m-u*p*h,this._w=c*f*h+u*p*m;break;case"ZXY":this._x=u*f*h-c*p*m,this._y=c*p*h+u*f*m,this._z=c*f*m+u*p*h,this._w=c*f*h-u*p*m;break;case"ZYX":this._x=u*f*h-c*p*m,this._y=c*p*h+u*f*m,this._z=c*f*m-u*p*h,this._w=c*f*h+u*p*m;break;case"YZX":this._x=u*f*h+c*p*m,this._y=c*p*h+u*f*m,this._z=c*f*m-u*p*h,this._w=c*f*h-u*p*m;break;case"XZY":this._x=u*f*h-c*p*m,this._y=c*p*h-u*f*m,this._z=c*f*m+u*p*h,this._w=c*f*h+u*p*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],f=t[6],h=t[10],u=i+a+h;if(u>0){const p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(f-l)*p,this._y=(s-c)*p,this._z=(o-r)*p}else if(i>a&&i>h){const p=2*Math.sqrt(1+i-a-h);this._w=(f-l)/p,this._x=.25*p,this._y=(r+o)/p,this._z=(s+c)/p}else if(a>h){const p=2*Math.sqrt(1+a-i-h);this._w=(s-c)/p,this._x=(r+o)/p,this._y=.25*p,this._z=(l+f)/p}else{const p=2*Math.sqrt(1+h-i-a);this._w=(o-r)/p,this._x=(s+c)/p,this._y=(l+f)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(nt(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,f=t._w;return this._x=i*f+o*a+r*c-s*l,this._y=r*f+o*l+s*a-i*c,this._z=s*f+o*c+i*l-r*a,this._w=o*f-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,r=this._y,s=this._z,o=this._w;let a=o*e._w+i*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;const l=1-a*a;if(l<=Number.EPSILON){const p=1-t;return this._w=p*o+t*this._w,this._x=p*i+t*this._x,this._y=p*r+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}const c=Math.sqrt(l),f=Math.atan2(c,a),h=Math.sin((1-t)*f)/c,u=Math.sin(t*f)/c;return this._w=o*h+this._w*u,this._x=i*h+this._x*u,this._y=r*h+this._y*u,this._z=s*h+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class F{constructor(e=0,t=0,i=0){F.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ph.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ph.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*i),f=2*(a*t-s*r),h=2*(s*i-o*t);return this.x=t+l*c+o*h-a*f,this.y=i+l*f+a*c-s*h,this.z=r+l*h+s*f-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(nt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return dl.copy(this).projectOnVector(e),this.sub(dl)}reflect(e){return this.sub(dl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(nt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const dl=new F,Ph=new Mo;class $e{constructor(e,t,i,r,s,o,a,l,c){$e.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c)}set(e,t,i,r,s,o,a,l,c){const f=this.elements;return f[0]=e,f[1]=r,f[2]=a,f[3]=t,f[4]=s,f[5]=l,f[6]=i,f[7]=o,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],f=i[4],h=i[7],u=i[2],p=i[5],m=i[8],_=r[0],g=r[3],d=r[6],v=r[1],x=r[4],M=r[7],E=r[2],b=r[5],A=r[8];return s[0]=o*_+a*v+l*E,s[3]=o*g+a*x+l*b,s[6]=o*d+a*M+l*A,s[1]=c*_+f*v+h*E,s[4]=c*g+f*x+h*b,s[7]=c*d+f*M+h*A,s[2]=u*_+p*v+m*E,s[5]=u*g+p*x+m*b,s[8]=u*d+p*M+m*A,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],f=e[8];return t*o*f-t*a*c-i*s*f+i*a*l+r*s*c-r*o*l}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],f=e[8],h=f*o-a*c,u=a*l-f*s,p=c*s-o*l,m=t*h+i*u+r*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/m;return e[0]=h*_,e[1]=(r*c-f*i)*_,e[2]=(a*i-r*o)*_,e[3]=u*_,e[4]=(f*t-r*l)*_,e[5]=(r*s-a*t)*_,e[6]=p*_,e[7]=(i*l-c*t)*_,e[8]=(o*t-i*s)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(pl.makeScale(e,t)),this}rotate(e){return this.premultiply(pl.makeRotation(-e)),this}translate(e,t){return this.premultiply(pl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const pl=new $e;function zd(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Ra(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function ug(){const n=Ra("canvas");return n.style.display="block",n}const Ih={};function co(n){n in Ih||(Ih[n]=!0,console.warn(n))}function hg(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}const Dh=new $e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Lh=new $e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function fg(){const n={enabled:!0,workingColorSpace:Es,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===St&&(r.r=Di(r.r),r.g=Di(r.g),r.b=Di(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===St&&(r.r=ps(r.r),r.g=ps(r.g),r.b=ps(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Yi?wa:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return co("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return co("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Es]:{primaries:e,whitePoint:i,transfer:wa,toXYZ:Dh,fromXYZ:Lh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:_n},outputColorSpaceConfig:{drawingBufferColorSpace:_n}},[_n]:{primaries:e,whitePoint:i,transfer:St,toXYZ:Dh,fromXYZ:Lh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:_n}}}),n}const ht=fg();function Di(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ps(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Vr;class dg{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Vr===void 0&&(Vr=Ra("canvas")),Vr.width=e.width,Vr.height=e.height;const r=Vr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Vr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Ra("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Di(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Di(t[i]/255)*255):t[i]=Di(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let pg=0;class Du{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:pg++}),this.uuid=Cs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(ml(r[o].image)):s.push(ml(r[o]))}else s=ml(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function ml(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?dg.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let mg=0;const gl=new F;class cn extends Rs{constructor(e=cn.DEFAULT_IMAGE,t=cn.DEFAULT_MAPPING,i=Rr,r=Rr,s=Zn,o=Cr,a=Jn,l=fi,c=cn.DEFAULT_ANISOTROPY,f=Yi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:mg++}),this.uuid=Cs(),this.name="",this.source=new Du(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new et(0,0),this.repeat=new et(1,1),this.center=new et(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $e,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(gl).x}get height(){return this.source.getSize(gl).y}get depth(){return this.source.getSize(gl).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ad)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case pc:e.x=e.x-Math.floor(e.x);break;case Rr:e.x=e.x<0?0:1;break;case mc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case pc:e.y=e.y-Math.floor(e.y);break;case Rr:e.y=e.y<0?0:1;break;case mc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}cn.DEFAULT_IMAGE=null;cn.DEFAULT_MAPPING=Ad;cn.DEFAULT_ANISOTROPY=1;class Ot{constructor(e=0,t=0,i=0,r=1){Ot.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const l=e.elements,c=l[0],f=l[4],h=l[8],u=l[1],p=l[5],m=l[9],_=l[2],g=l[6],d=l[10];if(Math.abs(f-u)<.01&&Math.abs(h-_)<.01&&Math.abs(m-g)<.01){if(Math.abs(f+u)<.1&&Math.abs(h+_)<.1&&Math.abs(m+g)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const x=(c+1)/2,M=(p+1)/2,E=(d+1)/2,b=(f+u)/4,A=(h+_)/4,T=(m+g)/4;return x>M&&x>E?x<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(x),r=b/i,s=A/i):M>E?M<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(M),i=b/r,s=T/r):E<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(E),i=A/s,r=T/s),this.set(i,r,s,t),this}let v=Math.sqrt((g-m)*(g-m)+(h-_)*(h-_)+(u-f)*(u-f));return Math.abs(v)<.001&&(v=1),this.x=(g-m)/v,this.y=(h-_)/v,this.z=(u-f)/v,this.w=Math.acos((c+p+d-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this.w=nt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this.w=nt(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(nt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class gg extends Rs{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Zn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Ot(0,0,e,t),this.scissorTest=!1,this.viewport=new Ot(0,0,e,t);const r={width:e,height:t,depth:i.depth},s=new cn(r);this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){const t={minFilter:Zn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new Du(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class tr extends gg{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Fd extends cn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=In,this.minFilter=In,this.wrapR=Rr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class vg extends cn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=In,this.minFilter=In,this.wrapR=Rr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class un{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Wn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Wn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Wn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Wn):Wn.fromBufferAttribute(s,o),Wn.applyMatrix4(e.matrixWorld),this.expandByPoint(Wn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Po.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Po.copy(i.boundingBox)),Po.applyMatrix4(e.matrixWorld),this.union(Po)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Wn),Wn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ns),Io.subVectors(this.max,Ns),Gr.subVectors(e.a,Ns),Wr.subVectors(e.b,Ns),Xr.subVectors(e.c,Ns),Fi.subVectors(Wr,Gr),Oi.subVectors(Xr,Wr),lr.subVectors(Gr,Xr);let t=[0,-Fi.z,Fi.y,0,-Oi.z,Oi.y,0,-lr.z,lr.y,Fi.z,0,-Fi.x,Oi.z,0,-Oi.x,lr.z,0,-lr.x,-Fi.y,Fi.x,0,-Oi.y,Oi.x,0,-lr.y,lr.x,0];return!vl(t,Gr,Wr,Xr,Io)||(t=[1,0,0,0,1,0,0,0,1],!vl(t,Gr,Wr,Xr,Io))?!1:(Do.crossVectors(Fi,Oi),t=[Do.x,Do.y,Do.z],vl(t,Gr,Wr,Xr,Io))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Wn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Wn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(vi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),vi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),vi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),vi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),vi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),vi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),vi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),vi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(vi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const vi=[new F,new F,new F,new F,new F,new F,new F,new F],Wn=new F,Po=new un,Gr=new F,Wr=new F,Xr=new F,Fi=new F,Oi=new F,lr=new F,Ns=new F,Io=new F,Do=new F,cr=new F;function vl(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){cr.fromArray(n,s);const a=r.x*Math.abs(cr.x)+r.y*Math.abs(cr.y)+r.z*Math.abs(cr.z),l=e.dot(cr),c=t.dot(cr),f=i.dot(cr);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>a)return!1}return!0}const _g=new un,zs=new F,_l=new F;class zi{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):_g.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;zs.subVectors(e,this.center);const t=zs.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(zs,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(_l.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(zs.copy(e.center).add(_l)),this.expandByPoint(zs.copy(e.center).sub(_l))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const _i=new F,xl=new F,Lo=new F,ki=new F,Ml=new F,Uo=new F,yl=new F;class Lu{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,_i)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=_i.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(_i.copy(this.origin).addScaledVector(this.direction,t),_i.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){xl.copy(e).add(t).multiplyScalar(.5),Lo.copy(t).sub(e).normalize(),ki.copy(this.origin).sub(xl);const s=e.distanceTo(t)*.5,o=-this.direction.dot(Lo),a=ki.dot(this.direction),l=-ki.dot(Lo),c=ki.lengthSq(),f=Math.abs(1-o*o);let h,u,p,m;if(f>0)if(h=o*l-a,u=o*a-l,m=s*f,h>=0)if(u>=-m)if(u<=m){const _=1/f;h*=_,u*=_,p=h*(h+o*u+2*a)+u*(o*h+u+2*l)+c}else u=s,h=Math.max(0,-(o*u+a)),p=-h*h+u*(u+2*l)+c;else u=-s,h=Math.max(0,-(o*u+a)),p=-h*h+u*(u+2*l)+c;else u<=-m?(h=Math.max(0,-(-o*s+a)),u=h>0?-s:Math.min(Math.max(-s,-l),s),p=-h*h+u*(u+2*l)+c):u<=m?(h=0,u=Math.min(Math.max(-s,-l),s),p=u*(u+2*l)+c):(h=Math.max(0,-(o*s+a)),u=h>0?s:Math.min(Math.max(-s,-l),s),p=-h*h+u*(u+2*l)+c);else u=o>0?-s:s,h=Math.max(0,-(o*u+a)),p=-h*h+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(xl).addScaledVector(Lo,u),p}intersectSphere(e,t){_i.subVectors(e.center,this.origin);const i=_i.dot(this.direction),r=_i.dot(_i)-i*i,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,l;const c=1/this.direction.x,f=1/this.direction.y,h=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,r=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,r=(e.min.x-u.x)*c),f>=0?(s=(e.min.y-u.y)*f,o=(e.max.y-u.y)*f):(s=(e.max.y-u.y)*f,o=(e.min.y-u.y)*f),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),h>=0?(a=(e.min.z-u.z)*h,l=(e.max.z-u.z)*h):(a=(e.max.z-u.z)*h,l=(e.min.z-u.z)*h),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,_i)!==null}intersectTriangle(e,t,i,r,s){Ml.subVectors(t,e),Uo.subVectors(i,e),yl.crossVectors(Ml,Uo);let o=this.direction.dot(yl),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ki.subVectors(this.origin,e);const l=a*this.direction.dot(Uo.crossVectors(ki,Uo));if(l<0)return null;const c=a*this.direction.dot(Ml.cross(ki));if(c<0||l+c>o)return null;const f=-a*ki.dot(yl);return f<0?null:this.at(f/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Mt{constructor(e,t,i,r,s,o,a,l,c,f,h,u,p,m,_,g){Mt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c,f,h,u,p,m,_,g)}set(e,t,i,r,s,o,a,l,c,f,h,u,p,m,_,g){const d=this.elements;return d[0]=e,d[4]=t,d[8]=i,d[12]=r,d[1]=s,d[5]=o,d[9]=a,d[13]=l,d[2]=c,d[6]=f,d[10]=h,d[14]=u,d[3]=p,d[7]=m,d[11]=_,d[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Mt().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,r=1/qr.setFromMatrixColumn(e,0).length(),s=1/qr.setFromMatrixColumn(e,1).length(),o=1/qr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),f=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){const u=o*f,p=o*h,m=a*f,_=a*h;t[0]=l*f,t[4]=-l*h,t[8]=c,t[1]=p+m*c,t[5]=u-_*c,t[9]=-a*l,t[2]=_-u*c,t[6]=m+p*c,t[10]=o*l}else if(e.order==="YXZ"){const u=l*f,p=l*h,m=c*f,_=c*h;t[0]=u+_*a,t[4]=m*a-p,t[8]=o*c,t[1]=o*h,t[5]=o*f,t[9]=-a,t[2]=p*a-m,t[6]=_+u*a,t[10]=o*l}else if(e.order==="ZXY"){const u=l*f,p=l*h,m=c*f,_=c*h;t[0]=u-_*a,t[4]=-o*h,t[8]=m+p*a,t[1]=p+m*a,t[5]=o*f,t[9]=_-u*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const u=o*f,p=o*h,m=a*f,_=a*h;t[0]=l*f,t[4]=m*c-p,t[8]=u*c+_,t[1]=l*h,t[5]=_*c+u,t[9]=p*c-m,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const u=o*l,p=o*c,m=a*l,_=a*c;t[0]=l*f,t[4]=_-u*h,t[8]=m*h+p,t[1]=h,t[5]=o*f,t[9]=-a*f,t[2]=-c*f,t[6]=p*h+m,t[10]=u-_*h}else if(e.order==="XZY"){const u=o*l,p=o*c,m=a*l,_=a*c;t[0]=l*f,t[4]=-h,t[8]=c*f,t[1]=u*h+_,t[5]=o*f,t[9]=p*h-m,t[2]=m*h-p,t[6]=a*f,t[10]=_*h+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(xg,e,Mg)}lookAt(e,t,i){const r=this.elements;return En.subVectors(e,t),En.lengthSq()===0&&(En.z=1),En.normalize(),Bi.crossVectors(i,En),Bi.lengthSq()===0&&(Math.abs(i.z)===1?En.x+=1e-4:En.z+=1e-4,En.normalize(),Bi.crossVectors(i,En)),Bi.normalize(),No.crossVectors(En,Bi),r[0]=Bi.x,r[4]=No.x,r[8]=En.x,r[1]=Bi.y,r[5]=No.y,r[9]=En.y,r[2]=Bi.z,r[6]=No.z,r[10]=En.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],f=i[1],h=i[5],u=i[9],p=i[13],m=i[2],_=i[6],g=i[10],d=i[14],v=i[3],x=i[7],M=i[11],E=i[15],b=r[0],A=r[4],T=r[8],y=r[12],S=r[1],C=r[5],L=r[9],O=r[13],H=r[2],X=r[6],$=r[10],J=r[14],W=r[3],re=r[7],ue=r[11],ye=r[15];return s[0]=o*b+a*S+l*H+c*W,s[4]=o*A+a*C+l*X+c*re,s[8]=o*T+a*L+l*$+c*ue,s[12]=o*y+a*O+l*J+c*ye,s[1]=f*b+h*S+u*H+p*W,s[5]=f*A+h*C+u*X+p*re,s[9]=f*T+h*L+u*$+p*ue,s[13]=f*y+h*O+u*J+p*ye,s[2]=m*b+_*S+g*H+d*W,s[6]=m*A+_*C+g*X+d*re,s[10]=m*T+_*L+g*$+d*ue,s[14]=m*y+_*O+g*J+d*ye,s[3]=v*b+x*S+M*H+E*W,s[7]=v*A+x*C+M*X+E*re,s[11]=v*T+x*L+M*$+E*ue,s[15]=v*y+x*O+M*J+E*ye,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],f=e[2],h=e[6],u=e[10],p=e[14],m=e[3],_=e[7],g=e[11],d=e[15];return m*(+s*l*h-r*c*h-s*a*u+i*c*u+r*a*p-i*l*p)+_*(+t*l*p-t*c*u+s*o*u-r*o*p+r*c*f-s*l*f)+g*(+t*c*h-t*a*p-s*o*h+i*o*p+s*a*f-i*c*f)+d*(-r*a*f-t*l*h+t*a*u+r*o*h-i*o*u+i*l*f)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],f=e[8],h=e[9],u=e[10],p=e[11],m=e[12],_=e[13],g=e[14],d=e[15],v=h*g*c-_*u*c+_*l*p-a*g*p-h*l*d+a*u*d,x=m*u*c-f*g*c-m*l*p+o*g*p+f*l*d-o*u*d,M=f*_*c-m*h*c+m*a*p-o*_*p-f*a*d+o*h*d,E=m*h*l-f*_*l-m*a*u+o*_*u+f*a*g-o*h*g,b=t*v+i*x+r*M+s*E;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/b;return e[0]=v*A,e[1]=(_*u*s-h*g*s-_*r*p+i*g*p+h*r*d-i*u*d)*A,e[2]=(a*g*s-_*l*s+_*r*c-i*g*c-a*r*d+i*l*d)*A,e[3]=(h*l*s-a*u*s-h*r*c+i*u*c+a*r*p-i*l*p)*A,e[4]=x*A,e[5]=(f*g*s-m*u*s+m*r*p-t*g*p-f*r*d+t*u*d)*A,e[6]=(m*l*s-o*g*s-m*r*c+t*g*c+o*r*d-t*l*d)*A,e[7]=(o*u*s-f*l*s+f*r*c-t*u*c-o*r*p+t*l*p)*A,e[8]=M*A,e[9]=(m*h*s-f*_*s-m*i*p+t*_*p+f*i*d-t*h*d)*A,e[10]=(o*_*s-m*a*s+m*i*c-t*_*c-o*i*d+t*a*d)*A,e[11]=(f*a*s-o*h*s-f*i*c+t*h*c+o*i*p-t*a*p)*A,e[12]=E*A,e[13]=(f*_*r-m*h*r+m*i*u-t*_*u-f*i*g+t*h*g)*A,e[14]=(m*a*r-o*_*r-m*i*l+t*_*l+o*i*g-t*a*g)*A,e[15]=(o*h*r-f*a*r+f*i*l-t*h*l-o*i*u+t*a*u)*A,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,l=e.z,c=s*o,f=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,f*a+i,f*l-r*o,0,c*l-r*a,f*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,f=o+o,h=a+a,u=s*c,p=s*f,m=s*h,_=o*f,g=o*h,d=a*h,v=l*c,x=l*f,M=l*h,E=i.x,b=i.y,A=i.z;return r[0]=(1-(_+d))*E,r[1]=(p+M)*E,r[2]=(m-x)*E,r[3]=0,r[4]=(p-M)*b,r[5]=(1-(u+d))*b,r[6]=(g+v)*b,r[7]=0,r[8]=(m+x)*A,r[9]=(g-v)*A,r[10]=(1-(u+_))*A,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;let s=qr.set(r[0],r[1],r[2]).length();const o=qr.set(r[4],r[5],r[6]).length(),a=qr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Xn.copy(this);const c=1/s,f=1/o,h=1/a;return Xn.elements[0]*=c,Xn.elements[1]*=c,Xn.elements[2]*=c,Xn.elements[4]*=f,Xn.elements[5]*=f,Xn.elements[6]*=f,Xn.elements[8]*=h,Xn.elements[9]*=h,Xn.elements[10]*=h,t.setFromRotationMatrix(Xn),i.x=s,i.y=o,i.z=a,this}makePerspective(e,t,i,r,s,o,a=ui,l=!1){const c=this.elements,f=2*s/(t-e),h=2*s/(i-r),u=(t+e)/(t-e),p=(i+r)/(i-r);let m,_;if(l)m=s/(o-s),_=o*s/(o-s);else if(a===ui)m=-(o+s)/(o-s),_=-2*o*s/(o-s);else if(a===Aa)m=-o/(o-s),_=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=f,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=ui,l=!1){const c=this.elements,f=2/(t-e),h=2/(i-r),u=-(t+e)/(t-e),p=-(i+r)/(i-r);let m,_;if(l)m=1/(o-s),_=o/(o-s);else if(a===ui)m=-2/(o-s),_=-(o+s)/(o-s);else if(a===Aa)m=-1/(o-s),_=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=f,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=h,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const qr=new F,Xn=new Mt,xg=new F(0,0,0),Mg=new F(1,1,1),Bi=new F,No=new F,En=new F,Uh=new Mt,Nh=new Mo;class Hn{constructor(e=0,t=0,i=0,r=Hn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],f=r[9],h=r[2],u=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(nt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-nt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(nt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-nt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(nt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-nt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-f,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Uh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Uh,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Nh.setFromEuler(this),this.setFromQuaternion(Nh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Hn.DEFAULT_ORDER="XYZ";class Uu{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let yg=0;const zh=new F,Yr=new Mo,xi=new Mt,zo=new F,Fs=new F,Sg=new F,bg=new Mo,Fh=new F(1,0,0),Oh=new F(0,1,0),kh=new F(0,0,1),Bh={type:"added"},Eg={type:"removed"},$r={type:"childadded",child:null},Sl={type:"childremoved",child:null};class Vt extends Rs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:yg++}),this.uuid=Cs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Vt.DEFAULT_UP.clone();const e=new F,t=new Hn,i=new Mo,r=new F(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Mt},normalMatrix:{value:new $e}}),this.matrix=new Mt,this.matrixWorld=new Mt,this.matrixAutoUpdate=Vt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Vt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Uu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Yr.setFromAxisAngle(e,t),this.quaternion.multiply(Yr),this}rotateOnWorldAxis(e,t){return Yr.setFromAxisAngle(e,t),this.quaternion.premultiply(Yr),this}rotateX(e){return this.rotateOnAxis(Fh,e)}rotateY(e){return this.rotateOnAxis(Oh,e)}rotateZ(e){return this.rotateOnAxis(kh,e)}translateOnAxis(e,t){return zh.copy(e).applyQuaternion(this.quaternion),this.position.add(zh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Fh,e)}translateY(e){return this.translateOnAxis(Oh,e)}translateZ(e){return this.translateOnAxis(kh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(xi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?zo.copy(e):zo.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),Fs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xi.lookAt(Fs,zo,this.up):xi.lookAt(zo,Fs,this.up),this.quaternion.setFromRotationMatrix(xi),r&&(xi.extractRotation(r.matrixWorld),Yr.setFromRotationMatrix(xi),this.quaternion.premultiply(Yr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Bh),$r.child=e,this.dispatchEvent($r),$r.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Eg),Sl.child=e,this.dispatchEvent(Sl),Sl.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),xi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),xi.multiply(e.parent.matrixWorld)),e.applyMatrix4(xi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Bh),$r.child=e,this.dispatchEvent($r),$r.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fs,e,Sg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fs,bg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){const h=l[c];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),f=o(e.images),h=o(e.shapes),u=o(e.skeletons),p=o(e.animations),m=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),f.length>0&&(i.images=f),h.length>0&&(i.shapes=h),u.length>0&&(i.skeletons=u),p.length>0&&(i.animations=p),m.length>0&&(i.nodes=m)}return i.object=r,i;function o(a){const l=[];for(const c in a){const f=a[c];delete f.metadata,l.push(f)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}}Vt.DEFAULT_UP=new F(0,1,0);Vt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Vt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const qn=new F,Mi=new F,bl=new F,yi=new F,jr=new F,Kr=new F,Hh=new F,El=new F,Tl=new F,wl=new F,Al=new Ot,Rl=new Ot,Cl=new Ot;class jn{constructor(e=new F,t=new F,i=new F){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),qn.subVectors(e,t),r.cross(qn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){qn.subVectors(r,t),Mi.subVectors(i,t),bl.subVectors(e,t);const o=qn.dot(qn),a=qn.dot(Mi),l=qn.dot(bl),c=Mi.dot(Mi),f=Mi.dot(bl),h=o*c-a*a;if(h===0)return s.set(0,0,0),null;const u=1/h,p=(c*l-a*f)*u,m=(o*f-a*l)*u;return s.set(1-p-m,m,p)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,yi)===null?!1:yi.x>=0&&yi.y>=0&&yi.x+yi.y<=1}static getInterpolation(e,t,i,r,s,o,a,l){return this.getBarycoord(e,t,i,r,yi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,yi.x),l.addScaledVector(o,yi.y),l.addScaledVector(a,yi.z),l)}static getInterpolatedAttribute(e,t,i,r,s,o){return Al.setScalar(0),Rl.setScalar(0),Cl.setScalar(0),Al.fromBufferAttribute(e,t),Rl.fromBufferAttribute(e,i),Cl.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Al,s.x),o.addScaledVector(Rl,s.y),o.addScaledVector(Cl,s.z),o}static isFrontFacing(e,t,i,r){return qn.subVectors(i,t),Mi.subVectors(e,t),qn.cross(Mi).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return qn.subVectors(this.c,this.b),Mi.subVectors(this.a,this.b),qn.cross(Mi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return jn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return jn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return jn.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return jn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return jn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let o,a;jr.subVectors(r,i),Kr.subVectors(s,i),El.subVectors(e,i);const l=jr.dot(El),c=Kr.dot(El);if(l<=0&&c<=0)return t.copy(i);Tl.subVectors(e,r);const f=jr.dot(Tl),h=Kr.dot(Tl);if(f>=0&&h<=f)return t.copy(r);const u=l*h-f*c;if(u<=0&&l>=0&&f<=0)return o=l/(l-f),t.copy(i).addScaledVector(jr,o);wl.subVectors(e,s);const p=jr.dot(wl),m=Kr.dot(wl);if(m>=0&&p<=m)return t.copy(s);const _=p*c-l*m;if(_<=0&&c>=0&&m<=0)return a=c/(c-m),t.copy(i).addScaledVector(Kr,a);const g=f*m-p*h;if(g<=0&&h-f>=0&&p-m>=0)return Hh.subVectors(s,r),a=(h-f)/(h-f+(p-m)),t.copy(r).addScaledVector(Hh,a);const d=1/(g+_+u);return o=_*d,a=u*d,t.copy(i).addScaledVector(jr,o).addScaledVector(Kr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Od={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Hi={h:0,s:0,l:0},Fo={h:0,s:0,l:0};function Pl(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Ze{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=_n){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ht.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=ht.workingColorSpace){return this.r=e,this.g=t,this.b=i,ht.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=ht.workingColorSpace){if(e=Iu(e,1),t=nt(t,0,1),i=nt(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=Pl(o,s,e+1/3),this.g=Pl(o,s,e),this.b=Pl(o,s,e-1/3)}return ht.colorSpaceToWorking(this,r),this}setStyle(e,t=_n){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=_n){const i=Od[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Di(e.r),this.g=Di(e.g),this.b=Di(e.b),this}copyLinearToSRGB(e){return this.r=ps(e.r),this.g=ps(e.g),this.b=ps(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=_n){return ht.workingToColorSpace(on.copy(this),e),Math.round(nt(on.r*255,0,255))*65536+Math.round(nt(on.g*255,0,255))*256+Math.round(nt(on.b*255,0,255))}getHexString(e=_n){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ht.workingColorSpace){ht.workingToColorSpace(on.copy(this),t);const i=on.r,r=on.g,s=on.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let l,c;const f=(a+o)/2;if(a===o)l=0,c=0;else{const h=o-a;switch(c=f<=.5?h/(o+a):h/(2-o-a),o){case i:l=(r-s)/h+(r<s?6:0);break;case r:l=(s-i)/h+2;break;case s:l=(i-r)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=f,e}getRGB(e,t=ht.workingColorSpace){return ht.workingToColorSpace(on.copy(this),t),e.r=on.r,e.g=on.g,e.b=on.b,e}getStyle(e=_n){ht.workingToColorSpace(on.copy(this),e);const t=on.r,i=on.g,r=on.b;return e!==_n?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Hi),this.setHSL(Hi.h+e,Hi.s+t,Hi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Hi),e.getHSL(Fo);const i=eo(Hi.h,Fo.h,t),r=eo(Hi.s,Fo.s,t),s=eo(Hi.l,Fo.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const on=new Ze;Ze.NAMES=Od;let Tg=0;class Ps extends Rs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Tg++}),this.uuid=Cs(),this.name="",this.type="Material",this.blending=ds,this.side=er,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ic,this.blendDst=rc,this.blendEquation=_r,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ze(0,0,0),this.blendAlpha=0,this.depthFunc=ys,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=wh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Hr,this.stencilZFail=Hr,this.stencilZPass=Hr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ds&&(i.blending=this.blending),this.side!==er&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==ic&&(i.blendSrc=this.blendSrc),this.blendDst!==rc&&(i.blendDst=this.blendDst),this.blendEquation!==_r&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ys&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==wh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Hr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Hr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Hr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(t){const s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class mn extends Ps{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.combine=bu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Gt=new F,Oo=new et;let wg=0;class kn{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:wg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Ah,this.updateRanges=[],this.gpuType=ci,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Oo.fromBufferAttribute(this,t),Oo.applyMatrix3(e),this.setXY(t,Oo.x,Oo.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix3(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix4(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Gt.fromBufferAttribute(this,t),Gt.applyNormalMatrix(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Gt.fromBufferAttribute(this,t),Gt.transformDirection(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=rs(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=fn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=rs(t,this.array)),t}setX(e,t){return this.normalized&&(t=fn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=rs(t,this.array)),t}setY(e,t){return this.normalized&&(t=fn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=rs(t,this.array)),t}setZ(e,t){return this.normalized&&(t=fn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=rs(t,this.array)),t}setW(e,t){return this.normalized&&(t=fn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=fn(t,this.array),i=fn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=fn(t,this.array),i=fn(i,this.array),r=fn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=fn(t,this.array),i=fn(i,this.array),r=fn(r,this.array),s=fn(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ah&&(e.usage=this.usage),e}}class kd extends kn{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Bd extends kn{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class wt extends kn{constructor(e,t,i){super(new Float32Array(e),t,i)}}let Ag=0;const Un=new Mt,Il=new Vt,Zr=new F,Tn=new un,Os=new un,Jt=new F;class nn extends Rs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ag++}),this.uuid=Cs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(zd(e)?Bd:kd)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new $e().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Un.makeRotationFromQuaternion(e),this.applyMatrix4(Un),this}rotateX(e){return Un.makeRotationX(e),this.applyMatrix4(Un),this}rotateY(e){return Un.makeRotationY(e),this.applyMatrix4(Un),this}rotateZ(e){return Un.makeRotationZ(e),this.applyMatrix4(Un),this}translate(e,t,i){return Un.makeTranslation(e,t,i),this.applyMatrix4(Un),this}scale(e,t,i){return Un.makeScale(e,t,i),this.applyMatrix4(Un),this}lookAt(e){return Il.lookAt(e),Il.updateMatrix(),this.applyMatrix4(Il.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Zr).negate(),this.translate(Zr.x,Zr.y,Zr.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new wt(i,3))}else{const i=Math.min(e.length,t.count);for(let r=0;r<i;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new un);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];Tn.setFromBufferAttribute(s),this.morphTargetsRelative?(Jt.addVectors(this.boundingBox.min,Tn.min),this.boundingBox.expandByPoint(Jt),Jt.addVectors(this.boundingBox.max,Tn.max),this.boundingBox.expandByPoint(Jt)):(this.boundingBox.expandByPoint(Tn.min),this.boundingBox.expandByPoint(Tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){const i=this.boundingSphere.center;if(Tn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const a=t[s];Os.setFromBufferAttribute(a),this.morphTargetsRelative?(Jt.addVectors(Tn.min,Os.min),Tn.expandByPoint(Jt),Jt.addVectors(Tn.max,Os.max),Tn.expandByPoint(Jt)):(Tn.expandByPoint(Os.min),Tn.expandByPoint(Os.max))}Tn.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)Jt.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Jt));if(t)for(let s=0,o=t.length;s<o;s++){const a=t[s],l=this.morphTargetsRelative;for(let c=0,f=a.count;c<f;c++)Jt.fromBufferAttribute(a,c),l&&(Zr.fromBufferAttribute(e,c),Jt.add(Zr)),r=Math.max(r,i.distanceToSquared(Jt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new kn(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let T=0;T<i.count;T++)a[T]=new F,l[T]=new F;const c=new F,f=new F,h=new F,u=new et,p=new et,m=new et,_=new F,g=new F;function d(T,y,S){c.fromBufferAttribute(i,T),f.fromBufferAttribute(i,y),h.fromBufferAttribute(i,S),u.fromBufferAttribute(s,T),p.fromBufferAttribute(s,y),m.fromBufferAttribute(s,S),f.sub(c),h.sub(c),p.sub(u),m.sub(u);const C=1/(p.x*m.y-m.x*p.y);isFinite(C)&&(_.copy(f).multiplyScalar(m.y).addScaledVector(h,-p.y).multiplyScalar(C),g.copy(h).multiplyScalar(p.x).addScaledVector(f,-m.x).multiplyScalar(C),a[T].add(_),a[y].add(_),a[S].add(_),l[T].add(g),l[y].add(g),l[S].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let T=0,y=v.length;T<y;++T){const S=v[T],C=S.start,L=S.count;for(let O=C,H=C+L;O<H;O+=3)d(e.getX(O+0),e.getX(O+1),e.getX(O+2))}const x=new F,M=new F,E=new F,b=new F;function A(T){E.fromBufferAttribute(r,T),b.copy(E);const y=a[T];x.copy(y),x.sub(E.multiplyScalar(E.dot(y))).normalize(),M.crossVectors(b,y);const C=M.dot(l[T])<0?-1:1;o.setXYZW(T,x.x,x.y,x.z,C)}for(let T=0,y=v.length;T<y;++T){const S=v[T],C=S.start,L=S.count;for(let O=C,H=C+L;O<H;O+=3)A(e.getX(O+0)),A(e.getX(O+1)),A(e.getX(O+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new kn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,p=i.count;u<p;u++)i.setXYZ(u,0,0,0);const r=new F,s=new F,o=new F,a=new F,l=new F,c=new F,f=new F,h=new F;if(e)for(let u=0,p=e.count;u<p;u+=3){const m=e.getX(u+0),_=e.getX(u+1),g=e.getX(u+2);r.fromBufferAttribute(t,m),s.fromBufferAttribute(t,_),o.fromBufferAttribute(t,g),f.subVectors(o,s),h.subVectors(r,s),f.cross(h),a.fromBufferAttribute(i,m),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,g),a.add(f),l.add(f),c.add(f),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,p=t.count;u<p;u+=3)r.fromBufferAttribute(t,u+0),s.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),f.subVectors(o,s),h.subVectors(r,s),f.cross(h),i.setXYZ(u+0,f.x,f.y,f.z),i.setXYZ(u+1,f.x,f.y,f.z),i.setXYZ(u+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Jt.fromBufferAttribute(e,t),Jt.normalize(),e.setXYZ(t,Jt.x,Jt.y,Jt.z)}toNonIndexed(){function e(a,l){const c=a.array,f=a.itemSize,h=a.normalized,u=new c.constructor(l.length*f);let p=0,m=0;for(let _=0,g=l.length;_<g;_++){a.isInterleavedBufferAttribute?p=l[_]*a.data.stride+a.offset:p=l[_]*f;for(let d=0;d<f;d++)u[m++]=c[p++]}return new kn(u,f,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new nn,i=this.index.array,r=this.attributes;for(const a in r){const l=r[a],c=e(l,i);t.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let f=0,h=c.length;f<h;f++){const u=c[f],p=e(u,i);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],f=[];for(let h=0,u=c.length;h<u;h++){const p=c[h];f.push(p.toJSON(e.data))}f.length>0&&(r[l]=f,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const c in r){const f=r[c];this.setAttribute(c,f.clone(t))}const s=e.morphAttributes;for(const c in s){const f=[],h=s[c];for(let u=0,p=h.length;u<p;u++)f.push(h[u].clone(t));this.morphAttributes[c]=f}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,f=o.length;c<f;c++){const h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Vh=new Mt,ur=new Lu,ko=new zi,Gh=new F,Bo=new F,Ho=new F,Vo=new F,Dl=new F,Go=new F,Wh=new F,Wo=new F;class Xt extends Vt{constructor(e=new nn,t=new mn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){Go.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const f=a[l],h=s[l];f!==0&&(Dl.fromBufferAttribute(h,e),o?Go.addScaledVector(Dl,f):Go.addScaledVector(Dl.sub(t),f))}t.add(Go)}return t}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ko.copy(i.boundingSphere),ko.applyMatrix4(s),ur.copy(e.ray).recast(e.near),!(ko.containsPoint(ur.origin)===!1&&(ur.intersectSphere(ko,Gh)===null||ur.origin.distanceToSquared(Gh)>(e.far-e.near)**2))&&(Vh.copy(s).invert(),ur.copy(e.ray).applyMatrix4(Vh),!(i.boundingBox!==null&&ur.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ur)))}_computeIntersections(e,t,i){let r;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,f=s.attributes.uv1,h=s.attributes.normal,u=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,_=u.length;m<_;m++){const g=u[m],d=o[g.materialIndex],v=Math.max(g.start,p.start),x=Math.min(a.count,Math.min(g.start+g.count,p.start+p.count));for(let M=v,E=x;M<E;M+=3){const b=a.getX(M),A=a.getX(M+1),T=a.getX(M+2);r=Xo(this,d,e,i,c,f,h,b,A,T),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{const m=Math.max(0,p.start),_=Math.min(a.count,p.start+p.count);for(let g=m,d=_;g<d;g+=3){const v=a.getX(g),x=a.getX(g+1),M=a.getX(g+2);r=Xo(this,o,e,i,c,f,h,v,x,M),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,_=u.length;m<_;m++){const g=u[m],d=o[g.materialIndex],v=Math.max(g.start,p.start),x=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let M=v,E=x;M<E;M+=3){const b=M,A=M+1,T=M+2;r=Xo(this,d,e,i,c,f,h,b,A,T),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{const m=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let g=m,d=_;g<d;g+=3){const v=g,x=g+1,M=g+2;r=Xo(this,o,e,i,c,f,h,v,x,M),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}}}function Rg(n,e,t,i,r,s,o,a){let l;if(e.side===Mn?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===er,a),l===null)return null;Wo.copy(a),Wo.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(Wo);return c<t.near||c>t.far?null:{distance:c,point:Wo.clone(),object:n}}function Xo(n,e,t,i,r,s,o,a,l,c){n.getVertexPosition(a,Bo),n.getVertexPosition(l,Ho),n.getVertexPosition(c,Vo);const f=Rg(n,e,t,i,Bo,Ho,Vo,Wh);if(f){const h=new F;jn.getBarycoord(Wh,Bo,Ho,Vo,h),r&&(f.uv=jn.getInterpolatedAttribute(r,a,l,c,h,new et)),s&&(f.uv1=jn.getInterpolatedAttribute(s,a,l,c,h,new et)),o&&(f.normal=jn.getInterpolatedAttribute(o,a,l,c,h,new F),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));const u={a,b:l,c,normal:new F,materialIndex:0};jn.getNormal(Bo,Ho,Vo,u.normal),f.face=u,f.barycoord=h}return f}class pi extends nn{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],f=[],h=[];let u=0,p=0;m("z","y","x",-1,-1,i,t,e,o,s,0),m("z","y","x",1,-1,i,t,-e,o,s,1),m("x","z","y",1,1,e,i,t,r,o,2),m("x","z","y",1,-1,e,i,-t,r,o,3),m("x","y","z",1,-1,e,t,i,r,s,4),m("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new wt(c,3)),this.setAttribute("normal",new wt(f,3)),this.setAttribute("uv",new wt(h,2));function m(_,g,d,v,x,M,E,b,A,T,y){const S=M/A,C=E/T,L=M/2,O=E/2,H=b/2,X=A+1,$=T+1;let J=0,W=0;const re=new F;for(let ue=0;ue<$;ue++){const ye=ue*C-O;for(let ke=0;ke<X;ke++){const ct=ke*S-L;re[_]=ct*v,re[g]=ye*x,re[d]=H,c.push(re.x,re.y,re.z),re[_]=0,re[g]=0,re[d]=b>0?1:-1,f.push(re.x,re.y,re.z),h.push(ke/A),h.push(1-ue/T),J+=1}}for(let ue=0;ue<T;ue++)for(let ye=0;ye<A;ye++){const ke=u+ye+X*ue,ct=u+ye+X*(ue+1),dt=u+(ye+1)+X*(ue+1),rt=u+(ye+1)+X*ue;l.push(ke,ct,rt),l.push(ct,dt,rt),W+=6}a.addGroup(p,W,y),p+=W,u+=J}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new pi(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Ts(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function dn(n){const e={};for(let t=0;t<n.length;t++){const i=Ts(n[t]);for(const r in i)e[r]=i[r]}return e}function Cg(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Hd(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ht.workingColorSpace}const Pg={clone:Ts,merge:dn};var Ig=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Dg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ni extends Ps{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ig,this.fragmentShader=Dg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ts(e.uniforms),this.uniformsGroups=Cg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class Vd extends Vt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Mt,this.projectionMatrix=new Mt,this.projectionMatrixInverse=new Mt,this.coordinateSystem=ui,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Vi=new F,Xh=new et,qh=new et;class Nn extends Vd{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=lo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Qs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return lo*2*Math.atan(Math.tan(Qs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Vi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Vi.x,Vi.y).multiplyScalar(-e/Vi.z),Vi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Vi.x,Vi.y).multiplyScalar(-e/Vi.z)}getViewSize(e,t){return this.getViewBounds(e,Xh,qh),t.subVectors(qh,Xh)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Qs*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Jr=-90,Qr=1;class Lg extends Vt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Nn(Jr,Qr,e,t);r.layers=this.layers,this.add(r);const s=new Nn(Jr,Qr,e,t);s.layers=this.layers,this.add(s);const o=new Nn(Jr,Qr,e,t);o.layers=this.layers,this.add(o);const a=new Nn(Jr,Qr,e,t);a.layers=this.layers,this.add(a);const l=new Nn(Jr,Qr,e,t);l.layers=this.layers,this.add(l);const c=new Nn(Jr,Qr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,l]=t;for(const c of t)this.remove(c);if(e===ui)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Aa)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,c,f]=this.children,h=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,o),e.setRenderTarget(i,2,r),e.render(t,a),e.setRenderTarget(i,3,r),e.render(t,l),e.setRenderTarget(i,4,r),e.render(t,c),i.texture.generateMipmaps=_,e.setRenderTarget(i,5,r),e.render(t,f),e.setRenderTarget(h,u,p),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}}class Gd extends cn{constructor(e=[],t=Ss,i,r,s,o,a,l,c,f){super(e,t,i,r,s,o,a,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Ug extends tr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Gd(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new pi(5,5,5),s=new Ni({name:"CubemapFromEquirect",uniforms:Ts(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Mn,blending:Zi});s.uniforms.tEquirect.value=t;const o=new Xt(r,s),a=t.minFilter;return t.minFilter===Cr&&(t.minFilter=Zn),new Lg(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}}class as extends Vt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Ng={type:"move"};class Ll{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new as,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new as,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new as,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const _ of e.hand.values()){const g=t.getJointPose(_,i),d=this._getHandJoint(c,_);g!==null&&(d.matrix.fromArray(g.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=g.radius),d.visible=g!==null}const f=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],u=f.position.distanceTo(h.position),p=.02,m=.005;c.inputState.pinching&&u>p+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=p-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Ng)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new as;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}class Nu{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ze(e),this.density=t}clone(){return new Nu(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class zu extends Vt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Hn,this.environmentIntensity=1,this.environmentRotation=new Hn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Wd extends cn{constructor(e=null,t=1,i=1,r,s,o,a,l,c=In,f=In,h,u){super(null,o,a,l,c,f,r,s,h,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Yh extends kn{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const es=new Mt,$h=new Mt,qo=[],jh=new un,zg=new Mt,ks=new Xt,Bs=new zi;class mi extends Xt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Yh(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,zg)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new un),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,es),jh.copy(e.boundingBox).applyMatrix4(es),this.boundingBox.union(jh)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new zi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,es),Bs.copy(e.boundingSphere).applyMatrix4(es),this.boundingSphere.union(Bs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=e*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(e,t){const i=this.matrixWorld,r=this.count;if(ks.geometry=this.geometry,ks.material=this.material,ks.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Bs.copy(this.boundingSphere),Bs.applyMatrix4(i),e.ray.intersectsSphere(Bs)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,es),$h.multiplyMatrices(i,es),ks.matrixWorld=$h,ks.raycast(e,qo);for(let o=0,a=qo.length;o<a;o++){const l=qo[o];l.instanceId=s,l.object=this,t.push(l)}qo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Yh(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Wd(new Float32Array(r*this.count),r,this.count,$a,ci));const s=this.morphTexture.source.data.data;let o=0;for(let c=0;c<i.length;c++)o+=i[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=r*e;s[l]=a,s.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Ul=new F,Fg=new F,Og=new $e;class Wi{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=Ul.subVectors(i,t).cross(Fg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(Ul),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||Og.getNormalMatrix(e),r=this.coplanarPoint(Ul).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const hr=new zi,kg=new et(.5,.5),Yo=new F;class ja{constructor(e=new Wi,t=new Wi,i=new Wi,r=new Wi,s=new Wi,o=new Wi){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=ui,i=!1){const r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],c=s[3],f=s[4],h=s[5],u=s[6],p=s[7],m=s[8],_=s[9],g=s[10],d=s[11],v=s[12],x=s[13],M=s[14],E=s[15];if(r[0].setComponents(c-o,p-f,d-m,E-v).normalize(),r[1].setComponents(c+o,p+f,d+m,E+v).normalize(),r[2].setComponents(c+a,p+h,d+_,E+x).normalize(),r[3].setComponents(c-a,p-h,d-_,E-x).normalize(),i)r[4].setComponents(l,u,g,M).normalize(),r[5].setComponents(c-l,p-u,d-g,E-M).normalize();else if(r[4].setComponents(c-l,p-u,d-g,E-M).normalize(),t===ui)r[5].setComponents(c+l,p+u,d+g,E+M).normalize();else if(t===Aa)r[5].setComponents(l,u,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),hr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),hr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(hr)}intersectsSprite(e){hr.center.set(0,0,0);const t=kg.distanceTo(e.center);return hr.radius=.7071067811865476+t,hr.applyMatrix4(e.matrixWorld),this.intersectsSphere(hr)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(Yo.x=r.normal.x>0?e.max.x:e.min.x,Yo.y=r.normal.y>0?e.max.y:e.min.y,Yo.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Yo)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Ka extends cn{constructor(e,t,i,r,s,o,a,l,c){super(e,t,i,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Fu extends cn{constructor(e,t,i=zr,r,s,o,a=In,l=In,c,f=oo,h=1){if(f!==oo&&f!==ao)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:e,height:t,depth:h};super(u,r,s,o,a,l,f,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Du(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Xd extends cn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class yo extends nn{constructor(e=1,t=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};const c=this;r=Math.floor(r),s=Math.floor(s);const f=[],h=[],u=[],p=[];let m=0;const _=[],g=i/2;let d=0;v(),o===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(f),this.setAttribute("position",new wt(h,3)),this.setAttribute("normal",new wt(u,3)),this.setAttribute("uv",new wt(p,2));function v(){const M=new F,E=new F;let b=0;const A=(t-e)/i;for(let T=0;T<=s;T++){const y=[],S=T/s,C=S*(t-e)+e;for(let L=0;L<=r;L++){const O=L/r,H=O*l+a,X=Math.sin(H),$=Math.cos(H);E.x=C*X,E.y=-S*i+g,E.z=C*$,h.push(E.x,E.y,E.z),M.set(X,A,$).normalize(),u.push(M.x,M.y,M.z),p.push(O,1-S),y.push(m++)}_.push(y)}for(let T=0;T<r;T++)for(let y=0;y<s;y++){const S=_[y][T],C=_[y+1][T],L=_[y+1][T+1],O=_[y][T+1];(e>0||y!==0)&&(f.push(S,C,O),b+=3),(t>0||y!==s-1)&&(f.push(C,L,O),b+=3)}c.addGroup(d,b,0),d+=b}function x(M){const E=m,b=new et,A=new F;let T=0;const y=M===!0?e:t,S=M===!0?1:-1;for(let L=1;L<=r;L++)h.push(0,g*S,0),u.push(0,S,0),p.push(.5,.5),m++;const C=m;for(let L=0;L<=r;L++){const H=L/r*l+a,X=Math.cos(H),$=Math.sin(H);A.x=y*$,A.y=g*S,A.z=y*X,h.push(A.x,A.y,A.z),u.push(0,S,0),b.x=X*.5+.5,b.y=$*.5*S+.5,p.push(b.x,b.y),m++}for(let L=0;L<r;L++){const O=E+L,H=C+L;M===!0?f.push(H,H+1,O):f.push(H+1,H,O),T+=3}c.addGroup(d,T,M===!0?1:2),d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new yo(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class So extends nn{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};const s=[],o=[];a(r),c(i),f(),this.setAttribute("position",new wt(s,3)),this.setAttribute("normal",new wt(s.slice(),3)),this.setAttribute("uv",new wt(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(v){const x=new F,M=new F,E=new F;for(let b=0;b<t.length;b+=3)p(t[b+0],x),p(t[b+1],M),p(t[b+2],E),l(x,M,E,v)}function l(v,x,M,E){const b=E+1,A=[];for(let T=0;T<=b;T++){A[T]=[];const y=v.clone().lerp(M,T/b),S=x.clone().lerp(M,T/b),C=b-T;for(let L=0;L<=C;L++)L===0&&T===b?A[T][L]=y:A[T][L]=y.clone().lerp(S,L/C)}for(let T=0;T<b;T++)for(let y=0;y<2*(b-T)-1;y++){const S=Math.floor(y/2);y%2===0?(u(A[T][S+1]),u(A[T+1][S]),u(A[T][S])):(u(A[T][S+1]),u(A[T+1][S+1]),u(A[T+1][S]))}}function c(v){const x=new F;for(let M=0;M<s.length;M+=3)x.x=s[M+0],x.y=s[M+1],x.z=s[M+2],x.normalize().multiplyScalar(v),s[M+0]=x.x,s[M+1]=x.y,s[M+2]=x.z}function f(){const v=new F;for(let x=0;x<s.length;x+=3){v.x=s[x+0],v.y=s[x+1],v.z=s[x+2];const M=g(v)/2/Math.PI+.5,E=d(v)/Math.PI+.5;o.push(M,1-E)}m(),h()}function h(){for(let v=0;v<o.length;v+=6){const x=o[v+0],M=o[v+2],E=o[v+4],b=Math.max(x,M,E),A=Math.min(x,M,E);b>.9&&A<.1&&(x<.2&&(o[v+0]+=1),M<.2&&(o[v+2]+=1),E<.2&&(o[v+4]+=1))}}function u(v){s.push(v.x,v.y,v.z)}function p(v,x){const M=v*3;x.x=e[M+0],x.y=e[M+1],x.z=e[M+2]}function m(){const v=new F,x=new F,M=new F,E=new F,b=new et,A=new et,T=new et;for(let y=0,S=0;y<s.length;y+=9,S+=6){v.set(s[y+0],s[y+1],s[y+2]),x.set(s[y+3],s[y+4],s[y+5]),M.set(s[y+6],s[y+7],s[y+8]),b.set(o[S+0],o[S+1]),A.set(o[S+2],o[S+3]),T.set(o[S+4],o[S+5]),E.copy(v).add(x).add(M).divideScalar(3);const C=g(E);_(b,S+0,v,C),_(A,S+2,x,C),_(T,S+4,M,C)}}function _(v,x,M,E){E<0&&v.x===1&&(o[x]=v.x-1),M.x===0&&M.z===0&&(o[x]=E/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function d(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new So(e.vertices,e.indices,e.radius,e.details)}}class Ou extends So{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,r=1/i,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-i,0,-r,i,0,r,-i,0,r,i,-r,-i,0,-r,i,0,r,-i,0,r,i,0,-i,0,-r,i,0,-r,-i,0,r,i,0,r],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Ou(e.radius,e.detail)}}class ku extends So{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new ku(e.radius,e.detail)}}class Bu extends So{constructor(e=1,t=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,r,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Bu(e.radius,e.detail)}}class Vn extends nn{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,o=t/2,a=Math.floor(i),l=Math.floor(r),c=a+1,f=l+1,h=e/a,u=t/l,p=[],m=[],_=[],g=[];for(let d=0;d<f;d++){const v=d*u-o;for(let x=0;x<c;x++){const M=x*h-s;m.push(M,-v,0),_.push(0,0,1),g.push(x/a),g.push(1-d/l)}}for(let d=0;d<l;d++)for(let v=0;v<a;v++){const x=v+c*d,M=v+c*(d+1),E=v+1+c*(d+1),b=v+1+c*d;p.push(x,M,b),p.push(M,E,b)}this.setIndex(p),this.setAttribute("position",new wt(m,3)),this.setAttribute("normal",new wt(_,3)),this.setAttribute("uv",new wt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Vn(e.width,e.height,e.widthSegments,e.heightSegments)}}class Is extends nn{constructor(e=.5,t=1,i=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:o},i=Math.max(3,i),r=Math.max(1,r);const a=[],l=[],c=[],f=[];let h=e;const u=(t-e)/r,p=new F,m=new et;for(let _=0;_<=r;_++){for(let g=0;g<=i;g++){const d=s+g/i*o;p.x=h*Math.cos(d),p.y=h*Math.sin(d),l.push(p.x,p.y,p.z),c.push(0,0,1),m.x=(p.x/t+1)/2,m.y=(p.y/t+1)/2,f.push(m.x,m.y)}h+=u}for(let _=0;_<r;_++){const g=_*(i+1);for(let d=0;d<i;d++){const v=d+g,x=v,M=v+i+1,E=v+i+2,b=v+1;a.push(x,M,b),a.push(M,E,b)}}this.setIndex(a),this.setAttribute("position",new wt(l,3)),this.setAttribute("normal",new wt(c,3)),this.setAttribute("uv",new wt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Is(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Za extends nn{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let c=0;const f=[],h=new F,u=new F,p=[],m=[],_=[],g=[];for(let d=0;d<=i;d++){const v=[],x=d/i;let M=0;d===0&&o===0?M=.5/t:d===i&&l===Math.PI&&(M=-.5/t);for(let E=0;E<=t;E++){const b=E/t;h.x=-e*Math.cos(r+b*s)*Math.sin(o+x*a),h.y=e*Math.cos(o+x*a),h.z=e*Math.sin(r+b*s)*Math.sin(o+x*a),m.push(h.x,h.y,h.z),u.copy(h).normalize(),_.push(u.x,u.y,u.z),g.push(b+M,1-x),v.push(c++)}f.push(v)}for(let d=0;d<i;d++)for(let v=0;v<t;v++){const x=f[d][v+1],M=f[d][v],E=f[d+1][v],b=f[d+1][v+1];(d!==0||o>0)&&p.push(x,M,b),(d!==i-1||l<Math.PI)&&p.push(M,E,b)}this.setIndex(p),this.setAttribute("position",new wt(m,3)),this.setAttribute("normal",new wt(_,3)),this.setAttribute("uv",new wt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Za(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Ja extends nn{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s},i=Math.floor(i),r=Math.floor(r);const o=[],a=[],l=[],c=[],f=new F,h=new F,u=new F;for(let p=0;p<=i;p++)for(let m=0;m<=r;m++){const _=m/r*s,g=p/i*Math.PI*2;h.x=(e+t*Math.cos(g))*Math.cos(_),h.y=(e+t*Math.cos(g))*Math.sin(_),h.z=t*Math.sin(g),a.push(h.x,h.y,h.z),f.x=e*Math.cos(_),f.y=e*Math.sin(_),u.subVectors(h,f).normalize(),l.push(u.x,u.y,u.z),c.push(m/r),c.push(p/i)}for(let p=1;p<=i;p++)for(let m=1;m<=r;m++){const _=(r+1)*p+m-1,g=(r+1)*(p-1)+m-1,d=(r+1)*(p-1)+m,v=(r+1)*p+m;o.push(_,g,v),o.push(g,d,v)}this.setIndex(o),this.setAttribute("position",new wt(a,3)),this.setAttribute("normal",new wt(l,3)),this.setAttribute("uv",new wt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ja(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class qd extends Ps{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ze(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Pu,this.normalScale=new et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Hu extends Ps{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Pu,this.normalScale=new et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.combine=bu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Bg extends Ps{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=z0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Hg extends Ps{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Yd extends Vt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ze(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Vg extends Yd{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Vt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ze(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Nl=new Mt,Kh=new F,Zh=new F;class Gg{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new et(512,512),this.mapType=fi,this.map=null,this.mapPass=null,this.matrix=new Mt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ja,this._frameExtents=new et(1,1),this._viewportCount=1,this._viewports=[new Ot(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;Kh.setFromMatrixPosition(e.matrixWorld),t.position.copy(Kh),Zh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Zh),t.updateMatrixWorld(),Nl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Nl,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Nl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class $d extends Vd{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,o=i+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=f*this.view.offsetY,l=a-f*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Wg extends Gg{constructor(){super(new $d(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Xg extends Yd{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Vt.DEFAULT_UP),this.updateMatrix(),this.target=new Vt,this.shadow=new Wg}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class qg extends Nn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}const Jh=new Mt;class Yg{constructor(e,t,i=0,r=1/0){this.ray=new Lu(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new Uu,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Jh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Jh),this}intersectObject(e,t=!0,i=[]){return Wc(e,this,i,t),i.sort(Qh),i}intersectObjects(e,t=!0,i=[]){for(let r=0,s=e.length;r<s;r++)Wc(e[r],this,i,t);return i.sort(Qh),i}}function Qh(n,e){return n.distance-e.distance}function Wc(n,e,t,i){let r=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(r=!1),r===!0&&i===!0){const s=n.children;for(let o=0,a=s.length;o<a;o++)Wc(s[o],e,t,!0)}}function ef(n,e,t,i){const r=$g(i);switch(t){case Dd:return n*e;case $a:return n*e/r.components*r.byteLength;case Au:return n*e/r.components*r.byteLength;case Ud:return n*e*2/r.components*r.byteLength;case Ru:return n*e*2/r.components*r.byteLength;case Ld:return n*e*3/r.components*r.byteLength;case Jn:return n*e*4/r.components*r.byteLength;case Cu:return n*e*4/r.components*r.byteLength;case ia:case ra:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case sa:case oa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case vc:case xc:return Math.max(n,16)*Math.max(e,8)/4;case gc:case _c:return Math.max(n,8)*Math.max(e,8)/2;case Mc:case yc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Sc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case bc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ec:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Tc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case wc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Ac:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Rc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Cc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Pc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Ic:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Dc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Lc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Uc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Nc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case zc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Fc:case Oc:case kc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Bc:case Hc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Vc:case Gc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function $g(n){switch(n){case fi:case Rd:return{byteLength:1,components:1};case ro:case Cd:case xo:return{byteLength:2,components:1};case Tu:case wu:return{byteLength:2,components:4};case zr:case Eu:case ci:return{byteLength:4,components:1};case Pd:case Id:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Su}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Su);function jd(){let n=null,e=!1,t=null,i=null;function r(s,o){t(s,o),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function jg(n){const e=new WeakMap;function t(a,l){const c=a.array,f=a.usage,h=c.byteLength,u=n.createBuffer();n.bindBuffer(l,u),n.bufferData(l,c,f),a.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,l,c){const f=l.array,h=l.updateRanges;if(n.bindBuffer(c,a),h.length===0)n.bufferSubData(c,0,f);else{h.sort((p,m)=>p.start-m.start);let u=0;for(let p=1;p<h.length;p++){const m=h[u],_=h[p];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++u,h[u]=_)}h.length=u+1;for(let p=0,m=h.length;p<m;p++){const _=h[p];n.bufferSubData(c,_.start*f.BYTES_PER_ELEMENT,f,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const f=e.get(a);(!f||f.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var Kg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Zg=`#ifdef USE_ALPHAHASH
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
#endif`,Jg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Qg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ev=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,tv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,nv=`#ifdef USE_AOMAP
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
#endif`,iv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,rv=`#ifdef USE_BATCHING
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
#endif`,sv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ov=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,av=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,lv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,cv=`#ifdef USE_IRIDESCENCE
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
#endif`,uv=`#ifdef USE_BUMPMAP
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
#endif`,hv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,fv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,dv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,pv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,mv=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,gv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,vv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,_v=`#if defined( USE_COLOR_ALPHA )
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
#endif`,xv=`#define PI 3.141592653589793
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
} // validated`,Mv=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,yv=`vec3 transformedNormal = objectNormal;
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
#endif`,Sv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,bv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ev=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Tv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,wv="gl_FragColor = linearToOutputTexel( gl_FragColor );",Av=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Rv=`#ifdef USE_ENVMAP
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
#endif`,Cv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Pv=`#ifdef USE_ENVMAP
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
#endif`,Iv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Dv=`#ifdef USE_ENVMAP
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
#endif`,Lv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Uv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Nv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,zv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Fv=`#ifdef USE_GRADIENTMAP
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
}`,Ov=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,kv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Bv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Hv=`uniform bool receiveShadow;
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
#endif`,Vv=`#ifdef USE_ENVMAP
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
#endif`,Gv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Wv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Xv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,qv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Yv=`PhysicalMaterial material;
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
#endif`,$v=`struct PhysicalMaterial {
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
}`,jv=`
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
#endif`,Kv=`#if defined( RE_IndirectDiffuse )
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
#endif`,Zv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Jv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Qv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,e_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,t_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,n_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,i_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,r_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,s_=`#if defined( USE_POINTS_UV )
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
#endif`,o_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,a_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,l_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,c_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,u_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,h_=`#ifdef USE_MORPHTARGETS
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
#endif`,f_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,d_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,p_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,m_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,g_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,v_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,__=`#ifdef USE_NORMALMAP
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
#endif`,x_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,M_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,y_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,S_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,b_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,E_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,T_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,w_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,A_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,R_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,C_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,P_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,I_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,D_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,L_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,U_=`float getShadowMask() {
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
}`,N_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,z_=`#ifdef USE_SKINNING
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
#endif`,F_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,O_=`#ifdef USE_SKINNING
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
#endif`,k_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,B_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,H_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,V_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,G_=`#ifdef USE_TRANSMISSION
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
#endif`,W_=`#ifdef USE_TRANSMISSION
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
#endif`,X_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,q_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Y_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const j_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,K_=`uniform sampler2D t2D;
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
}`,Z_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,J_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Q_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ex=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tx=`#include <common>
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
}`,nx=`#if DEPTH_PACKING == 3200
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
}`,ix=`#define DISTANCE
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
}`,rx=`#define DISTANCE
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
}`,sx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ox=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ax=`uniform float scale;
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
}`,lx=`uniform vec3 diffuse;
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
}`,cx=`#include <common>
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
}`,ux=`uniform vec3 diffuse;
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
}`,hx=`#define LAMBERT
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
}`,fx=`#define LAMBERT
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
}`,dx=`#define MATCAP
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
}`,px=`#define MATCAP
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
}`,mx=`#define NORMAL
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
}`,gx=`#define NORMAL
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
}`,vx=`#define PHONG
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
}`,_x=`#define PHONG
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
}`,xx=`#define STANDARD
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
}`,Mx=`#define STANDARD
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
}`,yx=`#define TOON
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
}`,Sx=`#define TOON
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
}`,bx=`uniform float size;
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
}`,Ex=`uniform vec3 diffuse;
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
}`,Tx=`#include <common>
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
}`,wx=`uniform vec3 color;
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
}`,Ax=`uniform float rotation;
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
}`,Rx=`uniform vec3 diffuse;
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
}`,Ke={alphahash_fragment:Kg,alphahash_pars_fragment:Zg,alphamap_fragment:Jg,alphamap_pars_fragment:Qg,alphatest_fragment:ev,alphatest_pars_fragment:tv,aomap_fragment:nv,aomap_pars_fragment:iv,batching_pars_vertex:rv,batching_vertex:sv,begin_vertex:ov,beginnormal_vertex:av,bsdfs:lv,iridescence_fragment:cv,bumpmap_pars_fragment:uv,clipping_planes_fragment:hv,clipping_planes_pars_fragment:fv,clipping_planes_pars_vertex:dv,clipping_planes_vertex:pv,color_fragment:mv,color_pars_fragment:gv,color_pars_vertex:vv,color_vertex:_v,common:xv,cube_uv_reflection_fragment:Mv,defaultnormal_vertex:yv,displacementmap_pars_vertex:Sv,displacementmap_vertex:bv,emissivemap_fragment:Ev,emissivemap_pars_fragment:Tv,colorspace_fragment:wv,colorspace_pars_fragment:Av,envmap_fragment:Rv,envmap_common_pars_fragment:Cv,envmap_pars_fragment:Pv,envmap_pars_vertex:Iv,envmap_physical_pars_fragment:Vv,envmap_vertex:Dv,fog_vertex:Lv,fog_pars_vertex:Uv,fog_fragment:Nv,fog_pars_fragment:zv,gradientmap_pars_fragment:Fv,lightmap_pars_fragment:Ov,lights_lambert_fragment:kv,lights_lambert_pars_fragment:Bv,lights_pars_begin:Hv,lights_toon_fragment:Gv,lights_toon_pars_fragment:Wv,lights_phong_fragment:Xv,lights_phong_pars_fragment:qv,lights_physical_fragment:Yv,lights_physical_pars_fragment:$v,lights_fragment_begin:jv,lights_fragment_maps:Kv,lights_fragment_end:Zv,logdepthbuf_fragment:Jv,logdepthbuf_pars_fragment:Qv,logdepthbuf_pars_vertex:e_,logdepthbuf_vertex:t_,map_fragment:n_,map_pars_fragment:i_,map_particle_fragment:r_,map_particle_pars_fragment:s_,metalnessmap_fragment:o_,metalnessmap_pars_fragment:a_,morphinstance_vertex:l_,morphcolor_vertex:c_,morphnormal_vertex:u_,morphtarget_pars_vertex:h_,morphtarget_vertex:f_,normal_fragment_begin:d_,normal_fragment_maps:p_,normal_pars_fragment:m_,normal_pars_vertex:g_,normal_vertex:v_,normalmap_pars_fragment:__,clearcoat_normal_fragment_begin:x_,clearcoat_normal_fragment_maps:M_,clearcoat_pars_fragment:y_,iridescence_pars_fragment:S_,opaque_fragment:b_,packing:E_,premultiplied_alpha_fragment:T_,project_vertex:w_,dithering_fragment:A_,dithering_pars_fragment:R_,roughnessmap_fragment:C_,roughnessmap_pars_fragment:P_,shadowmap_pars_fragment:I_,shadowmap_pars_vertex:D_,shadowmap_vertex:L_,shadowmask_pars_fragment:U_,skinbase_vertex:N_,skinning_pars_vertex:z_,skinning_vertex:F_,skinnormal_vertex:O_,specularmap_fragment:k_,specularmap_pars_fragment:B_,tonemapping_fragment:H_,tonemapping_pars_fragment:V_,transmission_fragment:G_,transmission_pars_fragment:W_,uv_pars_fragment:X_,uv_pars_vertex:q_,uv_vertex:Y_,worldpos_vertex:$_,background_vert:j_,background_frag:K_,backgroundCube_vert:Z_,backgroundCube_frag:J_,cube_vert:Q_,cube_frag:ex,depth_vert:tx,depth_frag:nx,distanceRGBA_vert:ix,distanceRGBA_frag:rx,equirect_vert:sx,equirect_frag:ox,linedashed_vert:ax,linedashed_frag:lx,meshbasic_vert:cx,meshbasic_frag:ux,meshlambert_vert:hx,meshlambert_frag:fx,meshmatcap_vert:dx,meshmatcap_frag:px,meshnormal_vert:mx,meshnormal_frag:gx,meshphong_vert:vx,meshphong_frag:_x,meshphysical_vert:xx,meshphysical_frag:Mx,meshtoon_vert:yx,meshtoon_frag:Sx,points_vert:bx,points_frag:Ex,shadow_vert:Tx,shadow_frag:wx,sprite_vert:Ax,sprite_frag:Rx},pe={common:{diffuse:{value:new Ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $e}},envmap:{envMap:{value:null},envMapRotation:{value:new $e},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $e},normalScale:{value:new et(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ze(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0},uvTransform:{value:new $e}},sprite:{diffuse:{value:new Ze(16777215)},opacity:{value:1},center:{value:new et(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}}},oi={basic:{uniforms:dn([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.fog]),vertexShader:Ke.meshbasic_vert,fragmentShader:Ke.meshbasic_frag},lambert:{uniforms:dn([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new Ze(0)}}]),vertexShader:Ke.meshlambert_vert,fragmentShader:Ke.meshlambert_frag},phong:{uniforms:dn([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new Ze(0)},specular:{value:new Ze(1118481)},shininess:{value:30}}]),vertexShader:Ke.meshphong_vert,fragmentShader:Ke.meshphong_frag},standard:{uniforms:dn([pe.common,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.roughnessmap,pe.metalnessmap,pe.fog,pe.lights,{emissive:{value:new Ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag},toon:{uniforms:dn([pe.common,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.gradientmap,pe.fog,pe.lights,{emissive:{value:new Ze(0)}}]),vertexShader:Ke.meshtoon_vert,fragmentShader:Ke.meshtoon_frag},matcap:{uniforms:dn([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,{matcap:{value:null}}]),vertexShader:Ke.meshmatcap_vert,fragmentShader:Ke.meshmatcap_frag},points:{uniforms:dn([pe.points,pe.fog]),vertexShader:Ke.points_vert,fragmentShader:Ke.points_frag},dashed:{uniforms:dn([pe.common,pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ke.linedashed_vert,fragmentShader:Ke.linedashed_frag},depth:{uniforms:dn([pe.common,pe.displacementmap]),vertexShader:Ke.depth_vert,fragmentShader:Ke.depth_frag},normal:{uniforms:dn([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,{opacity:{value:1}}]),vertexShader:Ke.meshnormal_vert,fragmentShader:Ke.meshnormal_frag},sprite:{uniforms:dn([pe.sprite,pe.fog]),vertexShader:Ke.sprite_vert,fragmentShader:Ke.sprite_frag},background:{uniforms:{uvTransform:{value:new $e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ke.background_vert,fragmentShader:Ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $e}},vertexShader:Ke.backgroundCube_vert,fragmentShader:Ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ke.cube_vert,fragmentShader:Ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ke.equirect_vert,fragmentShader:Ke.equirect_frag},distanceRGBA:{uniforms:dn([pe.common,pe.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ke.distanceRGBA_vert,fragmentShader:Ke.distanceRGBA_frag},shadow:{uniforms:dn([pe.lights,pe.fog,{color:{value:new Ze(0)},opacity:{value:1}}]),vertexShader:Ke.shadow_vert,fragmentShader:Ke.shadow_frag}};oi.physical={uniforms:dn([oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $e},clearcoatNormalScale:{value:new et(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $e},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $e},sheen:{value:0},sheenColor:{value:new Ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $e},transmissionSamplerSize:{value:new et},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $e},attenuationDistance:{value:0},attenuationColor:{value:new Ze(0)},specularColor:{value:new Ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $e},anisotropyVector:{value:new et},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $e}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag};const $o={r:0,b:0,g:0},fr=new Hn,Cx=new Mt;function Px(n,e,t,i,r,s,o){const a=new Ze(0);let l=s===!0?0:1,c,f,h=null,u=0,p=null;function m(x){let M=x.isScene===!0?x.background:null;return M&&M.isTexture&&(M=(x.backgroundBlurriness>0?t:e).get(M)),M}function _(x){let M=!1;const E=m(x);E===null?d(a,l):E&&E.isColor&&(d(E,1),M=!0);const b=n.xr.getEnvironmentBlendMode();b==="additive"?i.buffers.color.setClear(0,0,0,1,o):b==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||M)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(x,M){const E=m(M);E&&(E.isCubeTexture||E.mapping===Ya)?(f===void 0&&(f=new Xt(new pi(1,1,1),new Ni({name:"BackgroundCubeMaterial",uniforms:Ts(oi.backgroundCube.uniforms),vertexShader:oi.backgroundCube.vertexShader,fragmentShader:oi.backgroundCube.fragmentShader,side:Mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(b,A,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(f)),fr.copy(M.backgroundRotation),fr.x*=-1,fr.y*=-1,fr.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(fr.y*=-1,fr.z*=-1),f.material.uniforms.envMap.value=E,f.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(Cx.makeRotationFromEuler(fr)),f.material.toneMapped=ht.getTransfer(E.colorSpace)!==St,(h!==E||u!==E.version||p!==n.toneMapping)&&(f.material.needsUpdate=!0,h=E,u=E.version,p=n.toneMapping),f.layers.enableAll(),x.unshift(f,f.geometry,f.material,0,0,null)):E&&E.isTexture&&(c===void 0&&(c=new Xt(new Vn(2,2),new Ni({name:"BackgroundMaterial",uniforms:Ts(oi.background.uniforms),vertexShader:oi.background.vertexShader,fragmentShader:oi.background.fragmentShader,side:er,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=E,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=ht.getTransfer(E.colorSpace)!==St,E.matrixAutoUpdate===!0&&E.updateMatrix(),c.material.uniforms.uvTransform.value.copy(E.matrix),(h!==E||u!==E.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,h=E,u=E.version,p=n.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function d(x,M){x.getRGB($o,Hd(n)),i.buffers.color.setClear($o.r,$o.g,$o.b,M,o)}function v(){f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,M=1){a.set(x),l=M,d(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,d(a,l)},render:_,addToRenderList:g,dispose:v}}function Ix(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=u(null);let s=r,o=!1;function a(S,C,L,O,H){let X=!1;const $=h(O,L,C);s!==$&&(s=$,c(s.object)),X=p(S,O,L,H),X&&m(S,O,L,H),H!==null&&e.update(H,n.ELEMENT_ARRAY_BUFFER),(X||o)&&(o=!1,M(S,C,L,O),H!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function l(){return n.createVertexArray()}function c(S){return n.bindVertexArray(S)}function f(S){return n.deleteVertexArray(S)}function h(S,C,L){const O=L.wireframe===!0;let H=i[S.id];H===void 0&&(H={},i[S.id]=H);let X=H[C.id];X===void 0&&(X={},H[C.id]=X);let $=X[O];return $===void 0&&($=u(l()),X[O]=$),$}function u(S){const C=[],L=[],O=[];for(let H=0;H<t;H++)C[H]=0,L[H]=0,O[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:L,attributeDivisors:O,object:S,attributes:{},index:null}}function p(S,C,L,O){const H=s.attributes,X=C.attributes;let $=0;const J=L.getAttributes();for(const W in J)if(J[W].location>=0){const ue=H[W];let ye=X[W];if(ye===void 0&&(W==="instanceMatrix"&&S.instanceMatrix&&(ye=S.instanceMatrix),W==="instanceColor"&&S.instanceColor&&(ye=S.instanceColor)),ue===void 0||ue.attribute!==ye||ye&&ue.data!==ye.data)return!0;$++}return s.attributesNum!==$||s.index!==O}function m(S,C,L,O){const H={},X=C.attributes;let $=0;const J=L.getAttributes();for(const W in J)if(J[W].location>=0){let ue=X[W];ue===void 0&&(W==="instanceMatrix"&&S.instanceMatrix&&(ue=S.instanceMatrix),W==="instanceColor"&&S.instanceColor&&(ue=S.instanceColor));const ye={};ye.attribute=ue,ue&&ue.data&&(ye.data=ue.data),H[W]=ye,$++}s.attributes=H,s.attributesNum=$,s.index=O}function _(){const S=s.newAttributes;for(let C=0,L=S.length;C<L;C++)S[C]=0}function g(S){d(S,0)}function d(S,C){const L=s.newAttributes,O=s.enabledAttributes,H=s.attributeDivisors;L[S]=1,O[S]===0&&(n.enableVertexAttribArray(S),O[S]=1),H[S]!==C&&(n.vertexAttribDivisor(S,C),H[S]=C)}function v(){const S=s.newAttributes,C=s.enabledAttributes;for(let L=0,O=C.length;L<O;L++)C[L]!==S[L]&&(n.disableVertexAttribArray(L),C[L]=0)}function x(S,C,L,O,H,X,$){$===!0?n.vertexAttribIPointer(S,C,L,H,X):n.vertexAttribPointer(S,C,L,O,H,X)}function M(S,C,L,O){_();const H=O.attributes,X=L.getAttributes(),$=C.defaultAttributeValues;for(const J in X){const W=X[J];if(W.location>=0){let re=H[J];if(re===void 0&&(J==="instanceMatrix"&&S.instanceMatrix&&(re=S.instanceMatrix),J==="instanceColor"&&S.instanceColor&&(re=S.instanceColor)),re!==void 0){const ue=re.normalized,ye=re.itemSize,ke=e.get(re);if(ke===void 0)continue;const ct=ke.buffer,dt=ke.type,rt=ke.bytesPerElement,Q=dt===n.INT||dt===n.UNSIGNED_INT||re.gpuType===Eu;if(re.isInterleavedBufferAttribute){const ne=re.data,xe=ne.stride,Fe=re.offset;if(ne.isInstancedInterleavedBuffer){for(let Ie=0;Ie<W.locationSize;Ie++)d(W.location+Ie,ne.meshPerAttribute);S.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let Ie=0;Ie<W.locationSize;Ie++)g(W.location+Ie);n.bindBuffer(n.ARRAY_BUFFER,ct);for(let Ie=0;Ie<W.locationSize;Ie++)x(W.location+Ie,ye/W.locationSize,dt,ue,xe*rt,(Fe+ye/W.locationSize*Ie)*rt,Q)}else{if(re.isInstancedBufferAttribute){for(let ne=0;ne<W.locationSize;ne++)d(W.location+ne,re.meshPerAttribute);S.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let ne=0;ne<W.locationSize;ne++)g(W.location+ne);n.bindBuffer(n.ARRAY_BUFFER,ct);for(let ne=0;ne<W.locationSize;ne++)x(W.location+ne,ye/W.locationSize,dt,ue,ye*rt,ye/W.locationSize*ne*rt,Q)}}else if($!==void 0){const ue=$[J];if(ue!==void 0)switch(ue.length){case 2:n.vertexAttrib2fv(W.location,ue);break;case 3:n.vertexAttrib3fv(W.location,ue);break;case 4:n.vertexAttrib4fv(W.location,ue);break;default:n.vertexAttrib1fv(W.location,ue)}}}}v()}function E(){T();for(const S in i){const C=i[S];for(const L in C){const O=C[L];for(const H in O)f(O[H].object),delete O[H];delete C[L]}delete i[S]}}function b(S){if(i[S.id]===void 0)return;const C=i[S.id];for(const L in C){const O=C[L];for(const H in O)f(O[H].object),delete O[H];delete C[L]}delete i[S.id]}function A(S){for(const C in i){const L=i[C];if(L[S.id]===void 0)continue;const O=L[S.id];for(const H in O)f(O[H].object),delete O[H];delete L[S.id]}}function T(){y(),o=!0,s!==r&&(s=r,c(s.object))}function y(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:T,resetDefaultState:y,dispose:E,releaseStatesOfGeometry:b,releaseStatesOfProgram:A,initAttributes:_,enableAttribute:g,disableUnusedAttributes:v}}function Dx(n,e,t){let i;function r(c){i=c}function s(c,f){n.drawArrays(i,c,f),t.update(f,i,1)}function o(c,f,h){h!==0&&(n.drawArraysInstanced(i,c,f,h),t.update(f,i,h))}function a(c,f,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,f,0,h);let p=0;for(let m=0;m<h;m++)p+=f[m];t.update(p,i,1)}function l(c,f,h,u){if(h===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<c.length;m++)o(c[m],f[m],u[m]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,f,0,u,0,h);let m=0;for(let _=0;_<h;_++)m+=f[_]*u[_];t.update(m,i,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Lx(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const A=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(A){return!(A!==Jn&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){const T=A===xo&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==fi&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==ci&&!T)}function l(A){if(A==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const f=l(c);f!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);const h=t.logarithmicDepthBuffer===!0,u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),x=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=m>0,b=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:g,maxAttributes:d,maxVertexUniforms:v,maxVaryings:x,maxFragmentUniforms:M,vertexTextures:E,maxSamples:b}}function Ux(n){const e=this;let t=null,i=0,r=!1,s=!1;const o=new Wi,a=new $e,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){const p=h.length!==0||u||i!==0||r;return r=u,i=h.length,p},this.beginShadows=function(){s=!0,f(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,u){t=f(h,u,0)},this.setState=function(h,u,p){const m=h.clippingPlanes,_=h.clipIntersection,g=h.clipShadows,d=n.get(h);if(!r||m===null||m.length===0||s&&!g)s?f(null):c();else{const v=s?0:i,x=v*4;let M=d.clippingState||null;l.value=M,M=f(m,u,x,p);for(let E=0;E!==x;++E)M[E]=t[E];d.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function f(h,u,p,m){const _=h!==null?h.length:0;let g=null;if(_!==0){if(g=l.value,m!==!0||g===null){const d=p+_*4,v=u.matrixWorldInverse;a.getNormalMatrix(v),(g===null||g.length<d)&&(g=new Float32Array(d));for(let x=0,M=p;x!==_;++x,M+=4)o.copy(h[x]).applyMatrix4(v,a),o.normal.toArray(g,M),g[M+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,g}}function Nx(n){let e=new WeakMap;function t(o,a){return a===fc?o.mapping=Ss:a===dc&&(o.mapping=bs),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===fc||a===dc)if(e.has(o)){const l=e.get(o).texture;return t(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new Ug(l.height);return c.fromEquirectangularTexture(n,o),e.set(o,c),o.addEventListener("dispose",r),t(c.texture,o.mapping)}else return null}}return o}function r(o){const a=o.target;a.removeEventListener("dispose",r);const l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}const ls=4,tf=[.125,.215,.35,.446,.526,.582],xr=20,zl=new $d,nf=new Ze;let Fl=null,Ol=0,kl=0,Bl=!1;const gr=(1+Math.sqrt(5))/2,ts=1/gr,rf=[new F(-gr,ts,0),new F(gr,ts,0),new F(-ts,0,gr),new F(ts,0,gr),new F(0,gr,-ts),new F(0,gr,ts),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)],zx=new F;class sf{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100,s={}){const{size:o=256,position:a=zx}=s;Fl=this._renderer.getRenderTarget(),Ol=this._renderer.getActiveCubeFace(),kl=this._renderer.getActiveMipmapLevel(),Bl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,r,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=lf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=af(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Fl,Ol,kl),this._renderer.xr.enabled=Bl,e.scissorTest=!1,jo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ss||e.mapping===bs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Fl=this._renderer.getRenderTarget(),Ol=this._renderer.getActiveCubeFace(),kl=this._renderer.getActiveMipmapLevel(),Bl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Zn,minFilter:Zn,generateMipmaps:!1,type:xo,format:Jn,colorSpace:Es,depthBuffer:!1},r=of(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=of(e,t,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Fx(s)),this._blurMaterial=Ox(s,e,t)}return r}_compileMaterial(e){const t=new Xt(this._lodPlanes[0],e);this._renderer.compile(t,zl)}_sceneToCubeUV(e,t,i,r,s){const l=new Nn(90,1,t,i),c=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,p=h.toneMapping;h.getClearColor(nf),h.toneMapping=Ji,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(r),h.clearDepth(),h.setRenderTarget(null));const _=new mn({name:"PMREM.Background",side:Mn,depthWrite:!1,depthTest:!1}),g=new Xt(new pi,_);let d=!1;const v=e.background;v?v.isColor&&(_.color.copy(v),e.background=null,d=!0):(_.color.copy(nf),d=!0);for(let x=0;x<6;x++){const M=x%3;M===0?(l.up.set(0,c[x],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+f[x],s.y,s.z)):M===1?(l.up.set(0,0,c[x]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+f[x],s.z)):(l.up.set(0,c[x],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+f[x]));const E=this._cubeSize;jo(r,M*E,x>2?E:0,E,E),h.setRenderTarget(r),d&&h.render(g,l),h.render(e,l)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=p,h.autoClear=u,e.background=v}_textureToCubeUV(e,t){const i=this._renderer,r=e.mapping===Ss||e.mapping===bs;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=lf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=af());const s=r?this._cubemapMaterial:this._equirectMaterial,o=new Xt(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;const l=this._cubeSize;jo(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,zl)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=rf[(r-s-1)%rf.length];this._blur(e,s-1,s,o,a)}t.autoClear=i}_blur(e,t,i,r,s){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,r,"latitudinal",s),this._halfBlur(o,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const f=3,h=new Xt(this._lodPlanes[r],c),u=c.uniforms,p=this._sizeLods[i]-1,m=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*xr-1),_=s/m,g=isFinite(s)?1+Math.floor(f*_):xr;g>xr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${xr}`);const d=[];let v=0;for(let A=0;A<xr;++A){const T=A/_,y=Math.exp(-T*T/2);d.push(y),A===0?v+=y:A<g&&(v+=2*y)}for(let A=0;A<d.length;A++)d[A]=d[A]/v;u.envMap.value=e.texture,u.samples.value=g,u.weights.value=d,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);const{_lodMax:x}=this;u.dTheta.value=m,u.mipInt.value=x-i;const M=this._sizeLods[r],E=3*M*(r>x-ls?r-x+ls:0),b=4*(this._cubeSize-M);jo(t,E,b,3*M,2*M),l.setRenderTarget(t),l.render(h,zl)}}function Fx(n){const e=[],t=[],i=[];let r=n;const s=n-ls+1+tf.length;for(let o=0;o<s;o++){const a=Math.pow(2,r);t.push(a);let l=1/a;o>n-ls?l=tf[o-n+ls-1]:o===0&&(l=0),i.push(l);const c=1/(a-2),f=-c,h=1+c,u=[f,f,h,f,h,h,f,f,h,h,f,h],p=6,m=6,_=3,g=2,d=1,v=new Float32Array(_*m*p),x=new Float32Array(g*m*p),M=new Float32Array(d*m*p);for(let b=0;b<p;b++){const A=b%3*2/3-1,T=b>2?0:-1,y=[A,T,0,A+2/3,T,0,A+2/3,T+1,0,A,T,0,A+2/3,T+1,0,A,T+1,0];v.set(y,_*m*b),x.set(u,g*m*b);const S=[b,b,b,b,b,b];M.set(S,d*m*b)}const E=new nn;E.setAttribute("position",new kn(v,_)),E.setAttribute("uv",new kn(x,g)),E.setAttribute("faceIndex",new kn(M,d)),e.push(E),r>ls&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function of(n,e,t){const i=new tr(n,e,t);return i.texture.mapping=Ya,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function jo(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function Ox(n,e,t){const i=new Float32Array(xr),r=new F(0,1,0);return new Ni({name:"SphericalGaussianBlur",defines:{n:xr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Vu(),fragmentShader:`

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
		`,blending:Zi,depthTest:!1,depthWrite:!1})}function af(){return new Ni({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Vu(),fragmentShader:`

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
		`,blending:Zi,depthTest:!1,depthWrite:!1})}function lf(){return new Ni({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Vu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Zi,depthTest:!1,depthWrite:!1})}function Vu(){return`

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
	`}function kx(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){const l=a.mapping,c=l===fc||l===dc,f=l===Ss||l===bs;if(c||f){let h=e.get(a);const u=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return t===null&&(t=new sf(n)),h=c?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{const p=a.image;return c&&p&&p.height>0||f&&p&&r(p)?(t===null&&(t=new sf(n)),h=c?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",s),h.texture):null}}}return a}function r(a){let l=0;const c=6;for(let f=0;f<c;f++)a[f]!==void 0&&l++;return l===c}function s(a){const l=a.target;l.removeEventListener("dispose",s);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function Bx(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&co("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function Hx(n,e,t,i){const r={},s=new WeakMap;function o(h){const u=h.target;u.index!==null&&e.remove(u.index);for(const m in u.attributes)e.remove(u.attributes[m]);u.removeEventListener("dispose",o),delete r[u.id];const p=s.get(u);p&&(e.remove(p),s.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function a(h,u){return r[u.id]===!0||(u.addEventListener("dispose",o),r[u.id]=!0,t.memory.geometries++),u}function l(h){const u=h.attributes;for(const p in u)e.update(u[p],n.ARRAY_BUFFER)}function c(h){const u=[],p=h.index,m=h.attributes.position;let _=0;if(p!==null){const v=p.array;_=p.version;for(let x=0,M=v.length;x<M;x+=3){const E=v[x+0],b=v[x+1],A=v[x+2];u.push(E,b,b,A,A,E)}}else if(m!==void 0){const v=m.array;_=m.version;for(let x=0,M=v.length/3-1;x<M;x+=3){const E=x+0,b=x+1,A=x+2;u.push(E,b,b,A,A,E)}}else return;const g=new(zd(u)?Bd:kd)(u,1);g.version=_;const d=s.get(h);d&&e.remove(d),s.set(h,g)}function f(h){const u=s.get(h);if(u){const p=h.index;p!==null&&u.version<p.version&&c(h)}else c(h);return s.get(h)}return{get:a,update:l,getWireframeAttribute:f}}function Vx(n,e,t){let i;function r(u){i=u}let s,o;function a(u){s=u.type,o=u.bytesPerElement}function l(u,p){n.drawElements(i,p,s,u*o),t.update(p,i,1)}function c(u,p,m){m!==0&&(n.drawElementsInstanced(i,p,s,u*o,m),t.update(p,i,m))}function f(u,p,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,s,u,0,m);let g=0;for(let d=0;d<m;d++)g+=p[d];t.update(g,i,1)}function h(u,p,m,_){if(m===0)return;const g=e.get("WEBGL_multi_draw");if(g===null)for(let d=0;d<u.length;d++)c(u[d]/o,p[d],_[d]);else{g.multiDrawElementsInstancedWEBGL(i,p,0,s,u,0,_,0,m);let d=0;for(let v=0;v<m;v++)d+=p[v]*_[v];t.update(d,i,1)}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=f,this.renderMultiDrawInstances=h}function Gx(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function Wx(n,e,t){const i=new WeakMap,r=new Ot;function s(o,a,l){const c=o.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=f!==void 0?f.length:0;let u=i.get(a);if(u===void 0||u.count!==h){let S=function(){T.dispose(),i.delete(a),a.removeEventListener("dispose",S)};var p=S;u!==void 0&&u.texture.dispose();const m=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,d=a.morphAttributes.position||[],v=a.morphAttributes.normal||[],x=a.morphAttributes.color||[];let M=0;m===!0&&(M=1),_===!0&&(M=2),g===!0&&(M=3);let E=a.attributes.position.count*M,b=1;E>e.maxTextureSize&&(b=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);const A=new Float32Array(E*b*4*h),T=new Fd(A,E,b,h);T.type=ci,T.needsUpdate=!0;const y=M*4;for(let C=0;C<h;C++){const L=d[C],O=v[C],H=x[C],X=E*b*4*C;for(let $=0;$<L.count;$++){const J=$*y;m===!0&&(r.fromBufferAttribute(L,$),A[X+J+0]=r.x,A[X+J+1]=r.y,A[X+J+2]=r.z,A[X+J+3]=0),_===!0&&(r.fromBufferAttribute(O,$),A[X+J+4]=r.x,A[X+J+5]=r.y,A[X+J+6]=r.z,A[X+J+7]=0),g===!0&&(r.fromBufferAttribute(H,$),A[X+J+8]=r.x,A[X+J+9]=r.y,A[X+J+10]=r.z,A[X+J+11]=H.itemSize===4?r.w:1)}}u={count:h,texture:T,size:new et(E,b)},i.set(a,u),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let m=0;for(let g=0;g<c.length;g++)m+=c[g];const _=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(n,"morphTargetBaseInfluence",_),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:s}}function Xx(n,e,t,i){let r=new WeakMap;function s(l){const c=i.render.frame,f=l.geometry,h=e.get(l,f);if(r.get(h)!==c&&(e.update(h),r.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){const u=l.skeleton;r.get(u)!==c&&(u.update(),r.set(u,c))}return h}function o(){r=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:o}}const Kd=new cn,cf=new Fu(1,1),Zd=new Fd,Jd=new vg,Qd=new Gd,uf=[],hf=[],ff=new Float32Array(16),df=new Float32Array(9),pf=new Float32Array(4);function Ds(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=uf[r];if(s===void 0&&(s=new Float32Array(r),uf[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function jt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Kt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Qa(n,e){let t=hf[e];t===void 0&&(t=new Int32Array(e),hf[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function qx(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Yx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;n.uniform2fv(this.addr,e),Kt(t,e)}}function $x(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(jt(t,e))return;n.uniform3fv(this.addr,e),Kt(t,e)}}function jx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;n.uniform4fv(this.addr,e),Kt(t,e)}}function Kx(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(jt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Kt(t,e)}else{if(jt(t,i))return;pf.set(i),n.uniformMatrix2fv(this.addr,!1,pf),Kt(t,i)}}function Zx(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(jt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Kt(t,e)}else{if(jt(t,i))return;df.set(i),n.uniformMatrix3fv(this.addr,!1,df),Kt(t,i)}}function Jx(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(jt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Kt(t,e)}else{if(jt(t,i))return;ff.set(i),n.uniformMatrix4fv(this.addr,!1,ff),Kt(t,i)}}function Qx(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function e1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;n.uniform2iv(this.addr,e),Kt(t,e)}}function t1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(jt(t,e))return;n.uniform3iv(this.addr,e),Kt(t,e)}}function n1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;n.uniform4iv(this.addr,e),Kt(t,e)}}function i1(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function r1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;n.uniform2uiv(this.addr,e),Kt(t,e)}}function s1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(jt(t,e))return;n.uniform3uiv(this.addr,e),Kt(t,e)}}function o1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;n.uniform4uiv(this.addr,e),Kt(t,e)}}function a1(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(cf.compareFunction=Nd,s=cf):s=Kd,t.setTexture2D(e||s,r)}function l1(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Jd,r)}function c1(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||Qd,r)}function u1(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||Zd,r)}function h1(n){switch(n){case 5126:return qx;case 35664:return Yx;case 35665:return $x;case 35666:return jx;case 35674:return Kx;case 35675:return Zx;case 35676:return Jx;case 5124:case 35670:return Qx;case 35667:case 35671:return e1;case 35668:case 35672:return t1;case 35669:case 35673:return n1;case 5125:return i1;case 36294:return r1;case 36295:return s1;case 36296:return o1;case 35678:case 36198:case 36298:case 36306:case 35682:return a1;case 35679:case 36299:case 36307:return l1;case 35680:case 36300:case 36308:case 36293:return c1;case 36289:case 36303:case 36311:case 36292:return u1}}function f1(n,e){n.uniform1fv(this.addr,e)}function d1(n,e){const t=Ds(e,this.size,2);n.uniform2fv(this.addr,t)}function p1(n,e){const t=Ds(e,this.size,3);n.uniform3fv(this.addr,t)}function m1(n,e){const t=Ds(e,this.size,4);n.uniform4fv(this.addr,t)}function g1(n,e){const t=Ds(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function v1(n,e){const t=Ds(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function _1(n,e){const t=Ds(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function x1(n,e){n.uniform1iv(this.addr,e)}function M1(n,e){n.uniform2iv(this.addr,e)}function y1(n,e){n.uniform3iv(this.addr,e)}function S1(n,e){n.uniform4iv(this.addr,e)}function b1(n,e){n.uniform1uiv(this.addr,e)}function E1(n,e){n.uniform2uiv(this.addr,e)}function T1(n,e){n.uniform3uiv(this.addr,e)}function w1(n,e){n.uniform4uiv(this.addr,e)}function A1(n,e,t){const i=this.cache,r=e.length,s=Qa(t,r);jt(i,s)||(n.uniform1iv(this.addr,s),Kt(i,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||Kd,s[o])}function R1(n,e,t){const i=this.cache,r=e.length,s=Qa(t,r);jt(i,s)||(n.uniform1iv(this.addr,s),Kt(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||Jd,s[o])}function C1(n,e,t){const i=this.cache,r=e.length,s=Qa(t,r);jt(i,s)||(n.uniform1iv(this.addr,s),Kt(i,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||Qd,s[o])}function P1(n,e,t){const i=this.cache,r=e.length,s=Qa(t,r);jt(i,s)||(n.uniform1iv(this.addr,s),Kt(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||Zd,s[o])}function I1(n){switch(n){case 5126:return f1;case 35664:return d1;case 35665:return p1;case 35666:return m1;case 35674:return g1;case 35675:return v1;case 35676:return _1;case 5124:case 35670:return x1;case 35667:case 35671:return M1;case 35668:case 35672:return y1;case 35669:case 35673:return S1;case 5125:return b1;case 36294:return E1;case 36295:return T1;case 36296:return w1;case 35678:case 36198:case 36298:case 36306:case 35682:return A1;case 35679:case 36299:case 36307:return R1;case 35680:case 36300:case 36308:case 36293:return C1;case 36289:case 36303:case 36311:case 36292:return P1}}class D1{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=h1(t.type)}}class L1{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=I1(t.type)}}class U1{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,t[a.id],i)}}}const Hl=/(\w+)(\])?(\[|\.)?/g;function mf(n,e){n.seq.push(e),n.map[e.id]=e}function N1(n,e,t){const i=n.name,r=i.length;for(Hl.lastIndex=0;;){const s=Hl.exec(i),o=Hl.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){mf(t,c===void 0?new D1(a,n,e):new L1(a,n,e));break}else{let h=t.map[a];h===void 0&&(h=new U1(a),mf(t,h)),t=h}}}class aa{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);N1(s,o,this)}}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){const a=t[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in t&&i.push(o)}return i}}function gf(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const z1=37297;let F1=0;function O1(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}const vf=new $e;function k1(n){ht._getMatrix(vf,ht.workingColorSpace,n);const e=`mat3( ${vf.elements.map(t=>t.toFixed(4))} )`;switch(ht.getTransfer(n)){case wa:return[e,"LinearTransferOETF"];case St:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function _f(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+O1(n.getShaderSource(e),a)}else return s}function B1(n,e){const t=k1(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function H1(n,e){let t;switch(e){case R0:t="Linear";break;case C0:t="Reinhard";break;case P0:t="Cineon";break;case I0:t="ACESFilmic";break;case L0:t="AgX";break;case U0:t="Neutral";break;case D0:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Ko=new F;function V1(){ht.getLuminanceCoefficients(Ko);const n=Ko.x.toFixed(4),e=Ko.y.toFixed(4),t=Ko.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function G1(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ys).join(`
`)}function W1(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function X1(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),o=s.name;let a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Ys(n){return n!==""}function xf(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Mf(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const q1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Xc(n){return n.replace(q1,$1)}const Y1=new Map;function $1(n,e){let t=Ke[e];if(t===void 0){const i=Y1.get(e);if(i!==void 0)t=Ke[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Xc(t)}const j1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function yf(n){return n.replace(j1,K1)}function K1(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Sf(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function Z1(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===qa?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===a0?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Si&&(e="SHADOWMAP_TYPE_VSM"),e}function J1(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Ss:case bs:e="ENVMAP_TYPE_CUBE";break;case Ya:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Q1(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===bs&&(e="ENVMAP_MODE_REFRACTION"),e}function eM(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case bu:e="ENVMAP_BLENDING_MULTIPLY";break;case w0:e="ENVMAP_BLENDING_MIX";break;case A0:e="ENVMAP_BLENDING_ADD";break}return e}function tM(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function nM(n,e,t,i){const r=n.getContext(),s=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=Z1(t),c=J1(t),f=Q1(t),h=eM(t),u=tM(t),p=G1(t),m=W1(s),_=r.createProgram();let g,d,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Ys).join(`
`),g.length>0&&(g+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Ys).join(`
`),d.length>0&&(d+=`
`)):(g=[Sf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ys).join(`
`),d=[Sf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+f:"",t.envMap?"#define "+h:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ji?"#define TONE_MAPPING":"",t.toneMapping!==Ji?Ke.tonemapping_pars_fragment:"",t.toneMapping!==Ji?H1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ke.colorspace_pars_fragment,B1("linearToOutputTexel",t.outputColorSpace),V1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ys).join(`
`)),o=Xc(o),o=xf(o,t),o=Mf(o,t),a=Xc(a),a=xf(a,t),a=Mf(a,t),o=yf(o),a=yf(a),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,d=["#define varying in",t.glslVersion===Rh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Rh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);const x=v+g+o,M=v+d+a,E=gf(r,r.VERTEX_SHADER,x),b=gf(r,r.FRAGMENT_SHADER,M);r.attachShader(_,E),r.attachShader(_,b),t.index0AttributeName!==void 0?r.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(_,0,"position"),r.linkProgram(_);function A(C){if(n.debug.checkShaderErrors){const L=r.getProgramInfoLog(_)||"",O=r.getShaderInfoLog(E)||"",H=r.getShaderInfoLog(b)||"",X=L.trim(),$=O.trim(),J=H.trim();let W=!0,re=!0;if(r.getProgramParameter(_,r.LINK_STATUS)===!1)if(W=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,_,E,b);else{const ue=_f(r,E,"vertex"),ye=_f(r,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(_,r.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+X+`
`+ue+`
`+ye)}else X!==""?console.warn("THREE.WebGLProgram: Program Info Log:",X):($===""||J==="")&&(re=!1);re&&(C.diagnostics={runnable:W,programLog:X,vertexShader:{log:$,prefix:g},fragmentShader:{log:J,prefix:d}})}r.deleteShader(E),r.deleteShader(b),T=new aa(r,_),y=X1(r,_)}let T;this.getUniforms=function(){return T===void 0&&A(this),T};let y;this.getAttributes=function(){return y===void 0&&A(this),y};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=r.getProgramParameter(_,z1)),S},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=F1++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=E,this.fragmentShader=b,this}let iM=0;class rM{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new sM(e),t.set(e,i)),i}}class sM{constructor(e){this.id=iM++,this.code=e,this.usedTimes=0}}function oM(n,e,t,i,r,s,o){const a=new Uu,l=new rM,c=new Set,f=[],h=r.logarithmicDepthBuffer,u=r.vertexTextures;let p=r.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(y){return c.add(y),y===0?"uv":`uv${y}`}function g(y,S,C,L,O){const H=L.fog,X=O.geometry,$=y.isMeshStandardMaterial?L.environment:null,J=(y.isMeshStandardMaterial?t:e).get(y.envMap||$),W=J&&J.mapping===Ya?J.image.height:null,re=m[y.type];y.precision!==null&&(p=r.getMaxPrecision(y.precision),p!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",p,"instead."));const ue=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,ye=ue!==void 0?ue.length:0;let ke=0;X.morphAttributes.position!==void 0&&(ke=1),X.morphAttributes.normal!==void 0&&(ke=2),X.morphAttributes.color!==void 0&&(ke=3);let ct,dt,rt,Q;if(re){const gt=oi[re];ct=gt.vertexShader,dt=gt.fragmentShader}else ct=y.vertexShader,dt=y.fragmentShader,l.update(y),rt=l.getVertexShaderID(y),Q=l.getFragmentShaderID(y);const ne=n.getRenderTarget(),xe=n.state.buffers.depth.getReversed(),Fe=O.isInstancedMesh===!0,Ie=O.isBatchedMesh===!0,st=!!y.map,rn=!!y.matcap,U=!!J,Rt=!!y.aoMap,Xe=!!y.lightMap,Be=!!y.bumpMap,Te=!!y.normalMap,Ct=!!y.displacementMap,we=!!y.emissiveMap,je=!!y.metalnessMap,Zt=!!y.roughnessMap,kt=y.anisotropy>0,I=y.clearcoat>0,w=y.dispersion>0,G=y.iridescence>0,Z=y.sheen>0,ie=y.transmission>0,K=kt&&!!y.anisotropyMap,Pe=I&&!!y.clearcoatMap,he=I&&!!y.clearcoatNormalMap,Ae=I&&!!y.clearcoatRoughnessMap,Re=G&&!!y.iridescenceMap,ae=G&&!!y.iridescenceThicknessMap,ve=Z&&!!y.sheenColorMap,Oe=Z&&!!y.sheenRoughnessMap,Ce=!!y.specularMap,me=!!y.specularColorMap,Ye=!!y.specularIntensityMap,z=ie&&!!y.transmissionMap,le=ie&&!!y.thicknessMap,fe=!!y.gradientMap,Me=!!y.alphaMap,se=y.alphaTest>0,ee=!!y.alphaHash,Ee=!!y.extensions;let Ge=Ji;y.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(Ge=n.toneMapping);const Tt={shaderID:re,shaderType:y.type,shaderName:y.name,vertexShader:ct,fragmentShader:dt,defines:y.defines,customVertexShaderID:rt,customFragmentShaderID:Q,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:p,batching:Ie,batchingColor:Ie&&O._colorsTexture!==null,instancing:Fe,instancingColor:Fe&&O.instanceColor!==null,instancingMorph:Fe&&O.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:ne===null?n.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:Es,alphaToCoverage:!!y.alphaToCoverage,map:st,matcap:rn,envMap:U,envMapMode:U&&J.mapping,envMapCubeUVHeight:W,aoMap:Rt,lightMap:Xe,bumpMap:Be,normalMap:Te,displacementMap:u&&Ct,emissiveMap:we,normalMapObjectSpace:Te&&y.normalMapType===O0,normalMapTangentSpace:Te&&y.normalMapType===Pu,metalnessMap:je,roughnessMap:Zt,anisotropy:kt,anisotropyMap:K,clearcoat:I,clearcoatMap:Pe,clearcoatNormalMap:he,clearcoatRoughnessMap:Ae,dispersion:w,iridescence:G,iridescenceMap:Re,iridescenceThicknessMap:ae,sheen:Z,sheenColorMap:ve,sheenRoughnessMap:Oe,specularMap:Ce,specularColorMap:me,specularIntensityMap:Ye,transmission:ie,transmissionMap:z,thicknessMap:le,gradientMap:fe,opaque:y.transparent===!1&&y.blending===ds&&y.alphaToCoverage===!1,alphaMap:Me,alphaTest:se,alphaHash:ee,combine:y.combine,mapUv:st&&_(y.map.channel),aoMapUv:Rt&&_(y.aoMap.channel),lightMapUv:Xe&&_(y.lightMap.channel),bumpMapUv:Be&&_(y.bumpMap.channel),normalMapUv:Te&&_(y.normalMap.channel),displacementMapUv:Ct&&_(y.displacementMap.channel),emissiveMapUv:we&&_(y.emissiveMap.channel),metalnessMapUv:je&&_(y.metalnessMap.channel),roughnessMapUv:Zt&&_(y.roughnessMap.channel),anisotropyMapUv:K&&_(y.anisotropyMap.channel),clearcoatMapUv:Pe&&_(y.clearcoatMap.channel),clearcoatNormalMapUv:he&&_(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ae&&_(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Re&&_(y.iridescenceMap.channel),iridescenceThicknessMapUv:ae&&_(y.iridescenceThicknessMap.channel),sheenColorMapUv:ve&&_(y.sheenColorMap.channel),sheenRoughnessMapUv:Oe&&_(y.sheenRoughnessMap.channel),specularMapUv:Ce&&_(y.specularMap.channel),specularColorMapUv:me&&_(y.specularColorMap.channel),specularIntensityMapUv:Ye&&_(y.specularIntensityMap.channel),transmissionMapUv:z&&_(y.transmissionMap.channel),thicknessMapUv:le&&_(y.thicknessMap.channel),alphaMapUv:Me&&_(y.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(Te||kt),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!X.attributes.uv&&(st||Me),fog:!!H,useFog:y.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:y.flatShading===!0&&y.wireframe===!1,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:xe,skinning:O.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:ye,morphTextureStride:ke,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ge,decodeVideoTexture:st&&y.map.isVideoTexture===!0&&ht.getTransfer(y.map.colorSpace)===St,decodeVideoTextureEmissive:we&&y.emissiveMap.isVideoTexture===!0&&ht.getTransfer(y.emissiveMap.colorSpace)===St,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===li,flipSided:y.side===Mn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Ee&&y.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ee&&y.extensions.multiDraw===!0||Ie)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Tt.vertexUv1s=c.has(1),Tt.vertexUv2s=c.has(2),Tt.vertexUv3s=c.has(3),c.clear(),Tt}function d(y){const S=[];if(y.shaderID?S.push(y.shaderID):(S.push(y.customVertexShaderID),S.push(y.customFragmentShaderID)),y.defines!==void 0)for(const C in y.defines)S.push(C),S.push(y.defines[C]);return y.isRawShaderMaterial===!1&&(v(S,y),x(S,y),S.push(n.outputColorSpace)),S.push(y.customProgramCacheKey),S.join()}function v(y,S){y.push(S.precision),y.push(S.outputColorSpace),y.push(S.envMapMode),y.push(S.envMapCubeUVHeight),y.push(S.mapUv),y.push(S.alphaMapUv),y.push(S.lightMapUv),y.push(S.aoMapUv),y.push(S.bumpMapUv),y.push(S.normalMapUv),y.push(S.displacementMapUv),y.push(S.emissiveMapUv),y.push(S.metalnessMapUv),y.push(S.roughnessMapUv),y.push(S.anisotropyMapUv),y.push(S.clearcoatMapUv),y.push(S.clearcoatNormalMapUv),y.push(S.clearcoatRoughnessMapUv),y.push(S.iridescenceMapUv),y.push(S.iridescenceThicknessMapUv),y.push(S.sheenColorMapUv),y.push(S.sheenRoughnessMapUv),y.push(S.specularMapUv),y.push(S.specularColorMapUv),y.push(S.specularIntensityMapUv),y.push(S.transmissionMapUv),y.push(S.thicknessMapUv),y.push(S.combine),y.push(S.fogExp2),y.push(S.sizeAttenuation),y.push(S.morphTargetsCount),y.push(S.morphAttributeCount),y.push(S.numDirLights),y.push(S.numPointLights),y.push(S.numSpotLights),y.push(S.numSpotLightMaps),y.push(S.numHemiLights),y.push(S.numRectAreaLights),y.push(S.numDirLightShadows),y.push(S.numPointLightShadows),y.push(S.numSpotLightShadows),y.push(S.numSpotLightShadowsWithMaps),y.push(S.numLightProbes),y.push(S.shadowMapType),y.push(S.toneMapping),y.push(S.numClippingPlanes),y.push(S.numClipIntersection),y.push(S.depthPacking)}function x(y,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),S.gradientMap&&a.enable(22),y.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),y.push(a.mask)}function M(y){const S=m[y.type];let C;if(S){const L=oi[S];C=Pg.clone(L.uniforms)}else C=y.uniforms;return C}function E(y,S){let C;for(let L=0,O=f.length;L<O;L++){const H=f[L];if(H.cacheKey===S){C=H,++C.usedTimes;break}}return C===void 0&&(C=new nM(n,S,y,s),f.push(C)),C}function b(y){if(--y.usedTimes===0){const S=f.indexOf(y);f[S]=f[f.length-1],f.pop(),y.destroy()}}function A(y){l.remove(y)}function T(){l.dispose()}return{getParameters:g,getProgramCacheKey:d,getUniforms:M,acquireProgram:E,releaseProgram:b,releaseShaderCache:A,programs:f,dispose:T}}function aM(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,l){n.get(o)[a]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function lM(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function bf(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Ef(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(h,u,p,m,_,g){let d=n[e];return d===void 0?(d={id:h.id,object:h,geometry:u,material:p,groupOrder:m,renderOrder:h.renderOrder,z:_,group:g},n[e]=d):(d.id=h.id,d.object=h,d.geometry=u,d.material=p,d.groupOrder=m,d.renderOrder=h.renderOrder,d.z=_,d.group=g),e++,d}function a(h,u,p,m,_,g){const d=o(h,u,p,m,_,g);p.transmission>0?i.push(d):p.transparent===!0?r.push(d):t.push(d)}function l(h,u,p,m,_,g){const d=o(h,u,p,m,_,g);p.transmission>0?i.unshift(d):p.transparent===!0?r.unshift(d):t.unshift(d)}function c(h,u){t.length>1&&t.sort(h||lM),i.length>1&&i.sort(u||bf),r.length>1&&r.sort(u||bf)}function f(){for(let h=e,u=n.length;h<u;h++){const p=n[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:a,unshift:l,finish:f,sort:c}}function cM(){let n=new WeakMap;function e(i,r){const s=n.get(i);let o;return s===void 0?(o=new Ef,n.set(i,[o])):r>=s.length?(o=new Ef,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function uM(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new F,color:new Ze};break;case"SpotLight":t={position:new F,direction:new F,color:new Ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new Ze,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new Ze,groundColor:new Ze};break;case"RectAreaLight":t={color:new Ze,position:new F,halfWidth:new F,halfHeight:new F};break}return n[e.id]=t,t}}}function hM(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let fM=0;function dM(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function pM(n){const e=new uM,t=hM(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new F);const r=new F,s=new Mt,o=new Mt;function a(c){let f=0,h=0,u=0;for(let y=0;y<9;y++)i.probe[y].set(0,0,0);let p=0,m=0,_=0,g=0,d=0,v=0,x=0,M=0,E=0,b=0,A=0;c.sort(dM);for(let y=0,S=c.length;y<S;y++){const C=c[y],L=C.color,O=C.intensity,H=C.distance,X=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)f+=L.r*O,h+=L.g*O,u+=L.b*O;else if(C.isLightProbe){for(let $=0;$<9;$++)i.probe[$].addScaledVector(C.sh.coefficients[$],O);A++}else if(C.isDirectionalLight){const $=e.get(C);if($.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const J=C.shadow,W=t.get(C);W.shadowIntensity=J.intensity,W.shadowBias=J.bias,W.shadowNormalBias=J.normalBias,W.shadowRadius=J.radius,W.shadowMapSize=J.mapSize,i.directionalShadow[p]=W,i.directionalShadowMap[p]=X,i.directionalShadowMatrix[p]=C.shadow.matrix,v++}i.directional[p]=$,p++}else if(C.isSpotLight){const $=e.get(C);$.position.setFromMatrixPosition(C.matrixWorld),$.color.copy(L).multiplyScalar(O),$.distance=H,$.coneCos=Math.cos(C.angle),$.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),$.decay=C.decay,i.spot[_]=$;const J=C.shadow;if(C.map&&(i.spotLightMap[E]=C.map,E++,J.updateMatrices(C),C.castShadow&&b++),i.spotLightMatrix[_]=J.matrix,C.castShadow){const W=t.get(C);W.shadowIntensity=J.intensity,W.shadowBias=J.bias,W.shadowNormalBias=J.normalBias,W.shadowRadius=J.radius,W.shadowMapSize=J.mapSize,i.spotShadow[_]=W,i.spotShadowMap[_]=X,M++}_++}else if(C.isRectAreaLight){const $=e.get(C);$.color.copy(L).multiplyScalar(O),$.halfWidth.set(C.width*.5,0,0),$.halfHeight.set(0,C.height*.5,0),i.rectArea[g]=$,g++}else if(C.isPointLight){const $=e.get(C);if($.color.copy(C.color).multiplyScalar(C.intensity),$.distance=C.distance,$.decay=C.decay,C.castShadow){const J=C.shadow,W=t.get(C);W.shadowIntensity=J.intensity,W.shadowBias=J.bias,W.shadowNormalBias=J.normalBias,W.shadowRadius=J.radius,W.shadowMapSize=J.mapSize,W.shadowCameraNear=J.camera.near,W.shadowCameraFar=J.camera.far,i.pointShadow[m]=W,i.pointShadowMap[m]=X,i.pointShadowMatrix[m]=C.shadow.matrix,x++}i.point[m]=$,m++}else if(C.isHemisphereLight){const $=e.get(C);$.skyColor.copy(C.color).multiplyScalar(O),$.groundColor.copy(C.groundColor).multiplyScalar(O),i.hemi[d]=$,d++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=pe.LTC_FLOAT_1,i.rectAreaLTC2=pe.LTC_FLOAT_2):(i.rectAreaLTC1=pe.LTC_HALF_1,i.rectAreaLTC2=pe.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=h,i.ambient[2]=u;const T=i.hash;(T.directionalLength!==p||T.pointLength!==m||T.spotLength!==_||T.rectAreaLength!==g||T.hemiLength!==d||T.numDirectionalShadows!==v||T.numPointShadows!==x||T.numSpotShadows!==M||T.numSpotMaps!==E||T.numLightProbes!==A)&&(i.directional.length=p,i.spot.length=_,i.rectArea.length=g,i.point.length=m,i.hemi.length=d,i.directionalShadow.length=v,i.directionalShadowMap.length=v,i.pointShadow.length=x,i.pointShadowMap.length=x,i.spotShadow.length=M,i.spotShadowMap.length=M,i.directionalShadowMatrix.length=v,i.pointShadowMatrix.length=x,i.spotLightMatrix.length=M+E-b,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=b,i.numLightProbes=A,T.directionalLength=p,T.pointLength=m,T.spotLength=_,T.rectAreaLength=g,T.hemiLength=d,T.numDirectionalShadows=v,T.numPointShadows=x,T.numSpotShadows=M,T.numSpotMaps=E,T.numLightProbes=A,i.version=fM++)}function l(c,f){let h=0,u=0,p=0,m=0,_=0;const g=f.matrixWorldInverse;for(let d=0,v=c.length;d<v;d++){const x=c[d];if(x.isDirectionalLight){const M=i.directional[h];M.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),M.direction.sub(r),M.direction.transformDirection(g),h++}else if(x.isSpotLight){const M=i.spot[p];M.position.setFromMatrixPosition(x.matrixWorld),M.position.applyMatrix4(g),M.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),M.direction.sub(r),M.direction.transformDirection(g),p++}else if(x.isRectAreaLight){const M=i.rectArea[m];M.position.setFromMatrixPosition(x.matrixWorld),M.position.applyMatrix4(g),o.identity(),s.copy(x.matrixWorld),s.premultiply(g),o.extractRotation(s),M.halfWidth.set(x.width*.5,0,0),M.halfHeight.set(0,x.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),m++}else if(x.isPointLight){const M=i.point[u];M.position.setFromMatrixPosition(x.matrixWorld),M.position.applyMatrix4(g),u++}else if(x.isHemisphereLight){const M=i.hemi[_];M.direction.setFromMatrixPosition(x.matrixWorld),M.direction.transformDirection(g),_++}}}return{setup:a,setupView:l,state:i}}function Tf(n){const e=new pM(n),t=[],i=[];function r(f){c.camera=f,t.length=0,i.length=0}function s(f){t.push(f)}function o(f){i.push(f)}function a(){e.setup(t)}function l(f){e.setupView(t,f)}const c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function mM(n){let e=new WeakMap;function t(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new Tf(n),e.set(r,[a])):s>=o.length?(a=new Tf(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}const gM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,vM=`uniform sampler2D shadow_pass;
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
}`;function _M(n,e,t){let i=new ja;const r=new et,s=new et,o=new Ot,a=new Bg({depthPacking:F0}),l=new Hg,c={},f=t.maxTextureSize,h={[er]:Mn,[Mn]:er,[li]:li},u=new Ni({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new et},radius:{value:4}},vertexShader:gM,fragmentShader:vM}),p=u.clone();p.defines.HORIZONTAL_PASS=1;const m=new nn;m.setAttribute("position",new kn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Xt(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=qa;let d=this.type;this.render=function(b,A,T){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||b.length===0)return;const y=n.getRenderTarget(),S=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),L=n.state;L.setBlending(Zi),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);const O=d!==Si&&this.type===Si,H=d===Si&&this.type!==Si;for(let X=0,$=b.length;X<$;X++){const J=b[X],W=J.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;r.copy(W.mapSize);const re=W.getFrameExtents();if(r.multiply(re),s.copy(W.mapSize),(r.x>f||r.y>f)&&(r.x>f&&(s.x=Math.floor(f/re.x),r.x=s.x*re.x,W.mapSize.x=s.x),r.y>f&&(s.y=Math.floor(f/re.y),r.y=s.y*re.y,W.mapSize.y=s.y)),W.map===null||O===!0||H===!0){const ye=this.type!==Si?{minFilter:In,magFilter:In}:{};W.map!==null&&W.map.dispose(),W.map=new tr(r.x,r.y,ye),W.map.texture.name=J.name+".shadowMap",W.camera.updateProjectionMatrix()}n.setRenderTarget(W.map),n.clear();const ue=W.getViewportCount();for(let ye=0;ye<ue;ye++){const ke=W.getViewport(ye);o.set(s.x*ke.x,s.y*ke.y,s.x*ke.z,s.y*ke.w),L.viewport(o),W.updateMatrices(J,ye),i=W.getFrustum(),M(A,T,W.camera,J,this.type)}W.isPointLightShadow!==!0&&this.type===Si&&v(W,T),W.needsUpdate=!1}d=this.type,g.needsUpdate=!1,n.setRenderTarget(y,S,C)};function v(b,A){const T=e.update(_);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,p.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new tr(r.x,r.y)),u.uniforms.shadow_pass.value=b.map.texture,u.uniforms.resolution.value=b.mapSize,u.uniforms.radius.value=b.radius,n.setRenderTarget(b.mapPass),n.clear(),n.renderBufferDirect(A,null,T,u,_,null),p.uniforms.shadow_pass.value=b.mapPass.texture,p.uniforms.resolution.value=b.mapSize,p.uniforms.radius.value=b.radius,n.setRenderTarget(b.map),n.clear(),n.renderBufferDirect(A,null,T,p,_,null)}function x(b,A,T,y){let S=null;const C=T.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(C!==void 0)S=C;else if(S=T.isPointLight===!0?l:a,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){const L=S.uuid,O=A.uuid;let H=c[L];H===void 0&&(H={},c[L]=H);let X=H[O];X===void 0&&(X=S.clone(),H[O]=X,A.addEventListener("dispose",E)),S=X}if(S.visible=A.visible,S.wireframe=A.wireframe,y===Si?S.side=A.shadowSide!==null?A.shadowSide:A.side:S.side=A.shadowSide!==null?A.shadowSide:h[A.side],S.alphaMap=A.alphaMap,S.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,S.map=A.map,S.clipShadows=A.clipShadows,S.clippingPlanes=A.clippingPlanes,S.clipIntersection=A.clipIntersection,S.displacementMap=A.displacementMap,S.displacementScale=A.displacementScale,S.displacementBias=A.displacementBias,S.wireframeLinewidth=A.wireframeLinewidth,S.linewidth=A.linewidth,T.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const L=n.properties.get(S);L.light=T}return S}function M(b,A,T,y,S){if(b.visible===!1)return;if(b.layers.test(A.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&S===Si)&&(!b.frustumCulled||i.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,b.matrixWorld);const O=e.update(b),H=b.material;if(Array.isArray(H)){const X=O.groups;for(let $=0,J=X.length;$<J;$++){const W=X[$],re=H[W.materialIndex];if(re&&re.visible){const ue=x(b,re,y,S);b.onBeforeShadow(n,b,A,T,O,ue,W),n.renderBufferDirect(T,null,O,ue,b,W),b.onAfterShadow(n,b,A,T,O,ue,W)}}}else if(H.visible){const X=x(b,H,y,S);b.onBeforeShadow(n,b,A,T,O,X,null),n.renderBufferDirect(T,null,O,X,b,null),b.onAfterShadow(n,b,A,T,O,X,null)}}const L=b.children;for(let O=0,H=L.length;O<H;O++)M(L[O],A,T,y,S)}function E(b){b.target.removeEventListener("dispose",E);for(const T in c){const y=c[T],S=b.target.uuid;S in y&&(y[S].dispose(),delete y[S])}}}const xM={[sc]:oc,[ac]:uc,[lc]:hc,[ys]:cc,[oc]:sc,[uc]:ac,[hc]:lc,[cc]:ys};function MM(n,e){function t(){let z=!1;const le=new Ot;let fe=null;const Me=new Ot(0,0,0,0);return{setMask:function(se){fe!==se&&!z&&(n.colorMask(se,se,se,se),fe=se)},setLocked:function(se){z=se},setClear:function(se,ee,Ee,Ge,Tt){Tt===!0&&(se*=Ge,ee*=Ge,Ee*=Ge),le.set(se,ee,Ee,Ge),Me.equals(le)===!1&&(n.clearColor(se,ee,Ee,Ge),Me.copy(le))},reset:function(){z=!1,fe=null,Me.set(-1,0,0,0)}}}function i(){let z=!1,le=!1,fe=null,Me=null,se=null;return{setReversed:function(ee){if(le!==ee){const Ee=e.get("EXT_clip_control");ee?Ee.clipControlEXT(Ee.LOWER_LEFT_EXT,Ee.ZERO_TO_ONE_EXT):Ee.clipControlEXT(Ee.LOWER_LEFT_EXT,Ee.NEGATIVE_ONE_TO_ONE_EXT),le=ee;const Ge=se;se=null,this.setClear(Ge)}},getReversed:function(){return le},setTest:function(ee){ee?ne(n.DEPTH_TEST):xe(n.DEPTH_TEST)},setMask:function(ee){fe!==ee&&!z&&(n.depthMask(ee),fe=ee)},setFunc:function(ee){if(le&&(ee=xM[ee]),Me!==ee){switch(ee){case sc:n.depthFunc(n.NEVER);break;case oc:n.depthFunc(n.ALWAYS);break;case ac:n.depthFunc(n.LESS);break;case ys:n.depthFunc(n.LEQUAL);break;case lc:n.depthFunc(n.EQUAL);break;case cc:n.depthFunc(n.GEQUAL);break;case uc:n.depthFunc(n.GREATER);break;case hc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Me=ee}},setLocked:function(ee){z=ee},setClear:function(ee){se!==ee&&(le&&(ee=1-ee),n.clearDepth(ee),se=ee)},reset:function(){z=!1,fe=null,Me=null,se=null,le=!1}}}function r(){let z=!1,le=null,fe=null,Me=null,se=null,ee=null,Ee=null,Ge=null,Tt=null;return{setTest:function(gt){z||(gt?ne(n.STENCIL_TEST):xe(n.STENCIL_TEST))},setMask:function(gt){le!==gt&&!z&&(n.stencilMask(gt),le=gt)},setFunc:function(gt,gi,ni){(fe!==gt||Me!==gi||se!==ni)&&(n.stencilFunc(gt,gi,ni),fe=gt,Me=gi,se=ni)},setOp:function(gt,gi,ni){(ee!==gt||Ee!==gi||Ge!==ni)&&(n.stencilOp(gt,gi,ni),ee=gt,Ee=gi,Ge=ni)},setLocked:function(gt){z=gt},setClear:function(gt){Tt!==gt&&(n.clearStencil(gt),Tt=gt)},reset:function(){z=!1,le=null,fe=null,Me=null,se=null,ee=null,Ee=null,Ge=null,Tt=null}}}const s=new t,o=new i,a=new r,l=new WeakMap,c=new WeakMap;let f={},h={},u=new WeakMap,p=[],m=null,_=!1,g=null,d=null,v=null,x=null,M=null,E=null,b=null,A=new Ze(0,0,0),T=0,y=!1,S=null,C=null,L=null,O=null,H=null;const X=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let $=!1,J=0;const W=n.getParameter(n.VERSION);W.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(W)[1]),$=J>=1):W.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),$=J>=2);let re=null,ue={};const ye=n.getParameter(n.SCISSOR_BOX),ke=n.getParameter(n.VIEWPORT),ct=new Ot().fromArray(ye),dt=new Ot().fromArray(ke);function rt(z,le,fe,Me){const se=new Uint8Array(4),ee=n.createTexture();n.bindTexture(z,ee),n.texParameteri(z,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(z,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ee=0;Ee<fe;Ee++)z===n.TEXTURE_3D||z===n.TEXTURE_2D_ARRAY?n.texImage3D(le,0,n.RGBA,1,1,Me,0,n.RGBA,n.UNSIGNED_BYTE,se):n.texImage2D(le+Ee,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,se);return ee}const Q={};Q[n.TEXTURE_2D]=rt(n.TEXTURE_2D,n.TEXTURE_2D,1),Q[n.TEXTURE_CUBE_MAP]=rt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Q[n.TEXTURE_2D_ARRAY]=rt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Q[n.TEXTURE_3D]=rt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ne(n.DEPTH_TEST),o.setFunc(ys),Be(!1),Te(Sh),ne(n.CULL_FACE),Rt(Zi);function ne(z){f[z]!==!0&&(n.enable(z),f[z]=!0)}function xe(z){f[z]!==!1&&(n.disable(z),f[z]=!1)}function Fe(z,le){return h[z]!==le?(n.bindFramebuffer(z,le),h[z]=le,z===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=le),z===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=le),!0):!1}function Ie(z,le){let fe=p,Me=!1;if(z){fe=u.get(le),fe===void 0&&(fe=[],u.set(le,fe));const se=z.textures;if(fe.length!==se.length||fe[0]!==n.COLOR_ATTACHMENT0){for(let ee=0,Ee=se.length;ee<Ee;ee++)fe[ee]=n.COLOR_ATTACHMENT0+ee;fe.length=se.length,Me=!0}}else fe[0]!==n.BACK&&(fe[0]=n.BACK,Me=!0);Me&&n.drawBuffers(fe)}function st(z){return m!==z?(n.useProgram(z),m=z,!0):!1}const rn={[_r]:n.FUNC_ADD,[c0]:n.FUNC_SUBTRACT,[u0]:n.FUNC_REVERSE_SUBTRACT};rn[h0]=n.MIN,rn[f0]=n.MAX;const U={[d0]:n.ZERO,[p0]:n.ONE,[m0]:n.SRC_COLOR,[ic]:n.SRC_ALPHA,[y0]:n.SRC_ALPHA_SATURATE,[x0]:n.DST_COLOR,[v0]:n.DST_ALPHA,[g0]:n.ONE_MINUS_SRC_COLOR,[rc]:n.ONE_MINUS_SRC_ALPHA,[M0]:n.ONE_MINUS_DST_COLOR,[_0]:n.ONE_MINUS_DST_ALPHA,[S0]:n.CONSTANT_COLOR,[b0]:n.ONE_MINUS_CONSTANT_COLOR,[E0]:n.CONSTANT_ALPHA,[T0]:n.ONE_MINUS_CONSTANT_ALPHA};function Rt(z,le,fe,Me,se,ee,Ee,Ge,Tt,gt){if(z===Zi){_===!0&&(xe(n.BLEND),_=!1);return}if(_===!1&&(ne(n.BLEND),_=!0),z!==l0){if(z!==g||gt!==y){if((d!==_r||M!==_r)&&(n.blendEquation(n.FUNC_ADD),d=_r,M=_r),gt)switch(z){case ds:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case bh:n.blendFunc(n.ONE,n.ONE);break;case Eh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Th:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case ds:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case bh:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Eh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Th:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}v=null,x=null,E=null,b=null,A.set(0,0,0),T=0,g=z,y=gt}return}se=se||le,ee=ee||fe,Ee=Ee||Me,(le!==d||se!==M)&&(n.blendEquationSeparate(rn[le],rn[se]),d=le,M=se),(fe!==v||Me!==x||ee!==E||Ee!==b)&&(n.blendFuncSeparate(U[fe],U[Me],U[ee],U[Ee]),v=fe,x=Me,E=ee,b=Ee),(Ge.equals(A)===!1||Tt!==T)&&(n.blendColor(Ge.r,Ge.g,Ge.b,Tt),A.copy(Ge),T=Tt),g=z,y=!1}function Xe(z,le){z.side===li?xe(n.CULL_FACE):ne(n.CULL_FACE);let fe=z.side===Mn;le&&(fe=!fe),Be(fe),z.blending===ds&&z.transparent===!1?Rt(Zi):Rt(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),s.setMask(z.colorWrite);const Me=z.stencilWrite;a.setTest(Me),Me&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),we(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?ne(n.SAMPLE_ALPHA_TO_COVERAGE):xe(n.SAMPLE_ALPHA_TO_COVERAGE)}function Be(z){S!==z&&(z?n.frontFace(n.CW):n.frontFace(n.CCW),S=z)}function Te(z){z!==r0?(ne(n.CULL_FACE),z!==C&&(z===Sh?n.cullFace(n.BACK):z===s0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):xe(n.CULL_FACE),C=z}function Ct(z){z!==L&&($&&n.lineWidth(z),L=z)}function we(z,le,fe){z?(ne(n.POLYGON_OFFSET_FILL),(O!==le||H!==fe)&&(n.polygonOffset(le,fe),O=le,H=fe)):xe(n.POLYGON_OFFSET_FILL)}function je(z){z?ne(n.SCISSOR_TEST):xe(n.SCISSOR_TEST)}function Zt(z){z===void 0&&(z=n.TEXTURE0+X-1),re!==z&&(n.activeTexture(z),re=z)}function kt(z,le,fe){fe===void 0&&(re===null?fe=n.TEXTURE0+X-1:fe=re);let Me=ue[fe];Me===void 0&&(Me={type:void 0,texture:void 0},ue[fe]=Me),(Me.type!==z||Me.texture!==le)&&(re!==fe&&(n.activeTexture(fe),re=fe),n.bindTexture(z,le||Q[z]),Me.type=z,Me.texture=le)}function I(){const z=ue[re];z!==void 0&&z.type!==void 0&&(n.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function w(){try{n.compressedTexImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function G(){try{n.compressedTexImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Z(){try{n.texSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ie(){try{n.texSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function K(){try{n.compressedTexSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Pe(){try{n.compressedTexSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function he(){try{n.texStorage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ae(){try{n.texStorage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Re(){try{n.texImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ae(){try{n.texImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ve(z){ct.equals(z)===!1&&(n.scissor(z.x,z.y,z.z,z.w),ct.copy(z))}function Oe(z){dt.equals(z)===!1&&(n.viewport(z.x,z.y,z.z,z.w),dt.copy(z))}function Ce(z,le){let fe=c.get(le);fe===void 0&&(fe=new WeakMap,c.set(le,fe));let Me=fe.get(z);Me===void 0&&(Me=n.getUniformBlockIndex(le,z.name),fe.set(z,Me))}function me(z,le){const Me=c.get(le).get(z);l.get(le)!==Me&&(n.uniformBlockBinding(le,Me,z.__bindingPointIndex),l.set(le,Me))}function Ye(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),f={},re=null,ue={},h={},u=new WeakMap,p=[],m=null,_=!1,g=null,d=null,v=null,x=null,M=null,E=null,b=null,A=new Ze(0,0,0),T=0,y=!1,S=null,C=null,L=null,O=null,H=null,ct.set(0,0,n.canvas.width,n.canvas.height),dt.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:ne,disable:xe,bindFramebuffer:Fe,drawBuffers:Ie,useProgram:st,setBlending:Rt,setMaterial:Xe,setFlipSided:Be,setCullFace:Te,setLineWidth:Ct,setPolygonOffset:we,setScissorTest:je,activeTexture:Zt,bindTexture:kt,unbindTexture:I,compressedTexImage2D:w,compressedTexImage3D:G,texImage2D:Re,texImage3D:ae,updateUBOMapping:Ce,uniformBlockBinding:me,texStorage2D:he,texStorage3D:Ae,texSubImage2D:Z,texSubImage3D:ie,compressedTexSubImage2D:K,compressedTexSubImage3D:Pe,scissor:ve,viewport:Oe,reset:Ye}}function yM(n,e,t,i,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new et,f=new WeakMap;let h;const u=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(I,w){return p?new OffscreenCanvas(I,w):Ra("canvas")}function _(I,w,G){let Z=1;const ie=kt(I);if((ie.width>G||ie.height>G)&&(Z=G/Math.max(ie.width,ie.height)),Z<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){const K=Math.floor(Z*ie.width),Pe=Math.floor(Z*ie.height);h===void 0&&(h=m(K,Pe));const he=w?m(K,Pe):h;return he.width=K,he.height=Pe,he.getContext("2d").drawImage(I,0,0,K,Pe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+K+"x"+Pe+")."),he}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),I;return I}function g(I){return I.generateMipmaps}function d(I){n.generateMipmap(I)}function v(I){return I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?n.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function x(I,w,G,Z,ie=!1){if(I!==null){if(n[I]!==void 0)return n[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let K=w;if(w===n.RED&&(G===n.FLOAT&&(K=n.R32F),G===n.HALF_FLOAT&&(K=n.R16F),G===n.UNSIGNED_BYTE&&(K=n.R8)),w===n.RED_INTEGER&&(G===n.UNSIGNED_BYTE&&(K=n.R8UI),G===n.UNSIGNED_SHORT&&(K=n.R16UI),G===n.UNSIGNED_INT&&(K=n.R32UI),G===n.BYTE&&(K=n.R8I),G===n.SHORT&&(K=n.R16I),G===n.INT&&(K=n.R32I)),w===n.RG&&(G===n.FLOAT&&(K=n.RG32F),G===n.HALF_FLOAT&&(K=n.RG16F),G===n.UNSIGNED_BYTE&&(K=n.RG8)),w===n.RG_INTEGER&&(G===n.UNSIGNED_BYTE&&(K=n.RG8UI),G===n.UNSIGNED_SHORT&&(K=n.RG16UI),G===n.UNSIGNED_INT&&(K=n.RG32UI),G===n.BYTE&&(K=n.RG8I),G===n.SHORT&&(K=n.RG16I),G===n.INT&&(K=n.RG32I)),w===n.RGB_INTEGER&&(G===n.UNSIGNED_BYTE&&(K=n.RGB8UI),G===n.UNSIGNED_SHORT&&(K=n.RGB16UI),G===n.UNSIGNED_INT&&(K=n.RGB32UI),G===n.BYTE&&(K=n.RGB8I),G===n.SHORT&&(K=n.RGB16I),G===n.INT&&(K=n.RGB32I)),w===n.RGBA_INTEGER&&(G===n.UNSIGNED_BYTE&&(K=n.RGBA8UI),G===n.UNSIGNED_SHORT&&(K=n.RGBA16UI),G===n.UNSIGNED_INT&&(K=n.RGBA32UI),G===n.BYTE&&(K=n.RGBA8I),G===n.SHORT&&(K=n.RGBA16I),G===n.INT&&(K=n.RGBA32I)),w===n.RGB&&(G===n.UNSIGNED_INT_5_9_9_9_REV&&(K=n.RGB9_E5),G===n.UNSIGNED_INT_10F_11F_11F_REV&&(K=n.R11F_G11F_B10F)),w===n.RGBA){const Pe=ie?wa:ht.getTransfer(Z);G===n.FLOAT&&(K=n.RGBA32F),G===n.HALF_FLOAT&&(K=n.RGBA16F),G===n.UNSIGNED_BYTE&&(K=Pe===St?n.SRGB8_ALPHA8:n.RGBA8),G===n.UNSIGNED_SHORT_4_4_4_4&&(K=n.RGBA4),G===n.UNSIGNED_SHORT_5_5_5_1&&(K=n.RGB5_A1)}return(K===n.R16F||K===n.R32F||K===n.RG16F||K===n.RG32F||K===n.RGBA16F||K===n.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function M(I,w){let G;return I?w===null||w===zr||w===so?G=n.DEPTH24_STENCIL8:w===ci?G=n.DEPTH32F_STENCIL8:w===ro&&(G=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===zr||w===so?G=n.DEPTH_COMPONENT24:w===ci?G=n.DEPTH_COMPONENT32F:w===ro&&(G=n.DEPTH_COMPONENT16),G}function E(I,w){return g(I)===!0||I.isFramebufferTexture&&I.minFilter!==In&&I.minFilter!==Zn?Math.log2(Math.max(w.width,w.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?w.mipmaps.length:1}function b(I){const w=I.target;w.removeEventListener("dispose",b),T(w),w.isVideoTexture&&f.delete(w)}function A(I){const w=I.target;w.removeEventListener("dispose",A),S(w)}function T(I){const w=i.get(I);if(w.__webglInit===void 0)return;const G=I.source,Z=u.get(G);if(Z){const ie=Z[w.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&y(I),Object.keys(Z).length===0&&u.delete(G)}i.remove(I)}function y(I){const w=i.get(I);n.deleteTexture(w.__webglTexture);const G=I.source,Z=u.get(G);delete Z[w.__cacheKey],o.memory.textures--}function S(I){const w=i.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),i.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(w.__webglFramebuffer[Z]))for(let ie=0;ie<w.__webglFramebuffer[Z].length;ie++)n.deleteFramebuffer(w.__webglFramebuffer[Z][ie]);else n.deleteFramebuffer(w.__webglFramebuffer[Z]);w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer[Z])}else{if(Array.isArray(w.__webglFramebuffer))for(let Z=0;Z<w.__webglFramebuffer.length;Z++)n.deleteFramebuffer(w.__webglFramebuffer[Z]);else n.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&n.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let Z=0;Z<w.__webglColorRenderbuffer.length;Z++)w.__webglColorRenderbuffer[Z]&&n.deleteRenderbuffer(w.__webglColorRenderbuffer[Z]);w.__webglDepthRenderbuffer&&n.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const G=I.textures;for(let Z=0,ie=G.length;Z<ie;Z++){const K=i.get(G[Z]);K.__webglTexture&&(n.deleteTexture(K.__webglTexture),o.memory.textures--),i.remove(G[Z])}i.remove(I)}let C=0;function L(){C=0}function O(){const I=C;return I>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+r.maxTextures),C+=1,I}function H(I){const w=[];return w.push(I.wrapS),w.push(I.wrapT),w.push(I.wrapR||0),w.push(I.magFilter),w.push(I.minFilter),w.push(I.anisotropy),w.push(I.internalFormat),w.push(I.format),w.push(I.type),w.push(I.generateMipmaps),w.push(I.premultiplyAlpha),w.push(I.flipY),w.push(I.unpackAlignment),w.push(I.colorSpace),w.join()}function X(I,w){const G=i.get(I);if(I.isVideoTexture&&je(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&G.__version!==I.version){const Z=I.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Q(G,I,w);return}}else I.isExternalTexture&&(G.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,G.__webglTexture,n.TEXTURE0+w)}function $(I,w){const G=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&G.__version!==I.version){Q(G,I,w);return}t.bindTexture(n.TEXTURE_2D_ARRAY,G.__webglTexture,n.TEXTURE0+w)}function J(I,w){const G=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&G.__version!==I.version){Q(G,I,w);return}t.bindTexture(n.TEXTURE_3D,G.__webglTexture,n.TEXTURE0+w)}function W(I,w){const G=i.get(I);if(I.version>0&&G.__version!==I.version){ne(G,I,w);return}t.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+w)}const re={[pc]:n.REPEAT,[Rr]:n.CLAMP_TO_EDGE,[mc]:n.MIRRORED_REPEAT},ue={[In]:n.NEAREST,[N0]:n.NEAREST_MIPMAP_NEAREST,[Co]:n.NEAREST_MIPMAP_LINEAR,[Zn]:n.LINEAR,[fl]:n.LINEAR_MIPMAP_NEAREST,[Cr]:n.LINEAR_MIPMAP_LINEAR},ye={[k0]:n.NEVER,[X0]:n.ALWAYS,[B0]:n.LESS,[Nd]:n.LEQUAL,[H0]:n.EQUAL,[W0]:n.GEQUAL,[V0]:n.GREATER,[G0]:n.NOTEQUAL};function ke(I,w){if(w.type===ci&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===Zn||w.magFilter===fl||w.magFilter===Co||w.magFilter===Cr||w.minFilter===Zn||w.minFilter===fl||w.minFilter===Co||w.minFilter===Cr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(I,n.TEXTURE_WRAP_S,re[w.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,re[w.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,re[w.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,ue[w.magFilter]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,ue[w.minFilter]),w.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,ye[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===In||w.minFilter!==Co&&w.minFilter!==Cr||w.type===ci&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){const G=e.get("EXT_texture_filter_anisotropic");n.texParameterf(I,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,r.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function ct(I,w){let G=!1;I.__webglInit===void 0&&(I.__webglInit=!0,w.addEventListener("dispose",b));const Z=w.source;let ie=u.get(Z);ie===void 0&&(ie={},u.set(Z,ie));const K=H(w);if(K!==I.__cacheKey){ie[K]===void 0&&(ie[K]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,G=!0),ie[K].usedTimes++;const Pe=ie[I.__cacheKey];Pe!==void 0&&(ie[I.__cacheKey].usedTimes--,Pe.usedTimes===0&&y(w)),I.__cacheKey=K,I.__webglTexture=ie[K].texture}return G}function dt(I,w,G){return Math.floor(Math.floor(I/G)/w)}function rt(I,w,G,Z){const K=I.updateRanges;if(K.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,w.width,w.height,G,Z,w.data);else{K.sort((ae,ve)=>ae.start-ve.start);let Pe=0;for(let ae=1;ae<K.length;ae++){const ve=K[Pe],Oe=K[ae],Ce=ve.start+ve.count,me=dt(Oe.start,w.width,4),Ye=dt(ve.start,w.width,4);Oe.start<=Ce+1&&me===Ye&&dt(Oe.start+Oe.count-1,w.width,4)===me?ve.count=Math.max(ve.count,Oe.start+Oe.count-ve.start):(++Pe,K[Pe]=Oe)}K.length=Pe+1;const he=n.getParameter(n.UNPACK_ROW_LENGTH),Ae=n.getParameter(n.UNPACK_SKIP_PIXELS),Re=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,w.width);for(let ae=0,ve=K.length;ae<ve;ae++){const Oe=K[ae],Ce=Math.floor(Oe.start/4),me=Math.ceil(Oe.count/4),Ye=Ce%w.width,z=Math.floor(Ce/w.width),le=me,fe=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ye),n.pixelStorei(n.UNPACK_SKIP_ROWS,z),t.texSubImage2D(n.TEXTURE_2D,0,Ye,z,le,fe,G,Z,w.data)}I.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,he),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ae),n.pixelStorei(n.UNPACK_SKIP_ROWS,Re)}}function Q(I,w,G){let Z=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(Z=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&(Z=n.TEXTURE_3D);const ie=ct(I,w),K=w.source;t.bindTexture(Z,I.__webglTexture,n.TEXTURE0+G);const Pe=i.get(K);if(K.version!==Pe.__version||ie===!0){t.activeTexture(n.TEXTURE0+G);const he=ht.getPrimaries(ht.workingColorSpace),Ae=w.colorSpace===Yi?null:ht.getPrimaries(w.colorSpace),Re=w.colorSpace===Yi||he===Ae?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re);let ae=_(w.image,!1,r.maxTextureSize);ae=Zt(w,ae);const ve=s.convert(w.format,w.colorSpace),Oe=s.convert(w.type);let Ce=x(w.internalFormat,ve,Oe,w.colorSpace,w.isVideoTexture);ke(Z,w);let me;const Ye=w.mipmaps,z=w.isVideoTexture!==!0,le=Pe.__version===void 0||ie===!0,fe=K.dataReady,Me=E(w,ae);if(w.isDepthTexture)Ce=M(w.format===ao,w.type),le&&(z?t.texStorage2D(n.TEXTURE_2D,1,Ce,ae.width,ae.height):t.texImage2D(n.TEXTURE_2D,0,Ce,ae.width,ae.height,0,ve,Oe,null));else if(w.isDataTexture)if(Ye.length>0){z&&le&&t.texStorage2D(n.TEXTURE_2D,Me,Ce,Ye[0].width,Ye[0].height);for(let se=0,ee=Ye.length;se<ee;se++)me=Ye[se],z?fe&&t.texSubImage2D(n.TEXTURE_2D,se,0,0,me.width,me.height,ve,Oe,me.data):t.texImage2D(n.TEXTURE_2D,se,Ce,me.width,me.height,0,ve,Oe,me.data);w.generateMipmaps=!1}else z?(le&&t.texStorage2D(n.TEXTURE_2D,Me,Ce,ae.width,ae.height),fe&&rt(w,ae,ve,Oe)):t.texImage2D(n.TEXTURE_2D,0,Ce,ae.width,ae.height,0,ve,Oe,ae.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){z&&le&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Me,Ce,Ye[0].width,Ye[0].height,ae.depth);for(let se=0,ee=Ye.length;se<ee;se++)if(me=Ye[se],w.format!==Jn)if(ve!==null)if(z){if(fe)if(w.layerUpdates.size>0){const Ee=ef(me.width,me.height,w.format,w.type);for(const Ge of w.layerUpdates){const Tt=me.data.subarray(Ge*Ee/me.data.BYTES_PER_ELEMENT,(Ge+1)*Ee/me.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,se,0,0,Ge,me.width,me.height,1,ve,Tt)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,se,0,0,0,me.width,me.height,ae.depth,ve,me.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,se,Ce,me.width,me.height,ae.depth,0,me.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else z?fe&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,se,0,0,0,me.width,me.height,ae.depth,ve,Oe,me.data):t.texImage3D(n.TEXTURE_2D_ARRAY,se,Ce,me.width,me.height,ae.depth,0,ve,Oe,me.data)}else{z&&le&&t.texStorage2D(n.TEXTURE_2D,Me,Ce,Ye[0].width,Ye[0].height);for(let se=0,ee=Ye.length;se<ee;se++)me=Ye[se],w.format!==Jn?ve!==null?z?fe&&t.compressedTexSubImage2D(n.TEXTURE_2D,se,0,0,me.width,me.height,ve,me.data):t.compressedTexImage2D(n.TEXTURE_2D,se,Ce,me.width,me.height,0,me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):z?fe&&t.texSubImage2D(n.TEXTURE_2D,se,0,0,me.width,me.height,ve,Oe,me.data):t.texImage2D(n.TEXTURE_2D,se,Ce,me.width,me.height,0,ve,Oe,me.data)}else if(w.isDataArrayTexture)if(z){if(le&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Me,Ce,ae.width,ae.height,ae.depth),fe)if(w.layerUpdates.size>0){const se=ef(ae.width,ae.height,w.format,w.type);for(const ee of w.layerUpdates){const Ee=ae.data.subarray(ee*se/ae.data.BYTES_PER_ELEMENT,(ee+1)*se/ae.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ee,ae.width,ae.height,1,ve,Oe,Ee)}w.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ae.width,ae.height,ae.depth,ve,Oe,ae.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ce,ae.width,ae.height,ae.depth,0,ve,Oe,ae.data);else if(w.isData3DTexture)z?(le&&t.texStorage3D(n.TEXTURE_3D,Me,Ce,ae.width,ae.height,ae.depth),fe&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ae.width,ae.height,ae.depth,ve,Oe,ae.data)):t.texImage3D(n.TEXTURE_3D,0,Ce,ae.width,ae.height,ae.depth,0,ve,Oe,ae.data);else if(w.isFramebufferTexture){if(le)if(z)t.texStorage2D(n.TEXTURE_2D,Me,Ce,ae.width,ae.height);else{let se=ae.width,ee=ae.height;for(let Ee=0;Ee<Me;Ee++)t.texImage2D(n.TEXTURE_2D,Ee,Ce,se,ee,0,ve,Oe,null),se>>=1,ee>>=1}}else if(Ye.length>0){if(z&&le){const se=kt(Ye[0]);t.texStorage2D(n.TEXTURE_2D,Me,Ce,se.width,se.height)}for(let se=0,ee=Ye.length;se<ee;se++)me=Ye[se],z?fe&&t.texSubImage2D(n.TEXTURE_2D,se,0,0,ve,Oe,me):t.texImage2D(n.TEXTURE_2D,se,Ce,ve,Oe,me);w.generateMipmaps=!1}else if(z){if(le){const se=kt(ae);t.texStorage2D(n.TEXTURE_2D,Me,Ce,se.width,se.height)}fe&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ve,Oe,ae)}else t.texImage2D(n.TEXTURE_2D,0,Ce,ve,Oe,ae);g(w)&&d(Z),Pe.__version=K.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function ne(I,w,G){if(w.image.length!==6)return;const Z=ct(I,w),ie=w.source;t.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+G);const K=i.get(ie);if(ie.version!==K.__version||Z===!0){t.activeTexture(n.TEXTURE0+G);const Pe=ht.getPrimaries(ht.workingColorSpace),he=w.colorSpace===Yi?null:ht.getPrimaries(w.colorSpace),Ae=w.colorSpace===Yi||Pe===he?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ae);const Re=w.isCompressedTexture||w.image[0].isCompressedTexture,ae=w.image[0]&&w.image[0].isDataTexture,ve=[];for(let ee=0;ee<6;ee++)!Re&&!ae?ve[ee]=_(w.image[ee],!0,r.maxCubemapSize):ve[ee]=ae?w.image[ee].image:w.image[ee],ve[ee]=Zt(w,ve[ee]);const Oe=ve[0],Ce=s.convert(w.format,w.colorSpace),me=s.convert(w.type),Ye=x(w.internalFormat,Ce,me,w.colorSpace),z=w.isVideoTexture!==!0,le=K.__version===void 0||Z===!0,fe=ie.dataReady;let Me=E(w,Oe);ke(n.TEXTURE_CUBE_MAP,w);let se;if(Re){z&&le&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Me,Ye,Oe.width,Oe.height);for(let ee=0;ee<6;ee++){se=ve[ee].mipmaps;for(let Ee=0;Ee<se.length;Ee++){const Ge=se[Ee];w.format!==Jn?Ce!==null?z?fe&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Ee,0,0,Ge.width,Ge.height,Ce,Ge.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Ee,Ye,Ge.width,Ge.height,0,Ge.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):z?fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Ee,0,0,Ge.width,Ge.height,Ce,me,Ge.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Ee,Ye,Ge.width,Ge.height,0,Ce,me,Ge.data)}}}else{if(se=w.mipmaps,z&&le){se.length>0&&Me++;const ee=kt(ve[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Me,Ye,ee.width,ee.height)}for(let ee=0;ee<6;ee++)if(ae){z?fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,ve[ee].width,ve[ee].height,Ce,me,ve[ee].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,Ye,ve[ee].width,ve[ee].height,0,Ce,me,ve[ee].data);for(let Ee=0;Ee<se.length;Ee++){const Tt=se[Ee].image[ee].image;z?fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Ee+1,0,0,Tt.width,Tt.height,Ce,me,Tt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Ee+1,Ye,Tt.width,Tt.height,0,Ce,me,Tt.data)}}else{z?fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,Ce,me,ve[ee]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,Ye,Ce,me,ve[ee]);for(let Ee=0;Ee<se.length;Ee++){const Ge=se[Ee];z?fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Ee+1,0,0,Ce,me,Ge.image[ee]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Ee+1,Ye,Ce,me,Ge.image[ee])}}}g(w)&&d(n.TEXTURE_CUBE_MAP),K.__version=ie.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function xe(I,w,G,Z,ie,K){const Pe=s.convert(G.format,G.colorSpace),he=s.convert(G.type),Ae=x(G.internalFormat,Pe,he,G.colorSpace),Re=i.get(w),ae=i.get(G);if(ae.__renderTarget=w,!Re.__hasExternalTextures){const ve=Math.max(1,w.width>>K),Oe=Math.max(1,w.height>>K);ie===n.TEXTURE_3D||ie===n.TEXTURE_2D_ARRAY?t.texImage3D(ie,K,Ae,ve,Oe,w.depth,0,Pe,he,null):t.texImage2D(ie,K,Ae,ve,Oe,0,Pe,he,null)}t.bindFramebuffer(n.FRAMEBUFFER,I),we(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Z,ie,ae.__webglTexture,0,Ct(w)):(ie===n.TEXTURE_2D||ie>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Z,ie,ae.__webglTexture,K),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Fe(I,w,G){if(n.bindRenderbuffer(n.RENDERBUFFER,I),w.depthBuffer){const Z=w.depthTexture,ie=Z&&Z.isDepthTexture?Z.type:null,K=M(w.stencilBuffer,ie),Pe=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,he=Ct(w);we(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,he,K,w.width,w.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,he,K,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,K,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Pe,n.RENDERBUFFER,I)}else{const Z=w.textures;for(let ie=0;ie<Z.length;ie++){const K=Z[ie],Pe=s.convert(K.format,K.colorSpace),he=s.convert(K.type),Ae=x(K.internalFormat,Pe,he,K.colorSpace),Re=Ct(w);G&&we(w)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Re,Ae,w.width,w.height):we(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Re,Ae,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,Ae,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ie(I,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,I),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Z=i.get(w.depthTexture);Z.__renderTarget=w,(!Z.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),X(w.depthTexture,0);const ie=Z.__webglTexture,K=Ct(w);if(w.depthTexture.format===oo)we(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ie,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ie,0);else if(w.depthTexture.format===ao)we(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ie,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ie,0);else throw new Error("Unknown depthTexture format")}function st(I){const w=i.get(I),G=I.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==I.depthTexture){const Z=I.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),Z){const ie=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,Z.removeEventListener("dispose",ie)};Z.addEventListener("dispose",ie),w.__depthDisposeCallback=ie}w.__boundDepthTexture=Z}if(I.depthTexture&&!w.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");const Z=I.texture.mipmaps;Z&&Z.length>0?Ie(w.__webglFramebuffer[0],I):Ie(w.__webglFramebuffer,I)}else if(G){w.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[Z]),w.__webglDepthbuffer[Z]===void 0)w.__webglDepthbuffer[Z]=n.createRenderbuffer(),Fe(w.__webglDepthbuffer[Z],I,!1);else{const ie=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,K=w.__webglDepthbuffer[Z];n.bindRenderbuffer(n.RENDERBUFFER,K),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,K)}}else{const Z=I.texture.mipmaps;if(Z&&Z.length>0?t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=n.createRenderbuffer(),Fe(w.__webglDepthbuffer,I,!1);else{const ie=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,K=w.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,K),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,K)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function rn(I,w,G){const Z=i.get(I);w!==void 0&&xe(Z.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),G!==void 0&&st(I)}function U(I){const w=I.texture,G=i.get(I),Z=i.get(w);I.addEventListener("dispose",A);const ie=I.textures,K=I.isWebGLCubeRenderTarget===!0,Pe=ie.length>1;if(Pe||(Z.__webglTexture===void 0&&(Z.__webglTexture=n.createTexture()),Z.__version=w.version,o.memory.textures++),K){G.__webglFramebuffer=[];for(let he=0;he<6;he++)if(w.mipmaps&&w.mipmaps.length>0){G.__webglFramebuffer[he]=[];for(let Ae=0;Ae<w.mipmaps.length;Ae++)G.__webglFramebuffer[he][Ae]=n.createFramebuffer()}else G.__webglFramebuffer[he]=n.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){G.__webglFramebuffer=[];for(let he=0;he<w.mipmaps.length;he++)G.__webglFramebuffer[he]=n.createFramebuffer()}else G.__webglFramebuffer=n.createFramebuffer();if(Pe)for(let he=0,Ae=ie.length;he<Ae;he++){const Re=i.get(ie[he]);Re.__webglTexture===void 0&&(Re.__webglTexture=n.createTexture(),o.memory.textures++)}if(I.samples>0&&we(I)===!1){G.__webglMultisampledFramebuffer=n.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let he=0;he<ie.length;he++){const Ae=ie[he];G.__webglColorRenderbuffer[he]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,G.__webglColorRenderbuffer[he]);const Re=s.convert(Ae.format,Ae.colorSpace),ae=s.convert(Ae.type),ve=x(Ae.internalFormat,Re,ae,Ae.colorSpace,I.isXRRenderTarget===!0),Oe=Ct(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,Oe,ve,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+he,n.RENDERBUFFER,G.__webglColorRenderbuffer[he])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&(G.__webglDepthRenderbuffer=n.createRenderbuffer(),Fe(G.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(K){t.bindTexture(n.TEXTURE_CUBE_MAP,Z.__webglTexture),ke(n.TEXTURE_CUBE_MAP,w);for(let he=0;he<6;he++)if(w.mipmaps&&w.mipmaps.length>0)for(let Ae=0;Ae<w.mipmaps.length;Ae++)xe(G.__webglFramebuffer[he][Ae],I,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ae);else xe(G.__webglFramebuffer[he],I,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+he,0);g(w)&&d(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Pe){for(let he=0,Ae=ie.length;he<Ae;he++){const Re=ie[he],ae=i.get(Re);let ve=n.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ve=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ve,ae.__webglTexture),ke(ve,Re),xe(G.__webglFramebuffer,I,Re,n.COLOR_ATTACHMENT0+he,ve,0),g(Re)&&d(ve)}t.unbindTexture()}else{let he=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(he=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(he,Z.__webglTexture),ke(he,w),w.mipmaps&&w.mipmaps.length>0)for(let Ae=0;Ae<w.mipmaps.length;Ae++)xe(G.__webglFramebuffer[Ae],I,w,n.COLOR_ATTACHMENT0,he,Ae);else xe(G.__webglFramebuffer,I,w,n.COLOR_ATTACHMENT0,he,0);g(w)&&d(he),t.unbindTexture()}I.depthBuffer&&st(I)}function Rt(I){const w=I.textures;for(let G=0,Z=w.length;G<Z;G++){const ie=w[G];if(g(ie)){const K=v(I),Pe=i.get(ie).__webglTexture;t.bindTexture(K,Pe),d(K),t.unbindTexture()}}}const Xe=[],Be=[];function Te(I){if(I.samples>0){if(we(I)===!1){const w=I.textures,G=I.width,Z=I.height;let ie=n.COLOR_BUFFER_BIT;const K=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Pe=i.get(I),he=w.length>1;if(he)for(let Re=0;Re<w.length;Re++)t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Re,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Re,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer);const Ae=I.texture.mipmaps;Ae&&Ae.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let Re=0;Re<w.length;Re++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(ie|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(ie|=n.STENCIL_BUFFER_BIT)),he){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Pe.__webglColorRenderbuffer[Re]);const ae=i.get(w[Re]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ae,0)}n.blitFramebuffer(0,0,G,Z,0,0,G,Z,ie,n.NEAREST),l===!0&&(Xe.length=0,Be.length=0,Xe.push(n.COLOR_ATTACHMENT0+Re),I.depthBuffer&&I.resolveDepthBuffer===!1&&(Xe.push(K),Be.push(K),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Be)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Xe))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),he)for(let Re=0;Re<w.length;Re++){t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Re,n.RENDERBUFFER,Pe.__webglColorRenderbuffer[Re]);const ae=i.get(w[Re]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Re,n.TEXTURE_2D,ae,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){const w=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[w])}}}function Ct(I){return Math.min(r.maxSamples,I.samples)}function we(I){const w=i.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function je(I){const w=o.render.frame;f.get(I)!==w&&(f.set(I,w),I.update())}function Zt(I,w){const G=I.colorSpace,Z=I.format,ie=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||G!==Es&&G!==Yi&&(ht.getTransfer(G)===St?(Z!==Jn||ie!==fi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),w}function kt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=O,this.resetTextureUnits=L,this.setTexture2D=X,this.setTexture2DArray=$,this.setTexture3D=J,this.setTextureCube=W,this.rebindTextures=rn,this.setupRenderTarget=U,this.updateRenderTargetMipmap=Rt,this.updateMultisampleRenderTarget=Te,this.setupDepthRenderbuffer=st,this.setupFrameBufferTexture=xe,this.useMultisampledRTT=we}function SM(n,e){function t(i,r=Yi){let s;const o=ht.getTransfer(r);if(i===fi)return n.UNSIGNED_BYTE;if(i===Tu)return n.UNSIGNED_SHORT_4_4_4_4;if(i===wu)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Pd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Id)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Rd)return n.BYTE;if(i===Cd)return n.SHORT;if(i===ro)return n.UNSIGNED_SHORT;if(i===Eu)return n.INT;if(i===zr)return n.UNSIGNED_INT;if(i===ci)return n.FLOAT;if(i===xo)return n.HALF_FLOAT;if(i===Dd)return n.ALPHA;if(i===Ld)return n.RGB;if(i===Jn)return n.RGBA;if(i===oo)return n.DEPTH_COMPONENT;if(i===ao)return n.DEPTH_STENCIL;if(i===$a)return n.RED;if(i===Au)return n.RED_INTEGER;if(i===Ud)return n.RG;if(i===Ru)return n.RG_INTEGER;if(i===Cu)return n.RGBA_INTEGER;if(i===ia||i===ra||i===sa||i===oa)if(o===St)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===ia)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ra)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===sa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===oa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===ia)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ra)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===sa)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===oa)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===gc||i===vc||i===_c||i===xc)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===gc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===vc)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===_c)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===xc)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Mc||i===yc||i===Sc)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Mc||i===yc)return o===St?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Sc)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===bc||i===Ec||i===Tc||i===wc||i===Ac||i===Rc||i===Cc||i===Pc||i===Ic||i===Dc||i===Lc||i===Uc||i===Nc||i===zc)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===bc)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ec)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Tc)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===wc)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ac)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Rc)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Cc)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Pc)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ic)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Dc)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Lc)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Uc)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Nc)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===zc)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Fc||i===Oc||i===kc)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Fc)return o===St?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Oc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===kc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Bc||i===Hc||i===Vc||i===Gc)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Bc)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Hc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Vc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Gc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===so?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const bM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,EM=`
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

}`;class TM{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new Xd(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new Ni({vertexShader:bM,fragmentShader:EM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Xt(new Vn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class wM extends Rs{constructor(e,t){super();const i=this;let r=null,s=1,o=null,a="local-floor",l=1,c=null,f=null,h=null,u=null,p=null,m=null;const _=typeof XRWebGLBinding<"u",g=new TM,d={},v=t.getContextAttributes();let x=null,M=null;const E=[],b=[],A=new et;let T=null;const y=new Nn;y.viewport=new Ot;const S=new Nn;S.viewport=new Ot;const C=[y,S],L=new qg;let O=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let ne=E[Q];return ne===void 0&&(ne=new Ll,E[Q]=ne),ne.getTargetRaySpace()},this.getControllerGrip=function(Q){let ne=E[Q];return ne===void 0&&(ne=new Ll,E[Q]=ne),ne.getGripSpace()},this.getHand=function(Q){let ne=E[Q];return ne===void 0&&(ne=new Ll,E[Q]=ne),ne.getHandSpace()};function X(Q){const ne=b.indexOf(Q.inputSource);if(ne===-1)return;const xe=E[ne];xe!==void 0&&(xe.update(Q.inputSource,Q.frame,c||o),xe.dispatchEvent({type:Q.type,data:Q.inputSource}))}function $(){r.removeEventListener("select",X),r.removeEventListener("selectstart",X),r.removeEventListener("selectend",X),r.removeEventListener("squeeze",X),r.removeEventListener("squeezestart",X),r.removeEventListener("squeezeend",X),r.removeEventListener("end",$),r.removeEventListener("inputsourceschange",J);for(let Q=0;Q<E.length;Q++){const ne=b[Q];ne!==null&&(b[Q]=null,E[Q].disconnect(ne))}O=null,H=null,g.reset();for(const Q in d)delete d[Q];e.setRenderTarget(x),p=null,u=null,h=null,r=null,M=null,rt.stop(),i.isPresenting=!1,e.setPixelRatio(T),e.setSize(A.width,A.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){s=Q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){a=Q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Q){c=Q},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return h===null&&_&&(h=new XRWebGLBinding(r,t)),h},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(Q){if(r=Q,r!==null){if(x=e.getRenderTarget(),r.addEventListener("select",X),r.addEventListener("selectstart",X),r.addEventListener("selectend",X),r.addEventListener("squeeze",X),r.addEventListener("squeezestart",X),r.addEventListener("squeezeend",X),r.addEventListener("end",$),r.addEventListener("inputsourceschange",J),v.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(A),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let xe=null,Fe=null,Ie=null;v.depth&&(Ie=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,xe=v.stencil?ao:oo,Fe=v.stencil?so:zr);const st={colorFormat:t.RGBA8,depthFormat:Ie,scaleFactor:s};h=this.getBinding(),u=h.createProjectionLayer(st),r.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),M=new tr(u.textureWidth,u.textureHeight,{format:Jn,type:fi,depthTexture:new Fu(u.textureWidth,u.textureHeight,Fe,void 0,void 0,void 0,void 0,void 0,void 0,xe),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{const xe={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,xe),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new tr(p.framebufferWidth,p.framebufferHeight,{format:Jn,type:fi,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),rt.setContext(r),rt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function J(Q){for(let ne=0;ne<Q.removed.length;ne++){const xe=Q.removed[ne],Fe=b.indexOf(xe);Fe>=0&&(b[Fe]=null,E[Fe].disconnect(xe))}for(let ne=0;ne<Q.added.length;ne++){const xe=Q.added[ne];let Fe=b.indexOf(xe);if(Fe===-1){for(let st=0;st<E.length;st++)if(st>=b.length){b.push(xe),Fe=st;break}else if(b[st]===null){b[st]=xe,Fe=st;break}if(Fe===-1)break}const Ie=E[Fe];Ie&&Ie.connect(xe)}}const W=new F,re=new F;function ue(Q,ne,xe){W.setFromMatrixPosition(ne.matrixWorld),re.setFromMatrixPosition(xe.matrixWorld);const Fe=W.distanceTo(re),Ie=ne.projectionMatrix.elements,st=xe.projectionMatrix.elements,rn=Ie[14]/(Ie[10]-1),U=Ie[14]/(Ie[10]+1),Rt=(Ie[9]+1)/Ie[5],Xe=(Ie[9]-1)/Ie[5],Be=(Ie[8]-1)/Ie[0],Te=(st[8]+1)/st[0],Ct=rn*Be,we=rn*Te,je=Fe/(-Be+Te),Zt=je*-Be;if(ne.matrixWorld.decompose(Q.position,Q.quaternion,Q.scale),Q.translateX(Zt),Q.translateZ(je),Q.matrixWorld.compose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldInverse.copy(Q.matrixWorld).invert(),Ie[10]===-1)Q.projectionMatrix.copy(ne.projectionMatrix),Q.projectionMatrixInverse.copy(ne.projectionMatrixInverse);else{const kt=rn+je,I=U+je,w=Ct-Zt,G=we+(Fe-Zt),Z=Rt*U/I*kt,ie=Xe*U/I*kt;Q.projectionMatrix.makePerspective(w,G,Z,ie,kt,I),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert()}}function ye(Q,ne){ne===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(ne.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(r===null)return;let ne=Q.near,xe=Q.far;g.texture!==null&&(g.depthNear>0&&(ne=g.depthNear),g.depthFar>0&&(xe=g.depthFar)),L.near=S.near=y.near=ne,L.far=S.far=y.far=xe,(O!==L.near||H!==L.far)&&(r.updateRenderState({depthNear:L.near,depthFar:L.far}),O=L.near,H=L.far),L.layers.mask=Q.layers.mask|6,y.layers.mask=L.layers.mask&3,S.layers.mask=L.layers.mask&5;const Fe=Q.parent,Ie=L.cameras;ye(L,Fe);for(let st=0;st<Ie.length;st++)ye(Ie[st],Fe);Ie.length===2?ue(L,y,S):L.projectionMatrix.copy(y.projectionMatrix),ke(Q,L,Fe)};function ke(Q,ne,xe){xe===null?Q.matrix.copy(ne.matrixWorld):(Q.matrix.copy(xe.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(ne.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(ne.projectionMatrix),Q.projectionMatrixInverse.copy(ne.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=lo*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(Q){l=Q,u!==null&&(u.fixedFoveation=Q),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Q)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(L)},this.getCameraTexture=function(Q){return d[Q]};let ct=null;function dt(Q,ne){if(f=ne.getViewerPose(c||o),m=ne,f!==null){const xe=f.views;p!==null&&(e.setRenderTargetFramebuffer(M,p.framebuffer),e.setRenderTarget(M));let Fe=!1;xe.length!==L.cameras.length&&(L.cameras.length=0,Fe=!0);for(let U=0;U<xe.length;U++){const Rt=xe[U];let Xe=null;if(p!==null)Xe=p.getViewport(Rt);else{const Te=h.getViewSubImage(u,Rt);Xe=Te.viewport,U===0&&(e.setRenderTargetTextures(M,Te.colorTexture,Te.depthStencilTexture),e.setRenderTarget(M))}let Be=C[U];Be===void 0&&(Be=new Nn,Be.layers.enable(U),Be.viewport=new Ot,C[U]=Be),Be.matrix.fromArray(Rt.transform.matrix),Be.matrix.decompose(Be.position,Be.quaternion,Be.scale),Be.projectionMatrix.fromArray(Rt.projectionMatrix),Be.projectionMatrixInverse.copy(Be.projectionMatrix).invert(),Be.viewport.set(Xe.x,Xe.y,Xe.width,Xe.height),U===0&&(L.matrix.copy(Be.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Fe===!0&&L.cameras.push(Be)}const Ie=r.enabledFeatures;if(Ie&&Ie.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&_){h=i.getBinding();const U=h.getDepthInformation(xe[0]);U&&U.isValid&&U.texture&&g.init(U,r.renderState)}if(Ie&&Ie.includes("camera-access")&&_){e.state.unbindTexture(),h=i.getBinding();for(let U=0;U<xe.length;U++){const Rt=xe[U].camera;if(Rt){let Xe=d[Rt];Xe||(Xe=new Xd,d[Rt]=Xe);const Be=h.getCameraImage(Rt);Xe.sourceTexture=Be}}}}for(let xe=0;xe<E.length;xe++){const Fe=b[xe],Ie=E[xe];Fe!==null&&Ie!==void 0&&Ie.update(Fe,ne,c||o)}ct&&ct(Q,ne),ne.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ne}),m=null}const rt=new jd;rt.setAnimationLoop(dt),this.setAnimationLoop=function(Q){ct=Q},this.dispose=function(){}}}const dr=new Hn,AM=new Mt;function RM(n,e){function t(g,d){g.matrixAutoUpdate===!0&&g.updateMatrix(),d.value.copy(g.matrix)}function i(g,d){d.color.getRGB(g.fogColor.value,Hd(n)),d.isFog?(g.fogNear.value=d.near,g.fogFar.value=d.far):d.isFogExp2&&(g.fogDensity.value=d.density)}function r(g,d,v,x,M){d.isMeshBasicMaterial||d.isMeshLambertMaterial?s(g,d):d.isMeshToonMaterial?(s(g,d),h(g,d)):d.isMeshPhongMaterial?(s(g,d),f(g,d)):d.isMeshStandardMaterial?(s(g,d),u(g,d),d.isMeshPhysicalMaterial&&p(g,d,M)):d.isMeshMatcapMaterial?(s(g,d),m(g,d)):d.isMeshDepthMaterial?s(g,d):d.isMeshDistanceMaterial?(s(g,d),_(g,d)):d.isMeshNormalMaterial?s(g,d):d.isLineBasicMaterial?(o(g,d),d.isLineDashedMaterial&&a(g,d)):d.isPointsMaterial?l(g,d,v,x):d.isSpriteMaterial?c(g,d):d.isShadowMaterial?(g.color.value.copy(d.color),g.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(g,d){g.opacity.value=d.opacity,d.color&&g.diffuse.value.copy(d.color),d.emissive&&g.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(g.map.value=d.map,t(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,t(d.alphaMap,g.alphaMapTransform)),d.bumpMap&&(g.bumpMap.value=d.bumpMap,t(d.bumpMap,g.bumpMapTransform),g.bumpScale.value=d.bumpScale,d.side===Mn&&(g.bumpScale.value*=-1)),d.normalMap&&(g.normalMap.value=d.normalMap,t(d.normalMap,g.normalMapTransform),g.normalScale.value.copy(d.normalScale),d.side===Mn&&g.normalScale.value.negate()),d.displacementMap&&(g.displacementMap.value=d.displacementMap,t(d.displacementMap,g.displacementMapTransform),g.displacementScale.value=d.displacementScale,g.displacementBias.value=d.displacementBias),d.emissiveMap&&(g.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,g.emissiveMapTransform)),d.specularMap&&(g.specularMap.value=d.specularMap,t(d.specularMap,g.specularMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest);const v=e.get(d),x=v.envMap,M=v.envMapRotation;x&&(g.envMap.value=x,dr.copy(M),dr.x*=-1,dr.y*=-1,dr.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(dr.y*=-1,dr.z*=-1),g.envMapRotation.value.setFromMatrix4(AM.makeRotationFromEuler(dr)),g.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=d.reflectivity,g.ior.value=d.ior,g.refractionRatio.value=d.refractionRatio),d.lightMap&&(g.lightMap.value=d.lightMap,g.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,g.lightMapTransform)),d.aoMap&&(g.aoMap.value=d.aoMap,g.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,g.aoMapTransform))}function o(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,d.map&&(g.map.value=d.map,t(d.map,g.mapTransform))}function a(g,d){g.dashSize.value=d.dashSize,g.totalSize.value=d.dashSize+d.gapSize,g.scale.value=d.scale}function l(g,d,v,x){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.size.value=d.size*v,g.scale.value=x*.5,d.map&&(g.map.value=d.map,t(d.map,g.uvTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,t(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function c(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.rotation.value=d.rotation,d.map&&(g.map.value=d.map,t(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,t(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function f(g,d){g.specular.value.copy(d.specular),g.shininess.value=Math.max(d.shininess,1e-4)}function h(g,d){d.gradientMap&&(g.gradientMap.value=d.gradientMap)}function u(g,d){g.metalness.value=d.metalness,d.metalnessMap&&(g.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,g.metalnessMapTransform)),g.roughness.value=d.roughness,d.roughnessMap&&(g.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,g.roughnessMapTransform)),d.envMap&&(g.envMapIntensity.value=d.envMapIntensity)}function p(g,d,v){g.ior.value=d.ior,d.sheen>0&&(g.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),g.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(g.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,g.sheenColorMapTransform)),d.sheenRoughnessMap&&(g.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,g.sheenRoughnessMapTransform))),d.clearcoat>0&&(g.clearcoat.value=d.clearcoat,g.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(g.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,g.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(g.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Mn&&g.clearcoatNormalScale.value.negate())),d.dispersion>0&&(g.dispersion.value=d.dispersion),d.iridescence>0&&(g.iridescence.value=d.iridescence,g.iridescenceIOR.value=d.iridescenceIOR,g.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(g.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,g.iridescenceMapTransform)),d.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),d.transmission>0&&(g.transmission.value=d.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),d.transmissionMap&&(g.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,g.transmissionMapTransform)),g.thickness.value=d.thickness,d.thicknessMap&&(g.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=d.attenuationDistance,g.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(g.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(g.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=d.specularIntensity,g.specularColor.value.copy(d.specularColor),d.specularColorMap&&(g.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,g.specularColorMapTransform)),d.specularIntensityMap&&(g.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,d){d.matcap&&(g.matcap.value=d.matcap)}function _(g,d){const v=e.get(d).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function CM(n,e,t,i){let r={},s={},o=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,x){const M=x.program;i.uniformBlockBinding(v,M)}function c(v,x){let M=r[v.id];M===void 0&&(m(v),M=f(v),r[v.id]=M,v.addEventListener("dispose",g));const E=x.program;i.updateUBOMapping(v,E);const b=e.render.frame;s[v.id]!==b&&(u(v),s[v.id]=b)}function f(v){const x=h();v.__bindingPointIndex=x;const M=n.createBuffer(),E=v.__size,b=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,E,b),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,x,M),M}function h(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(v){const x=r[v.id],M=v.uniforms,E=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,x);for(let b=0,A=M.length;b<A;b++){const T=Array.isArray(M[b])?M[b]:[M[b]];for(let y=0,S=T.length;y<S;y++){const C=T[y];if(p(C,b,y,E)===!0){const L=C.__offset,O=Array.isArray(C.value)?C.value:[C.value];let H=0;for(let X=0;X<O.length;X++){const $=O[X],J=_($);typeof $=="number"||typeof $=="boolean"?(C.__data[0]=$,n.bufferSubData(n.UNIFORM_BUFFER,L+H,C.__data)):$.isMatrix3?(C.__data[0]=$.elements[0],C.__data[1]=$.elements[1],C.__data[2]=$.elements[2],C.__data[3]=0,C.__data[4]=$.elements[3],C.__data[5]=$.elements[4],C.__data[6]=$.elements[5],C.__data[7]=0,C.__data[8]=$.elements[6],C.__data[9]=$.elements[7],C.__data[10]=$.elements[8],C.__data[11]=0):($.toArray(C.__data,H),H+=J.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,L,C.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(v,x,M,E){const b=v.value,A=x+"_"+M;if(E[A]===void 0)return typeof b=="number"||typeof b=="boolean"?E[A]=b:E[A]=b.clone(),!0;{const T=E[A];if(typeof b=="number"||typeof b=="boolean"){if(T!==b)return E[A]=b,!0}else if(T.equals(b)===!1)return T.copy(b),!0}return!1}function m(v){const x=v.uniforms;let M=0;const E=16;for(let A=0,T=x.length;A<T;A++){const y=Array.isArray(x[A])?x[A]:[x[A]];for(let S=0,C=y.length;S<C;S++){const L=y[S],O=Array.isArray(L.value)?L.value:[L.value];for(let H=0,X=O.length;H<X;H++){const $=O[H],J=_($),W=M%E,re=W%J.boundary,ue=W+re;M+=re,ue!==0&&E-ue<J.storage&&(M+=E-ue),L.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=M,M+=J.storage}}}const b=M%E;return b>0&&(M+=E-b),v.__size=M,v.__cache={},this}function _(v){const x={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(x.boundary=4,x.storage=4):v.isVector2?(x.boundary=8,x.storage=8):v.isVector3||v.isColor?(x.boundary=16,x.storage=12):v.isVector4?(x.boundary=16,x.storage=16):v.isMatrix3?(x.boundary=48,x.storage=48):v.isMatrix4?(x.boundary=64,x.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),x}function g(v){const x=v.target;x.removeEventListener("dispose",g);const M=o.indexOf(x.__bindingPointIndex);o.splice(M,1),n.deleteBuffer(r[x.id]),delete r[x.id],delete s[x.id]}function d(){for(const v in r)n.deleteBuffer(r[v]);o=[],r={},s={}}return{bind:l,update:c,dispose:d}}class PM{constructor(e={}){const{canvas:t=ug(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;const m=new Uint32Array(4),_=new Int32Array(4);let g=null,d=null;const v=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ji,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const M=this;let E=!1;this._outputColorSpace=_n;let b=0,A=0,T=null,y=-1,S=null;const C=new Ot,L=new Ot;let O=null;const H=new Ze(0);let X=0,$=t.width,J=t.height,W=1,re=null,ue=null;const ye=new Ot(0,0,$,J),ke=new Ot(0,0,$,J);let ct=!1;const dt=new ja;let rt=!1,Q=!1;const ne=new Mt,xe=new F,Fe=new Ot,Ie={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let st=!1;function rn(){return T===null?W:1}let U=i;function Rt(R,k){return t.getContext(R,k)}try{const R={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Su}`),t.addEventListener("webglcontextlost",fe,!1),t.addEventListener("webglcontextrestored",Me,!1),t.addEventListener("webglcontextcreationerror",se,!1),U===null){const k="webgl2";if(U=Rt(k,R),U===null)throw Rt(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let Xe,Be,Te,Ct,we,je,Zt,kt,I,w,G,Z,ie,K,Pe,he,Ae,Re,ae,ve,Oe,Ce,me,Ye;function z(){Xe=new Bx(U),Xe.init(),Ce=new SM(U,Xe),Be=new Lx(U,Xe,e,Ce),Te=new MM(U,Xe),Be.reversedDepthBuffer&&u&&Te.buffers.depth.setReversed(!0),Ct=new Gx(U),we=new aM,je=new yM(U,Xe,Te,we,Be,Ce,Ct),Zt=new Nx(M),kt=new kx(M),I=new jg(U),me=new Ix(U,I),w=new Hx(U,I,Ct,me),G=new Xx(U,w,I,Ct),ae=new Wx(U,Be,je),he=new Ux(we),Z=new oM(M,Zt,kt,Xe,Be,me,he),ie=new RM(M,we),K=new cM,Pe=new mM(Xe),Re=new Px(M,Zt,kt,Te,G,p,l),Ae=new _M(M,G,Be),Ye=new CM(U,Ct,Be,Te),ve=new Dx(U,Xe,Ct),Oe=new Vx(U,Xe,Ct),Ct.programs=Z.programs,M.capabilities=Be,M.extensions=Xe,M.properties=we,M.renderLists=K,M.shadowMap=Ae,M.state=Te,M.info=Ct}z();const le=new wM(M,U);this.xr=le,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const R=Xe.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=Xe.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(R){R!==void 0&&(W=R,this.setSize($,J,!1))},this.getSize=function(R){return R.set($,J)},this.setSize=function(R,k,q=!0){if(le.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}$=R,J=k,t.width=Math.floor(R*W),t.height=Math.floor(k*W),q===!0&&(t.style.width=R+"px",t.style.height=k+"px"),this.setViewport(0,0,R,k)},this.getDrawingBufferSize=function(R){return R.set($*W,J*W).floor()},this.setDrawingBufferSize=function(R,k,q){$=R,J=k,W=q,t.width=Math.floor(R*q),t.height=Math.floor(k*q),this.setViewport(0,0,R,k)},this.getCurrentViewport=function(R){return R.copy(C)},this.getViewport=function(R){return R.copy(ye)},this.setViewport=function(R,k,q,Y){R.isVector4?ye.set(R.x,R.y,R.z,R.w):ye.set(R,k,q,Y),Te.viewport(C.copy(ye).multiplyScalar(W).round())},this.getScissor=function(R){return R.copy(ke)},this.setScissor=function(R,k,q,Y){R.isVector4?ke.set(R.x,R.y,R.z,R.w):ke.set(R,k,q,Y),Te.scissor(L.copy(ke).multiplyScalar(W).round())},this.getScissorTest=function(){return ct},this.setScissorTest=function(R){Te.setScissorTest(ct=R)},this.setOpaqueSort=function(R){re=R},this.setTransparentSort=function(R){ue=R},this.getClearColor=function(R){return R.copy(Re.getClearColor())},this.setClearColor=function(){Re.setClearColor(...arguments)},this.getClearAlpha=function(){return Re.getClearAlpha()},this.setClearAlpha=function(){Re.setClearAlpha(...arguments)},this.clear=function(R=!0,k=!0,q=!0){let Y=0;if(R){let V=!1;if(T!==null){const oe=T.texture.format;V=oe===Cu||oe===Ru||oe===Au}if(V){const oe=T.texture.type,ge=oe===fi||oe===zr||oe===ro||oe===so||oe===Tu||oe===wu,Se=Re.getClearColor(),_e=Re.getClearAlpha(),Ne=Se.r,He=Se.g,De=Se.b;ge?(m[0]=Ne,m[1]=He,m[2]=De,m[3]=_e,U.clearBufferuiv(U.COLOR,0,m)):(_[0]=Ne,_[1]=He,_[2]=De,_[3]=_e,U.clearBufferiv(U.COLOR,0,_))}else Y|=U.COLOR_BUFFER_BIT}k&&(Y|=U.DEPTH_BUFFER_BIT),q&&(Y|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",fe,!1),t.removeEventListener("webglcontextrestored",Me,!1),t.removeEventListener("webglcontextcreationerror",se,!1),Re.dispose(),K.dispose(),Pe.dispose(),we.dispose(),Zt.dispose(),kt.dispose(),G.dispose(),me.dispose(),Ye.dispose(),Z.dispose(),le.dispose(),le.removeEventListener("sessionstart",ni),le.removeEventListener("sessionend",Qu),sr.stop()};function fe(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function Me(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;const R=Ct.autoReset,k=Ae.enabled,q=Ae.autoUpdate,Y=Ae.needsUpdate,V=Ae.type;z(),Ct.autoReset=R,Ae.enabled=k,Ae.autoUpdate=q,Ae.needsUpdate=Y,Ae.type=V}function se(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function ee(R){const k=R.target;k.removeEventListener("dispose",ee),Ee(k)}function Ee(R){Ge(R),we.remove(R)}function Ge(R){const k=we.get(R).programs;k!==void 0&&(k.forEach(function(q){Z.releaseProgram(q)}),R.isShaderMaterial&&Z.releaseShaderCache(R))}this.renderBufferDirect=function(R,k,q,Y,V,oe){k===null&&(k=Ie);const ge=V.isMesh&&V.matrixWorld.determinant()<0,Se=Lp(R,k,q,Y,V);Te.setMaterial(Y,ge);let _e=q.index,Ne=1;if(Y.wireframe===!0){if(_e=w.getWireframeAttribute(q),_e===void 0)return;Ne=2}const He=q.drawRange,De=q.attributes.position;let tt=He.start*Ne,yt=(He.start+He.count)*Ne;oe!==null&&(tt=Math.max(tt,oe.start*Ne),yt=Math.min(yt,(oe.start+oe.count)*Ne)),_e!==null?(tt=Math.max(tt,0),yt=Math.min(yt,_e.count)):De!=null&&(tt=Math.max(tt,0),yt=Math.min(yt,De.count));const zt=yt-tt;if(zt<0||zt===1/0)return;me.setup(V,Y,Se,q,_e);let At,bt=ve;if(_e!==null&&(At=I.get(_e),bt=Oe,bt.setIndex(At)),V.isMesh)Y.wireframe===!0?(Te.setLineWidth(Y.wireframeLinewidth*rn()),bt.setMode(U.LINES)):bt.setMode(U.TRIANGLES);else if(V.isLine){let Ue=Y.linewidth;Ue===void 0&&(Ue=1),Te.setLineWidth(Ue*rn()),V.isLineSegments?bt.setMode(U.LINES):V.isLineLoop?bt.setMode(U.LINE_LOOP):bt.setMode(U.LINE_STRIP)}else V.isPoints?bt.setMode(U.POINTS):V.isSprite&&bt.setMode(U.TRIANGLES);if(V.isBatchedMesh)if(V._multiDrawInstances!==null)co("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),bt.renderMultiDrawInstances(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount,V._multiDrawInstances);else if(Xe.get("WEBGL_multi_draw"))bt.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{const Ue=V._multiDrawStarts,It=V._multiDrawCounts,ut=V._multiDrawCount,Sn=_e?I.get(_e).bytesPerElement:1,kr=we.get(Y).currentProgram.getUniforms();for(let bn=0;bn<ut;bn++)kr.setValue(U,"_gl_DrawID",bn),bt.render(Ue[bn]/Sn,It[bn])}else if(V.isInstancedMesh)bt.renderInstances(tt,zt,V.count);else if(q.isInstancedBufferGeometry){const Ue=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,It=Math.min(q.instanceCount,Ue);bt.renderInstances(tt,zt,It)}else bt.render(tt,zt)};function Tt(R,k,q){R.transparent===!0&&R.side===li&&R.forceSinglePass===!1?(R.side=Mn,R.needsUpdate=!0,Ao(R,k,q),R.side=er,R.needsUpdate=!0,Ao(R,k,q),R.side=li):Ao(R,k,q)}this.compile=function(R,k,q=null){q===null&&(q=R),d=Pe.get(q),d.init(k),x.push(d),q.traverseVisible(function(V){V.isLight&&V.layers.test(k.layers)&&(d.pushLight(V),V.castShadow&&d.pushShadow(V))}),R!==q&&R.traverseVisible(function(V){V.isLight&&V.layers.test(k.layers)&&(d.pushLight(V),V.castShadow&&d.pushShadow(V))}),d.setupLights();const Y=new Set;return R.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;const oe=V.material;if(oe)if(Array.isArray(oe))for(let ge=0;ge<oe.length;ge++){const Se=oe[ge];Tt(Se,q,V),Y.add(Se)}else Tt(oe,q,V),Y.add(oe)}),d=x.pop(),Y},this.compileAsync=function(R,k,q=null){const Y=this.compile(R,k,q);return new Promise(V=>{function oe(){if(Y.forEach(function(ge){we.get(ge).currentProgram.isReady()&&Y.delete(ge)}),Y.size===0){V(R);return}setTimeout(oe,10)}Xe.get("KHR_parallel_shader_compile")!==null?oe():setTimeout(oe,10)})};let gt=null;function gi(R){gt&&gt(R)}function ni(){sr.stop()}function Qu(){sr.start()}const sr=new jd;sr.setAnimationLoop(gi),typeof self<"u"&&sr.setContext(self),this.setAnimationLoop=function(R){gt=R,le.setAnimationLoop(R),R===null?sr.stop():sr.start()},le.addEventListener("sessionstart",ni),le.addEventListener("sessionend",Qu),this.render=function(R,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),le.enabled===!0&&le.isPresenting===!0&&(le.cameraAutoUpdate===!0&&le.updateCamera(k),k=le.getCamera()),R.isScene===!0&&R.onBeforeRender(M,R,k,T),d=Pe.get(R,x.length),d.init(k),x.push(d),ne.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),dt.setFromProjectionMatrix(ne,ui,k.reversedDepth),Q=this.localClippingEnabled,rt=he.init(this.clippingPlanes,Q),g=K.get(R,v.length),g.init(),v.push(g),le.enabled===!0&&le.isPresenting===!0){const oe=M.xr.getDepthSensingMesh();oe!==null&&rl(oe,k,-1/0,M.sortObjects)}rl(R,k,0,M.sortObjects),g.finish(),M.sortObjects===!0&&g.sort(re,ue),st=le.enabled===!1||le.isPresenting===!1||le.hasDepthSensing()===!1,st&&Re.addToRenderList(g,R),this.info.render.frame++,rt===!0&&he.beginShadows();const q=d.state.shadowsArray;Ae.render(q,R,k),rt===!0&&he.endShadows(),this.info.autoReset===!0&&this.info.reset();const Y=g.opaque,V=g.transmissive;if(d.setupLights(),k.isArrayCamera){const oe=k.cameras;if(V.length>0)for(let ge=0,Se=oe.length;ge<Se;ge++){const _e=oe[ge];th(Y,V,R,_e)}st&&Re.render(R);for(let ge=0,Se=oe.length;ge<Se;ge++){const _e=oe[ge];eh(g,R,_e,_e.viewport)}}else V.length>0&&th(Y,V,R,k),st&&Re.render(R),eh(g,R,k);T!==null&&A===0&&(je.updateMultisampleRenderTarget(T),je.updateRenderTargetMipmap(T)),R.isScene===!0&&R.onAfterRender(M,R,k),me.resetDefaultState(),y=-1,S=null,x.pop(),x.length>0?(d=x[x.length-1],rt===!0&&he.setGlobalState(M.clippingPlanes,d.state.camera)):d=null,v.pop(),v.length>0?g=v[v.length-1]:g=null};function rl(R,k,q,Y){if(R.visible===!1)return;if(R.layers.test(k.layers)){if(R.isGroup)q=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(k);else if(R.isLight)d.pushLight(R),R.castShadow&&d.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||dt.intersectsSprite(R)){Y&&Fe.setFromMatrixPosition(R.matrixWorld).applyMatrix4(ne);const ge=G.update(R),Se=R.material;Se.visible&&g.push(R,ge,Se,q,Fe.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||dt.intersectsObject(R))){const ge=G.update(R),Se=R.material;if(Y&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Fe.copy(R.boundingSphere.center)):(ge.boundingSphere===null&&ge.computeBoundingSphere(),Fe.copy(ge.boundingSphere.center)),Fe.applyMatrix4(R.matrixWorld).applyMatrix4(ne)),Array.isArray(Se)){const _e=ge.groups;for(let Ne=0,He=_e.length;Ne<He;Ne++){const De=_e[Ne],tt=Se[De.materialIndex];tt&&tt.visible&&g.push(R,ge,tt,q,Fe.z,De)}}else Se.visible&&g.push(R,ge,Se,q,Fe.z,null)}}const oe=R.children;for(let ge=0,Se=oe.length;ge<Se;ge++)rl(oe[ge],k,q,Y)}function eh(R,k,q,Y){const V=R.opaque,oe=R.transmissive,ge=R.transparent;d.setupLightsView(q),rt===!0&&he.setGlobalState(M.clippingPlanes,q),Y&&Te.viewport(C.copy(Y)),V.length>0&&wo(V,k,q),oe.length>0&&wo(oe,k,q),ge.length>0&&wo(ge,k,q),Te.buffers.depth.setTest(!0),Te.buffers.depth.setMask(!0),Te.buffers.color.setMask(!0),Te.setPolygonOffset(!1)}function th(R,k,q,Y){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[Y.id]===void 0&&(d.state.transmissionRenderTarget[Y.id]=new tr(1,1,{generateMipmaps:!0,type:Xe.has("EXT_color_buffer_half_float")||Xe.has("EXT_color_buffer_float")?xo:fi,minFilter:Cr,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ht.workingColorSpace}));const oe=d.state.transmissionRenderTarget[Y.id],ge=Y.viewport||C;oe.setSize(ge.z*M.transmissionResolutionScale,ge.w*M.transmissionResolutionScale);const Se=M.getRenderTarget(),_e=M.getActiveCubeFace(),Ne=M.getActiveMipmapLevel();M.setRenderTarget(oe),M.getClearColor(H),X=M.getClearAlpha(),X<1&&M.setClearColor(16777215,.5),M.clear(),st&&Re.render(q);const He=M.toneMapping;M.toneMapping=Ji;const De=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),d.setupLightsView(Y),rt===!0&&he.setGlobalState(M.clippingPlanes,Y),wo(R,q,Y),je.updateMultisampleRenderTarget(oe),je.updateRenderTargetMipmap(oe),Xe.has("WEBGL_multisampled_render_to_texture")===!1){let tt=!1;for(let yt=0,zt=k.length;yt<zt;yt++){const At=k[yt],bt=At.object,Ue=At.geometry,It=At.material,ut=At.group;if(It.side===li&&bt.layers.test(Y.layers)){const Sn=It.side;It.side=Mn,It.needsUpdate=!0,nh(bt,q,Y,Ue,It,ut),It.side=Sn,It.needsUpdate=!0,tt=!0}}tt===!0&&(je.updateMultisampleRenderTarget(oe),je.updateRenderTargetMipmap(oe))}M.setRenderTarget(Se,_e,Ne),M.setClearColor(H,X),De!==void 0&&(Y.viewport=De),M.toneMapping=He}function wo(R,k,q){const Y=k.isScene===!0?k.overrideMaterial:null;for(let V=0,oe=R.length;V<oe;V++){const ge=R[V],Se=ge.object,_e=ge.geometry,Ne=ge.group;let He=ge.material;He.allowOverride===!0&&Y!==null&&(He=Y),Se.layers.test(q.layers)&&nh(Se,k,q,_e,He,Ne)}}function nh(R,k,q,Y,V,oe){R.onBeforeRender(M,k,q,Y,V,oe),R.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),V.onBeforeRender(M,k,q,Y,R,oe),V.transparent===!0&&V.side===li&&V.forceSinglePass===!1?(V.side=Mn,V.needsUpdate=!0,M.renderBufferDirect(q,k,Y,V,R,oe),V.side=er,V.needsUpdate=!0,M.renderBufferDirect(q,k,Y,V,R,oe),V.side=li):M.renderBufferDirect(q,k,Y,V,R,oe),R.onAfterRender(M,k,q,Y,V,oe)}function Ao(R,k,q){k.isScene!==!0&&(k=Ie);const Y=we.get(R),V=d.state.lights,oe=d.state.shadowsArray,ge=V.state.version,Se=Z.getParameters(R,V.state,oe,k,q),_e=Z.getProgramCacheKey(Se);let Ne=Y.programs;Y.environment=R.isMeshStandardMaterial?k.environment:null,Y.fog=k.fog,Y.envMap=(R.isMeshStandardMaterial?kt:Zt).get(R.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&R.envMap===null?k.environmentRotation:R.envMapRotation,Ne===void 0&&(R.addEventListener("dispose",ee),Ne=new Map,Y.programs=Ne);let He=Ne.get(_e);if(He!==void 0){if(Y.currentProgram===He&&Y.lightsStateVersion===ge)return rh(R,Se),He}else Se.uniforms=Z.getUniforms(R),R.onBeforeCompile(Se,M),He=Z.acquireProgram(Se,_e),Ne.set(_e,He),Y.uniforms=Se.uniforms;const De=Y.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(De.clippingPlanes=he.uniform),rh(R,Se),Y.needsLights=Np(R),Y.lightsStateVersion=ge,Y.needsLights&&(De.ambientLightColor.value=V.state.ambient,De.lightProbe.value=V.state.probe,De.directionalLights.value=V.state.directional,De.directionalLightShadows.value=V.state.directionalShadow,De.spotLights.value=V.state.spot,De.spotLightShadows.value=V.state.spotShadow,De.rectAreaLights.value=V.state.rectArea,De.ltc_1.value=V.state.rectAreaLTC1,De.ltc_2.value=V.state.rectAreaLTC2,De.pointLights.value=V.state.point,De.pointLightShadows.value=V.state.pointShadow,De.hemisphereLights.value=V.state.hemi,De.directionalShadowMap.value=V.state.directionalShadowMap,De.directionalShadowMatrix.value=V.state.directionalShadowMatrix,De.spotShadowMap.value=V.state.spotShadowMap,De.spotLightMatrix.value=V.state.spotLightMatrix,De.spotLightMap.value=V.state.spotLightMap,De.pointShadowMap.value=V.state.pointShadowMap,De.pointShadowMatrix.value=V.state.pointShadowMatrix),Y.currentProgram=He,Y.uniformsList=null,He}function ih(R){if(R.uniformsList===null){const k=R.currentProgram.getUniforms();R.uniformsList=aa.seqWithValue(k.seq,R.uniforms)}return R.uniformsList}function rh(R,k){const q=we.get(R);q.outputColorSpace=k.outputColorSpace,q.batching=k.batching,q.batchingColor=k.batchingColor,q.instancing=k.instancing,q.instancingColor=k.instancingColor,q.instancingMorph=k.instancingMorph,q.skinning=k.skinning,q.morphTargets=k.morphTargets,q.morphNormals=k.morphNormals,q.morphColors=k.morphColors,q.morphTargetsCount=k.morphTargetsCount,q.numClippingPlanes=k.numClippingPlanes,q.numIntersection=k.numClipIntersection,q.vertexAlphas=k.vertexAlphas,q.vertexTangents=k.vertexTangents,q.toneMapping=k.toneMapping}function Lp(R,k,q,Y,V){k.isScene!==!0&&(k=Ie),je.resetTextureUnits();const oe=k.fog,ge=Y.isMeshStandardMaterial?k.environment:null,Se=T===null?M.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:Es,_e=(Y.isMeshStandardMaterial?kt:Zt).get(Y.envMap||ge),Ne=Y.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,He=!!q.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),De=!!q.morphAttributes.position,tt=!!q.morphAttributes.normal,yt=!!q.morphAttributes.color;let zt=Ji;Y.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(zt=M.toneMapping);const At=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,bt=At!==void 0?At.length:0,Ue=we.get(Y),It=d.state.lights;if(rt===!0&&(Q===!0||R!==S)){const hn=R===S&&Y.id===y;he.setState(Y,R,hn)}let ut=!1;Y.version===Ue.__version?(Ue.needsLights&&Ue.lightsStateVersion!==It.state.version||Ue.outputColorSpace!==Se||V.isBatchedMesh&&Ue.batching===!1||!V.isBatchedMesh&&Ue.batching===!0||V.isBatchedMesh&&Ue.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&Ue.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&Ue.instancing===!1||!V.isInstancedMesh&&Ue.instancing===!0||V.isSkinnedMesh&&Ue.skinning===!1||!V.isSkinnedMesh&&Ue.skinning===!0||V.isInstancedMesh&&Ue.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Ue.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Ue.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Ue.instancingMorph===!1&&V.morphTexture!==null||Ue.envMap!==_e||Y.fog===!0&&Ue.fog!==oe||Ue.numClippingPlanes!==void 0&&(Ue.numClippingPlanes!==he.numPlanes||Ue.numIntersection!==he.numIntersection)||Ue.vertexAlphas!==Ne||Ue.vertexTangents!==He||Ue.morphTargets!==De||Ue.morphNormals!==tt||Ue.morphColors!==yt||Ue.toneMapping!==zt||Ue.morphTargetsCount!==bt)&&(ut=!0):(ut=!0,Ue.__version=Y.version);let Sn=Ue.currentProgram;ut===!0&&(Sn=Ao(Y,k,V));let kr=!1,bn=!1,Ls=!1;const Dt=Sn.getUniforms(),Dn=Ue.uniforms;if(Te.useProgram(Sn.program)&&(kr=!0,bn=!0,Ls=!0),Y.id!==y&&(y=Y.id,bn=!0),kr||S!==R){Te.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Dt.setValue(U,"projectionMatrix",R.projectionMatrix),Dt.setValue(U,"viewMatrix",R.matrixWorldInverse);const gn=Dt.map.cameraPosition;gn!==void 0&&gn.setValue(U,xe.setFromMatrixPosition(R.matrixWorld)),Be.logarithmicDepthBuffer&&Dt.setValue(U,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&Dt.setValue(U,"isOrthographic",R.isOrthographicCamera===!0),S!==R&&(S=R,bn=!0,Ls=!0)}if(V.isSkinnedMesh){Dt.setOptional(U,V,"bindMatrix"),Dt.setOptional(U,V,"bindMatrixInverse");const hn=V.skeleton;hn&&(hn.boneTexture===null&&hn.computeBoneTexture(),Dt.setValue(U,"boneTexture",hn.boneTexture,je))}V.isBatchedMesh&&(Dt.setOptional(U,V,"batchingTexture"),Dt.setValue(U,"batchingTexture",V._matricesTexture,je),Dt.setOptional(U,V,"batchingIdTexture"),Dt.setValue(U,"batchingIdTexture",V._indirectTexture,je),Dt.setOptional(U,V,"batchingColorTexture"),V._colorsTexture!==null&&Dt.setValue(U,"batchingColorTexture",V._colorsTexture,je));const Ln=q.morphAttributes;if((Ln.position!==void 0||Ln.normal!==void 0||Ln.color!==void 0)&&ae.update(V,q,Sn),(bn||Ue.receiveShadow!==V.receiveShadow)&&(Ue.receiveShadow=V.receiveShadow,Dt.setValue(U,"receiveShadow",V.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(Dn.envMap.value=_e,Dn.flipEnvMap.value=_e.isCubeTexture&&_e.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&k.environment!==null&&(Dn.envMapIntensity.value=k.environmentIntensity),bn&&(Dt.setValue(U,"toneMappingExposure",M.toneMappingExposure),Ue.needsLights&&Up(Dn,Ls),oe&&Y.fog===!0&&ie.refreshFogUniforms(Dn,oe),ie.refreshMaterialUniforms(Dn,Y,W,J,d.state.transmissionRenderTarget[R.id]),aa.upload(U,ih(Ue),Dn,je)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(aa.upload(U,ih(Ue),Dn,je),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&Dt.setValue(U,"center",V.center),Dt.setValue(U,"modelViewMatrix",V.modelViewMatrix),Dt.setValue(U,"normalMatrix",V.normalMatrix),Dt.setValue(U,"modelMatrix",V.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){const hn=Y.uniformsGroups;for(let gn=0,sl=hn.length;gn<sl;gn++){const or=hn[gn];Ye.update(or,Sn),Ye.bind(or,Sn)}}return Sn}function Up(R,k){R.ambientLightColor.needsUpdate=k,R.lightProbe.needsUpdate=k,R.directionalLights.needsUpdate=k,R.directionalLightShadows.needsUpdate=k,R.pointLights.needsUpdate=k,R.pointLightShadows.needsUpdate=k,R.spotLights.needsUpdate=k,R.spotLightShadows.needsUpdate=k,R.rectAreaLights.needsUpdate=k,R.hemisphereLights.needsUpdate=k}function Np(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(R,k,q){const Y=we.get(R);Y.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),we.get(R.texture).__webglTexture=k,we.get(R.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:q,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,k){const q=we.get(R);q.__webglFramebuffer=k,q.__useDefaultFramebuffer=k===void 0};const zp=U.createFramebuffer();this.setRenderTarget=function(R,k=0,q=0){T=R,b=k,A=q;let Y=!0,V=null,oe=!1,ge=!1;if(R){const _e=we.get(R);if(_e.__useDefaultFramebuffer!==void 0)Te.bindFramebuffer(U.FRAMEBUFFER,null),Y=!1;else if(_e.__webglFramebuffer===void 0)je.setupRenderTarget(R);else if(_e.__hasExternalTextures)je.rebindTextures(R,we.get(R.texture).__webglTexture,we.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const De=R.depthTexture;if(_e.__boundDepthTexture!==De){if(De!==null&&we.has(De)&&(R.width!==De.image.width||R.height!==De.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");je.setupDepthRenderbuffer(R)}}const Ne=R.texture;(Ne.isData3DTexture||Ne.isDataArrayTexture||Ne.isCompressedArrayTexture)&&(ge=!0);const He=we.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(He[k])?V=He[k][q]:V=He[k],oe=!0):R.samples>0&&je.useMultisampledRTT(R)===!1?V=we.get(R).__webglMultisampledFramebuffer:Array.isArray(He)?V=He[q]:V=He,C.copy(R.viewport),L.copy(R.scissor),O=R.scissorTest}else C.copy(ye).multiplyScalar(W).floor(),L.copy(ke).multiplyScalar(W).floor(),O=ct;if(q!==0&&(V=zp),Te.bindFramebuffer(U.FRAMEBUFFER,V)&&Y&&Te.drawBuffers(R,V),Te.viewport(C),Te.scissor(L),Te.setScissorTest(O),oe){const _e=we.get(R.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+k,_e.__webglTexture,q)}else if(ge){const _e=k;for(let Ne=0;Ne<R.textures.length;Ne++){const He=we.get(R.textures[Ne]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Ne,He.__webglTexture,q,_e)}}else if(R!==null&&q!==0){const _e=we.get(R.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,_e.__webglTexture,q)}y=-1},this.readRenderTargetPixels=function(R,k,q,Y,V,oe,ge,Se=0){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _e=we.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&ge!==void 0&&(_e=_e[ge]),_e){Te.bindFramebuffer(U.FRAMEBUFFER,_e);try{const Ne=R.textures[Se],He=Ne.format,De=Ne.type;if(!Be.textureFormatReadable(He)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Be.textureTypeReadable(De)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=R.width-Y&&q>=0&&q<=R.height-V&&(R.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Se),U.readPixels(k,q,Y,V,Ce.convert(He),Ce.convert(De),oe))}finally{const Ne=T!==null?we.get(T).__webglFramebuffer:null;Te.bindFramebuffer(U.FRAMEBUFFER,Ne)}}},this.readRenderTargetPixelsAsync=async function(R,k,q,Y,V,oe,ge,Se=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _e=we.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&ge!==void 0&&(_e=_e[ge]),_e)if(k>=0&&k<=R.width-Y&&q>=0&&q<=R.height-V){Te.bindFramebuffer(U.FRAMEBUFFER,_e);const Ne=R.textures[Se],He=Ne.format,De=Ne.type;if(!Be.textureFormatReadable(He))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Be.textureTypeReadable(De))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const tt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,tt),U.bufferData(U.PIXEL_PACK_BUFFER,oe.byteLength,U.STREAM_READ),R.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Se),U.readPixels(k,q,Y,V,Ce.convert(He),Ce.convert(De),0);const yt=T!==null?we.get(T).__webglFramebuffer:null;Te.bindFramebuffer(U.FRAMEBUFFER,yt);const zt=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await hg(U,zt,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,tt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,oe),U.deleteBuffer(tt),U.deleteSync(zt),oe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,k=null,q=0){const Y=Math.pow(2,-q),V=Math.floor(R.image.width*Y),oe=Math.floor(R.image.height*Y),ge=k!==null?k.x:0,Se=k!==null?k.y:0;je.setTexture2D(R,0),U.copyTexSubImage2D(U.TEXTURE_2D,q,0,0,ge,Se,V,oe),Te.unbindTexture()};const Fp=U.createFramebuffer(),Op=U.createFramebuffer();this.copyTextureToTexture=function(R,k,q=null,Y=null,V=0,oe=null){oe===null&&(V!==0?(co("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),oe=V,V=0):oe=0);let ge,Se,_e,Ne,He,De,tt,yt,zt;const At=R.isCompressedTexture?R.mipmaps[oe]:R.image;if(q!==null)ge=q.max.x-q.min.x,Se=q.max.y-q.min.y,_e=q.isBox3?q.max.z-q.min.z:1,Ne=q.min.x,He=q.min.y,De=q.isBox3?q.min.z:0;else{const Ln=Math.pow(2,-V);ge=Math.floor(At.width*Ln),Se=Math.floor(At.height*Ln),R.isDataArrayTexture?_e=At.depth:R.isData3DTexture?_e=Math.floor(At.depth*Ln):_e=1,Ne=0,He=0,De=0}Y!==null?(tt=Y.x,yt=Y.y,zt=Y.z):(tt=0,yt=0,zt=0);const bt=Ce.convert(k.format),Ue=Ce.convert(k.type);let It;k.isData3DTexture?(je.setTexture3D(k,0),It=U.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(je.setTexture2DArray(k,0),It=U.TEXTURE_2D_ARRAY):(je.setTexture2D(k,0),It=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,k.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,k.unpackAlignment);const ut=U.getParameter(U.UNPACK_ROW_LENGTH),Sn=U.getParameter(U.UNPACK_IMAGE_HEIGHT),kr=U.getParameter(U.UNPACK_SKIP_PIXELS),bn=U.getParameter(U.UNPACK_SKIP_ROWS),Ls=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,At.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,At.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Ne),U.pixelStorei(U.UNPACK_SKIP_ROWS,He),U.pixelStorei(U.UNPACK_SKIP_IMAGES,De);const Dt=R.isDataArrayTexture||R.isData3DTexture,Dn=k.isDataArrayTexture||k.isData3DTexture;if(R.isDepthTexture){const Ln=we.get(R),hn=we.get(k),gn=we.get(Ln.__renderTarget),sl=we.get(hn.__renderTarget);Te.bindFramebuffer(U.READ_FRAMEBUFFER,gn.__webglFramebuffer),Te.bindFramebuffer(U.DRAW_FRAMEBUFFER,sl.__webglFramebuffer);for(let or=0;or<_e;or++)Dt&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,we.get(R).__webglTexture,V,De+or),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,we.get(k).__webglTexture,oe,zt+or)),U.blitFramebuffer(Ne,He,ge,Se,tt,yt,ge,Se,U.DEPTH_BUFFER_BIT,U.NEAREST);Te.bindFramebuffer(U.READ_FRAMEBUFFER,null),Te.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(V!==0||R.isRenderTargetTexture||we.has(R)){const Ln=we.get(R),hn=we.get(k);Te.bindFramebuffer(U.READ_FRAMEBUFFER,Fp),Te.bindFramebuffer(U.DRAW_FRAMEBUFFER,Op);for(let gn=0;gn<_e;gn++)Dt?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ln.__webglTexture,V,De+gn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Ln.__webglTexture,V),Dn?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,hn.__webglTexture,oe,zt+gn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,hn.__webglTexture,oe),V!==0?U.blitFramebuffer(Ne,He,ge,Se,tt,yt,ge,Se,U.COLOR_BUFFER_BIT,U.NEAREST):Dn?U.copyTexSubImage3D(It,oe,tt,yt,zt+gn,Ne,He,ge,Se):U.copyTexSubImage2D(It,oe,tt,yt,Ne,He,ge,Se);Te.bindFramebuffer(U.READ_FRAMEBUFFER,null),Te.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Dn?R.isDataTexture||R.isData3DTexture?U.texSubImage3D(It,oe,tt,yt,zt,ge,Se,_e,bt,Ue,At.data):k.isCompressedArrayTexture?U.compressedTexSubImage3D(It,oe,tt,yt,zt,ge,Se,_e,bt,At.data):U.texSubImage3D(It,oe,tt,yt,zt,ge,Se,_e,bt,Ue,At):R.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,oe,tt,yt,ge,Se,bt,Ue,At.data):R.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,oe,tt,yt,At.width,At.height,bt,At.data):U.texSubImage2D(U.TEXTURE_2D,oe,tt,yt,ge,Se,bt,Ue,At);U.pixelStorei(U.UNPACK_ROW_LENGTH,ut),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Sn),U.pixelStorei(U.UNPACK_SKIP_PIXELS,kr),U.pixelStorei(U.UNPACK_SKIP_ROWS,bn),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Ls),oe===0&&k.generateMipmaps&&U.generateMipmap(It),Te.unbindTexture()},this.initRenderTarget=function(R){we.get(R).__webglFramebuffer===void 0&&je.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?je.setTextureCube(R,0):R.isData3DTexture?je.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?je.setTexture2DArray(R,0):je.setTexture2D(R,0),Te.unbindTexture()},this.resetState=function(){b=0,A=0,T=null,Te.reset(),me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ui}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=ht._getDrawingBufferColorSpace(e),t.unpackColorSpace=ht._getUnpackColorSpace()}}function IM(n,e,t){const i=n.clone(),r=e.clone().multiplyScalar(-Math.max(0,n.max.y+4)/e.y);return i.union(n.clone().translate(r)).expandByScalar(t)}function wf(n,e,t,i){const r=n.min,s=n.max,o=new F;let a=t,l=i,c=0,f=0;for(const h of[r.x,s.x])for(const u of[r.y,s.y])for(const p of[r.z,s.z]){if(o.set(h,u,p).applyMatrix4(e.matrixWorldInverse),o.z>=-e.near)return;o.applyMatrix4(e.projectionMatrix);const m=(o.x+1)*t/2,_=(o.y+1)*i/2;a=Math.min(a,Math.floor(m)-2),l=Math.min(l,Math.floor(_)-2),c=Math.max(c,Math.ceil(m)+2),f=Math.max(f,Math.ceil(_)+2)}return a=Math.max(0,a),l=Math.max(0,l),{x:a,y:l,w:Math.max(0,Math.min(t,c)-a),h:Math.max(0,Math.min(i,f)-l)}}let Je=96,Af=Wt.crossing.id,An=new Uint8Array(Je*Je),ep=Float64Array.from({length:Je*Je},(n,e)=>Le(e%Je-48,Math.floor(e/Je)-48));const DM=Array.from({length:192},(n,e)=>[Math.sin(e*Math.PI/96),Math.cos(e*Math.PI/96)]);let Ai=new Uint8Array(Je*Je),qc=new Uint8Array(Ai.length),la=0;const Rf=new WeakMap;let Yc=new Uint16Array(Ai.length),ca=new Uint8Array(Ai.length);function tp(n){Af===n.id&&Je===n.fog||(Af=n.id,Je=n.fog,An=new Uint8Array(Je*Je),ep=Float64Array.from({length:Je*Je},(e,t)=>Le(t%Je-Je/2,Math.floor(t/Je)-Je/2)),Ai=new Uint8Array(Je*Je),qc=new Uint8Array(Je*Je),Yc=new Uint16Array(Je*Je),ca=new Uint8Array(Je*Je),la++)}function LM(n,e){tp(it(e));const t=Je/2;Ai.fill(0);for(const i of e)if(!(i.hp<=0||i.kind==="wall"||i.kind==="fence"))for(let r=Math.max(-t,Math.ceil(i.z-i.d/2));r<t&&r<i.z+i.d/2;r++)for(let s=Math.max(-t,Math.ceil(i.x-i.w/2));s<t&&s<i.x+i.w/2;s++)di(B(s,r),i)&&(Ai[s+t+Je*(r+t)]=1);Ai.some((i,r)=>i!==qc[r])&&(la++,qc.set(Ai));for(let i=0;i<An.length;i++)An[i]=An[i]>50?108:48;for(const i of n)for(let r of j(i)){const s=ed(i.vehicle?.kind),o=r.port?.sign??0,a=Rf.get(r);if(a&&a.x===r.x&&a.z===r.z&&a.sign===o&&a.range===s&&a.generation===la){for(let f=0;f<a.cells.length;f++)An[a.cells[f]]=255;continue}let l=0;ca.fill(0);const c=Le(r.x,r.z);for(const[f,h]of DM)if(!(r.port&&(h*r.port.sign<=0||Math.abs(f)>=3*Math.abs(h))))for(let u=0;u<s;u++){let p=Math.round(r.x+u*f),m=Math.round(r.z+u*h);if(p<-t||p>=t||m<-t||m>=t)break;let _=p+t+Je*(m+t);if(ca[_]||(ca[_]=1,Yc[l++]=_,An[_]=255),Ai[_]&&(!r.port||u>1)||ep[_]>c+1.55)break}Rf.set(r,{x:r.x,z:r.z,range:s,sign:o,generation:la,cells:Yc.slice(0,l)})}}let Ir=Wt.crossing;const qt=new zu,Bt=new Nn(41,1,.3,230),_t=new PM({antialias:!1});document.body.append(_t.domElement);qt.background=new Ze(14145216);qt.fog=new Nu(14998212,.006);const tn=new Xg(16772559,2.35);tn.position.set(-32,47,-18);tn.castShadow=!0;Object.assign(tn.shadow.camera,{left:-48,right:48,top:48,bottom:-48,far:140});tn.shadow.mapSize.set(2048,2048);tn.shadow.normalBias=.045;_t.shadowMap.enabled=!0;_t.shadowMap.autoUpdate=!1;_t.shadowMap.needsUpdate=!0;_t.shadowMap.type=qa;const np=new Vg(14872063,9606013,1.72),ti=new zu;ti.background=qt.background;ti.fog=qt.fog;qt.background=null;const ip=tn.clone();ip.castShadow=!1;qt.add(ip,np);ti.add(tn,np.clone());const Nt=new F(0,0,5);let Li=.27,Qt=46;function ln(n=0,e=1){Li+=n,Qt=cg.clamp(Qt*e,10,Ir.id==="crossing"?80:120),Nt.clampScalar(-Ir.bound,Ir.bound),Bt.position.set(Math.sin(Li)*.73,.69,Math.cos(Li)*.73).multiplyScalar(Qt).add(Nt),Bt.lookAt(Nt),Bt.updateMatrixWorld()}let rp=1;function sp(n=1,e=1){rp=e;const t=e<=1?o0:qa;if(_t.shadowMap.type!==t){_t.shadowMap.type=t;const r=new Set;ti.traverse(s=>{if(s instanceof Xt&&s.receiveShadow)for(const o of Array.isArray(s.material)?s.material:[s.material])r.add(o)});for(const s of r)s.needsUpdate=!0;bo()}const i=[512,1024,1536,2048][e];tn.shadow.mapSize.x!==i&&(tn.shadow.map?.dispose(),tn.shadow.map=null,tn.shadow.mapSize.set(i,i),_t.shadowMap.needsUpdate=!0,ms=""),_t.setPixelRatio(n),_t.setSize(innerWidth,innerHeight),Bt.aspect=innerWidth/innerHeight,Bt.updateProjectionMatrix(),ln()}const Hs=new Yg,UM=new Wi(new F(0,1,0),0);function wn(n,e){Hs.setFromCamera(new et(n/innerWidth*2-1,1-e/innerHeight*2),Bt);const t=Hs.ray.intersectPlane(UM,new F);for(let i=0;i<5;i++)Hs.ray.at((Le(t.x,t.z)-Hs.ray.origin.y)/Hs.ray.direction.y,t);return t}const Ca=new tr(1,1);Ca.depthTexture=new Fu(1,1);let ms="",Pa=0,to="";const Ia=new zu;Ia.background=ti.background;Ia.fog=ti.fog;const Ki=new Wd(An,Je,Je,$a);Ki.magFilter=Ki.minFilter=Zn;const op=new Mt,Fr=new Xt(new Vn(2,2),new Ni({uniforms:{vision:{value:Ki},fogSpan:{value:Je},playableBound:{value:35.5},inverseVP:{value:op},img:{value:Ca.texture},depth:{value:Ca.depthTexture}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`uniform mat4 inverseVP;uniform sampler2D img,depth,vision;uniform float fogSpan,playableBound;varying vec2 v;void main(){
gl_FragDepth=texture2D(depth,v).r;
vec4 world=inverseVP*vec4(v*2.-1.,gl_FragDepth*2.-1.,1.);
vec2 pos=world.xz/world.w;
float visibility=texture2D(vision,(pos+fogSpan*.5+.5)/fogSpan).r;
if(max(abs(pos.x),abs(pos.y))>playableBound)visibility*=.56;
gl_FragColor=texture2D(img,v);
gl_FragColor.rgb=mix(vec3(.009,.019,.026),gl_FragColor.rgb,visibility);
#include <colorspace_fragment>
}`}));Fr.frustumCulled=!1;Fr.renderOrder=-100;qt.add(Fr);let Mr,ap=96;function NM(n){if(Ir.id===n.id&&Ki.image.width===n.fog)return;Ir=n,tp(n),Ki.dispose(),Ki.image={data:An,width:Je,height:Je},Ki.needsUpdate=!0,Fr.material.uniforms.fogSpan.value=Je,Fr.material.uniforms.playableBound.value=n.bound+.5;const e=n.id==="crossing"?48:n.extent*4/3;ap=e*2,Object.assign(tn.shadow.camera,{left:-e,right:e,top:e,bottom:-e,far:n.id==="crossing"?140:n.extent*5}),tn.position.set(-32,47,-18).multiplyScalar(e/48),tn.shadow.camera.updateProjectionMatrix(),Bt.far=Math.max(230,n.extent*4),Bt.updateProjectionMatrix(),ln(),bo()}function bo(n){if(n&&ms&&!_t.shadowMap.needsUpdate){Mr=n,_t.shadowMap.needsUpdate=!0;return}Mr=void 0,ms="",_t.shadowMap.needsUpdate=!0}const Gu=()=>[Nt.x,Nt.z,Li,Qt].join();function lp(){to=Gu(),Pa=0}function zM(){return performance.now()<Pa||to!==Gu()}let $c=!1;function FM(){$c=!1;let{width:n,height:e}=_t.domElement;const t=Gu(),i=performance.now();to&&t!==to&&(Pa=i+220),to=t;const r=i<Pa,s=[n,e,t].join();if(ms!==s||Mr||!r&&_t.shadowMap.needsUpdate){$c=!0;const a=Ca,l=1;a.setSize(Math.round(n*l),Math.round(e*l));const c=ti.userData.cutaway?.();c&&(_t.shadowMap.needsUpdate=!0);const f=tn.shadow.map;if(Mr&&!r&&!c&&ms===s&&f){const u=4*ap/f.width,p=wf(Mr,tn.shadow.camera,f.width,f.height);p&&(f.scissor.set(p.x,p.y,p.w,p.h),f.scissorTest=!0);const m=wf(IM(Mr,tn.position,u),Bt,a.width,a.height);m&&(a.scissor.set(m.x,m.y,m.w,m.h),a.scissorTest=!0)}Mr=void 0;const h=_t.shadowMap.needsUpdate;r&&(_t.shadowMap.needsUpdate=!1),_t.setRenderTarget(a),_t.render(ti,Bt),a.scissorTest=!1,f&&(f.scissorTest=!1),_t.setRenderTarget(null),r&&(_t.shadowMap.needsUpdate=h),Fr.material.uniforms.img.value=a.texture,Fr.material.uniforms.depth.value=a.depthTexture,op.multiplyMatrices(Bt.matrixWorld,Bt.projectionMatrixInverse),ms=s}const o=_t.shadowMap.needsUpdate;return _t.shadowMap.needsUpdate=!1,_t.render(qt,Bt),_t.shadowMap.needsUpdate=o,r}const Ei=document.createElementNS("http://www.w3.org/2000/svg","svg");Ei.id="fireArc";Ei.innerHTML='<path id="fan"/><path id="axis"/><path id="tip"/>';let Cf="",Pf=[],If;function OM(n,e,t,i,r){Ei.parentElement||document.getElementById("hud").prepend(Ei);const s=n?.mg?j(n):[],o=n&&rr(n);if(!n||!o||s.length<2||n.boarding!=null||s.some(C=>C.route.length||C.walk>.2)){Ei.style.display="none";return}Ei.style.display="block",Ei.classList.toggle("ready",uu(n));const a=[o.x,o.z,n.axis,o.port?.sign,t].join();(If!==e||a!==Cf)&&(If=e,Cf=a,Pf=sm(o,n.axis,e));const l=C=>C.x.toFixed(1)+" "+C.z.toFixed(1),c=C=>new F(C.x,Le(C.x,C.z)+.18,C.z).applyMatrix4(Bt.matrixWorldInverse),f=C=>{const L=C.clone().applyMatrix4(Bt.projectionMatrix);return{x:(L.x+1)*i/2,z:(1-L.y)*r/2}},h=c(o),u=Pf.map(c),p=-Bt.near,m=(C,L)=>C.clone().lerp(L,(p-C.z)/(L.z-C.z)),_=[h,...u],g=[];let d=_[_.length-1];for(const C of _)C.z<=p!=d.z<=p&&g.push(m(d,C)),C.z<=p&&g.push(C),d=C;if(g.length<3){Ei.style.display="none";return}const v=(C,L)=>{const O=Ei.children[C];O.getAttribute("d")!==L&&O.setAttribute("d",L)};v(0,"M"+g.map(C=>l(f(C))).join("L")+"Z");const x=u[32];if(h.z>p&&x.z>p){v(1,""),v(2,"");return}const M=f(h.z>p?m(h,x):h),E=f(x.z>p?m(h,x):x),b=P(M,E);v(1,"M"+l(M)+"L"+l(E));const A=(E.x-M.x)/(b||1),T=(E.z-M.z)/(b||1),y=(C,L)=>l({x:M.x+A*C-T*L,z:M.z+T*C+A*L}),S=Math.min(b-3,58);v(2,b<22?"":"M"+y(S-11,6)+"L"+y(S,0)+"L"+y(S-11,-6))}function Da(n){return n instanceof Uint8Array?n.slice():Array.isArray(n)?n.map(Da):n&&typeof n=="object"?Object.fromEntries(Object.entries(n).map(([e,t])=>[e,Da(t)])):n}function kM(n,e){const{random:t,...i}=n;return Da({schema:n.armies.includes(2)||n.worldId!=="crossing"?2:1,state:i,view:e,at:Date.now()})}function BM(n){const e=Wt[n.state?.worldId??"crossing"];if(!e||n.schema!==1&&n.schema!==2||!Array.isArray(n.state?.squads)||!n.state.blocks?.length||n.view.fog.length!==e.fog*e.fog||n.state.winner!==-1)throw new Error("Несовместимое сохранение");const t=Da(n.state),i=new vu(t.blocks);Object.assign(i,t),vs(i.blocks,i.worldId),i.supply&&(i.supply.worldId??=i.worldId);for(const r of i.squads){r.army??=i.armies[r.team],r.axis??=r.men[r.gunner]?.angle??(r.team?0:Math.PI),r.morale??=1,r.regroupUntil??=0;const s=r.men[r.gunner];r.beltTime??=r.mg&&r.belt===24&&s?.reload>0?Math.max(0,s.cool):0,r.strength??=r.men.filter(o=>o.hp>0).length,r.byRush??=!1,r.bounding??=!1,r.leg??=0,r.wave??=0,r.stance??=0,r.entry??=1,r.inside??=!1;for(const o of r.men)o.covering??=!1,o.fireteam??=r.men.indexOf(o)%2,o.pose??=0,o.alert??=0,o.fatigue??=0}return i}let pr;function cp(){if(pr)return pr;const n=new Promise((e,t)=>{let i=!1;const r=indexedDB.open("pereprava",1),s=o=>{i=!0,t(o)};r.onupgradeneeded=()=>r.result.createObjectStore("matches"),r.onsuccess=()=>{const o=r.result;if(i){o.close();return}const a=()=>{pr===n&&(pr=void 0)};o.onversionchange=()=>{o.close(),a()},o.onclose=a,e(o)},r.onerror=()=>s(r.error),r.onblocked=()=>s(new Error("Хранилище занято"))});return pr=n,n.catch(()=>{pr===n&&(pr=void 0)}),n}async function HM(n,e){const t=await cp();await new Promise((i,r)=>{const s=t.transaction("matches","readwrite");s.oncomplete=()=>i(),s.onabort=()=>r(s.error),s.objectStore("matches").put(e,n)})}async function VM(n){const e=await cp();return new Promise((t,i)=>{const r=e.transaction("matches").objectStore("matches").get(n);r.onsuccess=()=>t(r.result),r.onerror=()=>i(r.error)})}const Df=n=>document.getElementById(n);let Vs=0;function up(n,e,t,i,r){return HM(t,kM(n,{x:Nt.x,z:Nt.z,yaw:Li,zoom:Qt,selected:[...e],groups:i.map(s=>[...s]),reports:[...r.values()],fog:An.slice()}))}function hp(n,e,t,i,r){const s=++Vs,o=Df("save");o&&(o.onclick=async()=>{try{await up(n,e,"manual",t,i),Vs===s&&(o.textContent="Сохранено",hp(n,e,t,i,r))}catch{Vs===s&&(o.textContent="Ошибка записи")}});for(const a of["manual","auto"]){const l=Df(a);VM(a).then(c=>{if(!c||Vs!==s)return;l.hidden=!1;const f=(a==="auto"?"Авто":"Загрузить")+" · "+(c.state.player===1?"ГЕР":va[c.state.armies?.[c.state.player]??c.state.player])+" "+Math.floor(c.state.time)+" с",h=Wt[c.state.worldId??"crossing"]?.name??"Неизвестная карта",u=document.createElement("span"),p=document.createElement("span");u.className="saveSummary",u.textContent=f,p.className="saveWorld",p.textContent=h,l.replaceChildren(u,p),l.title=l.ariaLabel=f+" · "+h,l.onclick=()=>{try{r(BM(c),c.view)}catch{l.textContent="Ошибка чтения",l.title=l.ariaLabel="Ошибка чтения сохранения"}}}).catch(()=>{o&&Vs===s&&(o.textContent="Нет доступа")})}}let uo=[];const Wu=new Map,Eo=new Map;let ho=0,Pr=0,jc=[];function GM(n,e){if(ho!==n||Pr!==e){jc=[];const t=Math.max(70,(n-160)/10),i=Math.max(36,(e-158)/8);for(let r=84;r<=e-74;r+=i)for(let s=80;s<=n-80;s+=t)jc.push(B(s,r))}ho=n,Pr=e,uo=[],Wu.clear(),Eo.clear()}function Zo(n,e,t){uo.push({...n,w:e,h:t})}function WM(n,e){uo.push({...n,w:e*1.35,h:e})}const Xu=[[0,0],[0,-29],[0,29],[-48,0],[48,0],[-48,-29],[48,-29],[0,-58],[-90,0],[90,0],[0,58]],XM=[...Xu,[-140,0],[140,0],[-140,-29],[140,-29],[-140,29],[140,29]],qM=[[0,0],[-140,0],[140,0],[0,-36],[0,36],[-140,-36],[140,-36],[-140,36],[140,36],[0,-72],[0,72]];function La(n,e,t,i=Xu){if(!(n.x<0||n.x>ho||n.z<0||n.z>Pr-45))for(const[r,s]of i){const o=n.x+r,a=n.z+s;if(!(a<t+54||a>Pr-74||o<e/2||o>ho-e/2)&&!(o<Math.min(153,Pr*.22+18)+e/2&&a<Pr*.22+48)&&!uo.some(l=>Math.abs(l.x-o)<(l.w+e)/2+4&&Math.abs(l.z-a)<(l.h+t)/2+4))return uo.push({x:o,z:a,w:e,h:t}),B(o,a)}}function YM(n,e,t){const i=La(B(e.x,e.z-13),t?107:50,23,Eo.size?XM:Xu);return i&&Wu.set(n,i),i}function $M(n,e){return La(n,Math.max(48,e.length*7+10),14)}function jM(n,e){let t=La(e,132,30,qM);if(!t&&e.x>=0&&e.x<=ho&&e.z>=0&&e.z<=Pr-45){const i=jc.map(r=>[r.x-e.x,r.z-e.z]).sort((r,s)=>r[0]*r[0]+r[1]*r[1]-s[0]*s[0]-s[1]*s[1]);t=La(e,132,30,i)}return t&&Eo.set(n,t),t}const Lf=.32;function fp(n,e){return Math.abs(e)>(Math.abs(n)<3.8?3.85:3.15)}function KM(){let n=new Map,e=-1;return{reset(){n.clear(),e=-1},update(t,i,r){const s=new Map;(i<e||i-e>.5)&&n.clear(),e=i;for(const o of t){const a=o.men[0];if(!o.vehicle||!a?.hp)continue;const l=o.vehicle.kind,c=l==="scout",f=c?1:l==="carrier"?1.04:l==="light"?1.06:l==="heavy"?1.19*1.16:1.19,h=c?.32:l==="heavy"?.69:l==="carrier"||l==="light"?.46:.59;for(const u of[-1,1]){const p=o.id*2+(u===1?1:0),m=a.x+Math.cos(a.angle)*f*u,_=a.z-Math.sin(a.angle)*f*u,g=n.get(p),d={x:m,z:_,remaining:Lf};if(s.set(p,d),!g)continue;const v=m-g.x,x=_-g.z,M=Math.hypot(v,x);if(M>5)continue;let E=g.remaining;for(;E<=M;E+=Lf){const b=g.x+v*E/M,A=g.z+x*E/M;fp(b,A)&&r({x:b,z:A,width:h,tire:c,angle:Math.atan2(v,x)})}d.remaining=E-M}}n=s}}}function ZM(n){return{clouds:n?Math.min(10,Math.floor(80/n)):0,fragments:n?Math.min(9,Math.floor(96/n)):0}}function JM(n,e,t,i,r){const s=n.createBufferSource(),o=n.createGain(),a=n.createStereoPanner();let l=!1;function c(f){l||(l=!0,s.onended=null,f&&s.stop(),s.disconnect(),o.disconnect(),a.disconnect(),r())}return s.buffer=e,s.loop=i,o.gain.value=0,s.connect(o).connect(a).connect(t),s.onended=()=>c(!1),s.start(),{source:s,gain:o,pan:a,dispose:()=>c(!0)}}let Cn,fo;const $i={},Uf=new WeakSet,Vl=new WeakMap,Nf=new WeakMap,ri=new Map,Ua=new Set;let Gl=0,zf=-1;function qu(){if(!Cn){let n;try{n=new AudioContext;const e=n.createGain();e.gain.value=0,e.connect(n.destination),Cn=n,fo=e,Cn.suspend().catch(console.warn)}catch(e){return n?.close().catch(console.warn),console.warn(e),!1}for(let e of["rifle","impact","cannon","motor","reload","stride","crash","breeze","distant"])fetch("./"+e+".wav").then(t=>t.arrayBuffer()).then(t=>Cn.decodeAudioData(t)).then(t=>$i[e]=t).catch(console.warn)}return!0}function QM(){qu()&&Cn.resume().catch(console.warn)}function ey(){if(Cn){fo.gain.cancelScheduledValues(Cn.currentTime),fo.gain.value=0;for(const n of Ua)n.dispose();for(const n of ri.values())n.dispose();ri.clear(),Cn.suspend().catch(console.warn)}}function Kc(n,e){const t=JM(Cn,n,fo,e,()=>Ua.delete(t));return e||Ua.add(t),t}function dp(n,e,t){const i=e.x-Nt.x,r=e.z-Nt.z,s=t/(1+Math.hypot(i,r,Qt*.25)*.075);n.gain.gain.setTargetAtTime(s,Cn.currentTime,.012),n.pan.pan.value=Math.max(-1,Math.min(1,(i*Math.cos(Li)-r*Math.sin(Li))/Math.max(8,Qt*.43)))}function Gs(n,e,t,i=10){if(!$i[n]||Ua.size>=i)return;const r=Kc($i[n],!1);dp(r,e,t)}function ty(n,e,t,i){if(!Cn)return;fo.gain.setTargetAtTime(i?0:1,Cn.currentTime,.016),t<zf&&(Gl=0),zf=t;const r=new Set;if(!i){$i.breeze&&(ri.has(-1)||ri.set(-1,Kc($i.breeze,!0)),ri.get(-1).gain.gain.setTargetAtTime(.33,Cn.currentTime,.4),r.add(-1)),t>=Gl&&$i.distant&&(Gs("distant",{x:-20,z:0},.5,5),Gl=t+18+6*Math.sin(t));for(const s of n)if(!Uf.has(s)){if(Uf.add(s),s.age>.2)continue;const o=s.kind==="rocket"?"cannon":s.kind==="bounce"?"impact":s.kind??"rifle";Gs(o,s.from,s.kind?.66:.32,s.kind?10:7),s.breakage&&Gs("crash",s.from,.75)}for(const s of e)if(s.vehicle&&s.men[0].hp>0&&$i.motor){const o=s.men[0];ri.has(s.id)||ri.set(s.id,Kc($i.motor,!0));const a=ri.get(s.id);r.add(s.id),a.source.playbackRate.value=.79+o.walk*.08,dp(a,o,.08+o.walk*.025)}else if(!s.vehicle){for(const o of s.men)if(o.hp>0){const a=Math.floor(o.phase/Math.PI);o.walk>.15&&Vl.has(o)&&Vl.get(o)!==a&&Gs("stride",o,.095,3),Vl.set(o,a),o.reload>0&&o.reload>(Nf.get(o)??0)&&Gs("reload",o,.35,6),Nf.set(o,o.reload)}}}for(const[s,o]of ri)r.has(s)||(o.dispose(),ri.delete(s))}const Xi=new mi(new pi,new mn({color:16768914}),64);Xi.frustumCulled=!1;const el=new Xt(new Is(4.27,4.36,72),new mn({color:16766856,transparent:!0,opacity:.76}));el.rotation.x=-Math.PI/2;el.position.y=.21;qt.add(Xi,el);function ny(){const n=document.createElement("canvas");n.width=n.height=64;const e=n.getContext("2d");let t=e.createRadialGradient(32,32,1,32,32,31);return t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.48,"rgba(255,255,255,.62)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,64,64),new Ka(n)}const Yu=ny(),Kn=new mi(new Vn(2.4,2.4),new mn({transparent:!0,map:Yu,opacity:.87,depthWrite:!1}),100);Kn.frustumCulled=!1;qt.add(Kn);const iy=new Ze;let Zc=100;function ss(n,e,t,i,r){Kn.count>=Zc||(pt.quaternion.copy(Bt.quaternion),pt.position.set(n,e,t),pt.scale.setScalar(i),pt.updateMatrix(),Kn.setMatrixAt(Kn.count,pt.matrix),Kn.setColorAt(Kn.count++,iy.setHex(r)))}const yr=new mi(new pi,new mn({color:5982517}),96);yr.frustumCulled=!1;qt.add(yr);const ry=[0,1].map(()=>{const n=new Xt(new Is(yn-.17,yn,48),new mn({color:16734262,transparent:!0,depthTest:!1,depthWrite:!1}));return n.rotation.x=-Math.PI/2,n.renderOrder=8,qt.add(n),n}),pt=new Vt;function $u(n,e,t,i,r){ty(n,i,r,e),yr.count=0,Kn.count=0;const s=Math.max(0,n.length-32);let o=0;for(let c=s;c<n.length;c++){const f=n[c].kind;(f==="impact"||f==="bounce")&&o++}const{clouds:a,fragments:l}=ZM(o);Zc=100-o*a,ay(i,r),ry.forEach((c,f)=>{const h=t.find(u=>u.team===f&&u.kind==="barrage");c.visible=!!h,h&&(c.material.opacity=.6+.3*Math.sin(r*8),c.position.set(h.from.x,Le(h.from.x,h.from.z)+.1,h.from.z))});for(const c of t){if(c.kind==="barrage"){const p=c.duration-c.age;p<.55&&ss(c.to.x,Le(c.to.x,c.to.z)+p*30,c.to.z,.24,16766618);continue}const f=c.age/c.duration,h=c.from.x+(c.to.x-c.from.x)*f,u=c.from.z+(c.to.z-c.from.z)*f;ss(h,Le(h,u)+2-f+.7*Math.sin(Math.PI*f),u,.165,16768132)}for(const c of i)if(c.vehicle&&c.men[0].hp<60){const f=c.men[0];for(let h=0;h<9;h++){const u=(r*.45+h/9)%1;ss(f.x+1.6*u,Le(f.x,f.z)+1.6+u*4,f.z+.28*Math.sin(h),.25+u*.55,f.hp<=0&&u<.18?16748327:3552305)}}Xi.count=0;for(let c=s;c<n.length;c++){const f=n[c];let h=f.from,u=f.to;if(f.kind==="impact"||f.kind==="bounce"){Zc+=a;const _=f.age;for(let g=0;g<l;g++){const d=Math.floor(g*9/l),v=.18+(2+d*.47)*_-6*_*_;v<=0||(pt.position.set(h.x+Math.cos(d*2.4)*_*3,Le(h.x,h.z)+v,h.z+Math.sin(d*2.4)*_*3),pt.rotation.set(d+_*8,d-_*4,_*9),pt.scale.set(.12,.1,.27),pt.updateMatrix(),yr.count<96&&yr.setMatrixAt(yr.count++,pt.matrix))}for(let g=0;g<a;g++){const d=a===10?g:g*2*Math.PI/a;ss(h.x+Math.cos(d)*Math.min(.25,_)*7+_,Le(h.x,h.z)+.3+_*(d+2)*.28,h.z+Math.sin(d)*Math.min(.25,_)*7,(.55+Math.sqrt(_)*1.7)*(1-_/1.2),f.age<.1?16758849:8680284)}continue}if(f.kind==="cannon"){const _=4/Math.max(1,Math.hypot(h.x-u.x,h.z-u.z));ss(h.x+(u.x-h.x)*_,Le(h.x,h.z)+2,h.z+(u.z-h.z)*_,.6-f.age*2,16760649);continue}let p=new F(h.x,Le(h.x,h.z)+(f.muzzle??1.4),h.z),m=new F(u.x,Le(u.x,u.z)+(f.chest??1),u.z);pt.position.copy(p).lerp(m,.17+f.age*4),pt.lookAt(m),pt.scale.set(.042,.042,p.distanceTo(m)*.23),pt.updateMatrix(),Xi.setMatrixAt(Xi.count++,pt.matrix),pt.position.copy(p).lerp(m,Math.min(1,1.3/Math.max(.01,p.distanceTo(m)))),pt.scale.setScalar(.17),pt.updateMatrix(),Xi.setMatrixAt(Xi.count++,pt.matrix)}yr.instanceMatrix.needsUpdate=!0,Kn.instanceMatrix.needsUpdate=!0,Kn.instanceColor&&(Kn.instanceColor.needsUpdate=!0),Xi.instanceMatrix.needsUpdate=!0}const Sr=new mi(new Vn(2.9,2.9),new mn({map:Yu,color:1904904,transparent:!0,opacity:.72,depthWrite:!1}),96);Sr.frustumCulled=!1;qt.add(Sr);let Ff;function sy(n){if(!(Sr.count===n.length&&Ff===n.at(-1))){Ff=n.at(-1),Sr.count=0;for(const{x:e,z:t}of n)pt.rotation.set(-Math.PI/2+Math.atan((Le(e,t-1)-Le(e,t+1))*.5),Math.atan((Le(e-1,t)-Le(e+1,t))*.5),0),pt.position.set(e,Le(e,t)+.055,t),pt.scale.set(1.15,.92,1),pt.updateMatrix(),Sr.setMatrixAt(Sr.count++,pt.matrix);Sr.instanceMatrix.needsUpdate=!0}}const br=new mi(new Vn(1,1),new mn({map:Yu,transparent:!0,color:1511689,opacity:.66,depthWrite:!1}),160);function pp(n,e){const t=document.createElement("canvas");t.width=64,t.height=48;const i=t.getContext("2d"),r=(l,c,f,h,u)=>{i.fillStyle="rgba(255,255,255,"+u+")",i.fillRect(l,c,f,h)},s=i.createLinearGradient(0,0,64,0);for(const[l,c]of[[0,0],[.15,.42],[.85,.42],[1,0]])s.addColorStop(l,"rgba(255,255,255,"+c+")");if(i.fillStyle=s,i.fillRect(0,0,64,48),n){for(const l of[7,21,35,49])r(l,0,7,48,.58);for(let l=0;l<4;l++)r(4,12*l,56,4,.45)}else for(const l of[2,24]){r(5,l,54,14,.62),r(12,l+4,40,5,.88);for(const c of[0,56])r(c,l+5,8,13,.68)}const o=new mi(new Vn(1,.34),new mn({map:new Ka(t),color:3548953,transparent:!0,opacity:.48,depthWrite:!1}),e);o.count=0,o.name=n?"tire-marks":"tread-marks",o.frustumCulled=!1,o.renderOrder=-12,qt.add(o);let a=0;return{clear(){a=o.count=0},stamp(l){o.setMatrixAt(a,_p(l.x,l.z,l.angle,l.width,1)),a=(a+1)%e,o.count=Math.min(o.count+1,e),o.instanceMatrix.needsUpdate=!0}}}const mp=pp(!1,640),gp=pp(!0,240),vp=KM();br.frustumCulled=!1;qt.add(br);let ua=-1;function oy(n,e){return Math.abs(n)<3.5&&Math.abs(e)<3.54?.17:Le(n,e)+.055}function _p(n,e,t,i,r){const s=Math.atan((Le(n,e-1)-Le(n,e+1))*.5),o=Math.atan((Le(n+1,e)-Le(n-1,e))*.5);return pt.position.set(n,oy(n,e),e),pt.rotation.set(s,0,o),pt.rotateY(t),pt.rotateX(-Math.PI/2),pt.scale.set(i,r,1),pt.updateMatrix(),pt.matrix}function Jc(){vp.reset(),mp.clear(),gp.clear(),ua=-1}function ay(n,e){(e<ua||ua<0)&&Jc(),ua=e,vp.update(n,e,t=>(t.tire?gp:mp).stamp(t)),br.count=0;for(const t of n)for(const i of t.men)if(!(i.hp<=0)){if(!t.vehicle){br.count<160&&br.setMatrixAt(br.count++,_p(i.x+.2,i.z+.11,i.angle,1.08,1.35));continue}if(!(i.walk<.08))for(let r=0;r<3;r++){const s=(e*1.4+r/3)%1,o=i.x-1.9*Math.sin(i.angle)*Math.sign(t.vehicle.speed)+.35*r,a=i.z-1.9*Math.cos(i.angle)*Math.sign(t.vehicle.speed);fp(o,a)&&ss(o,Le(o,a)+s*.8,a,.16*i.walk*(1-s),11639672)}}br.instanceMatrix.needsUpdate=!0}const vt=n=>document.getElementById(n);function Na(){const n=ji?.armies[ji.player]??0;return{heavy:"Тяжёлый "+Qe(n,"heavy").name,destroyer:"ПТ-САУ "+Qe(n,"destroyer").name,carrier:"БТР",scout:"Бронеавтомобиль",light:"Лёгкий танк",barrage:"Артобстрел",mg:"Пулемёт · 3",infantry:"Стрелки",armor:"Средний танк",drill:"Меткость +12%",replace:"Пополнение +1",repair:"Ремонт",rally:"Снять подавление"}}const Qc=["infantry","mg","scout","light","carrier","armor","heavy","destroyer","barrage","replace","repair","drill","rally"];function xp(n){const e=Ri[n];return Na()[n]+"<span>"+[e.men?e.men+" рез.":"",e.ammo?e.ammo+" боеп.":"",e.fuel?e.fuel+" топл.":"",e.time?e.time+" с":""].filter(Boolean).join(" · ")+"</span>"}const Of=[7983871,16482405,16241034,10066312],kf=Array.from({length:11},(n,e)=>{const i=new Is(4.25,4.4,64);i.rotateX(-Math.PI/2);const r=new Xt(i,new mn({transparent:!0,opacity:.9,depthWrite:!1}));return r.visible=!1,qt.add(r),r});let ji,eu=[],Wl;function ly(n,e){const t=n.supply,i=t.nodes[e];return i.contested||i.owner===-1?2:i.owner===n.player?Ft(t,n.player,e)?0:3:1}function cy(n){Nt.set(n.x,0,n.z),ln(),vt("hq").hidden=!0}function uy(n){vt("hud").insertAdjacentHTML("beforeend",`
<button id="openHQ"></button>
<div id="sites"></div>
<section hidden id="hq">
<div class="head"><strong>Штаб</strong><b id="limit"></b><button id="closeHQ">Закрыть</button></div>
<p id="hqLesson" hidden></p>
<div id="holdings"></div><div id="income"></div><div id="queue"></div>
<div id="orders"></div>
<p id="why">Удерживайте склад и переправы. Серый сектор отрезан.</p>
<nav id="jumps"></nav>
</section>`),vt("openHQ").onclick=()=>{vt("hq").hidden=!vt("hq").hidden},vt("closeHQ").onclick=()=>vt("hq").hidden=!0;for(const e of Qc){const t=document.createElement("button"),i=Ri[e];t.id="buy-"+e,zn(t,xp(e)),t.onclick=()=>{const r=eu.length===1?ji.squads[eu[0]]:void 0;if(e==="barrage"){const o=mu(ji,ji.player,e);if(o){vt("why").textContent=o;return}vt("hq").hidden=!0,n();return}const s=vn(ji,ji.player,e,r);vt("why").textContent=s||(e==="mg"?"Заказ принят. Остановите двух или трёх бойцов на 1,6 с для огня очередями.":Na()[e]+(i.time?" — заказ принят":" — выполнено"))},vt("orders").append(t)}}function hy(n,e,t,i){ji=n,eu=e;const r=n.supply;if(el.visible=!r&&!n.annihilation,vt("hud").classList.toggle("supply",!!r),vt("openHQ").hidden=vt("sites").hidden=!r,(i||!r||Wl!==n)&&(vt("hq").hidden=!0),Wl!==n){Wl=n,vt("buy-heavy").hidden=!Jl(n.armies[n.player],"heavy"),vt("buy-destroyer").hidden=!Jl(n.armies[n.player],"destroyer");for(const h of Qc)zn(vt("buy-"+h),xp(h));if(vt("why").textContent="Удерживайте склад и переправы. Серый сектор отрезан.",vt("jumps").replaceChildren(),r)for(const h of[r.nodes.length,...r.nodes.keys()]){const u=document.createElement("button");u.id="go-"+h,u.textContent=h===r.nodes.length?"База":r.nodes.length===5?["Юг","Сев.","З","Мост","В"][h]:ph(r)[h],u.onclick=()=>cy(h===r.nodes.length?Qn(r)[n.player]:r.nodes[h]),vt("jumps").append(u)}kf.forEach((h,u)=>{if(h.visible=!!r&&u<r.nodes.length+2,!r||!h.visible)return;h.geometry.dispose();const p=u>=r.nodes.length?5.95:4.4;h.geometry=new Is(p-.15,p,64),h.geometry.rotateX(-Math.PI/2);const m=u>=r.nodes.length?Qn(r)[u-r.nodes.length]:r.nodes[u];h.position.set(m.x,0,m.z);const _=h.geometry.attributes.position;for(let g=0;g<_.count;g++)_.setY(g,Le(m.x+_.getX(g),m.z+_.getZ(g))+(u===3?.21:.12));_.needsUpdate=!0})}if(!r)return;const s=n.player,o=r.teams[s],a=ya(r,s),l=ya(r,1-s),c=o.queue;zn(vt("openHQ"),"<b>ШТАБ"+(c?" · "+Math.max(0,Math.ceil(c.due-n.time))+" с":"")+"</b><span>"+Math.floor(o.men)+" Р　"+Math.floor(o.ammo)+" Б　"+Math.floor(o.fuel)+" Т</span>"),zn(vt("score"),"<span>"+Math.ceil(n.score[s])+"</span><small>ФЛАГИ　"+a.flags+" / "+l.flags+"</small><span>"+Math.ceil(n.score[1-s])+"</span>");let f="";for(const h of[0,1]){const u=n.shells.find(m=>m.kind==="barrage"&&m.team===h);if(!u)continue;const p=Eo.get(h);p&&(f+='<b class="incoming" style="left:'+p.x+"px;top:"+p.z+'px">'+(h===s?"Залп":"Обстрел")+" · "+Math.ceil(u.duration-u.age)+" с</b>")}if(kf.forEach((h,u)=>{if(!h.visible)return;const p=u>=r.nodes.length?Qn(r)[u-r.nodes.length]:r.nodes[u],m=u>=r.nodes.length?u-r.nodes.length===s?0:1:ly(n,u);h.material.color.setHex(Of[m]);const _=t({x:p.x,z:p.z+(n.player?3.1:-3.1)},.3),g=r.nodes[u],d=g?Math.floor(Math.abs(g.progress)*100):0;let v=u>=r.nodes.length?"База":ph(r)[u];g?.contested?v+=" · бой":d>0&&d<100?v+=" "+d+"%":m===3&&(v+=" ×");const x=$M(_,v);x&&(f+='<span style="left:'+x.x+"px;top:"+x.z+"px;color:#"+Of[m].toString(16)+'">'+v+"</span>")}),zn(vt("sites"),f),!vt("hq").hidden){vt("limit").textContent="Армия "+fd(n,s)+" / "+hd,vt("holdings").textContent="Резервы "+Math.floor(o.men)+"　 Боеприпасы "+Math.floor(o.ammo)+"　 Топливо "+Math.floor(o.fuel),vt("income").textContent="В минуту　+"+Math.round(a.men*60)+" резервов　+"+Math.round(a.ammo*60)+" боепр.　+"+Math.round(a.fuel*60)+" топлива",vt("queue").textContent=c?Na()[c.unit]+" · "+Math.max(0,Math.ceil(c.due-n.time))+" с":o.trained?"Подготовка завершена":"Производство свободно";for(const h of Qc){const u=mu(n,s,h,e.length===1?n.squads[e[0]]:void 0),p=vt("buy-"+h);p.classList.toggle("unavailable",!!u),p.title=u||Na()[h]}}}const Dr=document.createElement("canvas");Dr.width=Dr.height=216;Dr.id="mini";const be=Dr.getContext("2d");function fy(){document.getElementById("hud").append(Dr),Dr.onpointerdown=n=>{let e=Dr.getBoundingClientRect();Nt.set(((n.clientX-e.left)/e.width-.5)*Ir.extent*2,0,((n.clientY-e.top)/e.height-.5)*Ir.extent*2),ln()}}function dy(n,e,t,i,r=!1,s=[],o=[]){const a=it(n),l=a.extent,c=108/l,f=l/36;if(be.setTransform(c,0,0,c,108,108),be.fillStyle="#4b503e",be.fillRect(-l,-l,l*2,l*2),a.id!=="crossing"){be.strokeStyle="#938468",be.lineWidth=4;for(const[u,p,m,_]of a.roads)be.beginPath(),be.moveTo(u,p),be.lineTo(m,_),be.stroke()}be.fillStyle="#365761",a.river&&be.fillRect(-l,-3,l*2,6),be.fillStyle="#938468";for(let u of a.crossings)be.fillRect(u-3,-3,6,6);for(let u of n)be.fillStyle=u.hp<=0?"#514336":u.kind==="tree"?"#252d1c":"#a49479",be.fillRect(u.x-u.w/2,u.z-u.d/2,u.w,u.d);const h=l/18;for(let u=0;u<36;u++)for(let p=0;p<36;p++){const m=-l+u*h,_=-l+p*h;let g=An[Math.floor(m+Je/2)+Math.floor(_+Je/2)*Je];g!=255&&(be.fillStyle=g<60?"#111821bb":"#11182170",be.fillRect(m,_,h,h))}if(be.lineWidth=.64*f,i){for(let u of[0,1]){const p=i.nodes[u];be.strokeStyle=u===t?"#8dbddb98":"#e0937998",be.beginPath(),be.moveTo(Qn(i)[u].x,Qn(i)[u].z),be.lineTo(p.x,p.z);for(const m of it(n).links?[]:i.nodes.slice(2))be.moveTo(p.x,p.z),be.lineTo(m.x,m.z);be.stroke()}for(const[u,p]of it(n).links??[]){const m=i.nodes[u],_=i.nodes[p];be.strokeStyle=Ft(i,t,u)&&Ft(i,t,p)?"#77dcff":"#a79c7877",be.beginPath(),be.moveTo(m.x,m.z),be.lineTo(_.x,_.z),be.stroke()}i.nodes.forEach((u,p)=>{be.strokeStyle=u.owner===-1||u.contested?"#ffdf93":u.owner===t?Ft(i,t,p)?"#77dcff":"#888":"#ff7055",be.beginPath(),be.arc(u.x,u.z,4*f,0,7),be.stroke()})}else r||(be.strokeStyle="#ffdf93",be.beginPath(),be.arc(0,0,4*f,0,7),be.stroke());for(const u of o)be.strokeStyle="#ffd3a4",be.lineWidth=.85*f,be.beginPath(),u.vehicle?be.rect(u.x-2.4*f,u.z-2.4*f,4.8*f,4.8*f):be.arc(u.x,u.z,2.5*f,0,Math.PI*2),be.stroke();for(let u of e){const p=ce(u);be.fillStyle=u.team==t?"#77dcff":"#ff7055",be.beginPath(),be.arc(p.x,p.z,2*f,0,7),be.fill()}for(const u of[0,1]){const p=s.find(m=>m.kind==="barrage"&&m.team===u);p&&(be.beginPath(),be.arc(p.from.x,p.from.z,yn,0,Math.PI*2),be.fillStyle=u===t?"#ffbb473f":"#ff462050",be.strokeStyle=u===t?"#ffda82":"#ff5636",be.lineWidth=1.1*f,be.fill(),be.stroke())}be.lineWidth=.64*f,be.strokeStyle="#ffffffa6",be.beginPath();for(let[u,p]of[[0,0],[innerWidth,0],[innerWidth,innerHeight],[0,innerHeight]]){let m=wn(u,p);be.lineTo(m.x,m.z)}be.closePath(),be.stroke()}function py(n,e,t,i=16){const r=n.index,s=n.getAttribute("position");if(![e,t,i].every(l=>Number.isInteger(l)&&l>0)||!r||r.count!==e*t*6||s.count!==(e+1)*(t+1))throw new Error("Некорректная сетка земли");const o=[],a=new F;for(let l=0;l<t;l+=i)for(let c=0;c<e;c+=i){const f=new nn,h=[],u=new un;for(const[p,m]of Object.entries(n.attributes))f.setAttribute(p,m);for(let p=l;p<Math.min(t,l+i);p++)for(let m=c;m<Math.min(e,c+i);m++)for(let _=0;_<6;_++){const g=r.getX((p*e+m)*6+_);h.push(g),u.expandByPoint(a.fromBufferAttribute(s,g))}f.setIndex(h),f.boundingBox=u,f.boundingSphere=u.getBoundingSphere(new zi),o.push(f)}return o}function my(n){const e=new Map,t=new un;for(const[i,r]of n){if(!r.length)continue;i.boundingBox||i.computeBoundingBox();const s=new un;for(const o of r)s.union(t.copy(i.boundingBox).applyMatrix4(o.matrix));e.set(i,s)}return e}function gy(n,e,t=new zi){return t.center.copy(e),t.radius=Math.hypot(Math.max(Math.abs(n.min.x-e.x),Math.abs(n.max.x-e.x)),Math.max(Math.abs(n.min.y-e.y),Math.abs(n.max.y-e.y)),Math.max(Math.abs(n.min.z-e.z),Math.abs(n.max.z-e.z)))+1e-4,t}function vy(n,e=0){const t=new WeakMap,i=new Map;return r=>{const s=ec(r);let o=t.get(r);if(!o||o.level!==s){if(e>0){const a=JSON.stringify([r.kind,r.x,r.z,r.w,r.d,s]);o=i.get(a),o?i.delete(a):o={level:s,data:n(r)},i.set(a,o),i.size>e&&i.delete(i.keys().next().value)}else o={level:s,data:n(r)};t.set(r,o)}return o.data}}const _y=new pi,xy=new ku(.55),My=new F(-32,47,-18).normalize(),yy=new mn({vertexColors:!0}),tu=new Xt(new nn,yy);function Sy(n){const e=[],t=[],i=[],r=new F,s=new F,o=new Ze,a=new Mt,l=new Hn;function c(h,u,p,m,_,g,d,v=0,x=_y){const M=e.length/3;a.makeRotationFromEuler(l.set(v,0,0)),o.setHex(d);const{position:E,normal:b}=x.attributes;for(let A=0;A<E.count;A++){r.fromBufferAttribute(E,A),r.set(r.x*m,r.y*_,r.z*g).applyMatrix4(a),e.push(r.x+h,r.y+u,r.z+p),s.fromBufferAttribute(b,A).applyMatrix4(a);const T=.64+.65*Math.max(0,s.dot(My));t.push(o.r*T,o.g*T,o.b*T)}for(let A=0;A<(x.index?.count??E.count);A++)i.push(M+(x.index?.getX(A)??A))}for(const{x:h,z:u,w:p,d:m,kind:_,hp:g}of n){const d=Le(h,u);if(g<=0){_!=="tree"&&c(h,d+.12,u,p,.36,m,7365201);continue}if(_==="house"){c(h,d+1.74,u,p,4.6,m,12298634);const v=(17123+(h+60)*541+(u+60)*173)*16807%2147483647/2147483647>.45?8669491:5001296;for(const x of[-1,1]){g>130&&c(h,d+4.96,u+x*1.57,p+.65,.22,4.05,v,x*.53);for(let M=-1;M<=1;M++)c(h+M*p*.32,d+2,u+x*m/2,1,2.7,.13,4801593)}}else if(_==="tree")c(h,d+2.6,u,.45,5.4,.45,5718832),c(h,d+6,u,5,7,5,5660724,0,xy);else if(_==="wall"){const v=g>60?.94:.4;c(h,d+v/2-.12,u,p,v,m,9865843)}else c(h,d+.62,u,m>p?.14:p,.64,m>p?m:.14,8941132)}for(const h of it(n).bridges){c(h,.035,0,6.9,.13,7,7953732);for(const u of[-1,1])c(h+u*3.46,.78,0,.14,.16,7,5326136)}const f=new nn;f.setAttribute("position",new wt(e,3)),f.setAttribute("color",new wt(t,3)),f.setIndex(i),tu.geometry.dispose(),tu.geometry=f}function by(){let n=document.createElement("canvas");n.width=n.height=256;let e=n.getContext("2d"),t=431;const i=()=>(t=t*16807%2147483647)/2147483647;for(let s=0;s<100;s++){let o=i()*6.28,a=Math.sqrt(i())*102,l=128+a*Math.sin(o),c=128+a*Math.cos(o),f=110+85*i()+.38*(128-c);for(let h=0;h<65;h++){let u=i()*6.28,p=i()*23,m=Math.floor(f+i()*64-32);e.fillStyle="rgb("+m+","+m+","+m+")",e.beginPath(),e.ellipse(l+Math.cos(u)*p,c+Math.sin(u)*p,2+i()*4,1+i()*2,u,0,7),e.fill()}}const r=new Ka(n);return r.colorSpace=_n,new Hu({map:r,alphaTest:.43,side:li})}let po=23;const ot=()=>(po=po*16807%2147483647)/2147483647,za=new Vn,Ey=by(),Er=new pi,ha=new Ou(.55),os=new yo(.38,.55,1,7),Mp=new qd({roughness:.94,flatShading:!0});function tl(){return{parts:new Map,groups:new Map([Er,os,za,ha].map(n=>[n,[]]))}}let hi=tl();const Ws=new Vt,Ty=vy(n=>{hi=tl(),wy(n);const e=my(hi.parts),t=new un;for(const i of e.values())t.union(i);return{...hi,bounds:t,byGeometry:e}},1024),Xl=new Map,nu=new Bu(.55);function Ti(n,e,t,i,r,s,o,a,l=0,c=0,f=0){Ws.position.set(t,i,r),Ws.rotation.set(l,c,f),Ws.scale.set(s,o,a),Ws.updateMatrix(),hi.parts.has(n)||hi.parts.set(n,[]),hi.parts.get(n).push({matrix:Ws.matrix.clone(),color:new Ze(e)})}const at=Ti.bind(null,Er),mo=new as;ti.add(mo);function wy({x:n,z:e,w:t,d:i,kind:r,hp:s}){const o=hi.parts,a=hi.groups,l=a.get(Er);po=Math.abs(17123+(n+60)*541+(e+60)*173)||1;let c=Le(n,e);if(s<=0){if(r==="tree"&&Ti(os,4863266,n,c+.27,e,.55,.85,.54),r==="house")for(let h=0;h<16;h++)at(7759443,n+(ot()-.5)*t,c+.15,e+(ot()-.5)*i,1.4,.58,.42,ot(),ot()*3);const f=r==="tree"||r==="fence";for(let h=0;h<(r==="house"?85:16);h++)Ti(f?Er:ha,f?7888963:7497814,n+(ot()-.5)*t,c+.15,e+(ot()-.5)*i,f?.3+ot()*1.1:.7,f?.1:.65*ot(),f?.14:.65,ot(),ot());return}if(r==="fence"){const f=i>t,h=Math.max(t,i);for(let u=0;u<=h;u+=1.5){const p=f?n:n-t/2+u,m=f?e-i/2+u:e;at(6377532,p,Le(p,m)+.58,m,.13,1.25,.14)}for(let u of[.36,.91])at(8941132,n,c+u,e,f?.08:t,.15,f?i:.08)}else if(r=="house"){c=Zf({x:n,z:e,w:t,d:i})-.115,at(6116679,n,c-.49,e,t,1.17,i);for(let u=0;u<12;u++)at(u%3===0?8678736:9533785,n,c+.108,e-i/2+(u+.5)*i/12,t,.014,i/12-.025);for(const u of[-1,1]){for(const p of[-.32,0,.32])at(12101513,n+p*t,c+.4,e+u*i/2,1.08,.13,.33);at(5588021,n+u*(t/2-.2),c+.135,e,.47,.04,1.18)}for(const u of[-1,1])at(9733224,n+u*t/2,c+.17,e,.18,.38,i),at(9733224,n,c+.17,e+u*i/2,t,.38,.18);const f={start:o.get(Er).length,end:0,cut:!1,bounds:new un(new F(n-t/2-1.6,c-.5,e-i/2-1.6),new F(n+t/2+1.6,c+(s<=130?4.1:6),e+i/2+1.6))};l.push(f);const h=ot()>.45?8669491:5001296;at(ot()>.4?12891285:10061938,n,c+1.74,e,t,4.6,i);for(let u of[-1,1]){if(s>130){at(h,n,c+4.96,e+u*1.57,t+.65,.22,4.05,u*.53);for(let m=0;m<10;m++)at(3747113,n,c+5.99-m*.203,e+u*(.07+m*.345),t+.72,.042,.065)}for(let m=-1;m<=1;m++)for(let _=0;_<2;_++){const g=n+m*t*.32,d=c+1.03+1.93*_,v=e+u*(i/2+.05);at(2631977,g,d,v,.88,1.28,.12),at(11708043,g,d-.67,v,1.19,.11,.36),at(8550241,g,d,v,.07,1.32,.17);for(let x of[-1,1])at(4543046,g+x*.68,d,v,.35,1.31,.1)}let p=n+u*(t/2+.035);at(5060652,p,c+1.01,e,.12,2.19,1.22),at(7561806,p+u*.23,c+.04,e,.64,.3,1.69),at(6178102,p+u*.16,c+2.22,e,.49,.14,1.65);for(let m of[-1,1])at(3223335,p,c+2.98,e+m*1.5,.11,1.15,.87),at(12297866,p+u*.04,c+2.98,e+m*1.5,.13,1.15,.07),at(12297866,p+u*.04,c+2.98,e+m*1.5,.13,.07,.87),at(9668471,p+u*.04,c+2.37,e+m*1.5,.27,.1,1.1);if(s>130)for(let m=0;m<7;m++)at(11903876,n+u*(t/2-.1),c+4+m*.29,e,.2,.32,6-m*.86)}if(s<=130){at(4142123,n,c+4.06,e,t,.1,i),f.end=o.get(Er).length;return}at(8611410,n+1.9,c+5.8,e-.55,.74,2,.78),at(4799281,n+1.9,c+6.82,e-.55,.88,.21,.88),f.end=o.get(Er).length}else if(r=="wall"){let f=Math.ceil(Math.max(t,i));for(let h=0;h<f;h++)for(let u=0;u<(s<=60?2:4);u++){let p=h+.5-f/2+u%2*.18,m=n+(t>i?p:0),_=e+(i>t?p:0);at([9865843,7958369,10853255][Math.floor(ot()*3)],m,Le(m,_)+u*.28-.025,_,t>i?.99:.64,.29,i>t?.99:.64,0,ot()*.08)}}else{let f=5+ot()*3;const h=[za,ha,os].map(u=>{const p={start:o.get(u)?.length??0,end:0,cut:!1,bounds:new un(new F(n-4.1,c+.4,e-4.1),new F(n+4.1,c+f+3.5,e+4.1))};return a.get(u).push(p),()=>{p.end=o.get(u).length}});Ti(os,5718832,n,c+f*.4,e,.56,f*.95,.56,.08);for(let u=0;u<42;u++){let p=u*2.4,m=Math.sqrt(ot())*2.35,_=ot()*2.6-m*.76,g=n+m*Math.sin(p),d=e+m*Math.cos(p);u<12&&Ti(ha,3620900,g,c+f+_,d,1.8,1.7,1.8,p,_),u<8&&Ti(os,5522482,n+m*.4*Math.sin(p),c+f-1.9,e+m*.4*Math.cos(p),.18,2.7,.18,.65,p),Ti(za,[8622913,7701564,9738322,7702321,8753475][u%5],g,c+f+_,d,3.2+ot(),3.7+ot(),1,-.6+ot()*.9,p)}for(const u of h)u();Ti(os,5718832,n,c+.2,e,.55,.6,.55)}}function Ay(n){if(n.id==="railway")for(const e of[-16,-8,8,16]){for(let t=-88;t<=88;t+=1.6)at(5325619,e,Le(e,t)+.04,t,3.2,.09,.3);for(const t of[-.9,.9])for(let i=-88;i<88;i+=4)at(9800053,e+t,Le(e+t,i)+.12,i+2,.12,.12,4)}for(const e of n.bridges){for(let t=-7;t<=7;t++)at(7953732,e,.035,t*.48,6.9,.13,.465);for(let t of[-1,1]){at(5326136,e+3.46*t,.78,0,.14,.16,7);for(let i=-3;i<=3;i+=2)at(6639932,e+t*3.46,.1,i,.24,1.85,.24)}}po=714;for(let e=0;e<(n.id==="crossing"?2400:4500);e++){let t=n.id==="crossing"?ot()*86-43:(ot()*2-1)*(n.extent+4),i=n.id==="crossing"?ot()*80-40:(ot()*2-1)*(n.extent+4);if(n.id==="crossing"?Math.abs(t)<3||Math.abs(i)<3:n.roads.some(s=>Qf(t,i,s)<3)||n.river&&Math.abs(i)<3)continue;let r=ot()*.32;Ti(nu,e%2?8551485:6645550,t,Le(t,i),i,.12+ot()*.33,r,.24)}}let Gi=[],iu=0;function ru(n){const e=n.map(Ty);if(e.length===Gi.length&&e.every((a,l)=>a===Gi[l]))return;const t=new un;for(let a=0;a<Math.max(e.length,Gi.length);a++)e[a]!==Gi[a]&&(Gi[a]&&t.union(Gi[a].bounds),e[a]&&t.union(e[a].bounds));Gi=e,Sy(n);const i=new Map,r=new Map,s=new Map;for(let a=0;a<e.length;a++){const l=n[a],c=`${Math.floor(l.x/32)}/${Math.floor(l.z/32)}`;let f=i.get(c);f||(f=tl(),i.set(c,f),r.set(c,new un),s.set(c,new Map)),r.get(c).union(e[a].bounds);for(const[h,u]of e[a].parts){const p=s.get(c);p.has(h)||p.set(h,new un),p.get(h).union(e[a].byGeometry.get(h)),f.parts.has(h)||f.parts.set(h,[]);const m=f.parts.get(h);for(const _ of e[a].groups.get(h))f.groups.get(h).push({..._,start:_.start+m.length,end:_.end+m.length});m.push(...u)}}for(const a of Xl.values())a.visible=!1;const o=[];ti.userData.cutaway=()=>{let a=!1;for(const l of o)l()&&(a=!0);return a};for(const[a,{parts:l,groups:c}]of i)for(const[f,h]of l){const u=f.uuid+"/"+a,p=Xl.get(u),m=p&&p.instanceMatrix.count>=h.length?p:new mi(f,f===za?Ey:Mp,Math.ceil(h.length*1.2));m!==p&&(p&&(mo.remove(p),p.dispose()),m.castShadow=!0,m.receiveShadow=!0,Xl.set(u,m),mo.add(m)),m.visible=!0,m.count=h.length,h.forEach((g,d)=>{m.setMatrixAt(d,g.matrix),m.setColorAt(d,g.color)}),m.instanceMatrix.needsUpdate=!0,m.instanceColor.needsUpdate=!0,m.boundingSphere=r.get(a).getBoundingSphere(new zi),gy(s.get(a).get(f),m.boundingSphere.center,m.boundingSphere);const _=c.get(f);if(_?.length){const g=new Lu,d=new F,v=new Mt().makeTranslation(0,-100,0);o.push(()=>{g.origin.copy(Nt),g.origin.y=Le(Nt.x,Nt.z)+.9,g.direction.subVectors(Bt.position,g.origin).normalize();let x=!1;for(const M of _){const E=Qt<26&&(M.bounds.containsPoint(g.origin)||!!g.intersectBox(M.bounds,d)&&g.origin.distanceTo(d)<Qt);if(E!==M.cut){M.cut=E,x=!0;for(let b=M.start;b<M.end;b++)m.setMatrixAt(b,E?v:h[b].matrix)}}return x&&(m.instanceMatrix.needsUpdate=!0),x})}}return iu++,t.isEmpty()?void 0:t}let Bf,Hf="",Jo;const cs=new as;cs.name="terrain-ground";ti.add(cs);let ns;const ql=[];function yp(n){const e=it(n),t=Xp(n);if(Bf===e.id&&Hf===t)return ru(n);if(Bf=e.id,Hf=t,Jo){for(const d of cs.children)d.geometry.dispose();cs.clear(),Jo.material.map?.dispose(),Jo.material.dispose()}ns&&(Ia.remove(ns),ns.geometry.dispose(),ns.material.dispose());for(const d of ql)mo.remove(d),d.dispose();ql.length=0,Gi=[],po=19440606+Math.round(e.extent*101);let i=document.createElement("canvas");i.width=i.height=2048;let r=i.getContext("2d");r.fillStyle=e.id==="forest"?"#69754c":e.id==="railway"?"#77715d":"#86834b",r.fillRect(0,0,2048,2048),r.translate(1024,1024);const s=2048/e.span,o=e.span/2;r.scale(s,s);for(let d=0;d<7e3;d++)r.fillStyle=d%2?"#32371512":"#c0ac6319",r.beginPath(),r.arc(ot()*e.span-o,ot()*e.span-o,ot()*2.3,0,7),r.fill();if(e.id==="farmland")for(let d=-100;d<=100;d+=40)for(let v of[-82,-34,22,70]){r.fillStyle=(d+v)%3?"#a68b4c":"#737d45",r.fillRect(d-14,v-10,28,20),r.fillStyle="#55452c55";for(let x=0;x<32;x++)r.fillRect(d-14+x*.88,v-10,.15,20)}if(e.id==="railway"){r.fillStyle="#77695b",r.fillRect(-24,-90,48,180);for(const d of[-16,-8,8,16]){r.fillStyle="#5c5650",r.fillRect(d-2.3,-90,4.6,180),r.fillStyle="#40332b";for(let v=-88;v<=88;v+=1.6)r.fillRect(d-1.6,v,3.2,.3);r.fillStyle="#c8bfaa";for(const v of[-.9,.9])r.fillRect(d+v,-90,.16,180)}}if(e.id==="crossing"){for(let d of[-1,1]){r.fillStyle="#ae884e",r.fillRect(12*d,20*d,30*d,19*d);for(let v=0;v<52;v++)r.fillStyle="#71583066",r.fillRect(d*(12+v*.57),20*d,.18,19*d)}for(let d=-10;d<=10;d++){r.lineWidth=d==0?4.9:.22,r.strokeStyle=d==0?"#bc9f72":Math.abs(d)==5?"#77543799":"#b09770aa",r.beginPath();for(let v=-65;v<=65;v++)r.lineTo(d*.24+1.32*Math.sin(v*.18)+ot()*.19,v);r.stroke();for(let v of[-1,1]){r.beginPath();for(let x=-50;x<50;x++)r.lineTo(x,v*(4.6+Math.sin(x*.21))+d*.168+ot()*.2);r.stroke()}}}else{if(e.id==="valley")for(const[d,v]of e.villages){r.fillStyle="#99844f",r.fillRect(d-11,v-8,22,16),r.fillStyle="#645a3566";for(let x=0;x<18;x++)r.fillRect(d-11+x*1.25,v-8,.18,16)}for(const[d,v,x,M]of e.roads){for(const[T,y]of[[6,"#78623f"],[4.9,"#b7a078"]])r.lineWidth=T,r.strokeStyle=y,r.beginPath(),r.moveTo(d,v),r.lineTo(x,M),r.stroke();const E=Math.hypot(x-d,M-v),b=(M-v)/E,A=(d-x)/E;r.lineWidth=.16,r.strokeStyle="#705f4366";for(const T of[-1,1])r.beginPath(),r.moveTo(d+b*T,v+A*T),r.lineTo(x+b*T,M+A*T),r.stroke()}}for(let d of n){let v=r.createRadialGradient(d.x,d.z,0,d.x,d.z,Math.max(d.w,d.d)*.6+1.8);v.addColorStop(0,"#1f2317bb"),v.addColorStop(1,"#34362200"),r.fillStyle=v,r.fillRect(d.x-8,d.z-8,16,16)}for(let d=0;d<(e.river?95:0);d++)r.fillStyle=d%2?"#d3dec414":"#39565e25",r.fillRect(-o,ot()*5.7-2.85,e.span,.14);const a=new Float32Array(2048);for(let d=0;d<a.length;d++)a[d]=Math.sin(d/(s*5.7));let l=r.getImageData(0,0,2048,2048),c=l.data,f=0;for(let d=0;d<c.length;d+=4){const v=d>>>13;(d&8191)===0&&(f=Math.sin(v/(s*6.3)));let x=Math.abs(v/s-o),M=d%8192/4/s-o,E=(ot()-.5)*42;if(e.river&&x<2.72+ot()*.27&&!e.crossings.some(b=>!e.bridges.includes(b)&&Math.abs(M-b)<=3))c[d]=68+E*.36,c[d+1]=97+E*.36,c[d+2]=95+E*.36;else{const b=a[(d&8191)>>>2]*f;c[d]+=E+b*7,c[d+1]+=E+b*9,c[d+2]+=E+b*5}}r.putImageData(l,0,0);const h=new Ka(i);h.colorSpace=_n,h.anisotropy=4;const u=new Vn(e.span,e.span,160,160);u.rotateX(-Math.PI/2);let p=u.attributes.position;for(let d=0;d<p.count;d++)p.setY(d,Le(p.getX(d),p.getZ(d)));u.computeVertexNormals();const m=new Hu({map:h});for(const d of py(u,160,160)){const v=new Xt(d,m);v.name="ground",v.receiveShadow=!0,cs.add(v)}Jo=cs.children[0];const _=new Vn(e.span,e.span,48,48);_.rotateX(-Math.PI/2);const g=_.attributes.position;for(let d=0;d<g.count;d++)g.setY(d,Le(g.getX(d),g.getZ(d)));ns=new Xt(_,new mn({map:h,color:15392713})),Ia.add(tu,ns),hi=tl(),Ay(e);for(const[d,v]of hi.parts){const x=new Map;for(const M of v){const E=M.matrix.elements,b=`${Math.floor(E[12]/32)}/${Math.floor(E[14]/32)}`;x.has(b)||x.set(b,[]),x.get(b).push(M)}for(const M of x.values()){const E=new mi(d,Mp,M.length);E.name=d===nu?"grass":"bridge",E.castShadow=d!==nu,E.receiveShadow=!0,M.forEach((b,A)=>{E.setMatrixAt(A,b.matrix),E.setColorAt(A,b.color)}),E.computeBoundingSphere(),mo.add(E),ql.push(E)}}ru(n)}function Sp(n,e){const t=Le(n,e),i=Math.min(3.45-Math.abs(n),3.59-Math.abs(e));return t+Math.max(0,.1-t)*Math.min(1,Math.max(0,.5+i/.48))}function Ry(n,e,t,i="armor",r=Sp){const s=i==="heavy",o=i==="scout",a=i==="light",l=i==="carrier",c=s?1.16:1,f=s?1.08:1,h=s?1.14:1,u=(o?1:l?1.04:a?1.06:1.19)*c,p=(o?1.4:a?1.6:l?1.9:2.16)*h,m=Math.sin(t),_=Math.cos(t),g=(L,O)=>r(n+L*_+O*m,e-L*m+O*_),d=[],v=[];let x=0,M=0,E=0;const b=p/3;for(let L=-3;L<=3;L++){const O=g(-u,L*b),H=g(u,L*b);d.push(O),v.push(H),x+=O+H,M+=H-O,E+=(O+H)*L}const A=x/14;M/=14*u,E/=56*b;const T=-Math.atan(E),y=Math.atan(M*Math.cos(T));for(const L of[-1,1]){const O=L<0?d:v;for(let H=0;H<7;H++){const X=O[H]-A-M*L*u-E*(H-3)*b;O[H]=Math.max(-.14,Math.min(.14,X/f))}}function S(L,O){const H=Math.max(0,Math.min(6,3+O*h/b)),X=Math.min(5,Math.floor(H)),$=L<0?d:v;return $[X]+($[X+1]-$[X])*(H-X)}function C(L,O){const H=(1+Math.cos(O.angle))/2;if(H<1e-6)return;const X=(S(L,O.z+.1)-S(L,O.z-.1))/.2;O.y+=H*S(L,O.z),O.angle-=Math.atan(X)*H}return{y:A,pitch:T,roll:y,offset:S,flex:C}}const Yn=6,Lr=10,Fa=(Yn+1)*(Lr+1);function Vf(n){const e=new nn,t=[],i=[];for(let r=0;r<n;r++)for(let s=0;s<=Lr;s++)for(let o=0;o<=Yn;o++){const a=Math.min(o,Yn-o),l=Math.min(s,Lr-s),c=Math.min(1,a/1.5,l/1.7);if(t.push(.012,.009,.006,c*.59),o<Yn&&s<Lr){const f=r*Fa+s*(Yn+1)+o;i.push(f,f+Yn+1,f+1,f+1,f+Yn+1,f+Yn+2)}}return e.setAttribute("color",new wt(t,4)),e.setAttribute("position",new kn(new Float32Array(Fa*n*3),3).setUsage(q0)),e.setIndex(i),e}function Cy(n){let e=8,t=0;const i=new Xt(Vf(e),new mn({transparent:!0,vertexColors:!0,depthWrite:!1,fog:!1}));return i.frustumCulled=!1,i.renderOrder=-10,i.name="vehicle-contact",n.add(i),{begin(){t=0},add(r){if(t===e){const p=i.geometry;i.geometry=Vf(e*=2),i.geometry.attributes.position.array.set(p.attributes.position.array),p.dispose()}const s=r.men[0],o=r.vehicle.kind,a=Math.sin(s.angle),l=Math.cos(s.angle),c=o==="heavy"?2.42:o==="scout"||o==="carrier"||o==="light"?1.76:2.08,f=o==="heavy"?3.8:o==="scout"||o==="light"?2.8:3.37,h=i.geometry.attributes.position;let u=t++*Fa;for(let p=0;p<=Lr;p++)for(let m=0;m<=Yn;m++){const _=c*(2*m/Yn-1),g=f*(2*p/Lr-1),d=s.x+_*l+g*a,v=s.z-_*a+g*l;h.setXYZ(u++,d,Sp(d,v)+.034,v)}},finish(){if(i.visible=t>0,i.geometry.setDrawRange(0,t*Yn*Lr*6),!t)return;const r=i.geometry.getAttribute("position");r.clearUpdateRanges(),r.addUpdateRange(0,t*Fa*3),r.needsUpdate=!0}}}function Py(n,e,t,i,r){return(n-t*1.19*i*e)/r}const $s=2.16,bi=.47,js=2*$s,su=Math.PI*bi,fa=2*(js+su),bp=50,Gf=fa/bp;function Iy(n){let e=(n%fa+fa)%fa;if(e<js)return{z:$s-e,y:.54-bi,angle:0};if(e-=js,e<su){const i=e/bi;return{z:-$s-bi*Math.sin(i),y:.54-bi*Math.cos(i),angle:i}}if(e-=su,e<js)return{z:e-$s,y:.54+bi,angle:Math.PI};const t=(e-js)/bi;return{z:$s+bi*Math.sin(t),y:.54+bi*Math.cos(t),angle:Math.PI+t}}const mr=n=>{const e=Math.max(0,Math.min(1,n));return e*e*(3-2*e)};function Dy(n,e,t,i,r=n.reload*Ql/2.6,s=!1){const o=Math.min(1,n.walk/2.6),a=n.port?0:(1-mr(e/(Tr*.38)))*(1-mr(n.pose-1)),l=a*o*Math.sin(n.phase),c=s?0:a*.265+l*.045,f=s?1-mr((e-.4)/(fs-.4))+mr((e-fs)/(du-fs)):1,h=.2+(t-.148*a+.014*l-.2)*f,u=(i-.055*a-.027*n.kick)*f,p=Math.sin(c),m=Math.cos(c),_=1-Math.max(0,Math.min(1,r/Ql)),g=(A,T)=>mr((_-A)/(T-A)),d=(g(0,.15)-g(.81,1))*(1-a),v=(g(.18,.43)-g(.49,.74))*(1-a),x=(g(.04,.18)-g(.74,.9))*(1-a),M={x:-.05-.29*v,distance:.54-.235*v,up:-.09-.093*v,fresh:_>=.46||r<=0,lid:x};function E(A,T=0){return{y:h-A*p+T*m,z:u+A*m+T*p}}function b(A){const T=A>0,y=T?E(.26,-.105):E(.575+d*(M.distance-.575),-.063+d*(M.up+.063)),S={x:T?.11:.04+d*(M.x-.135-.04),...y},C=S.x-A*.2,L=S.y-t,O=S.z-i,H=Math.hypot(C,L,O),X=C/H,$=L/H,J=O/H,W=A*(.55+.5*mr(n.pose-1)),re=-1+.55*mr(n.pose-1),ue=X*W+$*re,ye=W-ue*X,ke=re-ue*$,ct=-ue*J,dt=Math.sqrt(Math.max(0,.343**2-H**2/4))/Math.hypot(ye,ke,ct),rt={x:A*.2+C/2+ye*dt,y:t+L/2+ke*dt,z:i+O/2+ct*dt};return{hand:S,elbow:rt}}return{y:h,z:u,lower:c,point:E,arm:b,box:M}}function Ly(n,e,t,i,r,s=0){const o=Math.min(1,Math.max(0,(t/Tr-.38)/.62)),a=o*o*(3-2*o),l=i+.32*Math.sin(s)-.055*Math.cos(s),c=.083+e*(.045+.155*a),f=r-(.32*Math.cos(s)+.055*Math.sin(s))*(1-a)+.055*a,h=Math.sin(n.angle),u=Math.cos(n.angle),p=Le(n.x+c*u+f*h,n.z-c*h+f*u)-Le(n.x,n.z)-.05,m=l+a*(p+.02-l);return{x:c,y:m,z:f,opened:a}}function ju(n,e=!1){const t=[],i=[],r=n[0].points.length;for(const a of n)for(const[l,c]of a.points)t.push(l,a.y,c);for(let a=0;a<n.length-1;a++)for(let l=0;l<r;l++){const c=a*r+l,f=a*r+(l+1)%r;i.push(c,c+r,f,f,c+r,f+r)}for(const a of[!1,!0]){const l=n[a?n.length-1:0],c=a?(n.length-1)*r:0,f=t.length/3;t.push(l.points.reduce((h,u)=>h+u[0],0)/r,l.y,l.points.reduce((h,u)=>h+u[1],0)/r);for(let h=0;h<r;h++){const u=c+h,p=c+(h+1)%r;i.push(...a?[f,p,u]:[f,u,p])}}const s=new nn;s.setAttribute("position",new wt(t,3)),s.setIndex(i);const o=e?s:s.toNonIndexed();return e||s.dispose(),o.computeVertexNormals(),o.computeBoundingBox(),o.computeBoundingSphere(),o}function Uy(){return ju([{y:.87,points:[[-1.11,-2.36],[1.11,-2.36],[1.26,-2.08],[1.26,2.1],[1.02,2.48],[-1.02,2.48],[-1.26,2.1],[-1.26,-2.08]]},{y:1.59,points:[[-.91,-2.09],[.91,-2.09],[1.04,-1.89],[1.04,1.12],[.87,1.39],[-.87,1.39],[-1.04,1.12],[-1.04,-1.89]]}])}function Ny(){return ju([{y:1.65,points:[[-.72,-.91],[.72,-.91],[.98,.28],[.58,1.01],[-.58,1.01],[-.98,.28]]},{y:2.21,points:[[-.59,-.74],[.59,-.74],[.81,.23],[.49,.85],[-.49,.85],[-.81,.23]]},{y:2.29,points:[[-.54,-.69],[.54,-.69],[.75,.22],[.45,.78],[-.45,.78],[-.75,.22]]}])}function zy(){const n=(e,t,i,r)=>({y:e,points:Array.from({length:16},(s,o)=>{const a=-Math.PI/2+o*Math.PI/8,l=Math.sin(a),c=Math.cos(a);return[t*c,l*(l>0?i:r)-.08]})});return ju([n(1.63,.87,.86,.95),n(1.89,1.12,1.09,1.19),n(2.28,1.01,.96,1.14),n(2.47,.77,.64,.94)],!0)}const Yl=Cy(qt),us=[new pi,new Za(.5,9,7),new yo(.46,.52,1,9),new Ja(.54,.023,5,26),Uy(),Ny(),zy()],Fy=[us[0],new Za(.5,6,4),new yo(.46,.52,1,5),new Ja(.54,.023,3,16),us[4],us[5],us[6]],Ep=new ja,$l=new zi,Oy=new Hu,Tp=new qd;let pn=!1;function jl(n,e,t){return $l.center.set(n,Le(n,e)+1,e),$l.radius=t,Ep.intersectsSphere($l)}const Oa=us.map((n,e)=>{let t=new mi(n,e===3?new mn:Tp,2048);return t.castShadow=!1,t.frustumCulled=!1,qt.add(t),t}),Lt=new Vt,Xs=new Vt,wp=new Mt,Wf=new Ze;function N(n,e,t,i,r,s,o,a,l=0,c=0){Xs.position.set(t,i,r),Xs.scale.set(s,o,a),Xs.rotation.set(l,0,c),Xs.updateMatrix();let f=Oa[n];if(f.count===f.instanceMatrix.count){const h=new mi(f.geometry,f.material,f.count*2);h.frustumCulled=!1,h.instanceMatrix.array.set(f.instanceMatrix.array),h.setColorAt(0,Wf),h.instanceColor.array.set(f.instanceColor.array),h.count=f.count,qt.remove(f),f.dispose(),qt.add(h),f=Oa[n]=h}f.setMatrixAt(f.count,wp.multiplyMatrices(Lt.matrix,Xs.matrix)),f.setColorAt(f.count++,Wf.setHex(e))}function is(n,e,t,i,r,s,o,a){const l=s-t,c=o-i,f=a-r;N(2,n,(t+s)/2,(i+o)/2,(r+a)/2,e,Math.hypot(l,c,f)+.05,e,Math.atan2(f,c),-Math.atan2(l,Math.hypot(c,f)))}function ky(n,e){Ep.setFromProjectionMatrix(wp.multiplyMatrices(Bt.projectionMatrix,Bt.matrixWorldInverse)),pn=Qt>54||Qt>30&&rp<=1;const t=pn&&_t.domElement.height/(Qt*.748)<16;Oa.forEach((i,r)=>{i.count=0,i.geometry=(pn?Fy:us)[r],r!==3&&(i.material=pn?Oy:Tp)}),Yl.begin();for(const i of n)i.vehicle&&jl(i.men[0].x,i.men[0].z,5)&&(Yl.add(i),By(i,e.includes(i.id)));Yl.finish();for(const i of n){const r=i.retrieval;if(!(!r||i.gunner<0||i.setup>=fs||!jl(r.x,r.z,1.65))){Lt.position.set(r.x,Le(r.x,r.z)+.25,r.z),Lt.rotation.set(0,r.angle,0),Lt.updateMatrix(),N(0,3684658,.083,0,.43,.081,.104,.87),N(0,2698797,.083,0,.45,.15,.17,.48),N(0,6579007,-.05,-.09,.54,.18,.21,.26),N(2,2631202,.083,.022,.94,.055,.48,.055,Math.PI/2);for(const s of[-1,1])is(2501414,.035,.083+s*.032,0,.8,.083+s*.2,-.22,.855)}}for(let i of n)for(let r of j(i)){if(i.vehicle||!jl(r.x,r.z,1.65))continue;Lt.rotation.set(0,0,0,"XYZ"),Lt.position.set(r.x,(r.port?.floor??Le(r.x,r.z))+.05,r.z),Lt.rotation.x=r.hit>0?-.13:0,Lt.rotation.y=r.angle,Lt.updateMatrix();const s=ze(i)===1,o=ze(i)===2;let a=o?7566922:s?5527894:8418375,l=o?4673330:s?3949380:4868657,c=3024159;const f=Math.min(1,r.pose),h=Math.max(0,r.pose-1),u=Math.sin(r.phase)*Math.min(1,r.walk/2.6),p=i.retrieval&&r===i.men[i.gunner]&&i.setup<fs,m=!p&&i.mg&&i.strength>=2&&r===i.men[i.gunner],_=m&&!r.port&&h>.85&&i.setup>0,g=Math.sin(Math.PI*r.reload/2.6),d=.91-.37*f-.34*h+.045*Math.abs(u),v=-.14*f-.08*h,x=i.retrieval?.lifting&&r===i.men[i.gunner]?Math.max(0,1-Math.abs(i.setup-fs)/.4):0,M=.14+h*1.14+.17*Math.abs(u)+x*(1-h)*1.14,E=d+.5*Math.cos(M),b=v+.5*Math.sin(M),A=m||p&&i.retrieval?.lifting&&i.setup>.4?Dy(r,i.setup,E,b,i.beltTime,!!i.retrieval&&i.setup<du):void 0,T=A?.lower??(.5-.29*h)*g,y=A?0:.092*r.kick,S=A?.y??E,C=A?.z??b-y;e.includes(i.id)&&N(3,7988470,0,.035,0,1,1,1,Math.PI/2);for(const H of[-1,1]){const X=H*u,$=H===1,J=(.485-($?.035:.36)*f)*(1-h)+.124*h,W=(.065+.19*X+($?.24:-.08)*f)*(1-h)-.62*h,re=(.28*X+($?.29:-.47)*f)*(1-h)-1.04*h,ue=.095+.12*Math.max(0,Math.cos(r.phase)*H)*Math.min(1,r.walk/2.6),ye=H*(.115+.09*h);is(l,.2,H*.1,d,v,ye,J,W),is(l,.166,ye,J,W,ye,ue,re),N(0,c,ye,ue,re+.04,.17,.165,.3,h*.38);const ke=A?.arm(H),ct=$?.28:.61,dt=ke?.hand.x??.077,rt=ke?.hand.z??b+ct*Math.cos(T)-y,Q=ke?.hand.y??E-ct*Math.sin(T)-.055,ne=ke?.elbow.x??H*.3,xe=ke?.elbow.y??E-.245-T*.16+.065*h,Fe=ke?.elbow.z??b+($?.04:.31);is(a,.174,H*.2,E,b,ne,xe,Fe),is(a,.142,ne,xe,Fe,dt,Q,rt),!t&&(N(1,11765347,dt,Q,rt,.13,.14,.15),N(0,5919029,.17*H,d+.105,v+.165,.146,.18,.09,M))}N(2,a,0,(d+E)/2,(v+b)/2,.505,.62,.37,M),t||N(2,c,0,d+.058,v,.51,.09,.39,M),N(0,l,0,E-.15*Math.cos(M)+.214*Math.sin(M),b-.15*Math.sin(M)-.214*Math.cos(M),.385,.41,.225,M);const L=E+.197-.068*h,O=b+.062+.139*h;if(N(1,11897960,-.025,L,O,.275,.37,.29),N(1,l,-.025,L+.13,O-.025,.406,.279,.413),t||N(2,l,-.025,L+.083,O,.42,.05,.445),!(p&&i.retrieval?.lifting)){if(N(0,m?3684658:5256479,.083,S-.43*Math.sin(T),C+.43*Math.cos(T),.081,.104,.87,T),A){if(!t){const $=A.point(.26,-.09);N(0,3156e3,.083,$.y,$.z,.072,.16,.065,T-.16);const{y:J,z:W}=A.point(.8,-.025);N(0,2435362,.083,J,W,.128,.095,.087,T);for(const re of[-1,1]){const ue=Ly(r,re,_?i.setup:0,J,W,T);is(2501414,.035,.083+re*.032,J,W,ue.x,ue.y,ue.z),ue.opened>.5&&N(0,1514777,ue.x,ue.y,ue.z,.076,.034,.1)}N(0,1777180,.083,A.point(.99,.09).y,A.point(.99,.09).z,.034,.097,.041,T)}N(0,2698797,.083,A.point(.45).y,A.point(.45).z,.15,.17,.48,T);const H=A.box,X=A.point(H.distance,H.up);if(N(0,H.fresh?6579007:4736817,H.x,X.y,X.z,.18,.21,.26,T),!t){const $=A.point(.66,.09),J=T+H.lid*1.12;N(0,4475202,.083,$.y+.135*Math.sin(J),$.z-.135*Math.cos(J),.155,.034,.27,J);const W=A.point(H.distance,H.up+.103);if(N(0,3685416,H.x,W.y,W.z,.19,.026,.27,T),H.fresh)for(let re=0;re<Math.min(4,i.belt);re++){const ue=A.point(H.distance,H.up+.13+.013*re);N(0,11766595,H.x-.055+.038*re,ue.y,ue.z,.029,.03,.13,T)}}N(2,3684918,.083,A.point(.87,.022).y,A.point(.87,.022).z,.09,.54,.09,Math.PI/2+T)}N(2,2631202,.083,S+.022-.94*Math.sin(T),C+.94*Math.cos(T),.047,.48,.047,Math.PI/2+T)}}for(let i of Oa)if(i.count)for(const r of[i.instanceMatrix,i.instanceColor])r&&(r.clearUpdateRanges(),r.addUpdateRange(0,i.count*r.itemSize),r.needsUpdate=!0)}function By(n,e){const t=n.men[0],i=n.vehicle,r=t.hp<=0,s=ze(n)===1,o=ze(n)===2,a=r?3156258:o?5005371:s?10061669:5594424,l=r?2235931:3422001,c=2105117,f=Ry(t.x,t.z,t.angle,i.kind);Lt.scale.setScalar(1),Lt.position.set(t.x,f.y+(i.kind==="light"?.03:.008),t.z),Lt.rotation.set(f.pitch,t.angle,f.roll,"YXZ"),Lt.updateMatrix();function h(){Lt.rotateY(i.turret-t.angle),r&&(Lt.rotateX(.18),Lt.rotateZ(.16)),Lt.updateMatrix()}function u(d,v,x){const M=t.phase-d*t.angle;for(let E=0;E<x;E++){const b=v+E*.22+(-M%.22+.22)%.22;N(0,l,d,.1+f.offset(d,b),b,.48,.15,.13)}}if(e&&!r&&N(3,9100534,0,.09,0,5.7,5.7,1,Math.PI/2),i.kind==="carrier"){const d=s?.33:0;N(0,l,0,.62,0,1.73,.54,4.76),N(0,a,0,.92,-.6,2.1,.38,3.8),N(0,a,0,1.03,1.78,1.73,.64,1.48,-.1),N(0,l,0,1.02,2.53,1.55,.61,.09);for(let v=-4;v<=4;v++)N(0,a,v*.16,1.04,2.59,.07,.53,.06);N(0,a,0,1.51,.94,2,.75,.19,-.36),N(0,a,0,1.39,-2.46,2.02,.92,.16,.12),N(0,l,0,1.13,-.98,1.89,.1,2.75);for(const v of[-1,1]){const x=v*1.04;N(0,a,x,1.42,-.75,.14,.95,3.55,0,v*d),N(0,l,v*.47,1.65,.99,.59,.13,.09,-.36),N(0,a,x,1.04,1.68,.56,.11,1.32),N(1,13547653,v*.79,1.31,2.31,.24,.21,.23),N(0,5654328,v*.68,1.24,-1.07,.42,.18,2.48),N(0,a,x*1.08,.96,-.84,.5,.1,3.07);for(const M of[.075,.78])N(0,c,x,M,-.85,.44,.14,2.78);pn||u(x,-2.18,13);for(const M of[-2,-1.41,-.82,-.23,.36,1.76]){const E=M>1?.97:.66,b=(M>1?.48:.42)+f.offset(v,M);N(2,c,x,b,M,E,.41,E,0,Math.PI/2),N(2,a,x+v*.22,b,M,E*.71,.05,E*.71,0,Math.PI/2),N(2,l,x+v*.26,b,M,.19,.07,.19,0,Math.PI/2),pn||N(0,l,x+v*.25,b+.16*Math.cos((t.phase-x*t.angle)*2/E),M+.16*Math.sin((t.phase-x*t.angle)*2/E),.04,.07,.07)}}if(!pn){for(const v of[-1,1]){N(0,l,1.14*v,1.55,.65,.045,.36,.15),N(0,a,1.06*v,1.89,-.75,.11,.08,3.55),N(0,l,v*.93,.93,-2.47,.15,.22,.12),N(0,8535085,v*.93,.99,-2.54,.12,.08,.05);for(let x=0;x<3;x++){const M=-1.98+x*.47;N(0,6709833,v*1.14,1.34,M,.21,.53,.42),N(0,l,v*1.26,1.33,M,.025,.54,.055),N(0,l,v*1.26,1.33,M,.025,.048,.42)}for(let x=0;x<8;x++)N(1,9932145,1.14*v,1.73,.79-x*.42,.044,.044,.044);N(0,l,v*.86,1.04,2.52,.11,.07,.29),N(2,l,v*.55,1.43,1.81,.06,1.31,.06,Math.PI/2)}N(2,l,-.94,2.69,-2.01,.028,1.93,.028),N(0,5983287,0,1.44,-2.61,1.55,.37,.31);for(const v of[-1,1])N(0,l,v*.51,1.44,-2.62,.08,.4,.34)}if(i.passenger!=null&&!r)for(let v=0;v<(i.riders??0);v++){const x=v%2?.63:-.63,M=-.31-.7*Math.floor(v/2);if(N(0,s?5527894:8418375,x,1.59,M,.43,.57,.45),N(1,11766377,x,1.9,M,.28,.31,.28),!pn){const E=Math.sign(x),b=s?5527894:8418375;for(const A of[-1,1])N(2,b,x-E*.14,1.61,M+A*.22,.15,.43,.15,0,-E*.49),N(2,4537904,x-E*.28,1.46,M+A*.11,.17,.42,.17,0,Math.PI/2);N(0,5849902,x-E*.22,1.82,M+.16,.065,.83,.09,-.22),N(2,l,x-E*.22,2.31,M+.05,.041,.32,.041,-.22),N(2,s?4014654:5461559,x,1.96,M,.43,.04,.43)}N(1,s?4014654:5461559,x,2.01,M,.42,.27,.42)}N(0,l,0,1.92,0,.09,.83,.09),h(),N(0,l,0,2.28,.08,.21,.19,.68),N(2,l,0,2.28,.93,.075,1.06,.075,Math.PI/2),s&&N(0,a,0,2.18,.35,.87,.49,.08,-.24);return}if(i.kind==="scout"||i.kind==="light"){const d=i.kind==="scout",v=d?1.39:1.55;N(0,l,0,.68,0,1.52,.62,3.8),N(0,a,0,v-.34,-.16,d?1.88:2.08,.67,3.58),N(0,a,0,v-.5,1.78,d?1.88:2.08,.86,.27,-.7),N(0,a,0,v-.37,-1.92,1.77,.62,.22,.38);for(const M of[-1,1]){const E=M*(d?1:1.06);if(N(0,a,E,1.01,0,.49,.11,4.14),!d){for(const A of[.04,.87])N(0,c,E,A,0,.46,.14,3.73);pn||u(E,-1.85,17)}const b=d?s||o?[-1.28,1.28]:[-1.51,-.47,1.38]:s||o?[-1.59,-.76,0,.76,1.59]:[-1.6,-.94,-.32,.32,.94,1.6];for(const A of b){const T=d?.94:s||o?.82:.68,y=(d?.47:T*.5+.075)+f.offset(M,A);if(N(2,c,E,y,A,T,.41,T,0,Math.PI/2),N(2,a,E+M*.217,y,A,T*.68,.055,T*.68,0,Math.PI/2),N(2,l,E+M*.257,y,A,.22,.08,.22,0,Math.PI/2),!pn)for(let S=0;S<4;S++){const C=2*(t.phase-E*t.angle)/T+S*Math.PI/2;N(0,l,E+M*.25,y+.21*Math.cos(C),A+.21*Math.sin(C),.04,.054,.054)}}N(1,14863509,M*.74,v-.14,1.64,.18,.18,.15),N(0,l,M*.47,v+.02,1.11,.44,.07,.29),N(0,a,M*.93,v-.16,-.74,.23,.47,.86)}for(let M=0;M<6;M++)N(0,l,0,v+.015,-1.05-M*.13,1.15,.048,.077);h(),N(2,l,0,v+.06,0,1.58,.14,1.58),N(o?0:d||!s?2:0,a,o&&!d?.16:0,v+.43,0,o&&d?1.04:1.47,o&&d?.48:.66,o&&d?1.08:1.53),d?(N(2,c,0,v+.77,0,1.15,.045,1.18),N(1,a,.29,v+.84,-.15,.38,.32,.38),N(0,l,0,v+.94,.37,.11,.14,.95)):(N(2,l,.26,v+.79,-.26,.62,.11,.62),N(2,a,.26,v+.89,-.26,.58,.11,.58),N(0,a,0,v+.43,-.69,1.18,.54,.42)),N(2,l,-.56,v+1.24,-.39,.027,1.65,.027),N(0,l,0,v+.43,.75,.66,.42,.26);const x=o?d?.65:1.7:s?1.29:1.67;N(2,a,0,v+.43,.78+x/2-i.recoil,.13,x,.13,Math.PI/2),N(2,l,0,v+.43,.78+x-i.recoil,.15,.22,.15,Math.PI/2);return}const p=i.kind==="heavy",m=p&&!o,_=i.kind==="destroyer";p&&(Lt.scale.set(1.16,1.08,1.14),Lt.updateMatrix()),N(0,l,0,.78,0,2,.85,4.8),o?N(4,a,0,0,0,1,1,1):(N(0,a,0,1.23,-.12,2.56,.68,4.47),N(0,a,0,1.13,2.14,2.48,.94,.35,-.62));for(let d of[-1,1]){let v=d*1.19;const x=Py(t.phase,t.angle,d,Lt.scale.x,Lt.scale.z),M=!pn&&Qt<31;if(N(0,c,v,.94,0,.54,.15,4.5),!M)N(0,c,v,.08,0,.54,.15,4.5);else for(let b=0;b<6;b++){const A=-2.16+.72*b,T=f.offset(d,A),y=f.offset(d,A+.72);N(0,c,v,.08+(T+y)/2,A+.36,.54,.12,Math.hypot(.72,y-T)+.008,-Math.atan2(y-T,.72))}let E=o?p?6:5:s?8:6;for(let b=0;b<E;b++){const A=-1.69+3.38*b/(E-1),T=o||m?.79:s?.48:.64;m&&(v=d*(b%2?1.25:1.13));const y=x*2/T,S=T*.5+.112+f.offset(d,A);if(N(2,c,v,S,A,T,.5,T,0,Math.PI/2),M)for(const C of[-1,1])N(0,l,v+d*.292,S+C*T*.26*Math.cos(y),A+C*T*.26*Math.sin(y),.04,.066,.066,y);N(2,a,v+d*.26,S,A,T*.76,.05,T*.76,0,Math.PI/2),N(2,l,v+d*.29,S,A,.19,.06,.19,0,Math.PI/2)}v=d*1.19;for(let b of[-1,1]){const A=.54+.5*f.offset(d,b*2.16);N(2,c,v,A,2.16*b,.97,.53,.97,0,Math.PI/2),N(2,a,v+.26*d,A,2.16*b,.74,.07,.74,0,Math.PI/2)}if(v=d*1.19,M)for(let b=0;b<bp;b++){const A=Iy(b*Gf+x);f.flex(d,A);const T=i.tracks&&d===1&&b%10===0;N(0,T?6766375:b%3===0?4933952:l,v,A.y,A.z,.606,.108,Gf*.86,A.angle)}if(N(0,a,v,1.08,0,.66,.12,5.04),N(1,13942937,d*.93,1.43,2.18,.21,.21,.16),N(0,l,d*.97,1.64,-1.85,.42,.3,.59),m){N(2,l,.64*d,1.26,-2.46,.36,.95,.36),N(2,a,.64*d,1.76,-2.46,.41,.07,.41),N(0,a,d*1.49,1.06,0,.18,.32,4.52);for(let b=0;b<6;b++)N(0,l,d*1.59,1.06,-1.86+.74*b,.04,.25,.042)}else if(s)for(let b=0;b<4;b++)N(0,a,d*1.54,1,-1.58+b*1.03,.08,.95,1)}for(let d=0;d<8;d++)N(0,l,0,1.58,-1.19-d*.14,1.44,.045,.076);if(!pn&&Qt<31){const d=r?l:s?11903094:7502162;for(const v of[-1,1]){o||(N(2,l,v*.59,1.58,1.54,.64,.06,.65),N(2,a,v*.59,1.64,1.54,.59,.08,.61),N(0,d,v*.59,1.72,1.66,.25,.12,.15),N(0,c,v*.59,1.73,1.742,.18,.052,.025)),N(0,l,v*.93,1.55,2.18,.34,.043,.24),N(0,l,v*1.36,1.16,-.54,.25,.08,1.5);for(const x of[-1.12,-.07])N(0,d,v*1.36,1.23,x,.29,.066,.087);if(m){N(2,l,v*.45,1.63,-1.7,.78,.1,.78),N(2,a,v*.45,1.69,-1.7,.32,.08,.32);for(let x=0;x<5;x++)N(0,d,v*.45,1.69,-1.94+x*.12,.58,.04,.039)}}if(!s){N(2,6774852,.03,1.76,-2.09,.39,1.51,.39,0,Math.PI/2);for(const v of[-1,1])N(2,4209198,.45*v,1.76,-2.09,.43,.075,.43,0,Math.PI/2)}}if((i.engine||t.hp<70)&&N(1,1644826,-.62,1.63,-1.52,.84,.15,.8),o){_||(N(0,l,-.48,1.37,1.84,.68,.065,.61,.59),N(0,a,-.48,1.41,1.81,.59,.055,.53,.59),N(0,l,-.48,1.6,1.61,.32,.1,.07,.59),N(1,l,.68,1.36,1.84,.23,.22,.24));for(const v of[-1,1]){N(2,a,v*1.23,1.51,-1.32,.43,1.24,.43,Math.PI/2);for(const x of[-1.97,-.67])N(2,l,v*1.23,1.51,x,.43,.055,.43,Math.PI/2);if(!pn)for(const x of[-1.73,-.91])N(2,l,v*1.23,1.51,x,.45,.045,.45,Math.PI/2)}if(_)N(0,a,0,1.93,.22,2.08,.82,2.7),N(0,a,0,2.01,1.52,2.02,.77,.22,-.34),N(0,l,-.55,2.37,-.32,.62,.08,.6),N(2,a,.53,2.4,-.3,.52,.08,.52),h(),N(1,l,0,2.03,1.45,.86,.76,.43);else{if(h(),N(p?6:5,a,0,0,0,1,1,1),p)N(2,l,-.43,2.48,-.45,.58,.19,.58),N(2,a,-.43,2.61,-.45,.62,.075,.62),N(2,a,.43,2.47,-.12,.54,.06,.54),N(1,a,0,2.03,.98,1.05,.7,.69);else{for(const v of[-1,1])N(2,l,v*.36,2.305,-.16,.51,.04,.55),N(2,a,v*.36,2.34,-.16,.46,.04,.49);N(0,a,0,2.02,.91,.88,.48,.33)}if(!pn){N(0,l,-.37,p?2.67:2.39,.17,.2,.12,.11),N(2,l,.47,p?2.48:2.3,-.56,.035,.47,.035);for(const v of[-1,1]){N(0,l,v*(p?1.01:.85),2.02,-.19,.04,.055,.63);for(const x of[-.46,.08])N(0,a,v*(p?1.01:.85),1.96,x,.06,.15,.055)}}}const d=p?3.8:_?3.55:2.85;if(N(2,a,0,2.03,1.14+d/2-i.recoil,p?.24:.18,d,p?.24:.18,Math.PI/2),p){const v=1.14+d-i.recoil;N(0,l,0,2.03,v+.1,.39,.31,.5);for(const x of[-1,1])for(const M of[-.04,.2])N(0,1316370,x*.198,2.03,v+M,.012,.17,.13)}else N(2,l,0,2.03,1.14+d-i.recoil,.23,.2,.23,Math.PI/2);N(2,1382163,0,2.03,1.14+d+(p?.355:.106)-i.recoil,.13,.025,.13,Math.PI/2),Lt.scale.setScalar(1);return}if(h(),N(2,l,0,1.66,0,1.92,.23,1.92),_){N(2,c,0,1.79,0,1.84,.08,1.88),N(0,a,0,2.1,.88,1.9,.84,.22,-.26),N(0,l,0,2,1.08,.88,.71,.45,-.14);for(const d of[-1,1])N(0,a,d*.94,2.08,-.07,.16,.83,1.93,0,d*.27),N(0,a,d*.54,2.15,-1.08,.92,.69,.48),N(0,l,d*.55,2.5,-1.09,.8,.05,.39),r||(N(1,4474930,d*.48,2.11,-.18,.53,.6,.45),N(1,11305823,d*.48,2.43,-.15,.29,.33,.3),N(1,4343857,d*.48,2.57,-.15,.41,.28,.43));N(0,l,0,2.16,.35-i.recoil,.38,.41,1.26),N(2,l,-.65,2.77,-1,.06,.61,.06),N(0,l,-.65,3.05,-.7,.12,.14,1.28),N(0,a,-.78,3.04,-.99,.24,.23,.32)}else if(m){N(2,a,0,2.07,0,2.12,.95,2.19),N(0,a,0,2.05,-1.1,1.88,.72,.57),N(0,l,0,2.44,-1.1,1.9,.045,.55),N(2,l,.48,2.6,-.42,.77,.24,.77),N(2,a,.48,2.76,-.42,.81,.11,.81),N(2,a,-.42,2.58,.04,.59,.08,.59),N(0,a,0,2.04,.93,1.66,.81,.45);for(let d of[-1,1])for(let v=-1;v<=1;v++)N(0,l,d*1.04,2.13,v*.24,.14,.55,.18);N(2,l,0,2,1.21,.49,.45,.49,Math.PI/2),N(2,l,0,2,4.5-i.recoil,.31,.43,.31,Math.PI/2)}else N(s?0:2,a,0,2,-.02,1.92,.85,2.19),N(0,a,0,2.02,-1.04,1.5,.69,.55),N(2,l,.48,2.44,-.31,.76,.2,.76),N(2,a,.48,2.58,-.31,.8,.12,.8),N(2,l,-.45,2.44,-.15,.57,.08,.57),N(2,l,-.79,3.01,-.73,.026,1.8,.026),N(0,l,0,2.01,1.02,.97,.6,.32);if(!pn&&Qt<31){if(_)for(const d of[-1,1]){N(0,l,d*.79,2.29,-.47,.15,.19,.66);for(let v=0;v<4;v++)N(2,11571797,d*.79,2.4,-.68+v*.137,.085,.12,.085)}else{const d=m?2.82:2.64,v=m?-.42:-.31;N(0,l,.48,d,v,.24,.078,.073);for(let x=0;x<8;x++){const M=x*Math.PI/4;N(2,a,.48+.338*Math.cos(M),d-.146,v+.338*Math.sin(M),.092,.147,.092)}}N(2,i.gun?c:l,0,2,1.39-i.recoil,.29,.55,.29,Math.PI/2)}let g=m?3.72:_?3.68:s?3.24:2.76;N(2,a,0,2,1+g/2-i.recoil,.18,g,.18,Math.PI/2),N(2,l,0,2,1+g-i.recoil,.23,.24,.23,Math.PI/2),N(2,1447446,0,2,1.13+g-i.recoil,.14,.03,.14,Math.PI/2),Lt.scale.setScalar(1)}function Hy(n,e,t,i){let r=new Map,s=!1,o=!1,a;const l=_t.domElement;l.onpointerdown=c=>{window.clearTimeout(a),l.setPointerCapture(c.pointerId),r.set(c.pointerId,c),s=r.size>1,s&&t(),o=!s&&e(c.clientX,c.clientY),!o&&!s&&(a=window.setTimeout(()=>{!s&&r.has(c.pointerId)&&(o=i(c.clientX,c.clientY))},380))},l.onpointermove=c=>{let f=r.get(c.pointerId);if(!f)return;if(o){e(c.clientX,c.clientY),r.set(c.pointerId,c);return}const h=[...r.values()].find(u=>u!==f);if(h){let u=h.clientX,p=h.clientY,m=g=>Math.atan2(g.clientY-p,g.clientX-u),_=g=>Math.max(10,Math.hypot(g.clientY-p,g.clientX-u));ln(m(c)-m(f),_(f)/_(c))}else{if(!s&&Math.hypot(c.clientX-f.clientX,c.clientY-f.clientY)<7)return;s=!0,Nt.add(wn(f.clientX,f.clientY).sub(wn(c.clientX,c.clientY))),ln()}r.set(c.pointerId,c)},l.onpointerup=c=>{window.clearTimeout(a),!s&&r.has(c.pointerId)&&(!o||e(c.clientX,c.clientY))&&n(c.clientX,c.clientY),o=!1,t(),r.delete(c.pointerId)},l.onpointercancel=c=>{window.clearTimeout(a),o=!1,t(),r.delete(c.pointerId),s=!0},l.onwheel=c=>ln(0,Math.exp(c.deltaY*.001)),l.oncontextmenu=c=>c.preventDefault(),onresize=()=>sp(),onkeydown=c=>{(c.key=="q"||c.key=="e")&&ln(c.key=="q"?-.15:.15)}}let lt=-1,Yt=!1,go=!0,nl=!1,We=Jf(),vo=0;yp(We);const Ap=Km();let D=new vu(We,0,1,Math.random,!0),de=[0],Qi=nc(),gs=Ta(),qe=!0,Pn=!1,si=Ap.muted,Ks=Ap.quality,wi=!1;document.body.insertAdjacentHTML("beforeend",'<div id="hud"><div id="slotsPreview"></div><div id="tags"></div><div id="score"></div><div id="fps"></div><button id="pause" aria-label="Пауза"></button><div id="hint"></div><div id="squadsBar"></div><div id="cards"></div><button id="lessonTarget" hidden></button><div id="actions"><div id="maneuvers"><button id="turn" hidden></button><button id="bounds" hidden></button><button id="house" hidden></button><button id="stance" hidden></button><button id="bomb" hidden>По цели</button></div><button id="repair" hidden>Ремонт</button><button id="reverse" hidden>Назад</button><button id="group">Группа</button><button id="stop">Стоп</button><button id="back">Отход</button></div><section id="menu"></section></div>');const te=n=>document.getElementById(n),da=te("menu");fy();uy(qy);const Zs=n=>n.vehicle?Qe(ze(n),n.vehicle.kind).name:n.mg?"ПЛ"+(n.id-4):n.id<4?["А","Б"][n.id%2]:"П"+(n.id-4);function ou(){const n=iu;NM(it(We)),yp(We),iu!==n&&bo()}let ka=15;function Ku(){wi&&D.winner<0&&up(D,de,"auto",Qi,gs).catch(()=>{$t="Автосохранение недоступно",Pt=D.time+3})}function To(){ey(),an=void 0,Ba=void 0,mt=!1,lt=-1,Yt=!1,go=!0;for(const[s,o]of[["bomb","По цели"],["repair","Ремонт"],["reverse","Назад"],["group","Группа"],["stop","Стоп"],["back","Отход"]])te(s).textContent=o;qe=!0,da.hidden=!1,da.setAttribute("aria-labelledby","menuTitle"),da.innerHTML=`<small id="theatre">РУБЕЖ 1944 · ${D.armies[D.player]===2?"ЕВРОПА":"НОРМАНДИЯ"}</small><h1 id="menuTitle">${D.winner<0?wi?"Пауза":"Переправа":D.winner===2?"Ничья":D.winner==D.player?"Победа":"Поражение"}</h1><p id="brief">${D.winner<0?"Займите круг у моста. Удерживайте его 90 секунд или уничтожьте врага. Нажмите на стену, чтобы укрыться.":Math.floor(D.time)+" с боя · Выжило "+D.squads.filter(s=>s.team===D.player&&!s.vehicle).flatMap(s=>s.men).filter(s=>s.hp>0).length+(D.supply?" бойцов · Захватов "+D.supply.teams[D.player].captured:" из 10")}</p><p id="mapBrief" hidden></p>${n0(D)}
<div id="setup"><label class="setupField"><span>Режим</span><select id="mode" aria-label="Режим"><option>Пехота и танки</option><option>Только пехота</option><option>Снабжение</option><option>Уничтожение</option><option>Обучение</option><option>Прорыв</option></select></label><label class="setupField"><span>Карта</span><select id="mapSelect" aria-label="Карта"><option value="crossing">Переправа</option><option value="valley">Речная долина</option><option value="forest">Лесной узел</option><option value="farmland">Поля и переправы</option><option value="railway">Железнодорожный район</option></select></label><label class="setupField"><span>Армия</span><select id="side" aria-label="Армия"><option>США</option><option>Германия</option><option>СССР</option></select></label><label class="setupField"><span>Сложность</span><select id="level" aria-label="Сложность"><option>Новичок</option><option>Тактик</option><option>Ветеран</option></select></label><label class="setupField" hidden><span>Тема обучения</span><select id="lesson" hidden aria-label="Тема обучения"><option value="infantry">Пехота</option><option value="armor">Танк</option><option value="supply">Снабжение</option><option value="transport">БТР</option><option value="recovery">Восстановление</option></select></label></div>
<div class="menuSettings"><button id="mute">${si?"Без звука":"Звук вкл."}</button><label class="setupField"><span>Графика</span><select id="quality"><option>Низкое</option><option>Среднее</option><option>Высокое</option><option>Ультра</option></select></label><button id="help" aria-label="Управление" title="Управление">?</button></div>
<div class="menuActions">${wi&&D.winner<0?'<button id="resume">Продолжить</button>':""}<button class="gold" id="new">${wi?"Новый бой":"Начать бой"}</button></div>
<div id="saves">${wi&&D.winner<0?'<button id="save">Сохранить</button>':""}<button hidden id="manual"></button><button hidden id="auto"></button></div>`,te("help").onclick=Zm,hp(D,de,Qi,gs,(s,o)=>{D=s,We=D.blocks,vo=D.revision,ou(),Jc(),te("cards").replaceChildren(),Ut=void 0,An.set(o.fog),Or=-1,no=0,de=o.selected,Qi=nc(o.groups),gs=Ta(o.reports),wi=!0,Pn=Ht=mt=!1,Pt=0,te("group").className="",Nt.set(o.x,0,o.z),ln(o.yaw-Li,o.zoom/Qt),lp(),ka=D.time+15,Kl()});for(let[s,o]of[["side",D.armies[D.player]],["mode",$m(D)],["level",D.level],["quality",Ks]])te(s).selectedIndex=o;const n=te("mapSelect");n.value=D.worldId;const e=te("mode"),t=te("lesson");t.value=jm(D);const i=te("brief").textContent;function r(){const s=e.selectedIndex===4;if(n.disabled=s,s&&(n.value="crossing"),Vy(),t.hidden=!s,te("level").hidden=s,t.parentElement.hidden=!s,te("level").parentElement.hidden=s,D.winner>=0)return;te("theatre").textContent="РУБЕЖ 1944",wi||(te("menuTitle").textContent=Wt[n.value].name);const o={recovery:"Пополните неполный отряд и отремонтируйте танк у связанного склада. Пополнение стоит 19 резервов, ремонт — 12 топлива. До конца урока враг удерживает свой берег.",infantry:"Освойте стрельбу с колена и перебежки к стене. Когда будете готовы, отправьте отряд к мосту.",armor:"Освойте разворот лобовой брони, задний ход и прицельный выстрел. До конца урока враг удерживает свой берег.",supply:"Закажите стрелков, дождитесь подкрепления и захватите связанный мост. До окончания урока враг удерживает свой берег.",transport:"Посадите пехоту в подготовленный БТР, перевезите к метке и высадите после остановки. До конца урока враг удерживает свой берег."};te("brief").textContent=s?o[t.value]:e.selectedIndex===5?"Удерживайте переправы и склад. В бою участвуют "+Qe(te("side").selectedIndex===2?2:0,"destroyer").name+" и Тигр I.":e.selectedIndex===3?"Уничтожьте все вражеские подразделения. Счётчик врага показывает видимые отряды. Знак «?» отмечает последнюю позицию на 9 секунд.":e.selectedIndex===2?"Захватите переправы и удерживайте свой склад. Перевес по связанным флагам снимает очки противника. Заказывайте войска в штабе.":i;const a=Ym(te("side").selectedIndex,e.selectedIndex,Wt[n.value].allies);a&&(te("brief").textContent+=" "+a);const l=te("mapBrief");if(l.hidden=n.value==="crossing",n.value!=="crossing"){n.value==="valley"&&(te("brief").textContent=te("brief").textContent.replace("Займите круг у моста.","Займите круг у центрального брода."));const c=Wt[n.value];l.textContent=c.description??(c.id==="valley"?"144 × 144 м · Два моста, центральный брод и шесть деревень.":"192 × 192 м · Три направления наступления и восемь деревень."),Wt[n.value].links&&[2,5].includes(e.selectedIndex)&&(te("brief").textContent="Захватывайте арсеналы и топливо. Соединяйте сектора со штабом для получения ресурсов и удерживайте передовые позиции, чтобы снимать очки противника."),Wt[n.value].river||(te("brief").textContent=te("brief").textContent.replaceAll("переправы","узлы дорог").replaceAll("моста","перекрёстка").replaceAll("мосту","перекрёстку").replaceAll("Мост","Узел"))}}te("side").onchange=te("level").onchange=r,e.onchange=t.onchange=n.onchange=r,r(),te("mute").onclick=()=>{si=!si,si||qu(),xh({quality:Ks,muted:si}),te("mute").textContent=si?"Без звука":"Звук вкл."},te("quality").onchange=()=>{Ks=te("quality").selectedIndex,xh({quality:Ks,muted:si}),il()},te("new").onclick=()=>{Jc(),We=cu(e.selectedIndex===4?"crossing":n.value),Pt=0,ou(),vo=0,D=Sd(We,te("side").selectedIndex,te("level").selectedIndex,e.selectedIndex,t.value),ka=15,te("cards").replaceChildren(),Ut=void 0,An.fill(0),Or=-1,no=0,de=[D.player*2],Qi=nc(),gs=Ta(),wi=!0,Pn=!1,Pt=0,Ht=mt=!1,te("group").className="",Rp(D.player),Kl()},te("resume")&&(te("resume").onclick=Kl)}let Fn=innerWidth,On=innerHeight;function il(){Fn=innerWidth,On=innerHeight;const n=Ks;sp(i0(n,innerWidth,innerHeight,devicePixelRatio),n),go=!0}function Rp(n){Nt.set(0,0,(n?-1:1)*(it(We).hub-4)),ln(.27+Math.PI*n-Li,46/Qt),lp()}function Vy(){wi||(We=cu(te("mode").selectedIndex===4?"crossing":te("mapSelect").value),D=Sd(We,te("side").selectedIndex,te("level").selectedIndex,te("mode").selectedIndex,te("lesson").value),vo=D.revision,ou(),de=[D.player*2],gs=Ta(),An.fill(0),Or=-1,pa=0,te("cards").replaceChildren(),Rp(D.player),go=!0)}function Kl(){nl||(ma=0,ga=performance.now(),Ha=performance.now(),si||QM(),da.hidden=!0,qe=!1)}function Cp(n){lt=-1,Yt=!1,D.armorCourse?.step===0&&n.id===D.armorCourse.unit&&(D.armorCourse.step=1),D.supplyCourse?.step===3&&n.id===D.supplyCourse.unit&&(D.supplyCourse.step=4),D.recoveryCourse?.step===0&&n.id===D.recoveryCourse.infantry&&(D.recoveryCourse.step=1),D.recoveryCourse?.step===4&&n.id===D.recoveryCourse.armor&&(D.recoveryCourse.step=5),D.transportCourse?.step===0&&n.id===D.transportCourse.infantry&&(D.transportCourse.step=1),D.tutorial===0&&!D.armorCourse&&!D.supplyCourse&&!D.transportCourse&&!D.recoveryCourse&&(D.tutorial=1,D.trainee=n.id),Ht=mt=!1,Pn?de.includes(n.id)&&de.length>1?de=de.filter(e=>e!=n.id):de.includes(n.id)||de.push(n.id):de=[n.id]}const Gy=new F;function en(n,e=0){let t=Gy.set(n.x,Le(n.x,n.z)+e,n.z).project(Bt);return B((t.x+1)*Fn/2,(1-t.y)*On/2)}let $n=[],Ut,Or=-1,pa=0,Xf;function Wy(){const n=D.side(D.player);D.time>=Or&&(LM(n,We),Ki.needsUpdate=!0,Or=D.time+.3);const e=D.contacts(D.player),t=e0(gs,e,n,We,D.time);$n=[...n,...e],de=[...new Set(de.map(u=>D.squads[u].carrier??u))].filter(u=>j(D.squads[u]).length),!de.length&&n.length&&(de=[n[0].id],Ht=mt=!1);for(const[u,p]of qf.entries()){const m=wd(D,Qi[u]);if(p.hidden=!Pn&&!m.length,p.hidden)continue;const _=(Pn?m.length?"↻ ":"+ ":"")+(u+1);p.textContent!==_&&(p.textContent=_),p.title=(Pn?"Назначить группу ":"Выбрать группу ")+(u+1),p.classList.toggle("active",m.length===de.length&&m.every(g=>de.includes(g)))}(D.time>=pa||Xf!==We||D.time<pa-.1)&&(dy(We,$n,D.player,D.supply,D.annihilation,D.shells,t),pa=D.time+.1,Xf=We);const i=D.armies.map(u=>u===1?"ГЕР":va[u]);D.annihilation?zn(te("score"),"<span>"+i[D.player]+"　"+n.length+"</span><small>ОТРЯДЫ</small><span>"+i[1-D.player]+"　видно "+e.length+"</span>"):D.supply||zn(te("score"),`<span>${i[D.player]}　${Math.ceil(D.score[D.player])}</span><small>${it(We).river?"МОСТ":"УЗЕЛ"}　${D.zone==0?"◇":i[D.zone>0?0:1]+" "+Math.round(Math.abs(D.zone)*100)+"%"}</small><span>${Math.ceil(D.score[1-D.player])}　${i[1-D.player]}</span>`);const r=$n.filter(u=>u.team!==D.player).flatMap(j);for(let u of n){let p="s"+u.id;if(!te(p)){let x=document.createElement("button");x.id=p,te("cards").append(x),x.onclick=()=>{if(!qe){if(de.includes(u.id)&&!Pn){let M=ce(u);Nt.set(M.x,0,M.z),ln()}Cp(u)}}}let m=te(p),_=u.vehicle?[]:j(u).map(x=>md(x,u.team,r,We)),g=_.filter(Boolean).length,d=_.filter(x=>x>=.5).length;m.classList.toggle("active",de.includes(u.id));const v=String(de.includes(u.id));if(m.getAttribute("aria-pressed")!==v&&m.setAttribute("aria-pressed",v),u.vehicle){const x=u.vehicle;zn(m,Zs(u)+(x.passenger!=null?" + "+Zs(D.squads[x.passenger]):"")+(u.marchContact?" · Бой":"")+" · "+(x.repair?"Ремонт":x.traffic?"Уступает":x.tracks?"Ходовая":x.engine?"Мотор":x.gun?"Башня":Math.ceil(u.men[0].hp)+"%")+'<i style="background:linear-gradient(90deg,#91caa2 '+u.men[0].hp+'%,#454b47 0)"></i>');continue}zn(m,Zs(u)+(u.marchContact?" · Бой":"")+"　"+j(u).length+"/"+u.men.length+"　"+(u.house!=null?u.inside?"В доме":"К дому":u.boarding!=null?"Посадка":u.stress>.5?"Подавлен":u.mg?j(u).length<2?"Один":u.retrieval&&u.setup<du?"Подбор":u.beltTime>0?"Лента "+Math.ceil(u.beltTime):uu(u)?"Готов":u.setup>0?"Установка":"Перенос":u.bounding?"Рывок":u.morale<.38?"Дух низок":g?d?"Тяж. "+d+(g>d?" + "+(g-d):""):"Лёгк. "+g:j(u).some(x=>x.fatigue>.6)?"Усталость":"Стрелки")+'<i style="background:linear-gradient(90deg,#91caa2 '+j(u).reduce((x,M)=>x+M.hp,0)/u.men.length+'%,#454b47 0)"></i><small class="spirit">Дух '+Math.round(u.morale*100)+"%　Опыт "+u.xp+(xa(u)?" · "+["","I","II"][xa(u)]:"")+"</small>")}for(let u of[...te("cards").children])n.some(p=>"s"+p.id==u.id)||u.remove();Jm(te("cards"),de);const s=de.length===1?D.squads[de[0]]:void 0,o=te("turn");o.classList.toggle("hull",!!s?.vehicle),o.hidden=!s?.vehicle&&(!s?.mg||j(s).length<2||s.boarding!=null||s.house!=null&&!s.inside),(o.hidden||s?.id!==lt)&&(lt=-1),o.hidden||(o.textContent=lt>=0?"Отмена":s?.vehicle?"Корпус":"Сектор"),o.classList.toggle("active",lt>=0||s?.vehicle?.facing!=null),OM(o.hidden?void 0:s,We,D.revision,Fn,On);const a=te("stance"),l=te("house");l.hidden=!s||!!s.vehicle||s.boarding!=null||!s.inside&&s.house==null&&!rd(D,s),!l.hidden&&s&&(l.textContent=s.inside?"Выйти":s.house!=null?"Отмена":"Занять дом"),a.hidden=s?.house!=null||!s||!!s.vehicle||s.boarding!=null,!a.hidden&&s&&(a.textContent=["Поза · авто","С колена","Лёжа "+j(s).filter(u=>u.pose>1.8).length+"/"+j(s).length][s.stance],a.classList.toggle("active",s.stance>0));const c=te("bounds");c.hidden=a.hidden||!s||j(s).length<2,!c.hidden&&s&&(c.textContent=s.bounding?"Вместе":s.byRush?"Отменить":"Перебежки",c.classList.toggle("active",s.byRush||s.bounding));const f=s?.vehicle?.kind==="carrier"||s&&!s.vehicle&&n.some(u=>u.vehicle?.kind==="carrier"&&u.vehicle.passenger==null);te("bomb").hidden=s?.house!=null||!s?.vehicle&&!f||!!s?.vehicle&&s.vehicle.kind!=="carrier"&&xs(ze(s),s.vehicle.kind);const h=f?s?.vehicle?.passenger!=null?"Высадить":s?.boarding!=null?"Отмена":"Посадка":"По цели";if(te("bomb").textContent!==h&&(te("bomb").textContent=h),te("bomb").classList.toggle("ride",!!f&&!s?.vehicle),te("bomb").classList.toggle("active",mt||!!s?.vehicle?.aim),te("repair").hidden=te("reverse").hidden=!s?.vehicle,te("repair").classList.toggle("active",!!s?.vehicle?.repair),te("reverse").classList.toggle("active",Ht&&!!s?.vehicle),te("hint").hidden=!!D.supply||qe||D.time>5||On<450||!!s?.vehicle,te("hint").textContent="Касание — приказ · Удерживайте для проверки укрытия",GM(Fn,On),D.tutorial>=0&&!qe){Zo(B(Fn/2,80),Fn*.8,64);const u=te("lessonTarget");u.hidden||Zo(B(parseFloat(u.style.left),parseFloat(u.style.top)),155,60)}if(qf.some(u=>!u.hidden)){const u=te("squadsBar").getBoundingClientRect();Zo(B(u.x+u.width/2,u.y+u.height/2),u.width,u.height)}if(D.shells.some(u=>u.kind==="barrage"))for(const u of["score","pause","openHQ","actions","maneuvers","cards","mini"]){const p=te(u).getBoundingClientRect();p.width&&p.height&&Zo(B(p.x+p.width/2,p.y+p.height/2),p.width,p.height)}for(const u of[0,1]){const p=D.shells.find(m=>m.kind==="barrage"&&m.team===u);if(p){const m=en(p.from,.6);jM(u,B(m.x,m.z-32))}}for(const u of $n)if(u.vehicle){const p=ce(u);WM(en(p,1.2),Math.min(160,On*3.1/Qt))}zn(te("tags"),(Eo.size?[...$n].sort((u,p)=>+!!p.vehicle-+!!u.vehicle):$n).map(u=>{const p=YM(u.id,en(ce(u),u.inside?6.5:u.vehicle?3.3:2.25),!!u.vehicle);return p?`<div class="tag ${u.team!=D.player?"enemy":de.includes(u.id)?"sel":""}" style="left:${p.x}px;top:${p.z+13}px">${Zs(u)}　${u.vehicle?Math.ceil(u.men[0].hp)+"%":j(u).length}</div>`:""}).join("")+t.map(u=>{const p=en(u,1.5);if(p.x<16||p.x>Fn-16||p.z<64||p.z>On-58)return"";const m=Math.min(1,(Td-D.time+u.time)/3);return`<div class="memory ${u.vehicle?"armoured":""}" aria-label="Последняя позиция" style="left:${Math.round(p.x)}px;top:${Math.round(p.z)}px;opacity:${m.toFixed(1)}"><b>?</b></div>`}).join("")+(Ut?'<div class="tag" style="left:'+en(Ut).x+"px;top:"+en(Ut).z+'px">⌖</div>':""))}let Ba,an;function Zu(n){return de.length===n.length&&n.every((e,t)=>D.squads[de[t]]===e)}function Xy(){const n=te("slotsPreview");if(!an||qe||!Zu(an.squads)||Yt||lt>=0){an=void 0,zn(n,"");return}const e=$n.filter(s=>s.team!==D.player).flatMap(j);n.classList.toggle("multiple",an.squads.length>1);const t=gd(an.squads,an.p,We,e,D.squads);if(zn(n,t?.map(({dest:s,quality:o,squad:a})=>{const l=en(s,.15);return`<i data-unit="${a}" class="${o>=.5?"hard":o?"light":"open"}" style="left:${Math.round(l.x)}px;top:${Math.round(l.z)}px"></i>`}).join("")??""),!t)return"Здесь нельзя построиться";const i=t.filter(s=>s.quality>=.5).length,r=t.filter(s=>s.quality>0&&s.quality<.5).length;return(e.length?"От врага":"С фронта")+" · Тяж. "+i+" · Лёгк. "+r+" · Открыто "+(t.length-i-r)}let Ht=!1,mt=!1,$t="",Pt=0;te("turn").onclick=()=>{qe||(Yt=mt=Ht=!1,lt=lt<0?de[0]:-1,Pt=0)};function qy(){lt=-1,Yt=!0,mt=Ht=!1}te("bomb").onclick=()=>{lt=-1,Yt=!1;const n=D.squads[de[0]];if(!(!n||qe)&&!(n.vehicle?.kind==="scout"&&xs(ze(n),"scout"))){if(!n.vehicle||n.vehicle.kind==="carrier"){mt=Ht=!1;const e=D.side(D.player).sort((i,r)=>P(ce(i),ce(n))-P(ce(r),ce(n))),t=n.vehicle?n:e.find(i=>i.vehicle?.kind==="carrier"&&i.vehicle.passenger==null);if(!t)return;if(n.boarding!=null){n.boarding=void 0;for(const i of j(n))i.route=[];$t="Посадка отменена"}else if(t.vehicle.passenger!=null){const i=t.vehicle.passenger;$t=pu(D,t),$t||(de=[i],$t="Отряд высажен")}else{const i=n.vehicle?e.find(r=>!r.vehicle&&r.boarding==null&&r.house==null):n;$t=i?cd(D,t,i)||"К машине · "+Zs(i):"Нет свободного отряда"}Pt=D.time+2.5;return}mt=!mt,Ht=!1}};te("repair").onclick=()=>{lt=-1,Yt=!1;const n=D.squads[de[0]];if(!(qe||!n?.vehicle)){if(mt=!1,D.supply&&!n.vehicle.repair){const e=vn(D,D.player,"repair",n);e&&($t=e,Pt=D.time+2);return}n.marchContact=void 0,ir(n),n.vehicle.facing=void 0,n.vehicle.coverMove=void 0,n.vehicle.aim=void 0,n.vehicle.repair=!n.vehicle.repair,n.men[0].route=[],Ht=mt=!1}};te("reverse").onclick=()=>{lt=-1,Yt=!1,mt=!1,Ht=!Ht};function Pp(n,e){return $n.find(t=>{let i=Wu.get(t.id);return i&&Math.abs(i.x-n)<(t.vehicle?43:25)&&Math.abs(i.z-e)<17})??$n.find(t=>[en(ce(t),t.vehicle?3.6:2.6),...j(t).map(i=>en(i,1))].some(i=>P(B(n,e),i)<22))}function Ip(n,e){if(an){const{squads:o,p:a}=an;!qe&&Zu(o)&&gd(o,a,We,[],D.squads)&&(vh(o,a,We,D.squads),Ut=a,Pt=0);return}if(qe)return;if(lt>=0){const o=D.squads[lt];if(lt=-1,o.vehicle){Om(o,wn(n,e))?(cl(D,o.id,"hull",wn(n,e)),Ut=void 0,$t="Разворот корпуса"):$t="Укажите точку дальше от машины",Pt=D.time+1.5;return}if(_a(o,wn(n,e))){o.marchContact=void 0,xn(o);for(const a of j(o))a.route=[];o.goal=ce(o),o.target=-1,Ut=void 0}else $t=o.inside?"Выберите направление перед окном":"Укажите точку дальше от расчёта",Pt=D.time+2;return}if(Yt){const o=wn(n,e);lt=-1,Yt=!1,$t=vn(D,D.player,"barrage",void 0,B(o.x,o.z))||"Батарея открывает огонь",Pt=D.time+2;return}if(mt&&de.length===1&&D.squads[de[0]].vehicle){const o=D.squads[de[0]];mt=!1,zm(o,wn(n,e),We)?(Ut=o.vehicle.aim,cl(D,o.id,"fire",wn(n,e))):($t="Цель вне допустимой дальности",Pt=D.time+2);return}const t=Pp(n,e);if(t?.team===D.player){Cp(t);return}let i=wn(n,e);if(Math.max(Math.abs(i.x),Math.abs(i.z))>it(We).bound)return;if(!t&&de.length===1){const o=D.squads[de[0]],a=We.find(l=>l.kind==="house"&&l.hp>0&&di(i,l));if(a&&!o.vehicle&&o.house==null){$t=fu(D,o,a)||"К боковому входу",Ut=o.goal,Pt=D.time+2;return}}const r=de.map(o=>D.squads[o]);if(!t&&D.tutorial<0&&r.length>1&&r.some(o=>o.vehicle)){Ut=B(i.x,i.z);const o=Qm(r,Ut,We,D.squads);Ht=mt=!1,o?($t="Машинам тесно. Выберите другую точку",Pt=D.time+2.5):Pt=0;return}if(!t&&D.tutorial<0&&gu(r)){Ut=B(i.x,i.z),vh(r,Ut,We,D.squads),Ht=mt=!1,Pt=0;return}const s=D.tutorial<0?_o(r,D.squads):[];for(let[o,a]of de.entries()){let l=D.squads[a];if(t){if(l.marchContact=void 0,l.vehicle&&(ir(l),l.vehicle.repair=!1,l.vehicle.facing=void 0,l.vehicle.coverMove=void 0,l.vehicle.aim=void 0),xn(l),l.target=t.id,l.mg&&!t.vehicle&&j(l).length>=2){const c=rr(l),f=j(t).find(h=>P(c,h)<Xa.range&&ft(c,h,We));if(f&&_a(l,f)){j(l).forEach(h=>h.route=[]),l.goal=ce(l);continue}}P(ce(l),ce(t))<(l.vehicle?Qe(ze(l),l.vehicle.kind).range-.5:t.vehicle?8:16)?j(l).forEach(c=>c.route=[]):(xt(l,ce(t),We,!1,s),l.target=t.id)}else{if(D.tutorial<=1&&D.tutorial>=0&&!D.armorCourse&&!D.supplyCourse&&!D.transportCourse&&!D.recoveryCourse){const c=D.player?-1:1;l.byRush&&P(i,B(-6*c,6*c))<3.8?(D.tutorial=1,D.lesson=2,D.trainee=l.id):D.tutorial=2}Pt=0,Ut=B(i.x,i.z),xt(l,B(i.x+3*o,i.z),We,l.byRush,s),l.vehicle&&(l.vehicle.reverse=Ht,Ht&&cl(D,l.id,"reverse",i))}}Ht=mt=!1}Hy(Ip,(n,e)=>{if(an){if(qe||!Zu(an.squads)||Yt||lt>=0)return!1;const i=wn(n,e);return an.p=B(i.x,i.z),!0}if(qe||de.length!==1||!D.squads[de[0]]?.vehicle||!mt&&lt!==de[0])return!1;const t=wn(n,e);return Ba=B(t.x,t.z),!0},()=>{Ba=void 0,an=void 0},(n,e)=>{const t=de.map(r=>D.squads[r]);if(qe||D.tutorial>=0||Yt||lt>=0||!gu(t)||Pp(n,e))return!1;const i=wn(n,e);return We.some(r=>r.hp>0&&r.kind==="house"&&di(i,r))?!1:(an={squads:t,p:B(i.x,i.z)},!0)});te("house").onclick=()=>{lt=-1;const n=D.squads[de[0]];if(qe||!n||n.vehicle||de.length!==1)return;if(n.house!=null){Ms(n,We);return}const e=rd(D,n);e&&($t=fu(D,n,e)||"К боковому входу",Pt=D.time+2,Ut=n.goal)};te("bounds").onclick=()=>{const n=D.squads[de[0]];if(!(qe||!n||n.vehicle||de.length!==1)){if(lt=-1,Yt=!1,n.bounding){xn(n);return}n.byRush=!n.byRush,n.marchContact&&(n.marchContact.rush=n.byRush,n.marchContact.bounds=n.byRush),n.byRush||(Pt=0),n.byRush&&D.tutorial<0&&($t="Укажите цель перебежек",Pt=D.time+2)}};te("stance").onclick=()=>{lt=-1;const n=D.squads[de[0]];qe||!n||n.vehicle||de.length!==1||(n.stance=(n.stance+1)%3)};function Dp(n,e){if(qe||D.winner>=0)return;const t=wd(D,e?de:Qi[n]);if(t.length){if(e)Qi[n]=t,$t="Группа "+(n+1)+" сохранена",Pt=D.time+2;else{if(t.length===de.length&&t.every(i=>de.includes(i))){const i=t.map(r=>ce(D.squads[r]));Nt.set(i.reduce((r,s)=>r+s.x,0)/t.length,0,i.reduce((r,s)=>r+s.z,0)/t.length),ln()}de=t,Pt=0}lt=-1,Yt=Ht=mt=Pn=!1,te("group").classList.remove("active")}}const qf=Qi.map((n,e)=>{const t=document.createElement("button");return t.id="squadKey"+(e+1),t.hidden=!0,t.onclick=()=>Dp(e,Pn),te("squadsBar").append(t),t});addEventListener("keydown",n=>{qe||n.repeat||n.altKey||n.metaKey||n.shiftKey||!/^[123]$/.test(n.key)||(n.preventDefault(),Dp(Number(n.key)-1,n.ctrlKey))});te("group").onclick=()=>{lt=-1,Yt=!1,qe||(Pn=!Pn,Ht=mt=!1,$t="Выберите отряды и номер · ↻ заменить",Pt=Pn?D.time+4:0,te("group").classList.toggle("active",Pn))};te("stop").onclick=()=>{if(an){an=void 0;return}if(Yt||mt||lt>=0){mt=!1,lt=-1,Yt=!1;return}if(!qe)for(let n of de){Ut=void 0,D.squads[n].inside||Ms(D.squads[n],We),D.squads[n].retrieval&&ei(D.squads[n]),D.squads[n].marchContact=void 0,xn(D.squads[n]),D.squads[n].boarding=void 0,D.squads[n].target=-1,mt=Ht=!1;const e=D.squads[n].vehicle;e&&(ir(D.squads[n]),e.facing=void 0,e.coverMove=void 0,e.aim=void 0,e.repair=!1),j(D.squads[n]).forEach(t=>t.route=[])}};te("back").onclick=()=>{if(lt=-1,Yt=!1,!qe)for(let n of de)xt(D.squads[n],B(n%2*4,(D.player?-1:1)*(it(We).base-5)),We),D.squads[n].forceMarch=!0};te("pause").onclick=()=>{qe||To()};function Ju(){qe||($u([],!0,[],[],D.time),Ku(),To())}document.addEventListener("visibilitychange",()=>{document.hidden&&Ju()});document.addEventListener("freeze",Ju);window.addEventListener("pagehide",Ju);_t.domElement.addEventListener("webglcontextlost",n=>{n.preventDefault(),nl=!0,qe||(Ku(),To()),$u([],!0,[],[],D.time)});_t.domElement.addEventListener("webglcontextrestored",()=>{nl=!1,bo(),Or=-1,il()});onresize=il;il();To();si||qu();let Ha=performance.now(),no=0,ma=0,ga=Ha,Zl;function ii(n){const e=n?te(n):void 0;e!==Zl&&(Zl?.classList.remove("lessonFocus"),e?.classList.add("lessonFocus"),Zl=e,n?.startsWith("buy-")&&e?.scrollIntoView({block:"center"}))}function Yy(){const n=te("lessonTarget");n.hidden=!0;const e=te("hint");if(e.classList.toggle("practice",D.tutorial>=0),te("hqLesson").hidden=!0,(qe||!D.supplyCourse&&!D.transportCourse&&!D.recoveryCourse)&&ii(),qe||D.tutorial<0)return;e.hidden=!1;const t=D.squads[de[0]],i=D.player?-1:1,r=D.recoveryCourse;if(r){const l=r,c=D.squads[l.infantry],f=D.squads[l.armor],h=te("hq");if(l.step<9&&(!c.men.some(m=>m.hp>0)||!j(f).length)){ii(),e.textContent="Учебное подразделение потеряно. Начните новый урок через паузу.";return}const u=l.step<=3?c:f,p=de.length===1&&t?.id===u.id;if(e.textContent=["1 / 6　Выберите выделенный неполный отряд","2 / 6　Нажмите «К складу», чтобы подвести стрелков","2 / 6　Дождитесь прибытия стрелков к складу","3 / 6　Откройте штаб. «Пополнение +1» стоит 19 резервов.","4 / 6　Выберите выделенную карточку повреждённого танка","4 / 6　Нажмите «К складу», чтобы подвести танк","4 / 6　Дождитесь прибытия и остановки танка","5 / 6　Нажмите «Ремонт». Будет списано 12 топлива.","5 / 6　Дождитесь ремонта · "+Math.ceil(f.men[0].hp)+"%","6 / 6　Урок пройден. Отряд пополнен, танк исправен. Удерживайте связь со складом."][l.step],l.step===4&&(h.hidden=!0),l.step===0||l.step===4||l.step<9&&!p){h.hidden=!0,ii("s"+u.id),l.step>0&&l.step!==4&&(e.textContent=u===c?"Выберите выделенный неполный отряд":"Выберите выделенную карточку танка");return}if(ii(l.step===3?h.hidden?"openHQ":"buy-replace":l.step===7?"repair":void 0),l.step===3&&!h.hidden&&(te("hqLesson").hidden=!1,te("hqLesson").textContent=e.textContent,e.hidden=!0),(l.step===1||l.step===5)&&h.hidden){const m=Ea(D,l.step===1?"infantry":"armor"),_=en(m,.6);n.hidden=!1,n.classList.remove("wallTarget"),n.textContent="К складу",n.style.left=Math.max(70,Math.min(Fn-90,_.x))+"px",n.style.top=Math.max(119,Math.min(On-184,_.z))+"px",n.onclick=()=>{qe||de.length!==1||de[0]!==u.id||(xt(u,m,We),Ut=m,Nt.set(m.x,0,m.z+4*i),ln())}}return}const s=D.transportCourse;if(s){const l=D.squads[s.infantry],c=D.squads[s.carrier];if(!l.men.some(u=>u.hp>0)||!j(c).length){ii(),e.textContent="Учебный отряд или БТР потерян. Начните новый урок через паузу.";return}if(s.step<6&&c.vehicle.passenger!=null&&c.vehicle.passenger!==l.id){const u=de.length===1&&t?.id===c.id;ii(u?"bomb":"s"+c.id),e.textContent=u?"Высадите другой отряд, чтобы освободить учебный БТР":"Выберите учебный БТР. В нём другой отряд.";return}const f=s.step<=2?l:c,h=de.length===1&&t?.id===f.id;if(ii(s.step===0||!h&&s.step<6?"s"+f.id:s.step===1||s.step===5?"bomb":void 0),e.textContent=["1 / 5　Выберите выделенную карточку стрелков","2 / 5　Нажмите «Посадка». Отряд подойдёт к БТР.","2 / 5　Дождитесь посадки. «Отмена» прерывает её.","3 / 5　Нажмите метку «Позиция» для перевозки","3 / 5　Дождитесь прибытия и остановки БТР","4 / 5　Нажмите «Высадить»","5 / 5　Урок пройден. Пехота высажена. Продолжайте бой за мост."][s.step],s.step>0&&s.step<6&&!h){e.textContent=f===c?"Выберите выделенную карточку БТР":"Выберите выделенную карточку стрелков";return}if(s.step===3&&h){const u=ad(D),p=en(u);n.hidden=!1,n.classList.remove("wallTarget"),n.textContent="Позиция",n.style.left=Math.max(70,Math.min(Fn-90,p.x))+"px",n.style.top=Math.max(119,Math.min(On-184,p.z))+"px",n.onclick=()=>{qe||de.length!==1||de[0]!==c.id||(xt(c,u,We),Ut=u,Nt.set(u.x,0,u.z+4*i),ln())}}return}const o=D.supplyCourse;if(o){const l=o,c=te("hq");if(l.step===0&&!c.hidden&&(l.step=1),ii(l.step===0||l.step===1&&c.hidden?"openHQ":l.step===1?"buy-infantry":l.step===3?"s"+l.unit:void 0),e.textContent=["1 / 6　Откройте выделенный «Штаб»","2 / 6　Закажите «Стрелки» за 115 резервов","3 / 6　Дождитесь производства. Резервы уже списаны.","4 / 6　Выберите выделенную карточку подкрепления","5 / 6　Нажмите «Мост», чтобы отправить подкрепление","5 / 6　Войдите в круг и дождитесь захвата моста","6 / 6　Мост связан со складом. Наблюдайте за очками врага.","6 / 6　Урок пройден. Связанные флаги дают доход и снимают очки. Удерживайте склад."][l.step],!c.hidden&&l.step<=2){const f=te("hqLesson");f.hidden=!1,f.textContent=e.textContent,e.hidden=!0}if(l.step===1&&c.hidden&&(e.textContent="2 / 6　Откройте штаб и закажите «Стрелки»"),l.step===3&&(c.hidden=!0),l.step>=3&&l.step<7&&!j(D.squads[l.unit]).length){ii(),e.textContent="Подкрепление потеряно. Начните новый урок через паузу.";return}if(l.step>=4&&l.step<=5){const f=D.squads[l.unit];if(!f||!j(f).length)e.textContent="Подкрепление потеряно. Начните новый урок через паузу.";else if(de.length!==1||t?.id!==l.unit)ii("s"+l.unit),e.textContent="Выберите карточку учебного подкрепления";else if(c.hidden){const h=D.supply.nodes[3],u=en(h,.6);n.hidden=!1,n.classList.remove("wallTarget"),n.textContent="Мост",n.style.left=Math.max(70,Math.min(Fn-90,u.x))+"px",n.style.top=Math.max(119,Math.min(On-184,u.z))+"px",n.onclick=()=>{qe||de.length!==1||de[0]!==l.unit||(xt(f,h,We),Ut=h,Nt.set(h.x,0,h.z+4*i),ln())}}}return}const a=D.armorCourse;if(a&&a.step<7){if(D.squads[a.unit].men[0].hp<=0){e.textContent="Учебный танк потерян. Начните новый урок через паузу.";return}if(a.step===0||de.length!==1||t?.id!==a.unit){e.textContent="1 / 5　Выберите карточку танка";return}e.textContent=["","2 / 5　Нажмите «Корпус», затем метку «Направление»","2 / 5　Дождитесь разворота лобовой брони","3 / 5　Нажмите «Назад», затем метку «Позиция»","3 / 5　Танк отходит, сохраняя лоб к угрозе","4 / 5　Нажмите «По цели», затем метку «Мишень»","4 / 5　Дождитесь поворота башни и выстрела"][a.step];const c=a.step===1&&lt===a.unit?"hull":a.step===3&&Ht?"reverse":a.step===5&&mt?"fire":void 0;if(c){const f=Js(D,c),h=en(f);n.hidden=!1,n.classList.remove("wallTarget"),n.textContent=c==="hull"?"Направление":c==="reverse"?"Позиция":"Мишень",n.style.left=Math.max(70,Math.min(Fn-90,h.x))+"px",n.style.top=Math.max(119,Math.min(On-184,h.z))+"px",n.onclick=()=>{if(qe||de.length!==1||de[0]!==a.unit)return;const u=en(f);Ip(u.x,u.z)}}return}if(a?.step===7){e.textContent="5 / 5　Урок пройден. Подведите пехоту и танк к мосту.";return}if(D.tutorial===1&&t){if(t.house!=null)e.textContent="Выйдите из дома, чтобы продолжить";else if(de.length!==1||j(t).length<2)e.textContent="Выберите один полный отряд";else{const l=B(-6*i,6*i);t.id!==D.trainee&&(D.trainee=t.id,D.lesson=0),D.lesson===0&&t.stance===1&&(D.lesson=1),D.lesson===2&&P(ce(t),l)<2.7&&!t.bounding&&(D.lesson=3);const c=D.lesson===3?4:D.lesson===2?3:t.byRush?2:D.lesson?1:0;if(e.textContent=["2 / 6　Нажмите «Поза · авто», чтобы встать на колено","3 / 6　Нажмите «Перебежки»","4 / 6　Нажмите метку «Стена»","4 / 6　Одна группа бежит, вторая прикрывает","5 / 6　За стеной есть защита. Нажмите «Мост»"][c],D.lesson===2&&!t.bounding&&P(ce(t),l)>=2.7&&(D.lesson=1),c===2||c===4){const f=c===2?l:B(0,0),h=en(f,.6);n.hidden=!1,n.classList.toggle("wallTarget",c===2),n.textContent=c===2?"Стена":"Мост",n.style.left=Math.max(50,Math.min(Fn-76,h.x+(c===2?84:0)))+"px",n.style.top=Math.max(119,Math.min(On-184,h.z))+"px",n.onclick=()=>{qe||(xt(t,f,We,c===2),Ut=f,c===2?D.lesson=2:D.tutorial=2,Nt.set(f.x,0,f.z+4*i),ln())}}}return}e.textContent=D.tutorial===0?"1 / 6　Выберите карточку стрелков":D.tutorial===2?"6 / 6　Войдите в круг у моста":"Удерживайте мост. Подведите второй отряд."}const vr=new URLSearchParams(location.search).has("profile"),au=[];vr&&Object.assign(window,{frameCosts:au});let Yf=!0,$f=!1;function lu(n){if(nl||qe&&!go&&!$f&&!zM()){requestAnimationFrame(lu);return}const e=vr?performance.now():0;for(go=!1,qe||(no+=Math.max(0,Math.min(.5,(n-Ha)/1e3))),Ha=n;no>=.05;)D.step(),no-=.05;!qe&&D.time>=ka&&(ka=D.time+15,Ku()),D.winner>=0&&!qe&&To(),Ut&&!de.some(u=>D.squads[u].vehicle?.aim||D.squads[u].vehicle?.traffic||j(D.squads[u]).some(p=>p.route.length))&&(Ut=void 0);const t=vr?performance.now():0;let i=-1;D.revision!==vo&&(bo(ru(We)),vo=D.revision,vr&&(i=performance.now()-t),Or=-1),sy(D.craters),Wy(),hy(D,de,en,qe),Yy();const r=t0(!qe&&de.length===1&&(mt||lt===de[0])?D.squads[de[0]]:void 0,mt,Ba,We,en),s=Xy();te("hint").classList.toggle("direction",lt>=0||mt||!!s),!qe&&lt>=0?(te("hint").hidden=!1,te("hint").textContent=D.squads[lt].vehicle?"Укажите направление лобовой брони":"Коснитесь карты для поворота · 90° / 23 м"):!qe&&(Yt||mt||D.time<Pt)&&(te("hint").hidden=!1,te("hint").textContent=Yt?"Укажите видимую точку · Стоп для отмены":mt?"Ведите прицел · 3–"+Qe(D.squads[de[0]]?.army??D.armies[D.player],D.squads[de[0]]?.vehicle?.kind).range+" м":$t),r&&(te("hint").textContent=r),s&&(te("hint").hidden=!1,te("hint").textContent=s);const o=vr?performance.now():0,a=D.side(D.player),l=D.squads.filter(u=>u.vehicle&&!j(u).length&&(u.team===D.player||Ii(u.men[0],a,We))),c=l.length?[...$n,...l]:$n;ky(c,de),$u(D.shots.filter(u=>Ii(u.from,a,We)),si||qe,D.shells.filter(u=>u.kind==="barrage"||Ii(u.from,a,We)),c,D.time);const f=vr?performance.now():0,h=FM();$f=h,Yf&&(Yf=!1,window.dispatchEvent(new Event("game-ready"))),vr&&!qe&&au.length<1e3&&au.push([t-e,o-t,f-o,performance.now()-f,i,D.time,n,Number(h),Number($c)]),ma++,n-ga>=1500&&(te("fps").textContent=(ma*1e3/(n-ga)).toFixed(1)+" кадр/с",ma=0,ga=n),requestAnimationFrame(lu)}requestAnimationFrame(lu);(location.protocol==="https:"||location.hostname==="localhost")&&"serviceWorker"in navigator&&!document.querySelector('script[src*="@vite/client"]')&&navigator.serviceWorker.register("./sw.js").catch(n=>console.warn("Автономная загрузка",n));
