(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();const $=(n,e)=>({x:n,z:e}),N=(n,e)=>Math.hypot(n.x-e.x,n.z-e.z);function Ne(n,e){return Math.min(1,Math.max(0,(Math.abs(e)-3)/7))*(.55*Math.sin(n*.19)*Math.sin(e*.22)+2*Math.exp(-((n+22)**2+(e-18)**2)/130))}function mf(n,e,t=0){return Math.abs(e)<2.7+t&&Math.abs(n)>3.4-t&&Math.abs(Math.abs(n)-23)>3-t}function gf(n){let e=Ne(n.x,n.z);for(const t of[-1,0,1])for(const i of[-1,0,1])e=Math.max(e,Ne(n.x+t*n.w/2,n.z+i*n.d/2));return e+.12}function Lc(){let n=[];function e(t,i,r,s,o,a){n.push({kind:t,x:i,z:r,w:s,d:o,hp:a})}for(let t of[-1,1]){e("fence",14*t,20*t,8,.32,42),e("fence",-12*t,20*t,5,.32,42);for(let[i,r,s,o]of[[-12,9,7,6],[13,16,8,6],[-21,24,9,6],[28,9,6,6],[8,31,7,6]])e("house",i*t,r*t,s,o,300);for(let[i,r,s,o]of[[-6,6,6,.6],[7,10,6,.6],[-6,18,7,.6],[17,8,4,.6],[5,23,6,.6],[-18,13,5,.6],[17,24,.6,7]])e("wall",i*t,r*t,s,o,105);for(let[i,r]of[[-18,10],[12,9],[20,14],[-10,15],[-15,17],[27,20],[26,22],[-29,9],[7,19],[-27,17],[-26,18],[-28,17],[30,14],[-32,10]])e("tree",i*t,r*t,1,1,65)}return n}const Ei=(n,e,t=0)=>Math.abs(n.x-e.x)<e.w/2+t&&Math.abs(n.z-e.z)<e.d/2+t;function wt(n,e,t){const i=n.port,r=e.port,s=e.x-n.x,o=e.z-n.z;for(const f of t){if(f.hp<=0||f.kind==="wall"||f.kind==="fence"||i&&t[i.index]===f&&(e.z-n.z)*i.sign>0&&Math.abs(e.x-n.x)<3*Math.abs(e.z-n.z)||r&&t[r.index]===f&&(n.z-e.z)*r.sign>0&&Math.abs(n.x-e.x)<3*Math.abs(n.z-e.z))continue;const h=f.x-n.x,u=f.z-n.z,d=f.w/2,m=f.d/2;if(!s&&Math.abs(h)>=d||!o&&Math.abs(u)>=m)continue;const _=s?(h-Math.sign(s)*d)/s:0,g=s?(h+Math.sign(s)*d)/s:1,p=o?(u-Math.sign(o)*m)/o:0,x=o?(u+Math.sign(o)*m)/o:1;if(Math.max(0,_,p)<Math.min(1,g,x))return!1}if(Math.min(n.x,e.x)>-7||Math.max(n.z,e.z)<3)return!0;const a=Math.ceil(N(n,e)*2),l=Ne(n.x,n.z)+1.5,c=Ne(e.x,e.z)+1.5;for(let f=1;f<a;f++){const h=f/a;if(Ne(n.x+h*s,n.z+h*o)>l+(c-l)*h)return!1}return!0}const Du=new WeakMap,tp=[];function Uc(n,e,t){if(t>2||e.length<12)return e;let i=Du.get(e);if(!i||i.length!==e.length){const r=new Map;for(const s of e)for(let o=Math.floor((s.x-s.w/2-2)/6);o<=Math.floor((s.x+s.w/2+2)/6);o++)for(let a=Math.floor((s.z-s.d/2-2)/6);a<=Math.floor((s.z+s.d/2+2)/6);a++){const l=o+a*256;r.has(l)||r.set(l,[]),r.get(l).push(s)}i={cells:r,length:e.length},Du.set(e,i)}return i.cells.get(Math.floor(n.x/6)+Math.floor(n.z/6)*256)??tp}function Vt(n,e,t=.32){return Math.max(Math.abs(n.x),Math.abs(n.z))<=35&&!mf(n.x,n.z,t)&&!Uc(n,e,t).some(i=>i.hp>0&&Ei(n,i,t))}function Nc(n,e){return e.some(t=>N(t,n)<(t.clearance??.95))}function Jr(n,e,t=[],i=.32,r){const s=Math.round(n.x),o=Math.round(n.z);for(let a=0;a<=10;a++){let l;for(let c=-a;c<=a;c++)for(let f=-a;f<=a;f++){if(Math.max(Math.abs(c),Math.abs(f))!==a)continue;const h=$(s+c,o+f);Vt(h,e,i)&&!Nc(h,t)&&(!l||N(h,n)<N(l,n)||r&&N(h,n)===N(l,n)&&N(h,r)<N(l,r))&&(l=h)}if(l)return l}return n}function ks(n,e,t,i=.32){const r=h=>h.z*100+h.x,s=Jr(n,t,[],i);e=Jr(e,t,[],i);const o=[{p:s,g:0,f:0}],a=new Map,l=new Map([[r(s),0]]);let c=s;for(;o.length;){let h=0;for(let m=1;m<o.length;m++)o[m].f<o[h].f&&(h=m);const{p:u,g:d}=o.splice(h,1)[0];if(!(d>l.get(r(u)))){if(N(u,e)<N(c,e)&&(c=u),N(c,e)<.72||i<1&&d>N(n,e)+22&&N(c,e)<6)break;for(let m=-1;m<=1;m++)for(let _=-1;_<=1;_++){const g=$(u.x+m,u.z+_),p=d+Math.hypot(m,_);(l.get(r(g))??1/0)<=p||!Vt(g,t,i)||m*_&&(!Vt($(u.x,g.z),t,i)||!Vt($(g.x,u.z),t,i))||(a.set(r(g),u),l.set(r(g),p),o.push({p:g,g:p,f:p+N(g,e)}))}}}let f=[];for(;a.has(r(c));)f.unshift(c),c=a.get(r(c));return N(n,s)>.42&&f.unshift(s),f}const Is=9,_f=79,$o={min:.74,width:.55},Fc=[{range:17,delay:1.6,damage:29,mag:8},{range:17.6,delay:1.88,damage:35,mag:5}],Ts=[{name:"M4",speed:5.5,turn:1.02,slew:1.22,delay:4.2,armor:[74,42,34],penetration:82,damage:39,range:19.8},{name:"Pz IV",speed:4.9,turn:.92,slew:.96,delay:5.1,armor:[80,35,30],penetration:93,damage:45,range:20.2}],vf=n=>n===0?"destroyer":"heavy",np={armor:Ts,carrier:[{name:"M3",speed:7.6,turn:1.28,slew:1.9,delay:.48,armor:[15,9,7],penetration:0,damage:18,range:15},{name:"Sd 251",speed:7.2,turn:1.32,slew:2.1,delay:.38,armor:[18,12,8],penetration:0,damage:15,range:14.5}],scout:[{name:"M8",speed:8.6,turn:1.75,slew:1.85,delay:2.7,armor:[21,13,9],penetration:43,damage:19,range:16},{name:"Sd 222",speed:8.2,turn:1.84,slew:2.05,delay:1.95,armor:[26,12,8],penetration:34,damage:14,range:15}],light:[{name:"M5A1",speed:6.8,turn:1.4,slew:1.55,delay:3.1,armor:[49,29,25],penetration:56,damage:27,range:18},{name:"Лукс",speed:7.1,turn:1.46,slew:1.75,delay:2.1,armor:[35,22,18],penetration:39,damage:18,range:17}]};function Yt(n,e="armor"){return e==="heavy"?{name:"Тигр I",speed:3.85,turn:.68,slew:.65,delay:5.9,armor:[108,76,68],penetration:118,damage:58,range:22}:e==="destroyer"?{name:"M10",speed:5.9,turn:1.04,slew:.46,delay:4.7,armor:[51,25,19],penetration:102,damage:51,range:25.5}:np[e][n]}const xf=n=>n==="scout"?40:30,Lt=n=>n==="heavy"?1.83:n==="destroyer"?1.59:n==="scout"?1.26:n==="light"?1.38:n==="carrier"?1.45:1.64,ws={heavy:11,destroyer:8,carrier:5,armor:8,light:6,scout:4,infantry:5,mg:4},Mf={heavy:{splash:4.1,damage:86,blast:138},destroyer:{splash:2.55,damage:54,blast:74},carrier:{splash:0,damage:0,blast:0},armor:{splash:3.7,damage:76,blast:108},light:{splash:2.8,damage:57,blast:54},scout:{splash:2.1,damage:43,blast:28},barrage:{splash:4.7,damage:91,blast:145}},Qn={delay:4,interval:.8,rounds:4,spread:3.6,cooldown:48,armorDamage:46,armorRadius:3,trackRadius:1.6},qr=Qn.spread+Mf.barrage.splash,ip={scout:0,carrier:1,light:1,armor:2,heavy:2,destroyer:2},rp=1.2;function yf(n="armor",e){const t=ip[n];return e.kind==="fence"&&t>=1||e.kind==="tree"&&t>=2&&Math.max(e.w,e.d)<=rp}const Iu=new WeakMap;function _a(n,e="armor"){let t=Iu.get(n);(!t||t.length!==n.length)&&(t={length:n.length,types:new Map},Iu.set(n,t));let i=t.types.get(e);return i||(i=n.filter(r=>!yf(e,r)),t.types.set(e,i)),i}function Qr(n,e,t,i,r){return ks(n,e,_a(t,i),r)}function Gi(n){const e=n.vehicle;e&&(e.trafficDelay=0,e.recovery=void 0),e?.traffic&&(e.reverse=e.traffic.reverse,e.traffic=void 0)}function Lu(n,e,t){return[...e,...t.filter(i=>i!==n&&i.team===n.team&&i.vehicle).map(i=>{const r=i.men[0],s=Lt(i.vehicle.kind);return{x:r.x,z:r.z,w:s*2,d:s*2,kind:"hull",hp:1}})]}function Uu(n,e,t){Gi(n),n.vehicle.recovery={...n.goal},n.men[0].route=t??Qr(n.men[0],n.goal,e,n.vehicle.kind,Lt(n.vehicle.kind))}function sp(n,e,t,i,r){const s=n.vehicle,o=n.men[0],a=Lt(s.kind),l=o.z>=0?1:-1,c=Math.ceil(a+Lt(e.vehicle.kind)+.7),f=r.filter(p=>p!==n&&p!==e&&p.team===n.team&&p.vehicle),h=[...t,...f.map(p=>({x:p.men[0].x,z:p.men[0].z,w:2*Lt(p.vehicle.kind),d:2*Lt(p.vehicle.kind),kind:"hull",hp:1}))],u=p=>f.some(x=>{const M=a+Lt(x.vehicle.kind)+.3;return N(p,x.men[0])<M||x.vehicle.traffic&&N(p,x.vehicle.traffic.bay)<M});let d,m=[],_=1/0;for(const p of[-1,1])for(const x of[5,7,9,11]){const M=$(i+p*c,l*x);if(u(M)||!Vt(M,_a(t,s.kind),a))continue;const v=Qr(o,M,h,s.kind,a);if(N(v.at(-1)??o,M)>.5||v.some(A=>A.z*l<0))continue;const w=v.length+N(o,M);w<_&&(_=w,d=M,m=v)}if(!d)return!1;s.traffic={other:e.id,lane:i,goal:{...n.goal},bay:d,sign:l,reverse:s.reverse,phase:"back",elapsed:0},o.route=m;const g=m[0]??d;return s.reverse=(g.x-o.x)*Math.sin(o.angle)+(g.z-o.z)*Math.cos(o.angle)<0,!0}function op(n,e,t,i){const r=n.vehicle,s=n.men[0],o=Lt(r.kind);r.trafficDelay=Math.max(0,(r.trafficDelay??0)-i),r.recovery&&!r.traffic&&(N(r.recovery,n.goal)>.1||N(s,n.goal)<.75?r.recovery=void 0:!s.route.length&&!r.repair&&r.trafficDelay<=0&&(s.route=Qr(s,n.goal,Lu(n,t,e),r.kind,o),r.trafficDelay=1));const a=r.traffic;if(a){const d=e.find(m=>m.id===a.other&&m.vehicle);if(a.elapsed+=i,a.retry=(a.retry??0)-i,N(n.goal,a.goal)>.1||!d||d.men[0].hp<=0||r.repair||a.elapsed>28)return Uu(n,t),r.trafficDelay=2,!1;if(a.phase==="back"&&N(s,a.bay)<.4&&(a.phase="wait",s.route=[]),a.phase==="wait"){const m=d.men[0].z*a.sign>=a.bay.z*a.sign+Lt(d.vehicle.kind)-.1;if(a.retry<=0&&(m||!d.men[0].route.length)&&N(s,d.men[0])>o+Lt(d.vehicle.kind)+.3){a.retry=.35;const _=Qr(s,n.goal,Lu(n,t,e),r.kind,o),g=_.find(p=>Math.abs(p.z)<3);if(g&&Math.abs(g.x-a.lane)<3&&N(_.at(-1)??s,n.goal)<.75)return Uu(n,t,_),!1}return!0}return!1}if(e.find(d=>d.men[0].hp>0&&d.vehicle?.traffic?.other===n.id&&d.vehicle.traffic.phase==="back"))return!0;if(!s.route.length||r.repair||r.trafficDelay>0||Math.abs(s.z)>7)return!1;const c=[-23,0,23].find(d=>Math.abs(s.x-d)<2);if(c==null)return!1;const f=e.find(d=>d!==n&&d.team===n.team&&d.vehicle&&!d.vehicle.traffic&&(d.vehicle.trafficDelay??0)<=0&&!d.vehicle.repair&&d.men[0].hp>0&&d.men[0].route.length&&Math.abs(d.men[0].x-c)<2&&d.men[0].z*s.z<0&&s.z*n.goal.z<0&&d.men[0].z*d.goal.z<0&&(n.goal.z-s.z)*(d.goal.z-d.men[0].z)<0&&N(s,d.men[0])<o+Lt(d.vehicle.kind)+3);if(!f)return!1;const h=n.id>f.id?n:f,u=h===n?f:n;return sp(h,u,t,c,e)?n===u:(h.vehicle.trafficDelay=1,!1)}const zc={range:23,damage:15,mag:24,delay:1.75},fr=1.6,Tl=3.7;function os(n){const e=n.men[n.gunner];return e?.hp>0?e:n.men.find(t=>t.hp>0)}function Oc(n){return n.setup>=fr&&n.beltTime<=0&&n.men[n.gunner]?.hp>0}function Yn(n){if(n.retrieval){const e=n.men[n.gunner];e&&(e.route=[]),n.retrieval=void 0}n.setup=0,n.burst=0}function ap(n,e){if(!n.mg||(n.beltTime=Math.max(0,n.beltTime-e),n.retrieval&&!n.retrieval.lifting))return;const t=n.men.filter(s=>s.hp>0),i=os(n),r=i?n.men.indexOf(i):-1;if(r!==n.gunner&&(Yn(n),n.gunner=r),!i||t.length<2||n.carrier!=null||n.boarding!=null||n.bounding||t.some(s=>s.route.length||s.walk>.2)){Yn(n);return}if(n.setup<fr){const s=i,o=n.axis-s.angle;s.angle+=Math.atan2(Math.sin(o),Math.cos(o))*Math.min(1,e/Math.max(e,fr-n.setup))}return n.setup=Math.min(fr,n.setup+e),n.setup>=fr&&(n.retrieval=void 0),Oc(n)?i:void 0}const Sf=Math.PI/4;function Ef(n,e,t){const i=N(e,t);return i>0&&(t.x-e.x)*Math.sin(n)+(t.z-e.z)*Math.cos(n)>=i*Math.cos(Sf)-1e-9}function wl(n,e){const t=n.men.filter(a=>a.hp>0),i=os(n);if(!i||!n.mg||t.length<2||n.carrier!=null||n.boarding!=null||!n.inside&&n.house!=null||N(i,e)<.25)return!1;const r=e.x-i.x,s=e.z-i.z;if(i.port&&(s*i.port.sign<=0||Math.abs(r)>=3*Math.abs(s)))return!1;const o=Math.atan2(r,s);return(n.retrieval||Math.cos(o-n.axis)<.999999)&&Yn(n),n.axis=o,!0}function lp(n,e,t){const i=[];for(let r=-32;r<=32;r++){const s=e+r*Sf/32,o=Math.sin(s),a=Math.cos(s),l=f=>$(n.x+f*o,n.z+f*a);let c=zc.range;if(!wt(n,l(c),t)){let f=0;for(let h=0;h<9;h++){const u=(f+c)/2;wt(n,l(u),t)?f=u:c=u}c=f}i.push(l(c))}return i}function jo(n){return n.xp>=12?2:n.xp>=5?1:0}function cp(n,e,t=!1){const i=n.men.filter(l=>l.hp>0).length,r=Math.max(0,n.strength-i);n.strength=i;const s=jo(n),o=n.stress<.18&&!n.men.some(l=>l.hp>0&&l.alert>0),a=t?.085:o?n.inside?.05:.03:n.stress>.62?-.062:0;n.morale=Math.min(1,Math.max(0,n.morale-r*(.175-.025*s)+e*a)),n.stress=Math.max(0,n.stress-e*(t?.42:.095)*(1+.12*s)*(.72+.28*n.morale))}function up(n){return(1+.045*jo(n))*(.7+.3*n.morale)}function qn(n){n.byRush=!1,n.bounding=!1,n.leg=0;for(const e of n.men)e.covering=!1}function hp(n,e){const t=n.men.filter(r=>r.hp>0),i=t.filter(r=>r.route.length);if(!n.bounding||n.house!=null||n.boarding!=null||t.length<2||!i.length){qn(n);return}n.leg||(n.wave=0,t.forEach((r,s)=>r.fireteam=s%2)),(n.leg>=1.65||!i.some(r=>r.fireteam===n.wave))&&(n.wave=1-n.wave,n.leg=0),n.leg+=e;for(const r of t)r.covering=r.fireteam!==n.wave&&r.route.length>0,r.covering&&(r.walk=0,r.alert=Math.max(r.alert,.35),r.kick<=0&&r.cool<=0&&N(r,n.goal)>.1&&(r.angle=Math.atan2(n.goal.x-r.x,n.goal.z-r.z)))}function bf(n,e){const t=ue(e);return n.blocks.filter(i=>i.kind==="house"&&i.hp>0&&N(t,i)<17).sort((i,r)=>N(t,i)-N(t,r))[0]}function dr(n,e){return $(n.x+e*(n.w/2+1),n.z)}function Bc(n,e,t){const i=n.blocks.indexOf(t);if(i<0||t.kind!=="house"||t.hp<=0||e.vehicle||e.carrier!=null||e.house!=null||!K(e).length)return"Вход недоступен";if(n.squads.some(l=>l.house===i&&K(l).length&&l.team===e.team))return"Дом занят";const r=ue(e),s=[1,-1].filter(l=>Vt(dr(t,l),n.blocks)).sort((l,c)=>N(r,dr(t,l))-N(r,dr(t,c)))[0];if(!s)return"Вход закрыт";const o=dr(t,s),a=K(e).map(l=>ks(l,o,n.blocks));return a.some((l,c)=>N(l.at(-1)??K(e)[c],o)>1.3)?"Нет пути":(qn(e),e.mg&&Yn(e),e.boarding=void 0,e.house=i,e.entry=s,e.goal=o,e.target=-1,e.deadline=n.time+30,K(e).forEach((l,c)=>l.route=a[c]),"")}function es(n,e,t){if(n.house==null)return;n.mg&&Yn(n);const i=e[n.house],r=n.inside;n.house=void 0,n.inside=!1;const s=[];if(i&&t&&r){const o=t.x>i.x?1:-1;Vt(dr(i,o),e)&&(n.entry=o)}for(const o of K(n))if(o.route=[],o.port=void 0,!(!r||!i))if(i.hp<=0)o.hp=Math.max(0,o.hp-36),o.hit=.4,n.stress=1,o.cool=Math.max(2,o.cool);else{const a=Jr(dr(i,n.entry),e,s);s.push(a),Object.assign(o,a),o.cool=Math.max(1,o.cool)}n.goal=ue(n)}function Nu(n){for(const e of n.squads){if(e.house==null)continue;const t=n.blocks[e.house],i=K(e);if(!t||t.hp<=0||!i.length){es(e,n.blocks);continue}if(e.inside)continue;const r=i.every(s=>N(s,e.goal)<1.9);if(n.time>=e.deadline||r&&n.squads.some(s=>s.inside&&s.house===e.house&&K(s).length)){es(e,n.blocks);continue}!r||e.stress>.75||(e.inside=!0,i.forEach((s,o)=>{const a=(o<3?1:-1)*(e.team?1:-1);s.port={index:e.house,sign:a,floor:gf(t)},s.x=t.x+[0,-1,1,-1,1][o]*.32*t.w,s.z=t.z+a*(t.d/2-.18),s.walk=0,s.route=[],s.angle=a>0?0:Math.PI,e.mg&&o===0&&(e.axis=s.angle),s.pose=1,s.cool=Math.max(s.cool,1.1)}),e.goal=ue(e))}}function fp(n,e,t,i){if(n.level!==2||e.vehicle||e.boarding!=null)return!1;if(e.house!=null)return n.blocks[e.house].hp>130&&n.time<e.holdUntil&&(!e.inside||t.some(o=>K(e).some(a=>K(o).some(l=>N(a,l)<17&&wt(a,l,n.blocks)))))?!0:(es(e,n.blocks),e.nextHold=n.time+5,!1);if(!t.length||n.time<e.nextHold||e.stress>.6||K(e).length<3)return!1;const r=ue(e);if(N(i,r)<4.4)return!1;for(const[s,o]of n.blocks.entries()){if(o.kind!=="house"||o.hp<=130||N(o,i)>13||N(r,o)>8||![1,-1].some(c=>N(r,dr(o,c))<4.2))continue;const a=e.team?1:-1,l={x:o.x,z:o.z+a*(o.d/2-.18),port:{index:s,sign:a}};if(t.some(c=>!c.vehicle&&K(c).some(f=>N(l,f)<15&&wt(l,f,n.blocks)))&&!Bc(n,e,o))return e.holdUntil=n.time+9,e.nextHold=n.time+16,!0}return!1}function dp(n,e,t,i){const r=n.route.length>0&&!n.covering;n.fatigue=Math.min(1,Math.max(0,n.fatigue+i*(n.walk>2?e.bounding?.06:.037:r?-.009:-.077)));const s=e.mg&&e.men[e.gunner]===n&&e.strength>=2&&e.setup>0&&!e.bounding&&e.boarding==null;let o=0;if(e.inside)o=1;else if(r)o=e.stress>.27||e.stance!==0?.55:0;else if((s||e.stance||e.stress>.16||n.alert>0)&&(o=Uc(n,t,1.25).some(c=>c.hp>0&&(c.kind==="wall"||c.kind==="fence")&&Ei(n,c,1.25))?1:e.stance||(s||e.stress>.57?2:1),o===2)){const c=Math.sin(n.angle),f=Math.cos(n.angle);e.men.some(h=>h!==n&&h.hp>0&&Math.abs((h.x-n.x)*f-(h.z-n.z)*c)<.48&&Math.abs((h.x-n.x)*c+(h.z-n.z)*f)<1.85)&&(o=1);for(const h of[-1,-.5,.5])if(!Vt($(n.x+h*c,n.z+h*f),t,.22)){o=1;break}}n.alert=Math.max(0,n.alert-i);const a=i*(r?4:2.55+.28*Math.sin(n.phase));n.pose+=Math.max(-a,Math.min(a,o-n.pose))}function Tf(n){return(n.walk?.8:1)*(1-.085*Math.min(n.pose,1)-.165*Math.max(0,n.pose-1))}function pp(n){return 1.43-.37*Math.min(1,n)-.64*Math.max(0,n-1)}function No(n){return pp(n.pose)+(n.port?n.port.floor-Ne(n.x,n.z):0)}function Fu(n){return n.port?{...$(n.x,n.z),port:n.port}:$(n.x,n.z)}function wf(n){return $(0,n.player?-12:12)}function mp(n){const e=Jo(n.player,n.squads.length,0,n.player?-30:30,"carrier");n.squads.push(e),n.transportCourse={step:0,infantry:n.player*2,carrier:e.id},n.tutorial=0,n.level=0}function gp(n){const e=n.transportCourse;if(!e||e.step===0||e.step===6)return;const t=n.squads[e.infantry],i=n.squads[e.carrier],r=i.vehicle;if(!K(i).length||!t.men.some(o=>o.hp>0))return;e.step===1&&t.boarding===i.id&&(e.step=2),e.step===2&&(t.carrier===i.id?e.step=3:t.boarding==null&&(e.step=1));const s=wf(n);if(e.step===3||e.step===4){if(r.passenger!==t.id){e.step=1;return}e.step===3&&N(i.goal,s)<1&&(e.step=4),e.step===4&&!i.men[0].route.length&&Math.abs(r.speed)<.05&&(e.step=N(i.men[0],s)<.8?5:3)}e.step===5&&r.passenger===t.id&&(i.men[0].route.length||Math.abs(r.speed)>.05||N(i.men[0],s)>=.8)&&(e.step=3),e.step===5&&t.carrier==null&&r.passenger==null&&N(ue(t),s)<8&&(e.step=6,n.tutorial=2)}function Ls(n,e){const t=n.player?-1:1,i=e==="hull"?$(-6,9):e==="reverse"?$(5,18):$(-2,11);return $(i.x*t,i.z*t)}function _p(n){const e=n.squads.find(i=>i.team===n.player&&i.vehicle),t=e.men[0];t.x=0,t.z=n.player?-14:14,e.goal=$(t.x,t.z),n.armorCourse={step:0,unit:e.id},n.tutorial=0,n.level=0}function Na(n,e,t,i){const r=n.armorCourse,s=t==="hull"?1:t==="reverse"?3:5;r?.unit===e&&r.step===s&&N(i,Ls(n,t))<2&&r.step++}function vp(n){const e=n.armorCourse;if(!e||e.step===0||e.step===7)return;const t=n.squads[e.unit],i=t.vehicle,r=t.men[0];if(!(r.hp<=0)){if(e.step===2&&i.facing==null){const s=Ls(n,"hull");e.step=Math.abs(Us(Math.atan2(s.x-r.x,s.z-r.z)-r.angle))<.25&&Math.abs(i.speed)<.05?3:1}e.step===4&&(i.reverse?!r.route.length&&Math.abs(i.speed)<.05&&(e.step=N(r,Ls(n,"reverse"))<.8?5:3):e.step=3),e.step===6&&!i.aim&&(n.shells.some(s=>s.team===n.player&&N(s.from,r)<1&&N(s.to,Ls(n,"fire"))<2)?(e.step=7,n.tutorial=2):e.step=5)}}const Yr=.62,kc=1.06;function xp(n,e,t){if(!n.mg||n.retrieval||n.setup<=0||n.house!=null||n.boarding!=null||n.carrier!=null||n.bounding)return;const i=n.men[n.gunner];if(!i||i.hp>0||i.port)return;const r=n.men.filter(s=>s.hp>0);if(!(r.length<2||r.some(s=>s.route.length||s.walk>.2)))for(const s of r.sort((o,a)=>N(i,o)-N(i,a))){const o=N(i,s);if(o>3.5)break;const a=Math.max(1,Math.ceil(o/.15));let l=!0;for(let c=0;c<=a;c++){const f=$(s.x+(i.x-s.x)*c/a,s.z+(i.z-s.z)*c/a);if(!Vt(f,e,.25)||t.some(h=>h.vehicle&&N(h.men[0],f)<1.85)){l=!1;break}}if(l){Yn(n),n.gunner=n.men.indexOf(s),n.retrieval={x:i.x,z:i.z,angle:i.angle,left:3,lifting:!1},s.route=[$(i.x,i.z)];return}}}function Mp(n,e){const t=n.retrieval;if(!t)return;const i=n.men[n.gunner];if(t.lifting||(t.left-=e),!i||i.hp<=0||n.men.filter(r=>r.hp>0).length<2||n.house!=null||n.boarding!=null||t.left<=0){i&&(i.route=[]),Yn(n);return}if(N(i,t)>.16){(!i.route.length||t.lifting)&&Yn(n);return}i.route=[],i.walk=0,t.lifting||(i.angle=t.angle),t.lifting=!0}function Af(n,e,t){const i=Math.ceil(N(n,e)/.24);for(let r=1;r<i;r++){const s=r/i;if(!Vt($(n.x+(e.x-n.x)*s,n.z+(e.z-n.z)*s),t,.18))return!1}return!0}function Rf(n,e,t){const i=e.vehicle;if(i?.kind!=="carrier"||e.team!==t.team||!K(e).length||t.house!=null||t.vehicle||!K(t).length||i.passenger!=null||i.repair)return"Посадка недоступна";if(n.squads.some(s=>s!==t&&s.boarding===e.id))return"Уже идёт посадка";if(t.stress>.75)return"Отряд подавлен";const r=e.men[0];return r.route=[],e.goal=$(r.x,r.z),i.reverse=!1,At(t,$(r.x,r.z),n.blocks),t.boarding=e.id,t.deadline=n.time+24,""}function Hc(n,e){const t=e.vehicle;if(t?.passenger==null)return"Нет пассажиров";const i=e.men[0],r=i.hp<=0,s=n.squads[t.passenger];if(!r&&(Math.abs(t.speed)>.1||i.route.length))return"Сначала остановитесь";const o=s.men.filter(c=>c.hp>0),a=[],l=n.squads.filter(c=>c!==e&&c!==s);for(let c=2.7;c<=6.5&&a.length<o.length;c+=.9)for(let f=0;f<20&&a.length<o.length;f++){const h=i.angle+Math.PI+(f%2?1:-1)*Math.ceil(f/2)*Math.PI/10,u=$(i.x+c*Math.sin(h),i.z+c*Math.cos(h));!Vt(u,n.blocks,.32)||!Af(i,u,n.blocks)||a.some(d=>N(d,u)<.96)||l.some(d=>d.vehicle?N(d.men[0],u)<Lt(d.vehicle.kind)+.45:K(d).some(m=>N(m,u)<.88))||a.push(u)}return!r&&a.length<o.length?"Нет места для высадки":(delete t.passenger,delete t.riders,s.carrier=void 0,s.stress=r?1:Math.max(s.stress,.15),o.forEach((c,f)=>{r&&(c.hp=a[f]?Math.max(0,c.hp-45):0),a[f]&&Object.assign(c,a[f]),c.route=[],c.walk=0,c.cool=Math.max(c.cool,r?3:1)}),s.goal=ue(s),"")}function zu(n){for(const e of n.squads){if(e.boarding!=null){const r=n.squads[e.boarding],s=r?.vehicle;if(!s||!K(r).length||!K(e).length||s.passenger!=null||s.repair||n.time>=e.deadline||r.men[0].route.length){e.boarding=void 0;for(const a of K(e))a.route=[];continue}const o=r.men[0];if(Math.abs(s.speed)>.1||e.stress>.75||!K(e).every(a=>N(a,o)<4.3&&Af(a,o,n.blocks)))continue;s.riders=K(e).length,s.passenger=e.id,e.carrier=r.id,e.boarding=void 0,e.target=-1}if(e.carrier==null)continue;const t=n.squads[e.carrier],i=t.men[0];for(const r of e.men)r.hp>0&&(r.x=i.x,r.z=i.z,r.route.length=0,r.walk=0);i.hp<=0&&Hc(n,t)}}function yp(n,e){const t=n.contacts(e),i=e?-1:1,r=n.side(e),s=r.find(o=>o.vehicle);for(const[o,a]of r.entries()){const l=ue(a),c=u=>N(ue(u),l)-(u.vehicle&&a.vehicle?18:0)+(u.vehicle&&!a.vehicle?6:0),f=t.slice().sort((u,d)=>c(u)-c(d))[0],h=[$(0,i*2),$(0,-i*19),$(20,-i*23),$(23,0),$(20,i*24),$(0,i*28),$(-24,i*23),$(-23,0),$(-23,-i*22),$(-3,-i*30)];if(n.level>0&&Ts[e].penetration<Ts[1-e].penetration&&n.time<40&&a.vehicle&&l.z*i>-8&&(!f||N(l,ue(f))>Ts[e].range)){const u=$(23*i,i*(Math.abs(l.x)<19?6:-10));(N(a.goal,u)>1||!K(a)[0].route.length)&&At(a,u,n.blocks);continue}if(f){a.target=f.id;const u=ue(f),d=a.vehicle?Ts[e].range:f.vehicle?9:Fc[e].range,m=N(l,u),g=(!a.vehicle&&f.vehicle?K(a).slice(0,1):K(a)).some(p=>K(f).some(x=>N(p,x)<d&&wt(p,x,n.blocks)));if(!a.vehicle&&n.level>0&&o===1&&m>16&&Math.abs(l.x)>12&&Math.sign(l.z)===i){const p=$(23*Math.sign(l.x),-i*12);N(a.goal,p)>2&&At(a,p,n.blocks);continue}if(n.level>0&&!a.vehicle&&o===0&&s&&n.time<23&&m>19&&(N(l,ue(s))>6||t.some(p=>p.vehicle&&p.men[0].hp>45))){for(const p of K(a))p.route=[];a.goal=l;continue}if(g&&m<d+1){for(const p of K(a))p.route=[];a.goal=l}else{const p=a.vehicle&&n.level>0&&n.time<80?$(u.x+(l.x-u.x)*.46,u.z+(l.z-u.z)*.46):u;(N(p,a.goal)>3||!K(a).some(x=>x.route.length))&&At(a,p,n.blocks),a.target=f.id}}else K(a).some(u=>u.route.length)||(a.patrol===0&&(a.patrol=o===1?e?3:7:0),At(a,h[a.patrol%h.length],n.blocks),a.patrol++)}}function Sp(n){n.supplyCourse={step:0,firstNew:n.squads.length,unit:-1,enemyScore:n.score[1-n.player]},n.tutorial=0,n.level=0}function Ep(n){const e=n.supplyCourse,t=n.supply;if(!e||!t||e.step===7)return;const i=t.teams[n.player];if(e.step===1&&i.queue?.unit==="infantry"&&(e.step=2),e.step===2){const o=n.squads.find(a=>a.id>=e.firstNew&&a.team===n.player&&!a.vehicle&&!a.mg&&K(a).length);o&&(e.unit=o.id,e.step=3)}const r=n.squads[e.unit],s=t.nodes[3];!r||!K(r).length||(e.step===4&&N(r.goal,s)<2&&(e.step=5),e.step===5&&Qt(t,n.player,3)&&K(r).some(o=>N(o,s)<=4.4)&&(e.enemyScore=n.score[1-n.player],e.step=6),e.step===6&&(Qt(t,n.player,3)?n.score[1-n.player]<e.enemyScore-1&&(e.step=7,n.tutorial=2):e.step=5))}const bp=()=>["Южный склад","Северный склад","Брод З","Мост","Брод В"],_i=[$(0,30),$(0,-30)],Cf=4.4,Pf=30,pr={heavy:{men:205,ammo:0,fuel:84,time:22},destroyer:{men:145,ammo:0,fuel:52,time:15},mg:{men:105,ammo:0,fuel:0,time:11},infantry:{men:115,ammo:0,fuel:0,time:10},carrier:{men:95,ammo:0,fuel:24,time:9},scout:{men:85,ammo:0,fuel:20,time:8},light:{men:120,ammo:0,fuel:35,time:13},barrage:{men:0,ammo:45,fuel:0,time:0},armor:{men:150,ammo:0,fuel:65,time:17},replace:{men:19,ammo:0,fuel:0,time:0},repair:{men:0,ammo:0,fuel:12,time:0},drill:{men:55,ammo:45,fuel:0,time:0},rally:{men:0,ammo:30,fuel:0,time:0}};function fs(n,e,t=-1){return{x:n,z:e,owner:t,progress:t===-1?0:t===0?1:-1,contested:!1}}function Ou(){return{men:160,ammo:45,fuel:38,opening:void 0,trained:!1,rallyUntil:0,nextRally:0,nextBarrage:0,fireSeed:0,queue:null,produced:0,replaced:0,captured:0}}function Tp(){return{nodes:[fs(0,15,0),fs(0,-15,1),fs(-23,0),fs(0,0),fs(23,0)],teams:[Ou(),Ou()]}}function Qt(n,e,t){const i=n.nodes[e];if(i.owner!==e||i.contested)return!1;const r=n.nodes[t];return r.owner!==e||r.contested?!1:t===e||t>=2||n.nodes.slice(2).some(s=>s.owner===e&&!s.contested)}function Wr(n,e,t){return N(t,_i[e])<=6||n.nodes.some((i,r)=>Qt(n,e,r)&&N(i,t)<=Cf+1)}function Ko(n,e){let t=1,i=.1,r=.08,s=0;return n.nodes.forEach((o,a)=>{Qt(n,e,a)&&(a<2?(t+=1.1,i+=.22,r+=.2):(s++,t+=.4,i+=a===2?1.15:.28,r+=a===4?1.05:.19))}),{men:t,ammo:i,fuel:r,flags:s}}function Df(n,e){const t=n.supply?.teams[e].queue;return n.squads.filter(i=>i.team===e&&i.men.some(r=>r.hp>0)).reduce((i,r)=>i+(r.vehicle?ws[r.vehicle.kind??"armor"]:r.mg?ws.mg:ws.infantry),0)+(t?ws[t.unit]:0)}function Vc(n,e,t,i){if(!n.supply||n.winner>=0)return"Бой завершён";const r=n.supply.teams[e],s=pr[t];if(t==="heavy"||t==="destroyer"||t==="carrier"||t==="armor"||t==="mg"||t==="infantry"||t==="scout"||t==="light"){if((t==="heavy"||t==="destroyer")&&t!==vf(e))return"Другая армия";if(r.queue)return"Штаб занят";if(Df(n,e)+ws[t]>Pf)return"Лимит армии";if(t!=="mg"&&t!=="infantry"&&n.side(e).filter(o=>o.vehicle).length>=2)return"Максимум две машины"}if(t==="replace"||t==="repair"){if(!i||i.team!==e||!K(i).length)return"Выберите подразделение";if(t==="replace"&&i.house!=null)return"Покиньте дом";if(t==="replace"&&(i.vehicle||K(i).length===i.men.length))return"Нужен неполный отряд";if(t==="repair"&&(!i.vehicle||i.men[0].hp>=100||i.vehicle.repair))return"Ремонт не требуется";if(!Wr(n.supply,e,ue(i)))return"Нужна база или связанный сектор"}return t==="barrage"&&(r.nextBarrage??0)>n.time?"Орудия заняты · "+Math.ceil(r.nextBarrage-n.time)+" с":t==="rally"&&r.nextRally>n.time?"Связь восстанавливается":t==="drill"&&r.trained?"Подготовка завершена":r.men<s.men?"Не хватает резервов":r.ammo<s.ammo?"Не хватает боеприпасов":r.fuel<s.fuel?"Не хватает топлива":""}function un(n,e,t,i,r){const s=Vc(n,e,t,i);if(s)return s;const o=n.supply.teams[e],a=pr[t];if(t==="barrage"){if(!r||!Number.isFinite(r.x+r.z)||Math.max(Math.abs(r.x),Math.abs(r.z))>35||!vi(r,n.side(e),n.blocks))return"Нужна видимая цель";o.nextBarrage=n.time+Qn.cooldown,o.fireSeed||(o.fireSeed=(n.seed+(e+1)*7879)%2147483646+1);const l=()=>(o.fireSeed=o.fireSeed*16807%2147483647)/2147483647;for(let c=0;c<Qn.rounds;c++){const f=l()*2*Math.PI,h=c===0?0:Math.sqrt(l())*Qn.spread;n.shells.push({kind:"barrage",team:e,from:$(r.x,r.z),to:$(r.x+Math.cos(f)*h,r.z+Math.sin(f)*h),age:0,duration:Qn.delay+c*Qn.interval})}}if(o.men-=a.men,o.ammo-=a.ammo,o.fuel-=a.fuel,(t==="heavy"||t==="destroyer"||t==="carrier"||t==="mg"||t==="infantry"||t==="armor"||t==="light"||t==="scout")&&(o.queue={unit:t,due:n.time+a.time}),t==="drill"&&(o.trained=!0),t==="rally"){o.nextRally=n.time+35,o.rallyUntil=n.time+9;for(const l of n.side(e))l.stress=0,l.morale=Math.min(1,l.morale+.35)}if(t==="replace"&&i){const l=i.men.findIndex(f=>f.hp<=0),c=Jr(ue(i),n.blocks,n.squads.flatMap(K));i.mg&&i.men[i.gunner]?.hp<=0&&(Yn(i),i.gunner=i.men.indexOf(os(i))),i.men[l]={...mr(e,c.x,c.z,i.id).men[l],...c,arrivedAt:n.time,cool:1.5},i.strength=K(i).length,i.morale=Math.min(1,i.morale+.08),o.replaced++}return t==="repair"&&i?.vehicle&&(Gi(i),i.vehicle.facing=void 0,i.vehicle.aim=void 0,i.vehicle.repair=!0,i.men[0].route=[]),""}function wp(n,e){const t=n.supply.teams[e],i=t.queue;if(!i||n.time<i.due)return;const r=e?-1:1,s=n.squads.length;for(const o of[0,-5,4,-10,12,-14,16]){const a=$(o*r,30*r),l=i.unit!=="infantry"&&i.unit!=="mg"?Jo(e,s,a.x,a.z,i.unit):mr(e,a.x,a.z,s,i.unit==="mg");if(l.men.every(c=>Vt(c,n.blocks,l.vehicle?Lt(l.vehicle.kind):.32))&&!n.squads.some(c=>c.men.some(f=>(f.hp>0||c.vehicle)&&l.men.some(h=>N(h,f)<(l.vehicle?Lt(l.vehicle.kind)+.06:.45)+(c.vehicle?Lt(c.vehicle.kind)+.06:.45))))){n.squads.push(l),t.queue=null,t.produced++;return}}}function Ap(n,e){const t=n.supply,i=[0,1].map(o=>n.side(o).flatMap(K));for(const o of t.nodes){const[a,l]=i.map(f=>f.some(h=>N(o,h)<=Cf));if(o.contested=a&&l,a===l)continue;const c=a?0:1;o.progress=Math.max(-1,Math.min(1,o.progress+(a?1:-1)*e/5)),o.owner!==-1&&o.owner!==c&&(a?o.progress>=0:o.progress<=0)&&(o.owner=-1),o.progress===(c===0?1:-1)&&o.owner!==c&&(o.owner=c,t.teams[c].captured++)}const r=[Ko(t,0),Ko(t,1)];for(const o of[0,1]){const a=t.teams[o],l=r[o];a.men=Math.min(480,a.men+e*l.men),a.ammo=Math.min(180,a.ammo+e*l.ammo),a.fuel=Math.min(150,a.fuel+e*l.fuel),wp(n,o);for(const f of n.side(o))f.vehicle?.repair&&!Wr(t,o,ue(f))&&(f.vehicle.repair=!1);const c=r[1-o].flags-l.flags;c>0&&(n.score[o]=Math.max(0,n.score[o]-e*c))}Ep(n),Wp(n),n.zone=t.nodes[3].progress;const s=[0,1].map(o=>n.score[o]<=0||!n.side(o).length&&!t.teams[o].queue);(s[0]||s[1])&&(n.winner=s[0]&&s[1]?2:s[0]?1:0)}function Rp(n,e,t,i,r){const s=n.supply,o=e.team,a=o?-1:1;if(!n.level||!Qt(s,o,o)||!e.vehicle&&!e.fordTask)return;const l=_=>_.fordTask&&_.fordTask.until>n.time&&_.house==null&&_.boarding==null&&K(_).length>=3&&s.nodes[_.fordTask.index].owner!==o,c=e.vehicle,f=c?t.filter(_=>l(_)&&!r.has(_.fordTask.index)).sort((_,g)=>N(ue(e),s.nodes[_.fordTask.index])-N(ue(e),s.nodes[g.fordTask.index]))[0]:l(e)?e:void 0;if(!f)return;const h=f.fordTask.index,u=s.nodes[h],d=Zo(n,u,i),m=f.fordTask.last;if(c){if(!["armor","heavy","destroyer"].includes(c.kind??"armor")||e.men[0].hp<45||N(ue(e),u)>25)return;if(r.add(h),d){const _=ue(d);return N(_,ue(e))<Yt(o,c.kind).range-.4&&wt(_,ue(e),n.blocks)?(e.men[0].route=[],e.goal=ue(e),{index:h,target:d.id}):{index:h,point:$(u.x,a*6),target:d.id}}return{index:h,point:$(u.x,a*(m?8:1.5))}}if(d){if(N(e.goal,u)<5&&!Rl(n,e,i,u)){for(const _ of K(e))_.route=[];e.goal=ue(e)}return{index:h}}return m?{index:h}:e.stress>.55?{index:h}:{index:h,point:$(u.x,a*1.1)}}function If(n,e){if(!n.supply||!n.breakthrough||!n.level||n.time>=14)return"bridge";const t=n.supply.teams[e];if(!t.opening){const i=(Math.imul(n.seed^(e?22883:10609),e?22695477:1664525)>>>0)/4294967296;t.opening=i<.34?"bridge":i<.67?"screen":"flank"}return t.opening}function Cp(n,e){const t=e.team,i=n.supply;if(!i||e.id!==t*2||e.vehicle||e.house!=null||!Qt(i,t,t)||e.stress>.45)return;const r=If(n,t),s=t?-1:1;if(r==="screen"&&n.time<8){const o=n.blocks.find(a=>a.kind==="wall"&&a.x===-6*s&&a.z===6*s&&a.hp>60);if(o)return{point:o,index:3}}if(r==="flank"){const o=t?2:4,a=i.nodes[o];if(a.owner!==t&&!a.contested)return{point:a,index:o}}}function Fa(n){const e=n.vehicle;return n.men[0].hp<100&&!!e&&(e.engine||e.tracks||e.gun)}function Pp(n,e){const t=n.supply,i=t.teams[e],r=n.side(e),s=e?-1:1,o=n.contacts(e).map(u=>({...u,men:u.men.filter(d=>d.arrivedAt!==n.time)})).filter(u=>u.men.length);If(n,e);const a=r.filter(u=>u.vehicle),l=r.filter(u=>!u.vehicle);if(n.level>0&&i.ammo>=45&&(i.nextBarrage??0)<=n.time){const u=o.flatMap(K),d=r.flatMap(K),m=u.filter(_=>_.walk<.35&&!d.some(g=>N(_,g)<qr+.2)).map(_=>({m:_,count:u.filter(g=>N(_,g)<4&&g.walk<.35).length})).sort((_,g)=>g.count-_.count)[0];m&&m.count>=4&&un(n,e,"barrage",void 0,m.m)}if(!i.queue&&n.level>0&&a.length===1&&l.length>=2&&i.produced===0){const u=(Math.imul(n.seed^e*9973,48271)>>>0)%3,d=o.some(_=>_.vehicle)?"light":["carrier","light","scout"][u],m=!Qt(t,e,e)||a[0].men[0].hp<70||Fa(a[0])?pr.repair.fuel:0;i.fuel-pr[d].fuel>=m?un(n,e,d):i.fuel-pr.scout.fuel>=m&&un(n,e,"scout")}if(!i.queue&&n.level&&a.length===1&&l.length>=2&&l.some(u=>N(ue(u),_i[e])<11)&&i.produced>0&&un(n,e,"carrier"),!i.queue){const u=n.level>0&&!a.length&&l.length>=2,d=u&&i.fuel>48&&Qt(t,e,4)&&l.length>=3;if(!(u&&(n.breakthrough||o.some(_=>_.vehicle))&&!un(n,e,vf(e)))&&(!u||un(n,e,"armor")&&!d)){const _=n.level>0&&l.length>=2&&!n.squads.some(g=>g.team===e&&g.mg&&g.men.some(p=>p.hp>0))&&o.some(g=>!g.vehicle);un(n,e,_?"mg":"infantry")}}n.level&&r.some(u=>u.stress>.6||u.morale<.35)&&un(n,e,"rally"),n.level&&l.length>=3&&i.ammo>60&&un(n,e,"drill");const c=new Map;for(const u of a.filter(d=>d.vehicle?.kind==="carrier")){const d=ue(u);if(u.vehicle.passenger!=null){o.some(_=>N(d,ue(_))<13)||N(d,u.goal)<4||n.time>=u.holdUntil?(u.men[0].route=[],Hc(n,u)):u.men[0].route.length||At(u,u.goal,n.blocks);continue}const m=l.find(_=>N(ue(_),d)<11&&N(d,_i[e])<10&&_.boarding==null&&(!n.level||K(_).length>(_.mg?1:2)));m&&!l.some(_=>_.boarding===u.id)&&!Rf(n,u,m)&&(u.goal=$(t.nodes[2].owner!==e?-23:23,s*5),u.holdUntil=n.time+32)}const f=new Set;for(const u of l){const d=u.fordTask;d&&Lf(n,u,o),d&&(d.until<=n.time||t.nodes[d.index].owner===e||!Qt(t,e,e)||u.boarding!=null||u.house!=null||K(u).length<3)&&(d.until<=n.time&&(u.fordAvoid={index:d.index,until:n.time+10}),u.fordTask=void 0)}let h=!1;for(const u of[...l,...a]){let d=function(T){u.vehicle?.traffic&&N(u.goal,T)<1.35||(N(u.goal,T)>1.35||!K(u).some(R=>R.route.length)&&N(m,T)>4.3)&&At(u,T,n.blocks,n.level===2&&!u.vehicle&&u.stress>.22&&u.morale>=.4&&K(u).length>=3&&N(m,T)>7&&o.length>0&&!n.shells.some(R=>R.kind==="barrage"&&R.age>0&&N(m,R.from)<qr))};if(u.boarding!=null||u.vehicle?.passenger!=null||l.some(T=>T.boarding===u.id))continue;u.vehicle&&(u.vehicle.facing=void 0);const m=ue(u),_=o.slice().sort((T,R)=>N(m,ue(T))-N(m,ue(R)))[0],g=n.shells.find(T=>T.kind==="barrage"&&T.age>0&&N(m,T.from)<qr);if(n.level&&g){const T=Math.atan2(m.x-g.from.x,m.z-g.from.z);d($(g.from.x+9*Math.sin(T),g.from.z+9*Math.cos(T)));continue}n.level&&Wr(t,e,m)&&(!u.vehicle&&K(u).length<u.men.length&&un(n,e,"replace",u),u.vehicle&&(u.men[0].hp<64||Fa(u))&&un(n,e,"repair",u));const p=!u.vehicle&&K(u).length<=(u.mg?1:2);if(n.level&&r.length>1&&p&&u.house==null&&Wr(t,e,m)){qn(u);for(const T of K(u))T.route=[];u.goal=m;continue}if(u.vehicle?.repair||n.level&&u.stress>.65&&Wr(t,e,m)&&K(u).length<3)continue;if(n.level&&r.length>1&&(u.vehicle?(u.men[0].hp<32||Fa(u)&&(!_||N(m,ue(_))>Yt(e,u.vehicle.kind).range+2))&&i.fuel>=pr.repair.fuel:p)&&!Wr(t,e,m)){d(t.nodes[e].owner===e&&!t.nodes[e].contested?t.nodes[e]:_i[e]),u.vehicle&&(u.vehicle.reverse=!0);continue}if(u.retrieval)continue;if(u.mg&&n.level&&u.boarding==null&&u.house==null&&K(u).length>=2){const T=os(u),R=o.find(y=>!y.vehicle&&K(y).some(S=>N(T,S)<22.5&&wt(T,S,n.blocks)));if(R){for(const S of K(u))S.route=[];qn(u),u.goal=m,u.target=R.id;const y=K(R).filter(S=>N(T,S)<22.5&&wt(T,S,n.blocks));y.some(S=>Ef(u.axis,T,S))||wl(u,y[0]);continue}}if(n.level&&u.vehicle?.kind==="heavy"){const T=o.filter(R=>R.vehicle?.kind==="destroyer"&&wt(m,ue(R),n.blocks)).sort((R,y)=>N(m,ue(R))-N(m,ue(y)))[0];if(T){const R=ue(T),y=N(m,R),S=Yt(e,"heavy").range-5;y>S+.5?At(u,$(R.x+(m.x-R.x)*S/y,R.z+(m.z-R.z)*S/y),n.blocks):(u.men[0].route=[],u.goal=m),u.vehicle.facing=Math.atan2(R.x-m.x,R.z-m.z),u.target=T.id;continue}}if(u.vehicle?.kind==="destroyer"){const T=o.filter(R=>R.vehicle&&wt(m,ue(R),n.blocks)).sort((R,y)=>N(m,ue(R))-N(m,ue(y)))[0];if(T){const R=ue(T),y=N(m,R);if(y>.1&&y<Yt(e,"destroyer").range+2){const S=Yt(e,"destroyer").range-.8;y<S-1.1?(d($(m.x+(m.x-R.x)*(S-y)/y,m.z+(m.z-R.z)*(S-y)/y)),u.vehicle.reverse=!0):y<=S+.6?(u.men[0].route=[],u.goal=m):At(u,$(R.x+(m.x-R.x)*S/y,R.z+(m.z-R.z)*S/y),n.blocks),u.target=T.id;continue}}}if(u.id===4+e&&u.vehicle&&(h||n.breakthrough&&n.level&&n.time<8&&u.vehicle.kind==="heavy"&&i.opening==="bridge"&&Qt(t,e,e)&&l.some(T=>T.house==null&&T.boarding==null&&!T.mg&&T.stress<=.45&&K(T).length>=3&&N(T.goal,t.nodes[3])<7))){d($(-s*2,s*10));continue}if(n.time<u.regroupUntil&&Qt(t,e,e))continue;const x=Rp(n,u,l,o,f);if(x){x.point&&d(x.point),x.target!=null&&(u.target=x.target),c.set(x.index,(c.get(x.index)??0)+1);continue}if(n.level&&!u.vehicle&&!u.mg&&u.house==null&&Qt(t,e,e)&&K(u).length>=3){const T=t.nodes.find((R,y)=>(y===2||y===4)&&R.owner===e&&N(R,m)<5.5&&Zo(n,R,o));if(T){const R=t.nodes.indexOf(T);c.set(R,(c.get(R)??0)+1);const y=Zo(n,T,o),S=K(u)[0];if(N(S,ue(y))<=Is&&wt(S,ue(y),n.blocks)){qn(u);for(const D of K(u))D.route=[];u.goal=m,u.target=y.id}else d($(T.x,s*2.7));continue}}const M=Cp(n,u);if(M){if(M.index!==3&&Rl(n,u,o,M.point))continue;M.index===3&&(h=!0),c.set(M.index,(c.get(M.index)??0)+1),(M.index===3||N(m,M.point)<7||!Bu(n,u,o,M.point))&&d(M.point);continue}let v=-1/0,w=3;t.nodes.forEach((T,R)=>{let y=0;R===e?y=Qt(t,e,R)?-30:100:R===1-e?y=n.level===2&&t.nodes.slice(2).filter(S=>S.owner===e).length>=2&&T.owner!==e?35:-50:(y=T.owner===e?4:T.owner===-1?32:40,u.vehicle?.kind==="scout"&&R!==3&&(y+=10),R===3&&(y+=n.level?5:14),n.level===2&&(u.vehicle?.kind==="armor"||u.vehicle?.kind==="heavy"||u.vehicle?.kind==="destroyer")&&R===3&&T.owner===-1&&l.some(S=>N(S.goal,T)<7)&&(y+=12),R===4&&!a.length&&(y+=6),n.level===2&&R!==3&&Math.sign(T.x)===Math.sign(m.x)&&Math.abs(m.x)>3&&(y+=5),n.level===2&&R===2&&i.ammo<25&&(y+=5),n.level===2&&T.owner===e&&o.some(S=>N(ue(S),T)<10)&&(y+=21),u.vehicle&&l.some(S=>N(S.goal,T)<7)&&!a.some(S=>S!==u&&N(S.goal,T)<8)&&(y+=n.level?20:0)),T.contested&&(y+=13),u.fordAvoid?.index===R&&u.fordAvoid.until>n.time&&(y-=100),y-=N(T,m)*.51,y-=(c.get(R)??0)*(n.level?24:11),n.level===2&&(y-=o.filter(S=>N(ue(S),T)<8).length*3),N(u.goal,T)<4.5&&(y+=7),y>v&&(v=y,w=R)}),c.set(w,(c.get(w)??0)+1);const A=t.nodes[w];(w===2||w===4)&&Rl(n,u,o,A)||fp(n,u,o,A)||Bu(n,u,o,A)||(u.vehicle&&w>=2&&l.some(T=>N(T.goal,A)<7)&&A.owner!==1-e?d($(A.x,s*6)):d($(A.x+s*(c.get(w)-1)*1.5,A.z+s*1.1)),_&&(u.target=o.find(T=>T.vehicle&&u.vehicle)?.id??_.id))}}function Hs(n,e,t){const i=n.port;if(i){const s=t[i.index];if(s?.hp>0&&(e.z-n.z)*i.sign>0)return s.hp>130?.76:.48}let r=N(n,e);if(!r)return 0;for(let s=.25;s<=Math.min(2,r);s+=.25){let o=$(n.x+s*(e.x-n.x)/r,n.z+s*(e.z-n.z)/r);for(let a of Uc(o,t,.08))if(Ei(o,a,.08)){if(a.hp<=0)return .3;if(a.kind==="fence")return .19;if(a.kind=="wall")return a.hp<=60?.39:.62}}return 0}function vi(n,e,t){return e.some(i=>K(i).some(r=>N(r,n)<xf(i.vehicle?.kind)&&wt(r,n,t)))}class Gc{constructor(e,t=0,i=1,r=Math.random,s=!1,o=!1,a=!1){this.blocks=e,this.player=t,this.level=i,this.mechanized=s,this.breakthrough=a,this.random=r===Math.random?()=>(this.seed=this.seed*16807%2147483647)/2147483647:r,(o||a)&&(this.supply=Tp(),this.score=[120,120],this.mechanized=!0),this.mechanized&&this.squads.push(Jo(0,4,4,20,a?"destroyer":"armor"),Jo(1,5,-4,-20,a?"heavy":"armor"))}blocks;player;level;mechanized;breakthrough;supply;annihilation=!1;armorCourse;supplyCourse;recoveryCourse;transportCourse;tutorial=-1;lesson=0;trainee=-1;seed=Math.floor(Math.random()*2147483646)+1;random;revision=0;craters=[];time=0;zone=0;score=[90,90];winner=-1;shots=[];shells=[];next=0;squads=[mr(0,0,19,0),mr(0,-5,22,1),mr(1,0,-19,2),mr(1,5,-22,3)];side(e){return this.squads.filter(t=>t.team==e&&K(t).length)}contacts(e){const t=this.side(e);return this.side(1-e).map(i=>({...i,men:K(i).filter(r=>vi(r,t,this.blocks))})).filter(i=>i.men.length>0).map(i=>i.mg?{...i,retrieval:i.retrieval&&vi(i.retrieval,t,this.blocks)?i.retrieval:void 0,gunner:i.men.indexOf(this.squads[i.id].men[i.gunner])}:i)}seen(e,t){return K(e).some(i=>vi(i,this.side(t),this.blocks))}think(e){if(this.annihilation)return yp(this,e);if(this.supply)return Pp(this,e);let t=this.contacts(e),i=this.side(e),r=e?-1:1;for(let[s,o]of i.entries()){if(o.vehicle){kp(this,o);continue}let a=ue(o),l=t.slice().sort((f,h)=>N(ue(f),a)-N(ue(h),a))[0],c=$(0,r*1.6);this.level&&s>0&&(c=$(-6*r,6*r)),this.level&&s===0&&this.time<4&&(c=$(1*r,5*r)),s>0&&this.level&&l&&K(o).length<=2&&i.length>1&&this.time<36?c=$(0,r*18):this.level==2&&l&&s>0&&this.time<30&&Hs(ue(l),a,this.blocks)>0?c=$(23*r,-r*5):s>0&&(this.zone*r<-.3||this.time>=36)&&(c=$(2*r,r*2)),(N(o.goal,c)>1.1||!K(o).some(f=>f.route.length)&&N(a,c)>3)&&At(o,c,this.blocks),l&&(o.target=l.id)}}step(e=.05){if(this.winner>=0)return;this.time+=e,this.shots=this.shots.filter(s=>(s.age+=e)<(s.kind==="impact"||s.kind==="bounce"?1.2:.18)),this.time>=this.next&&(this.tutorial<0||this.tutorial>=2)&&(this.think(1-this.player),this.next=this.time+[5,2.5,1.25][this.level]);for(const s of Vp(this.squads,this.blocks,e))this.revision++,this.shots.push({from:$(s.x,s.z),to:$(s.x,s.z),kind:"impact",age:0,hit:!1,breakage:!0});Nu(this),zu(this),this.shells=this.shells.filter(s=>(s.age+=e)<s.duration?!0:(Bp(this,s),!1)),Nu(this);const t=Math.round(this.time*20)%2;for(let s of[...this.side(t),...this.side(1-t)]){if(s.vehicle){K(s).length&&Op(this,s,e);continue}cp(s,e,(this.supply?.teams[s.team].rallyUntil??0)>this.time),s.mg&&(xp(s,this.blocks,this.squads),Mp(s,e));const o=ap(s,e),a=this.side(1-s.team).map(l=>({f:l,men:K(l)}));for(let l of K(s)){const c=l===o,f=c?zc:Fc[s.team];if(l.hit=Math.max(0,l.hit-e),l.reload=Math.max(0,l.reload-e),l.kick=Math.max(0,l.kick-e*5),(l.cool-=e)>0||s.mg&&l===s.men[s.gunner]&&s.strength>=2&&!c||l.walk>.2||l.route.length&&!l.covering)continue;let h=1/0,u,d;for(let{f:x,men:M}of a)for(let v of M){if(v.hp<=0||c&&!Ef(s.axis,l,v))continue;let w=N(l,v),A=w-(s.target==x.id?35:0);x.vehicle&&(s.mg||l!==K(s)[0]||w>Is)||w<f.range&&A<h&&wt(l,v,this.blocks)&&(h=A,u=v,d=x)}if(!u||!d){c&&(s.burst=0),l.cool=.2;continue}l.kick=1,l.alert=3.5;let m=u;if(l.angle=Math.atan2(m.x-l.x,m.z-l.z),d.vehicle){const x=Ff(d,l,_f,29,this.random);this.shots.push({from:Fu(l),to:$(m.x,m.z),kind:"rocket",muzzle:No(l),age:0,hit:x}),x&&(s.xp+=2),l.cool=6;continue}let _=Hs(m,l,this.blocks),g=(this.supply?.teams[s.team].trained?1.12:1)*(.84-.021*N(l,m))*(1-.62*s.stress)*(1-_)*Tf(m)*(1-.12*l.fatigue)*up(s)*(c?.69:1),p=this.random()<g;if(m.alert=3.5,d.stress=Math.min(1,d.stress+(c?.108:.062)*(1-_)),p&&(m.hp-=f.damage*(1-_*.52),m.hit=.18,s.xp++),this.shots.push({from:Fu(l),muzzle:No(l),chest:No(m)-.1,to:$(m.x+(p?0:this.random()*2-1),m.z),age:0,hit:p}),c){s.burst++,l.cool=.15,s.burst>=4&&(s.burst=0,l.cool=f.delay*(1+s.stress)),--s.belt<=0&&(s.belt=f.mag,s.burst=0,l.reload=2.6,s.beltTime=l.cool=Tl);continue}l.cool=(f.delay+this.random()*.5)*(1+s.stress),--l.ammo<=0&&(l.reload=2.6,l.cool+=2.6,l.ammo=f.mag)}}if(zu(this),gp(this),vp(this),this.supply)return Ap(this,e);if(this.annihilation){const s=this.side(0).length,o=this.side(1).length;(!s||!o)&&(this.winner=s?0:o?1:2);return}this.tutorial===2&&this.side(this.player).some(s=>K(s).some(o=>Math.hypot(o.x,o.z)<4.4))&&(this.tutorial=3);let i=[0,1].map(s=>this.side(s).flatMap(K).filter(o=>Math.hypot(o.x,o.z)<4.4).length);(!i[0]||!i[1])&&(this.zone=Math.max(-1,Math.min(1,this.zone+Math.sign(i[0]-i[1])*e*.17)));for(let s of[0,1])this.zone==(s?1:-1)&&(this.score[s]=Math.max(0,this.score[s]-e));const r=[0,1].map(s=>!this.side(s).length||this.score[s]<=0);(r[0]||r[1])&&(this.winner=r[0]&&r[1]?2:r[0]?1:0)}}function Zo(n,e,t){return t.find(i=>i.vehicle&&N(ue(i),e)<Yt(i.team,i.vehicle.kind).range&&wt(ue(i),e,n.blocks))}function Lf(n,e,t){const i=e.fordTask;if(!i||!n.supply)return;const r=Zo(n,n.supply.nodes[i.index],t);if(r){const o=ue(r);i.last={...$(o.x,o.z),id:r.id,until:n.time+9};return}const s=i.last;s&&(s.until<=n.time||t.some(o=>o.id===s.id)||vi(s,n.side(e.team),n.blocks))&&(i.last=void 0)}function Al(n){return n.hp<=0?0:n.kind==="house"&&n.hp<=130||n.kind==="wall"&&n.hp<=60?1:2}function Dp(n,e,t=108){for(const i of n.blocks){if(i.hp<=0)continue;const r=Math.hypot(Math.max(0,Math.abs(e.x-i.x)-i.w/2),Math.max(0,Math.abs(e.z-i.z)-i.d/2));if(r>3.3)continue;const s=Al(i);i.hp=Math.max(0,i.hp-t*(1-r/3.4)),s!==Al(i)&&n.revision++}!mf(e.x,e.z)&&Math.abs(e.z)>3.6&&!n.craters.some(i=>N(e,i)<1.45)&&(n.craters.push($(e.x,e.z)),n.craters.length>96&&n.craters.shift())}function Wc(n,e,t){const i=Math.ceil(N(n,e)*6);for(let r=1;r<=i;r++){let s=r/i,o=$(n.x+s*(e.x-n.x),n.z+s*(e.z-n.z));if(t.some(a=>a.hp>0&&a.kind!=="fence"&&Ei(o,a,.06))||Ne(o.x,o.z)>Ne(n.x,n.z)*(1-s)+Ne(e.x,e.z)*s+1.4)return o}return $(e.x,e.z)}function Uf(n,e,t){const i=n.vehicle,r=n.men[0];if(!i||i.kind==="carrier"||!r.hp||Math.max(Math.abs(e.x),Math.abs(e.z))>35)return;const s=Wc(r,e,t),o=N(r,s);return{hit:s,distance:o,blocked:N(s,e)>.01,valid:o>=3&&o<=Yt(n.team,i.kind).range}}function Ip(n,e,t){const i=n.vehicle,r=n.men[0],s=Uf(n,e,t);if(!i||!s?.valid)return!1;const{hit:o}=s;return Gi(n),i.facing=void 0,i.aim=o,i.repair=i.reverse=!1,n.target=-1,r.route=[],!0}function Lp(n,e,t,i){const r=ue(e);let s,o=1/0;for(const a of n.blocks){if(a.kind!=="wall"||a.hp<=0||N(r,a)>8||N(a,i)>12)continue;const l=a.w>a.d?$(a.x,a.z+Math.sign(r.z-a.z)):$(a.x+Math.sign(r.x-a.x),a.z);if(!Vt(l,n.blocks)||!wt(l,t,n.blocks)||N(l,t)>Fc[e.team].range-1||Hs(l,t,n.blocks)<.35)continue;const c=N(r,l)+N(l,i)*.4;c<o&&(s=a,o=c)}return s}function Bu(n,e,t,i){if(!n.level||!t.length||e.vehicle)return!1;const r=ue(e);let s,o=1/0;for(const c of t){const f=ue(c),h=N(r,f);if(h>(c.vehicle?8:15)||!K(e).some(d=>wt(d,f,n.blocks)))continue;const u=h+(c.vehicle?-5:K(c).length);u<o&&(o=u,s=c)}if(!s)return!1;const a=ue(s);if(n.time<e.holdUntil)return e.target=s.id,!0;if(n.time<e.nextHold||N(r,i)<3.4)return!1;const l=s.vehicle?void 0:Lp(n,e,a,i);if(l)At(e,l,n.blocks);else{if(s.vehicle&&N(a,r)>7)return!1;for(const c of K(e))c.route=[];e.goal=r}return e.target=s.id,e.holdUntil=n.time+(l?6:3),e.nextHold=e.holdUntil+4,!0}function Up(n,e,t){const i=Wc(e.men[0],t,n.blocks);return n.side(e.team).some(r=>r!==e&&!r.vehicle&&K(r).some(s=>N(s,i)<3.4))}function Rl(n,e,t,i){if(!n.level||e.vehicle||e.mg||e.house!=null)return!1;const r=ue(e),s=e.team?-1:1;if(N(r,i)>13||r.z*s<-2)return!1;const o=K(e),a=o[0],l=t.filter(_=>{if(!_.vehicle)return!1;const g=_.men[0],p=Yt(_.team,_.vehicle.kind).range;return N(g,i)<p&&wt(g,i,n.blocks)||o.some(x=>N(x,g)<p&&wt(x,g,n.blocks))});if(!l.length)return!1;const c=l.filter(_=>Yt(_.team,_.vehicle.kind).armor[Nf(_.men[0],a)]<_f*($o.min+$o.width)),f=c.find(_=>N(a,_.men[0])<=Is&&wt(a,_.men[0],n.blocks));if(f&&a.cool<=.5){qn(e);for(const _ of o)_.route=[];return e.goal=r,e.target=f.id,!0}if(l.length===1&&c.length&&!f&&a.cool<=.5&&e.stress<.3&&N(a,c[0].men[0])<Is+4&&N(i,c[0].men[0])<Is-1)return!1;let h,u=-1/0;for(const _ of[23,28,18,12,32])for(const g of[14,18,22]){const p=$(Math.sign(i.x)*_,s*g);if(!Vt(p,n.blocks,1.5))continue;const M=Math.min(...l.map(v=>{const w=v.men[0],A=N(w,p);return A+(wt(w,p,n.blocks)?A>Yt(v.team,v.vehicle.kind).range?12:0:30)}))-N(p,r)*1.1;M>u&&(h=p,u=M)}if(!h)return!1;At(e,h,n.blocks),e.regroupUntil=n.time+5;const d=i.x<0?2:4,m=n.supply?.nodes[e.team];return m?.owner===e.team&&!m.contested&&n.supply?.nodes[d].owner!==e.team&&o.length>=3&&e.fordTask?.index!==d&&(e.fordTask={index:d,until:n.time+22}),Lf(n,e,t),!0}function Jo(n,e,t,i,r="armor"){const s=mr(n,t,i,e);return s.men=[{...s.men[0],x:t,z:i}],s.vehicle={kind:r,speed:0,turret:s.men[0].angle,reverse:!1,engine:!1,gun:!1,tracks:!1,recoil:0,repair:!1,blocked:0},s}function Us(n){return Math.atan2(Math.sin(n),Math.cos(n))}function Fo(n,e,t){return n+Math.max(-t,Math.min(t,e-n))}function Np(n,e){const t=n.vehicle,i=n.men[0];return!t||i.hp<=0||N(i,e)<.75?!1:(Gi(n),i.route=[],n.goal=$(i.x,i.z),n.target=-1,t.aim=void 0,t.reverse=t.repair=!1,t.facing=Math.atan2(e.x-i.x,e.z-i.z),!0)}function Fp(n,e,t,i){const r=n.vehicle,s=n.men[0],o=Yt(n.team,r.kind);r.recoil=Math.max(0,r.recoil-i*1.6),s.hit=Math.max(0,s.hit-i),s.cool-=i,r.repair&&s.hit<=0&&Math.abs(r.speed)<.05&&(s.hp=Math.min(100,s.hp+i*4),s.hp>=100&&(r.tracks=r.engine=r.gun=r.repair=!1));const a=op(n,t,e,i);for(;s.route.length&&N(s,s.route[0])<.19;)s.route.shift();let l=s.route[0],c=0;if(!l&&r.facing!=null&&!r.repair&&Math.abs(r.speed)<.05&&(s.angle=Fo(s.angle,s.angle+Us(r.facing-s.angle),o.turn*i*(r.tracks?.42:1))),r.facing!=null&&Math.abs(Us(r.facing-s.angle))<1e-6&&(r.facing=void 0),l&&!a){const _=Math.atan2(l.x-s.x,l.z-s.z)+(r.reverse?Math.PI:0),g=Us(_-s.angle);s.angle=Fo(s.angle,s.angle+g,o.turn*i*(r.tracks?.42:1));const p=o.speed*(r.engine?.43:1)*(r.tracks?.52:1)*(r.reverse?.53:1);Math.abs(g)<.35&&(c=Math.min(p,Math.sqrt(8*Hp(s)))*(r.reverse?-1:1))}r.speed=Fo(r.speed,c,i*(Math.abs(c)>Math.abs(r.speed)?2.2:6));const f=r.speed*i,h=$(s.x+Math.sin(s.angle)*f,s.z+Math.cos(s.angle)*f),u=Lt(r.kind),d=t.find(_=>_!==n&&_.vehicle&&N(_.men[0],h)<u+Lt(_.vehicle.kind)+.12&&N(_.men[0],h)<N(_.men[0],s));if(s.walk=0,!Vt(h,_a(e,r.kind),u-.12)||d){if(r.speed=0,++r.blocked>=6){const _=d?[...e,{...$(d.men[0].x,d.men[0].z),w:3.5,d:3.5,kind:"hull",hp:1}]:e;d&&(r.recovery={...n.goal}),s.route=Qr(s,r.traffic?.phase==="back"?r.traffic.bay:n.goal,_,r.kind,u),r.blocked=0}return[]}r.blocked=0;const m=[];if(Math.abs(f)>1e-4)for(const _ of e)_.hp>0&&yf(r.kind,_)&&Ei(h,_,u-.12)&&(_.hp=0,m.push(_));return Object.assign(s,h),s.walk=Math.abs(r.speed),s.phase+=f,m}function Nf(n,e){const t=Math.cos(Math.atan2(e.x-n.x,e.z-n.z)-n.angle);return t>.64?0:t<-.64?2:1}function Ff(n,e,t,i,r){const s=n.men[0],o=n.vehicle,a=Yt(n.team,o.kind).armor[Nf(s,e)];if(t*($o.min+r()*$o.width)<a)return!1;s.hp=Math.max(0,s.hp-i),s.hit=.45,o.repair=!1;let l=r();return l<.14?o.engine=!0:l<.28?o.tracks=!0:l<.42&&(o.gun=!0),s.hp||(o.speed=0,s.route=[]),!0}const zf=n=>Math.max(.1,n/55);function zp(n,e,t=!1){const i=e.walk*(t?-1:1),r=Math.sin(e.angle)*i,s=Math.cos(e.angle)*i;let o=e;for(let a=0;a<3;a++){const l=zf(N(n,o));o=$(e.x+r*l,e.z+s*l)}return o}function Op(n,e,t){const i=e.vehicle,r=e.men[0],s=Yt(e.team,i.kind);if(i.repair)return;let o,a,l=1/0,c;for(const d of n.side(1-e.team))for(const m of K(d)){if(i.kind==="carrier"&&d.vehicle)continue;const _=N(r,m),g=_-(d.vehicle?18:0)-(d.id===e.target?40:0);_<s.range&&g<l&&wt(r,m,n.blocks)&&(l=g,c=m,o=m,a=d)}if(i.aim?c=i.aim:o&&i.kind!=="carrier"&&o.walk>.1&&(c=zp(r,o,(a?.vehicle?.speed??0)<0)),!c)return;const f=Us(Math.atan2(c.x-r.x,c.z-r.z)-i.turret);if(i.turret=Fo(i.turret,i.turret+f,s.slew*t*(i.gun?.36:1)),Math.abs(f)>.07||r.cool>0)return;if(i.kind==="carrier"&&a&&o){const d=Hs(o,r,n.blocks),m=n.random()<(r.walk>.2?.24:.51)*(1-d)*Tf(o);o.alert=3.5,a.stress=Math.min(1,a.stress+.14*(1-d)),m&&(o.hp-=s.damage,o.hit=.16),n.shots.push({from:$(r.x,r.z),to:$(o.x,o.z),muzzle:1.98,chest:No(o)-.1,age:0,hit:m}),r.cool=s.delay*(i.gun?1.7:1);return}const h=(.012+r.walk*.012)*N(r,c);let u=$(c.x+h*(n.random()*2-1),c.z+h*(n.random()*2-1));if(!(!i.aim&&Up(n,e,u))){if(i.aim){if(r.walk>.1)return;u=i.aim,i.aim=void 0}u=Wc(r,u,n.blocks),i.recoil=.37,r.cool=s.delay*(i.gun?1.7:1),n.shells.push({from:$(r.x,r.z),to:u,age:0,kind:i.kind,duration:zf(N(r,u)),team:e.team}),n.shots.push({from:$(r.x,r.z),to:u,hit:!1,age:0,kind:"cannon"})}}function Bp(n,e){const{from:t,to:i,team:r}=e,s=e.kind==="barrage",o=Mf[e.kind??"armor"],a=Yt(r,e.kind==="barrage"?void 0:e.kind);let l=!1;for(let f of n.squads)for(let h of K(f)){const u=N(h,i);f.vehicle?s&&u<Qn.armorRadius?(h.hp=Math.max(0,h.hp-Math.round(Qn.armorDamage*(1-u/Qn.armorRadius))),h.hit=.45,f.vehicle.repair=!1,u<Qn.trackRadius&&(f.vehicle.tracks=!0),h.hp||(h.route=[],f.vehicle.speed=0)):!s&&u<Lt(f.vehicle.kind)+.04&&(l=!Ff(f,t,a.penetration,a.damage,n.random)):u<o.splash&&wt(i,h,n.blocks)&&(h.hp-=(1-u/o.splash)*o.damage,h.hit=.18,f.stress=Math.min(1,f.stress+.17))}const c=n.revision;Dp(n,i,o.blast),n.shots.push({breakage:n.revision!==c,from:i,to:t,kind:l?"bounce":"impact",age:0,hit:!l})}function kp(n,e){const t=e.vehicle,i=e.men[0],r=e.team?-1:1,s=n.side(1-e.team).filter(l=>n.seen(l,e.team)),o=n.level>0&&i.hp<35&&n.side(e.team).length>1,a=o?$(0,r*18):$(0,r*(n.side(e.team).length===1||n.time>42?1:7));if(o&&N(i,a)<3){t.repair=!0,i.route=[];return}N(e.goal,a)>1.2&&(At(e,a,n.blocks),t.reverse=o),e.target=s.find(l=>l.vehicle)?.id??-1}function Hp(n){const[e,t]=n.route;let i=N(n,e);if(!t)return i;const r=t.x-e.x,s=t.z-e.z;for(let o=1;o<n.route.length;o++){const a=n.route[o-1],l=n.route[o];if(l.x-a.x!==r||l.z-a.z!==s)break;i+=N(a,l)}return i}function mr(n,e,t,i,r=!1){return{team:n,carrier:void 0,boarding:void 0,deadline:0,vehicle:void 0,id:i,goal:$(e,t),target:-1,stress:0,stance:0,house:void 0,inside:!1,entry:1,xp:0,morale:1,mg:r,axis:n?0:Math.PI,gunner:0,retrieval:void 0,setup:0,belt:24,beltTime:0,burst:0,strength:r?3:5,byRush:!1,bounding:!1,wave:0,leg:0,patrol:0,holdUntil:0,regroupUntil:0,fordAvoid:void 0,fordTask:void 0,nextHold:0,men:Array.from({length:r?3:5},(s,o)=>({x:e+(n?-1:1)*(o%3-1)*1.35,z:t+(n?-1:1)*(o>=3?1.32:0),hp:100,arrivedAt:-1,covering:!1,fireteam:o%2,port:void 0,alert:0,pose:0,fatigue:0,angle:n?0:Math.PI,phase:o*1.7,walk:0,route:[],detour:void 0,cool:o*.17,ammo:n?5:8,hit:0,reload:0,kick:0}))}}const K=n=>n.carrier!=null?[]:n.men.filter(e=>e.hp>0);function ue(n){let e=K(n);return e.length?e.reduce((t,i)=>$(t.x+i.x/e.length,t.z+i.z/e.length),$(0,0)):n.goal}function At(n,e,t,i=!1,r=[]){if(n.carrier==null){if(e=$(e.x,e.z),n.mg){Yn(n);const s=ue(n);N(s,e)>.25&&(n.axis=Math.atan2(e.x-s.x,e.z-s.z))}if(es(n,t,e),qn(n),n.bounding=i&&!n.vehicle&&K(n).length>1,n.boarding=void 0,n.goal=e,n.target=-1,n.vehicle){Gi(n),n.vehicle.aim=void 0,n.vehicle.facing=void 0,n.vehicle.reverse=n.vehicle.repair=!1,n.men[0].route=Qr(n.men[0],e,t,n.vehicle.kind,Lt(n.vehicle.kind));return}for(const{m:s,dest:o}of Of(n,e,t,r))s.route=ks(s,o,t)}}function Of(n,e,t,i=[]){const r=t.find(o=>o.hp>0&&o.kind=="wall"&&N(e,o)<3.8),s=ue(n);return K(n).map((o,a)=>{let l=$(e.x+(n.team?-1:1)*(a%3-1)*1.3,e.z+(n.team?-1:1)*Math.floor(a/3)*(n.stance===2?2.45:1.45));if(r){const c=a-(n.mg?1:2),f=r.w>r.d,h=(f?s.z-r.z:s.x-r.x)>0?1:-1;l=f?$(r.x+c,r.z+h):$(r.x+h,r.z+c);for(let u=0;u<6&&Nc(l,i);u++)l=f?$(l.x,l.z+h):$(l.x+h,l.z)}return l=Jr(l,t,i),i.push(l),{m:o,dest:l}})}function Vp(n,e,t){const i=[];for(const o of n)o.vehicle&&K(o).length&&i.push(...Fp(o,e,n,t));for(const o of n)o.bounding&&hp(o,t);const r=n.filter(o=>o.vehicle).map(o=>o.men[0]);let s=n.filter(o=>!o.vehicle).flatMap(K);for(let o of n)for(let a of K(o)){if(o.vehicle||(dp(a,o,e,t),o.inside||a.covering))continue;if(a.route.length&&a.pose>1){a.walk=0;continue}for(const g of r)if(N(a,g)<1.72){let x=Math.atan2(a.x-g.x,a.z-g.z),M=$(a.x+Math.sin(x)*.24,a.z+Math.cos(x)*.24);Vt(M,e,.22)&&Object.assign(a,M)}for(;a.route.length&&N(a,a.route[0])<(a.route.length>1?.34:.13);)a.route.shift();const l=a.route[0];if(l&&a.detour!==l&&r.some(g=>g.walk<.1&&N(g,l)<1.76)){const g=r.filter(M=>M.walk<.1).map(M=>({x:M.x,z:M.z,kind:"hull",hp:1,w:2.96,d:2.96})),p=a.route.at(-1),x=ks(a,p,[...e,...g]);x.length&&N(x.at(-1),p)<.01&&(a.route=x),a.detour=a.route[0]}const c=a.route[0];if(a.walk=0,!c)continue;const f=N(a,c);let h=(c.x-a.x)/f,u=(c.z-a.z)/f;for(let g of s)if(g!==a){let p=N(a,g);p<.82&&p>.001&&(h+=(a.x-g.x)*(.82-p)*1.7/p,u+=(a.z-g.z)*(.82-p)*1.7/p)}const d=(h*(c.x-a.x)+u*(c.z-a.z))/f;d<.48&&(h+=(.48-d)*(c.x-a.x)/f+(c.z-a.z)*.35/f,u+=(.48-d)*(c.z-a.z)/f-(c.x-a.x)*.35/f);let m=(2.85+.14*Math.cos(a.phase))*(1-.72*o.stress)*(1-.21*a.fatigue)*(o.bounding?1.19:o.stance?.78:1),_=$(a.x+h*m*t,a.z+u*m*t);if((!Vt(_,e,.24)||N(_,c)>=f)&&(_=$(a.x+(c.x-a.x)/f*Math.min(m*t,f),a.z+(c.z-a.z)/f*Math.min(m*t,f))),!Vt(_,e,.21)){a.route=ks(a,a.route.at(-1)??o.goal,e);continue}a.walk=N(a,_)/t,a.phase+=a.walk*t*4.1,a.angle=Math.atan2(h,u),Object.assign(a,_)}return i}function Qo(n,e){const t=n.player?-1:1;return e==="infantry"?$(-t,15*t):$(4*t,14*t)}function Gp(n){const e=n.squads[n.player*2],t=n.squads[4+n.player],i=n.player?-1:1;e.men.forEach(r=>{r.z+=3*i}),e.men[0].hp=0,e.strength=4,e.goal=ue(e),t.men[0].hp=60,t.vehicle.engine=!0,n.recoveryCourse={step:0,infantry:e.id,armor:t.id,replacements:n.supply.teams[n.player].replaced,repairStarted:!1},n.tutorial=0,n.level=0}function uo(n,e,t){return Qt(n.supply,n.player,n.player)&&e.carrier==null&&e.house==null&&!K(e).some(i=>i.route.length)&&Math.abs(e.vehicle?.speed??0)<.05&&N(ue(e),Qo(n,t))<(t==="infantry"?1.8:.8)}function Wp(n){const e=n.recoveryCourse;if(!e||!n.supply||e.step===9)return;const t=n.squads[e.infantry],i=n.squads[e.armor],r=i.vehicle;if(!(!t.men.some(s=>s.hp>0)||!K(i).length)&&(r.repair&&(e.repairStarted=!0),e.step===1&&N(t.goal,Qo(n,"infantry"))<1&&(e.step=2),e.step===2&&(uo(n,t,"infantry")?e.step=3:K(t).some(s=>s.route.length)||(e.step=1)),e.step===3&&(uo(n,t,"infantry")?K(t).length===t.men.length&&n.supply.teams[n.player].replaced>e.replacements&&(e.step=4):e.step=1),e.step===5&&N(i.goal,Qo(n,"armor"))<1&&(e.step=6),e.step===6&&(uo(n,i,"armor")?e.step=7:!i.men[0].route.length&&Math.abs(r.speed)<.05&&(e.step=5)),e.step===7||e.step===8)){if(!uo(n,i,"armor")){e.step=5;return}if(e.repairStarted&&i.men[0].hp>=100&&!r.engine&&!r.tracks&&!r.gun){e.step=9,n.tutorial=2;return}e.step=r.repair?8:7}}function Xp(n){return n.breakthrough?5:n.tutorial>=0?4:n.annihilation?3:n.supply?2:n.mechanized?0:1}function qp(n){return n.recoveryCourse?"recovery":n.transportCourse?"transport":n.supplyCourse?"supply":n.armorCourse?"armor":"infantry"}function Bf(n,e,t,i,r){const s=i===4,o=new Gc(n,e,t,Math.random,i!==1&&(!s||r!=="infantry"),i===2||s&&(r==="supply"||r==="recovery"),i===5);return o.annihilation=i===3,o.tutorial=s?0:-1,s&&(o.level=0,r==="armor"&&_p(o),r==="supply"&&Sp(o),r==="transport"&&mp(o),r==="recovery"&&Gp(o)),o}const kf="rubezh.preferences.v1",Hf=()=>localStorage;function Yp(n=Hf){const e={quality:4,muted:!1};try{const t=JSON.parse(n().getItem(kf)??"null");t&&typeof t=="object"&&!Array.isArray(t)&&(Number.isInteger(t.quality)&&t.quality>=0&&t.quality<=4&&(e.quality=t.quality),typeof t.muted=="boolean"&&(e.muted=t.muted))}catch{}return e}function ku(n,e=Hf){try{e().setItem(kf,JSON.stringify({quality:n.quality,muted:n.muted}))}catch{}}function $p(){const n=document.createElement("dialog");n.id="controlsGuide",n.setAttribute("aria-labelledby","guideTitle");const e=[["Камера и выбор","Касание карточки или бойца выбирает отряд. Повторное касание карточки переносит камеру. Ведите пальцем по земле, чтобы двигать камеру. Два пальца меняют масштаб и поворачивают карту."],["Движение и укрытия","Коснитесь земли для движения, стены для занятия укрытия, видимого врага для атаки. Удерживайте землю для предпросмотра позиций пехоты. Зелёный квадрат означает тяжёлое укрытие, жёлтый круг — лёгкое, белое кольцо — открытую позицию. Отпустите палец для приказа или добавьте второе касание для отмены."],["Группы отрядов","«Группа» включает добавление отрядов в выделение. Выберите состав и коснитесь номера от 1 до 3 для сохранения. В обычном режиме номер выбирает группу, повторное касание переносит камеру. Ctrl + 1–3 сохраняет состав, цифра выбирает группу."],["Бронетехника","«Корпус» задаёт направление лобовой брони. «По цели» открывает прицел с дальностью и препятствиями. Ведите его пальцем и отпустите для выстрела. «Назад» включает задний ход для следующего приказа. В состоянии «Уступает» машина пропускает союзника и продолжает исходный маршрут. Тема «Танк» в «Обучении» позволяет отработать команды по шагам. Для БТР «Посадка» отправляет отряд к машине, «Отмена» прерывает посадку, «Высадить» работает после остановки. Для практики выберите «Обучение → БТР»."],["Отмена и отход","«Стоп» закрывает прицел или отменяет выбор направления. В обычном режиме он останавливает выбранные отряды с учётом торможения техники. «Отход» отправляет их к своему берегу. Машину в разъезде можно остановить или перенаправить новым приказом."],["Снабжение и подкрепления","Штаб показывает ресурсы, доход, лимит армии и очередь производства. Заказ списывает ресурсы сразу, отряд появляется на базе после отсчёта. Связанные со своим складом переправы дают доход и снимают очки при перевесе по флагам. В сером отрезанном секторе нельзя пополняться. Выберите «Обучение → Снабжение», чтобы освоить заказ и захват моста. Тема «Восстановление» учит пополнению отрядов и ремонту техники у связанного склада."],["Разведка и сохранения","Знак «?» отмечает последнюю известную позицию врага до 9 игровых секунд. Он не отслеживает скрытое перемещение. Пауза открывает сохранения. Для знакомства с пехотой выберите «Обучение» перед новым боем."]];n.innerHTML='<header><h2 id="guideTitle">Управление</h2><form method="dialog"><button autofocus>Закрыть</button></form></header><dl>'+e.map(([t,i])=>"<dt>"+t+"</dt><dd>"+i+"</dd>").join("")+"</dl>",n.addEventListener("close",()=>n.remove(),{once:!0}),document.body.append(n),n.showModal()}const Hu=new WeakMap;function jp(n,e){const t=Hu.get(n),i=n.clientWidth,r=e.length!==t?.ids.length||e.some((u,d)=>u!==t?.ids[d]),s=r?(t?e.find(u=>!t.ids.includes(u)):void 0)??e[0]:t?Number(t.target.id.slice(1)):e[0],o=n.querySelector("#s"+s);if(!o)return;const a=document.activeElement,l=a instanceof HTMLElement&&n.contains(a),c=l&&!e.includes(Number(a.id.slice(1)));if(!r&&t?.width===i&&t.target===o&&!c)return;(r||c)&&l&&o.focus({preventScroll:!0}),Hu.set(n,{ids:[...e],width:i,target:o});const f=o.getBoundingClientRect(),h=n.getBoundingClientRect();f.left<h.left?n.scrollLeft+=f.left-h.left:f.right>h.right&&(n.scrollLeft+=f.right-h.right)}function Vf(n,e,t,i){const r=t.length?t.reduce((s,o)=>N(s,n)<=N(o,n)?s:o):$(n.x,n.z+(e?5:-5));return Hs(n,r,i)}function va(n,e){const t=[];for(const i of e)if(!(i.team!==n[0]?.team||n.includes(i)||i.inside||i.carrier!=null))if(i.vehicle){const r=i.men[0],s=r.hp>0?r.route.at(-1)??r:r,o=Math.max(2,Lt(i.vehicle.kind)+.5);t.push({...$(s.x,s.z),clearance:o}),s!==r&&t.push({...$(r.x,r.z),clearance:o})}else for(const r of K(i)){const s=r.route.at(-1)??r;t.push({...$(s.x,s.z),clearance:s===r?.82:.95})}return t}function Gf(n,e,t,i,r=[]){const s=Array.isArray(n)?n:[n];if(!Xc(s)||Math.max(Math.abs(e.x),Math.abs(e.z))>35||t.some(a=>a.hp>0&&a.kind==="house"&&Ei(e,a)))return;const o=va(s,r);return s.flatMap((a,l)=>Of(a,Wf(a,e,l,t),t,o).map(({dest:c})=>({squad:a.id,dest:c,quality:Vf(c,a.team,i,t)})))}function Xc(n){return n.length>0&&n.every(e=>!e.vehicle&&e.house==null&&e.carrier==null&&e.boarding==null&&K(e).length>0)}function Wf(n,e,t,i){if(t===0||i.some(l=>l.kind==="wall"&&l.hp>0&&N(l,e)<3.8))return e;const r=ue(n).z-e.z,s=Math.abs(r)>1?Math.sign(r):n.team?-1:1,o=Math.abs(e.z)<3?3:2,a=e.z+s*o*t;return Math.abs(a)<=35?$(e.x,a):$(e.x,e.z-s*o*t)}function Vu(n,e,t,i=[]){const r=va(n,i);n.forEach((s,o)=>At(s,Wf(s,e,o,t),t,s.byRush,r))}function Kp(n,e,t,i=[]){const r=va(n,i),s=n.filter(h=>!h.vehicle),o=n.filter(h=>h.vehicle),a=[...s,...o],l=a.length?ue(a[0]).z-e.z:0,c=Math.abs(l)>1?Math.sign(l):n[0]?.team?-1:1;let f=0;for(const[h,u]of a.entries()){if(!K(u).length)continue;const d=u.vehicle?(s.length?(s.length-1)*3+5:0)+(h-s.length)*4.5:h*3,m=e.z+c*d,_=$(e.x,Math.abs(m)<=35?m:e.z-c*d);if(!u.vehicle){At(u,_,t,u.byRush,r);continue}const g=Lt(u.vehicle.kind),p=_a(t,u.vehicle.kind),x=Math.max(2,g+.5),M=r.map(w=>({...w,clearance:(w.clearance??.95)+g})),v=Jr(_,p,M,g,ue(u));if(Vt(v,p,g)&&!Nc(v,M))At(u,v,t),r.push({...v,clearance:x});else{f++;const w=u.men[0];r.push({...$(w.x,w.z),clearance:x});const A=w.route.at(-1);A&&r.push({...A,clearance:x})}}return f}const Xf=9;function ea(n=[]){return new Map(n.map(e=>[e.id,{...e}]))}function Zp(n,e,t,i,r){const s=new Set;for(const a of e){if(!a.men.length)continue;s.add(a.id);const l=ue(a),c=a.men.reduce((f,h)=>N(f,l)<=N(h,l)?f:h);n.set(a.id,{id:a.id,x:c.x,z:c.z,time:r,vehicle:!!a.vehicle,port:c.port&&{index:c.port.index,sign:c.port.sign}})}const o=[];for(const[a,l]of n)s.has(a)||(r<l.time||r-l.time>=Xf||vi(l,t,i)?n.delete(a):o.push(l));return o}const Ui=document.createElementNS("http://www.w3.org/2000/svg","svg");Ui.id="sight";Ui.innerHTML='<path class="reach"/><path class="minimum"/><path class="front"/><path class="bearing"/><path class="ray"/><path class="blocked"/><path class="reticle"/>';const ds=(n,e,t)=>$(n.x+e*Math.sin(t),n.z+e*Math.cos(t)),Un=n=>n.x.toFixed(1)+" "+n.z.toFixed(1);function qi(n,e){const t=Ui.children[n];t.getAttribute("d")!==e&&t.setAttribute("d",e)}function Jp(n,e,t,i,r){if(!n?.vehicle){Ui.style.display="none";return}Ui.parentNode||document.getElementById("hud").prepend(Ui),Ui.style.display="block";const s=n.men[0],o=n.vehicle,a=Yt(n.team,o.kind).range,l=g=>r(g,.22),c=l(s),f=(g,p=0,x=Math.PI,M=96)=>{let v="",w=!1;for(let A=0;A<=M;A++){const T=ds(s,g,p+x*(2*A/M-1)),R=l(T);if(!Number.isFinite(R.x+R.z)||Math.abs(R.z)>innerHeight*4||Math.abs(R.x)>innerWidth*4||Math.max(Math.abs(T.x),Math.abs(T.z))>35){w=!1;continue}v+=(w?"L":"M")+Un(R),w=!0}return v};qi(0,e?f(a):""),qi(1,e?f(3,0,Math.PI,36):"");const h=ds(s,4,s.angle);qi(2,f(3.35,s.angle,Math.acos(.64),24)+"M"+Un(l(ds(s,3.35,s.angle-.18)))+"L"+Un(l(h))+"L"+Un(l(ds(s,3.35,s.angle+.18)))),qi(3,e?"M"+Un(c)+"L"+Un(l(ds(s,6,o.turret))):"");const u=t&&e?Uf(n,t,i):void 0,d=!!t&&(e?!u?.valid:N(s,t)<.75);Ui.dataset.state=d?"invalid":u?.blocked?"blocked":"clear";const m=t&&l(u?.hit??t);return qi(4,m?"M"+Un(c)+"L"+Un(m):""),qi(5,u?.blocked&&m&&t?"M"+Un(m)+"L"+Un(l(t)):""),qi(6,m?"M"+Un(m)+"m-11 0a11 11 0 1 0 22 0a11 11 0 1 0 -22 0m-6 0h10m14 0h10m-17 -17v10m0 14v10":""),t?e?u?(d?u.distance<3?"Слишком близко":"Вне дальности":u.blocked?"Преграда":"До цели")+" · "+u.distance.toFixed(1)+" м":"За границей карты":d?"Слишком близко":"Отпустите для разворота":void 0}function Cl(n){return Array.from({length:3},(e,t)=>Array.isArray(n?.[t])?[...n[t]]:[])}function qf(n,e){const t=new Set;for(const i of e){if(!Number.isSafeInteger(i))continue;const r=n.squads[i];if(!r||r.team!==n.player||!r.men.some(o=>o.hp>0))continue;const s=n.squads[r.carrier??i];s?.team===n.player&&K(s).length&&t.add(s.id)}return[...t]}function Qp(n){if(n.winner<0)return"";const e=n.supply?.teams[1-n.player].opening,t=e==="flank"?"Обход через брод":e==="screen"?"Прикрытие у стены":"Бросок к мосту",i=(o,a)=>"<tr><th>"+o+"</th>"+a.map(l=>"<td>"+l+"</td>").join("")+"</tr>",r=[0,1].map(o=>(n.supply?.teams[o].replaced??0)+n.squads.filter(a=>a.team===o&&!a.vehicle).reduce((a,l)=>a+l.men.filter(c=>c.hp<=0).length,0)),s=[0,1].map(o=>n.squads.filter(a=>a.team===o&&!a.vehicle).reduce((a,l)=>a+l.men.filter(c=>c.hp>0).length,0));return'<section id="debrief"><table><thead><tr><th>Итоги боя</th><td>США</td><td>ГЕР</td></tr></thead><tbody>'+(n.annihilation?"":i("Очки",n.score.map(Math.ceil)))+(n.supply?i("Захваты",n.supply.teams.map(o=>o.captured)):"")+i("Потери пехоты",r)+i("Бойцов осталось",s)+(n.squads.some(o=>o.vehicle)?i("Потери техники",[0,1].map(o=>n.squads.filter(a=>a.team===o&&a.vehicle&&a.men[0].hp<=0).length)):"")+"</tbody></table>"+(e?"<small>Первый приказ ИИ · "+t+"</small>":"")+"</section>"}function em(n,e,t,i){return Math.min(Math.min(i,1.6)*[.58,.85,1,1.25][n],Math.sqrt([38e4,85e4,16e5,26e5][n]/(e*t)))}class tm{level=1;samples=[];elapsed=0;headroom=0;reset(){this.samples.length=0,this.elapsed=this.headroom=0}sample(e){if(e<=0||e>500||(this.samples.push(e),this.elapsed+=e,this.elapsed<2200||this.samples.length<12))return!1;const t=this.samples.sort((s,o)=>s-o),i=t[Math.ceil(t.length*.9)-1],r=this.elapsed/t.length;return this.elapsed=this.samples.length=0,this.headroom=r<18&&i<22?this.headroom+1:0,this.level>0&&(r>36||i>54)?(this.level--,this.reset(),!0):this.level<3&&this.headroom>=4?(this.level++,this.reset(),!0):!1}}const Gu=new WeakMap;function kn(n,e){Gu.get(n)!==e&&(Gu.set(n,e),n.innerHTML=e)}const qc="180",nm=0,Wu=1,im=2,rm=0,xa=1,sm=2,di=3,Vi=0,dn=1,ei=2,Bi=0,$r=1,Xu=2,qu=3,Yu=4,om=5,rr=100,am=101,lm=102,cm=103,um=104,hm=200,fm=201,dm=202,pm=203,Pl=204,Dl=205,mm=206,gm=207,_m=208,vm=209,xm=210,Mm=211,ym=212,Sm=213,Em=214,Il=0,Ll=1,Ul=2,ts=3,Nl=4,Fl=5,zl=6,Ol=7,Yc=0,bm=1,Tm=2,ki=0,wm=1,Am=2,Rm=3,Cm=4,Pm=5,Dm=6,Im=7,Yf=300,ns=301,is=302,Bl=303,kl=304,Ma=306,Hl=1e3,gr=1001,Vl=1002,yn=1003,Lm=1004,ho=1005,Wn=1006,za=1007,_r=1008,ri=1009,$f=1010,jf=1011,Vs=1012,$c=1013,yr=1014,ti=1015,eo=1016,jc=1017,Kc=1018,Gs=1020,Kf=35902,Zf=35899,Jf=1021,Qf=1022,Xn=1023,Ws=1026,Xs=1027,ya=1028,Zc=1029,ed=1030,Jc=1031,Qc=1033,zo=33776,Oo=33777,Bo=33778,ko=33779,Gl=35840,Wl=35841,Xl=35842,ql=35843,Yl=36196,$l=37492,jl=37496,Kl=37808,Zl=37809,Jl=37810,Ql=37811,ec=37812,tc=37813,nc=37814,ic=37815,rc=37816,sc=37817,oc=37818,ac=37819,lc=37820,cc=37821,uc=36492,hc=36494,fc=36495,dc=36283,pc=36284,mc=36285,gc=36286,Um=3200,Nm=3201,eu=0,Fm=1,Ni="",hn="srgb",rs="srgb-linear",ta="linear",pt="srgb",Tr=7680,$u=519,zm=512,Om=513,Bm=514,td=515,km=516,Hm=517,Vm=518,Gm=519,ju=35044,Wm=35048,Ku="300 es",ni=2e3,na=2001;class as{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const Zt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Zu=1234567;const Ns=Math.PI/180,qs=180/Math.PI;function ls(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Zt[n&255]+Zt[n>>8&255]+Zt[n>>16&255]+Zt[n>>24&255]+"-"+Zt[e&255]+Zt[e>>8&255]+"-"+Zt[e>>16&15|64]+Zt[e>>24&255]+"-"+Zt[t&63|128]+Zt[t>>8&255]+"-"+Zt[t>>16&255]+Zt[t>>24&255]+Zt[i&255]+Zt[i>>8&255]+Zt[i>>16&255]+Zt[i>>24&255]).toLowerCase()}function Je(n,e,t){return Math.max(e,Math.min(t,n))}function tu(n,e){return(n%e+e)%e}function Xm(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function qm(n,e,t){return n!==e?(t-n)/(e-n):0}function Fs(n,e,t){return(1-t)*n+t*e}function Ym(n,e,t,i){return Fs(n,e,1-Math.exp(-t*i))}function $m(n,e=1){return e-Math.abs(tu(n,e*2)-e)}function jm(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Km(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Zm(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Jm(n,e){return n+Math.random()*(e-n)}function Qm(n){return n*(.5-Math.random())}function e0(n){n!==void 0&&(Zu=n);let e=Zu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function t0(n){return n*Ns}function n0(n){return n*qs}function i0(n){return(n&n-1)===0&&n!==0}function r0(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function s0(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function o0(n,e,t,i,r){const s=Math.cos,o=Math.sin,a=s(t/2),l=o(t/2),c=s((e+i)/2),f=o((e+i)/2),h=s((e-i)/2),u=o((e-i)/2),d=s((i-e)/2),m=o((i-e)/2);switch(r){case"XYX":n.set(a*f,l*h,l*u,a*c);break;case"YZY":n.set(l*u,a*f,l*h,a*c);break;case"ZXZ":n.set(l*h,l*u,a*f,a*c);break;case"XZX":n.set(a*f,l*m,l*d,a*c);break;case"YXY":n.set(l*d,a*f,l*m,a*c);break;case"ZYZ":n.set(l*m,l*d,a*f,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Hr(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function rn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const a0={DEG2RAD:Ns,RAD2DEG:qs,generateUUID:ls,clamp:Je,euclideanModulo:tu,mapLinear:Xm,inverseLerp:qm,lerp:Fs,damp:Ym,pingpong:$m,smoothstep:jm,smootherstep:Km,randInt:Zm,randFloat:Jm,randFloatSpread:Qm,seededRandom:e0,degToRad:t0,radToDeg:n0,isPowerOfTwo:i0,ceilPowerOfTwo:r0,floorPowerOfTwo:s0,setQuaternionFromProperEuler:o0,normalize:rn,denormalize:Hr};class Ke{constructor(e=0,t=0){Ke.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Je(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class to{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let l=i[r+0],c=i[r+1],f=i[r+2],h=i[r+3];const u=s[o+0],d=s[o+1],m=s[o+2],_=s[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=f,e[t+3]=h;return}if(a===1){e[t+0]=u,e[t+1]=d,e[t+2]=m,e[t+3]=_;return}if(h!==_||l!==u||c!==d||f!==m){let g=1-a;const p=l*u+c*d+f*m+h*_,x=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){const w=Math.sqrt(M),A=Math.atan2(w,p*x);g=Math.sin(g*A)/w,a=Math.sin(a*A)/w}const v=a*x;if(l=l*g+u*v,c=c*g+d*v,f=f*g+m*v,h=h*g+_*v,g===1-a){const w=1/Math.sqrt(l*l+c*c+f*f+h*h);l*=w,c*=w,f*=w,h*=w}}e[t]=l,e[t+1]=c,e[t+2]=f,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,r,s,o){const a=i[r],l=i[r+1],c=i[r+2],f=i[r+3],h=s[o],u=s[o+1],d=s[o+2],m=s[o+3];return e[t]=a*m+f*h+l*d-c*u,e[t+1]=l*m+f*u+c*h-a*d,e[t+2]=c*m+f*d+a*u-l*h,e[t+3]=f*m-a*h-l*u-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),f=a(r/2),h=a(s/2),u=l(i/2),d=l(r/2),m=l(s/2);switch(o){case"XYZ":this._x=u*f*h+c*d*m,this._y=c*d*h-u*f*m,this._z=c*f*m+u*d*h,this._w=c*f*h-u*d*m;break;case"YXZ":this._x=u*f*h+c*d*m,this._y=c*d*h-u*f*m,this._z=c*f*m-u*d*h,this._w=c*f*h+u*d*m;break;case"ZXY":this._x=u*f*h-c*d*m,this._y=c*d*h+u*f*m,this._z=c*f*m+u*d*h,this._w=c*f*h-u*d*m;break;case"ZYX":this._x=u*f*h-c*d*m,this._y=c*d*h+u*f*m,this._z=c*f*m-u*d*h,this._w=c*f*h+u*d*m;break;case"YZX":this._x=u*f*h+c*d*m,this._y=c*d*h+u*f*m,this._z=c*f*m-u*d*h,this._w=c*f*h-u*d*m;break;case"XZY":this._x=u*f*h-c*d*m,this._y=c*d*h-u*f*m,this._z=c*f*m+u*d*h,this._w=c*f*h+u*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],f=t[6],h=t[10],u=i+a+h;if(u>0){const d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(f-l)*d,this._y=(s-c)*d,this._z=(o-r)*d}else if(i>a&&i>h){const d=2*Math.sqrt(1+i-a-h);this._w=(f-l)/d,this._x=.25*d,this._y=(r+o)/d,this._z=(s+c)/d}else if(a>h){const d=2*Math.sqrt(1+a-i-h);this._w=(s-c)/d,this._x=(r+o)/d,this._y=.25*d,this._z=(l+f)/d}else{const d=2*Math.sqrt(1+h-i-a);this._w=(o-r)/d,this._x=(s+c)/d,this._y=(l+f)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Je(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,f=t._w;return this._x=i*f+o*a+r*c-s*l,this._y=r*f+o*l+s*a-i*c,this._z=s*f+o*c+i*l-r*a,this._w=o*f-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,r=this._y,s=this._z,o=this._w;let a=o*e._w+i*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;const l=1-a*a;if(l<=Number.EPSILON){const d=1-t;return this._w=d*o+t*this._w,this._x=d*i+t*this._x,this._y=d*r+t*this._y,this._z=d*s+t*this._z,this.normalize(),this}const c=Math.sqrt(l),f=Math.atan2(c,a),h=Math.sin((1-t)*f)/c,u=Math.sin(t*f)/c;return this._w=o*h+this._w*u,this._x=i*h+this._x*u,this._y=r*h+this._y*u,this._z=s*h+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class F{constructor(e=0,t=0,i=0){F.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ju.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ju.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*i),f=2*(a*t-s*r),h=2*(s*i-o*t);return this.x=t+l*c+o*h-a*f,this.y=i+l*f+a*c-s*h,this.z=r+l*h+s*f-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this.z=Je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this.z=Je(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Oa.copy(this).projectOnVector(e),this.sub(Oa)}reflect(e){return this.sub(Oa.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Je(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Oa=new F,Ju=new to;class Xe{constructor(e,t,i,r,s,o,a,l,c){Xe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c)}set(e,t,i,r,s,o,a,l,c){const f=this.elements;return f[0]=e,f[1]=r,f[2]=a,f[3]=t,f[4]=s,f[5]=l,f[6]=i,f[7]=o,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],f=i[4],h=i[7],u=i[2],d=i[5],m=i[8],_=r[0],g=r[3],p=r[6],x=r[1],M=r[4],v=r[7],w=r[2],A=r[5],T=r[8];return s[0]=o*_+a*x+l*w,s[3]=o*g+a*M+l*A,s[6]=o*p+a*v+l*T,s[1]=c*_+f*x+h*w,s[4]=c*g+f*M+h*A,s[7]=c*p+f*v+h*T,s[2]=u*_+d*x+m*w,s[5]=u*g+d*M+m*A,s[8]=u*p+d*v+m*T,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],f=e[8];return t*o*f-t*a*c-i*s*f+i*a*l+r*s*c-r*o*l}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],f=e[8],h=f*o-a*c,u=a*l-f*s,d=c*s-o*l,m=t*h+i*u+r*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/m;return e[0]=h*_,e[1]=(r*c-f*i)*_,e[2]=(a*i-r*o)*_,e[3]=u*_,e[4]=(f*t-r*l)*_,e[5]=(r*s-a*t)*_,e[6]=d*_,e[7]=(i*l-c*t)*_,e[8]=(o*t-i*s)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Ba.makeScale(e,t)),this}rotate(e){return this.premultiply(Ba.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ba.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Ba=new Xe;function nd(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function ia(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function l0(){const n=ia("canvas");return n.style.display="block",n}const Qu={};function Ys(n){n in Qu||(Qu[n]=!0,console.warn(n))}function c0(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}const eh=new Xe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),th=new Xe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function u0(){const n={enabled:!0,workingColorSpace:rs,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===pt&&(r.r=xi(r.r),r.g=xi(r.g),r.b=xi(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===pt&&(r.r=jr(r.r),r.g=jr(r.g),r.b=jr(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Ni?ta:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Ys("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Ys("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[rs]:{primaries:e,whitePoint:i,transfer:ta,toXYZ:eh,fromXYZ:th,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:hn},outputColorSpaceConfig:{drawingBufferColorSpace:hn}},[hn]:{primaries:e,whitePoint:i,transfer:pt,toXYZ:eh,fromXYZ:th,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:hn}}}),n}const st=u0();function xi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function jr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let wr;class h0{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{wr===void 0&&(wr=ia("canvas")),wr.width=e.width,wr.height=e.height;const r=wr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=wr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=ia("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=xi(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(xi(t[i]/255)*255):t[i]=xi(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let f0=0;class nu{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:f0++}),this.uuid=ls(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(ka(r[o].image)):s.push(ka(r[o]))}else s=ka(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function ka(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?h0.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let d0=0;const Ha=new F;class tn extends as{constructor(e=tn.DEFAULT_IMAGE,t=tn.DEFAULT_MAPPING,i=gr,r=gr,s=Wn,o=_r,a=Xn,l=ri,c=tn.DEFAULT_ANISOTROPY,f=Ni){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:d0++}),this.uuid=ls(),this.name="",this.source=new nu(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ke(0,0),this.repeat=new Ke(1,1),this.center=new Ke(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Ha).x}get height(){return this.source.getSize(Ha).y}get depth(){return this.source.getSize(Ha).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Yf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Hl:e.x=e.x-Math.floor(e.x);break;case gr:e.x=e.x<0?0:1;break;case Vl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Hl:e.y=e.y-Math.floor(e.y);break;case gr:e.y=e.y<0?0:1;break;case Vl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}tn.DEFAULT_IMAGE=null;tn.DEFAULT_MAPPING=Yf;tn.DEFAULT_ANISOTROPY=1;class Dt{constructor(e=0,t=0,i=0,r=1){Dt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const l=e.elements,c=l[0],f=l[4],h=l[8],u=l[1],d=l[5],m=l[9],_=l[2],g=l[6],p=l[10];if(Math.abs(f-u)<.01&&Math.abs(h-_)<.01&&Math.abs(m-g)<.01){if(Math.abs(f+u)<.1&&Math.abs(h+_)<.1&&Math.abs(m+g)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const M=(c+1)/2,v=(d+1)/2,w=(p+1)/2,A=(f+u)/4,T=(h+_)/4,R=(m+g)/4;return M>v&&M>w?M<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(M),r=A/i,s=T/i):v>w?v<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(v),i=A/r,s=R/r):w<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(w),i=T/s,r=R/s),this.set(i,r,s,t),this}let x=Math.sqrt((g-m)*(g-m)+(h-_)*(h-_)+(u-f)*(u-f));return Math.abs(x)<.001&&(x=1),this.x=(g-m)/x,this.y=(h-_)/x,this.z=(u-f)/x,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this.z=Je(this.z,e.z,t.z),this.w=Je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this.z=Je(this.z,e,t),this.w=Je(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class p0 extends as{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Wn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Dt(0,0,e,t),this.scissorTest=!1,this.viewport=new Dt(0,0,e,t);const r={width:e,height:t,depth:i.depth},s=new tn(r);this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){const t={minFilter:Wn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new nu(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class yi extends p0{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class id extends tn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=yn,this.minFilter=yn,this.wrapR=gr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class m0 extends tn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=yn,this.minFilter=yn,this.wrapR=gr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Dn{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Nn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Nn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Nn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Nn):Nn.fromBufferAttribute(s,o),Nn.applyMatrix4(e.matrixWorld),this.expandByPoint(Nn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),fo.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),fo.copy(i.boundingBox)),fo.applyMatrix4(e.matrixWorld),this.union(fo)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Nn),Nn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ps),po.subVectors(this.max,ps),Ar.subVectors(e.a,ps),Rr.subVectors(e.b,ps),Cr.subVectors(e.c,ps),bi.subVectors(Rr,Ar),Ti.subVectors(Cr,Rr),Yi.subVectors(Ar,Cr);let t=[0,-bi.z,bi.y,0,-Ti.z,Ti.y,0,-Yi.z,Yi.y,bi.z,0,-bi.x,Ti.z,0,-Ti.x,Yi.z,0,-Yi.x,-bi.y,bi.x,0,-Ti.y,Ti.x,0,-Yi.y,Yi.x,0];return!Va(t,Ar,Rr,Cr,po)||(t=[1,0,0,0,1,0,0,0,1],!Va(t,Ar,Rr,Cr,po))?!1:(mo.crossVectors(bi,Ti),t=[mo.x,mo.y,mo.z],Va(t,Ar,Rr,Cr,po))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Nn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Nn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(li),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const li=[new F,new F,new F,new F,new F,new F,new F,new F],Nn=new F,fo=new Dn,Ar=new F,Rr=new F,Cr=new F,bi=new F,Ti=new F,Yi=new F,ps=new F,po=new F,mo=new F,$i=new F;function Va(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){$i.fromArray(n,s);const a=r.x*Math.abs($i.x)+r.y*Math.abs($i.y)+r.z*Math.abs($i.z),l=e.dot($i),c=t.dot($i),f=i.dot($i);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>a)return!1}return!0}const g0=new Dn,ms=new F,Ga=new F;class Er{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):g0.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ms.subVectors(e,this.center);const t=ms.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(ms,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ga.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ms.copy(e.center).add(Ga)),this.expandByPoint(ms.copy(e.center).sub(Ga))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const ci=new F,Wa=new F,go=new F,wi=new F,Xa=new F,_o=new F,qa=new F;class iu{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ci)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=ci.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ci.copy(this.origin).addScaledVector(this.direction,t),ci.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Wa.copy(e).add(t).multiplyScalar(.5),go.copy(t).sub(e).normalize(),wi.copy(this.origin).sub(Wa);const s=e.distanceTo(t)*.5,o=-this.direction.dot(go),a=wi.dot(this.direction),l=-wi.dot(go),c=wi.lengthSq(),f=Math.abs(1-o*o);let h,u,d,m;if(f>0)if(h=o*l-a,u=o*a-l,m=s*f,h>=0)if(u>=-m)if(u<=m){const _=1/f;h*=_,u*=_,d=h*(h+o*u+2*a)+u*(o*h+u+2*l)+c}else u=s,h=Math.max(0,-(o*u+a)),d=-h*h+u*(u+2*l)+c;else u=-s,h=Math.max(0,-(o*u+a)),d=-h*h+u*(u+2*l)+c;else u<=-m?(h=Math.max(0,-(-o*s+a)),u=h>0?-s:Math.min(Math.max(-s,-l),s),d=-h*h+u*(u+2*l)+c):u<=m?(h=0,u=Math.min(Math.max(-s,-l),s),d=u*(u+2*l)+c):(h=Math.max(0,-(o*s+a)),u=h>0?s:Math.min(Math.max(-s,-l),s),d=-h*h+u*(u+2*l)+c);else u=o>0?-s:s,h=Math.max(0,-(o*u+a)),d=-h*h+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(Wa).addScaledVector(go,u),d}intersectSphere(e,t){ci.subVectors(e.center,this.origin);const i=ci.dot(this.direction),r=ci.dot(ci)-i*i,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,l;const c=1/this.direction.x,f=1/this.direction.y,h=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,r=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,r=(e.min.x-u.x)*c),f>=0?(s=(e.min.y-u.y)*f,o=(e.max.y-u.y)*f):(s=(e.max.y-u.y)*f,o=(e.min.y-u.y)*f),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),h>=0?(a=(e.min.z-u.z)*h,l=(e.max.z-u.z)*h):(a=(e.max.z-u.z)*h,l=(e.min.z-u.z)*h),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,ci)!==null}intersectTriangle(e,t,i,r,s){Xa.subVectors(t,e),_o.subVectors(i,e),qa.crossVectors(Xa,_o);let o=this.direction.dot(qa),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;wi.subVectors(this.origin,e);const l=a*this.direction.dot(_o.crossVectors(wi,_o));if(l<0)return null;const c=a*this.direction.dot(Xa.cross(wi));if(c<0||l+c>o)return null;const f=-a*wi.dot(qa);return f<0?null:this.at(f/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ft{constructor(e,t,i,r,s,o,a,l,c,f,h,u,d,m,_,g){ft.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c,f,h,u,d,m,_,g)}set(e,t,i,r,s,o,a,l,c,f,h,u,d,m,_,g){const p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=r,p[1]=s,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=f,p[10]=h,p[14]=u,p[3]=d,p[7]=m,p[11]=_,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ft().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,r=1/Pr.setFromMatrixColumn(e,0).length(),s=1/Pr.setFromMatrixColumn(e,1).length(),o=1/Pr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),f=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){const u=o*f,d=o*h,m=a*f,_=a*h;t[0]=l*f,t[4]=-l*h,t[8]=c,t[1]=d+m*c,t[5]=u-_*c,t[9]=-a*l,t[2]=_-u*c,t[6]=m+d*c,t[10]=o*l}else if(e.order==="YXZ"){const u=l*f,d=l*h,m=c*f,_=c*h;t[0]=u+_*a,t[4]=m*a-d,t[8]=o*c,t[1]=o*h,t[5]=o*f,t[9]=-a,t[2]=d*a-m,t[6]=_+u*a,t[10]=o*l}else if(e.order==="ZXY"){const u=l*f,d=l*h,m=c*f,_=c*h;t[0]=u-_*a,t[4]=-o*h,t[8]=m+d*a,t[1]=d+m*a,t[5]=o*f,t[9]=_-u*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const u=o*f,d=o*h,m=a*f,_=a*h;t[0]=l*f,t[4]=m*c-d,t[8]=u*c+_,t[1]=l*h,t[5]=_*c+u,t[9]=d*c-m,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const u=o*l,d=o*c,m=a*l,_=a*c;t[0]=l*f,t[4]=_-u*h,t[8]=m*h+d,t[1]=h,t[5]=o*f,t[9]=-a*f,t[2]=-c*f,t[6]=d*h+m,t[10]=u-_*h}else if(e.order==="XZY"){const u=o*l,d=o*c,m=a*l,_=a*c;t[0]=l*f,t[4]=-h,t[8]=c*f,t[1]=u*h+_,t[5]=o*f,t[9]=d*h-m,t[2]=m*h-d,t[6]=a*f,t[10]=_*h+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(_0,e,v0)}lookAt(e,t,i){const r=this.elements;return gn.subVectors(e,t),gn.lengthSq()===0&&(gn.z=1),gn.normalize(),Ai.crossVectors(i,gn),Ai.lengthSq()===0&&(Math.abs(i.z)===1?gn.x+=1e-4:gn.z+=1e-4,gn.normalize(),Ai.crossVectors(i,gn)),Ai.normalize(),vo.crossVectors(gn,Ai),r[0]=Ai.x,r[4]=vo.x,r[8]=gn.x,r[1]=Ai.y,r[5]=vo.y,r[9]=gn.y,r[2]=Ai.z,r[6]=vo.z,r[10]=gn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],f=i[1],h=i[5],u=i[9],d=i[13],m=i[2],_=i[6],g=i[10],p=i[14],x=i[3],M=i[7],v=i[11],w=i[15],A=r[0],T=r[4],R=r[8],y=r[12],S=r[1],D=r[5],L=r[9],k=r[13],V=r[2],W=r[6],Y=r[10],Q=r[14],G=r[3],le=r[7],fe=r[11],Se=r[15];return s[0]=o*A+a*S+l*V+c*G,s[4]=o*T+a*D+l*W+c*le,s[8]=o*R+a*L+l*Y+c*fe,s[12]=o*y+a*k+l*Q+c*Se,s[1]=f*A+h*S+u*V+d*G,s[5]=f*T+h*D+u*W+d*le,s[9]=f*R+h*L+u*Y+d*fe,s[13]=f*y+h*k+u*Q+d*Se,s[2]=m*A+_*S+g*V+p*G,s[6]=m*T+_*D+g*W+p*le,s[10]=m*R+_*L+g*Y+p*fe,s[14]=m*y+_*k+g*Q+p*Se,s[3]=x*A+M*S+v*V+w*G,s[7]=x*T+M*D+v*W+w*le,s[11]=x*R+M*L+v*Y+w*fe,s[15]=x*y+M*k+v*Q+w*Se,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],f=e[2],h=e[6],u=e[10],d=e[14],m=e[3],_=e[7],g=e[11],p=e[15];return m*(+s*l*h-r*c*h-s*a*u+i*c*u+r*a*d-i*l*d)+_*(+t*l*d-t*c*u+s*o*u-r*o*d+r*c*f-s*l*f)+g*(+t*c*h-t*a*d-s*o*h+i*o*d+s*a*f-i*c*f)+p*(-r*a*f-t*l*h+t*a*u+r*o*h-i*o*u+i*l*f)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],f=e[8],h=e[9],u=e[10],d=e[11],m=e[12],_=e[13],g=e[14],p=e[15],x=h*g*c-_*u*c+_*l*d-a*g*d-h*l*p+a*u*p,M=m*u*c-f*g*c-m*l*d+o*g*d+f*l*p-o*u*p,v=f*_*c-m*h*c+m*a*d-o*_*d-f*a*p+o*h*p,w=m*h*l-f*_*l-m*a*u+o*_*u+f*a*g-o*h*g,A=t*x+i*M+r*v+s*w;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/A;return e[0]=x*T,e[1]=(_*u*s-h*g*s-_*r*d+i*g*d+h*r*p-i*u*p)*T,e[2]=(a*g*s-_*l*s+_*r*c-i*g*c-a*r*p+i*l*p)*T,e[3]=(h*l*s-a*u*s-h*r*c+i*u*c+a*r*d-i*l*d)*T,e[4]=M*T,e[5]=(f*g*s-m*u*s+m*r*d-t*g*d-f*r*p+t*u*p)*T,e[6]=(m*l*s-o*g*s-m*r*c+t*g*c+o*r*p-t*l*p)*T,e[7]=(o*u*s-f*l*s+f*r*c-t*u*c-o*r*d+t*l*d)*T,e[8]=v*T,e[9]=(m*h*s-f*_*s-m*i*d+t*_*d+f*i*p-t*h*p)*T,e[10]=(o*_*s-m*a*s+m*i*c-t*_*c-o*i*p+t*a*p)*T,e[11]=(f*a*s-o*h*s-f*i*c+t*h*c+o*i*d-t*a*d)*T,e[12]=w*T,e[13]=(f*_*r-m*h*r+m*i*u-t*_*u-f*i*g+t*h*g)*T,e[14]=(m*a*r-o*_*r-m*i*l+t*_*l+o*i*g-t*a*g)*T,e[15]=(o*h*r-f*a*r+f*i*l-t*h*l-o*i*u+t*a*u)*T,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,l=e.z,c=s*o,f=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,f*a+i,f*l-r*o,0,c*l-r*a,f*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,f=o+o,h=a+a,u=s*c,d=s*f,m=s*h,_=o*f,g=o*h,p=a*h,x=l*c,M=l*f,v=l*h,w=i.x,A=i.y,T=i.z;return r[0]=(1-(_+p))*w,r[1]=(d+v)*w,r[2]=(m-M)*w,r[3]=0,r[4]=(d-v)*A,r[5]=(1-(u+p))*A,r[6]=(g+x)*A,r[7]=0,r[8]=(m+M)*T,r[9]=(g-x)*T,r[10]=(1-(u+_))*T,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;let s=Pr.set(r[0],r[1],r[2]).length();const o=Pr.set(r[4],r[5],r[6]).length(),a=Pr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Fn.copy(this);const c=1/s,f=1/o,h=1/a;return Fn.elements[0]*=c,Fn.elements[1]*=c,Fn.elements[2]*=c,Fn.elements[4]*=f,Fn.elements[5]*=f,Fn.elements[6]*=f,Fn.elements[8]*=h,Fn.elements[9]*=h,Fn.elements[10]*=h,t.setFromRotationMatrix(Fn),i.x=s,i.y=o,i.z=a,this}makePerspective(e,t,i,r,s,o,a=ni,l=!1){const c=this.elements,f=2*s/(t-e),h=2*s/(i-r),u=(t+e)/(t-e),d=(i+r)/(i-r);let m,_;if(l)m=s/(o-s),_=o*s/(o-s);else if(a===ni)m=-(o+s)/(o-s),_=-2*o*s/(o-s);else if(a===na)m=-o/(o-s),_=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=f,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=ni,l=!1){const c=this.elements,f=2/(t-e),h=2/(i-r),u=-(t+e)/(t-e),d=-(i+r)/(i-r);let m,_;if(l)m=1/(o-s),_=o/(o-s);else if(a===ni)m=-2/(o-s),_=-(o+s)/(o-s);else if(a===na)m=-1/(o-s),_=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=f,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=h,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const Pr=new F,Fn=new ft,_0=new F(0,0,0),v0=new F(1,1,1),Ai=new F,vo=new F,gn=new F,nh=new ft,ih=new to;class In{constructor(e=0,t=0,i=0,r=In.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],f=r[9],h=r[2],u=r[6],d=r[10];switch(t){case"XYZ":this._y=Math.asin(Je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Je(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(Je(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Je(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Je(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-f,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return nh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(nh,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ih.setFromEuler(this),this.setFromQuaternion(ih,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}In.DEFAULT_ORDER="XYZ";class ru{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let x0=0;const rh=new F,Dr=new to,ui=new ft,xo=new F,gs=new F,M0=new F,y0=new to,sh=new F(1,0,0),oh=new F(0,1,0),ah=new F(0,0,1),lh={type:"added"},S0={type:"removed"},Ir={type:"childadded",child:null},Ya={type:"childremoved",child:null};class Nt extends as{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:x0++}),this.uuid=ls(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Nt.DEFAULT_UP.clone();const e=new F,t=new In,i=new to,r=new F(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new ft},normalMatrix:{value:new Xe}}),this.matrix=new ft,this.matrixWorld=new ft,this.matrixAutoUpdate=Nt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Nt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ru,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Dr.setFromAxisAngle(e,t),this.quaternion.multiply(Dr),this}rotateOnWorldAxis(e,t){return Dr.setFromAxisAngle(e,t),this.quaternion.premultiply(Dr),this}rotateX(e){return this.rotateOnAxis(sh,e)}rotateY(e){return this.rotateOnAxis(oh,e)}rotateZ(e){return this.rotateOnAxis(ah,e)}translateOnAxis(e,t){return rh.copy(e).applyQuaternion(this.quaternion),this.position.add(rh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(sh,e)}translateY(e){return this.translateOnAxis(oh,e)}translateZ(e){return this.translateOnAxis(ah,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ui.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?xo.copy(e):xo.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),gs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ui.lookAt(gs,xo,this.up):ui.lookAt(xo,gs,this.up),this.quaternion.setFromRotationMatrix(ui),r&&(ui.extractRotation(r.matrixWorld),Dr.setFromRotationMatrix(ui),this.quaternion.premultiply(Dr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(lh),Ir.child=e,this.dispatchEvent(Ir),Ir.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(S0),Ya.child=e,this.dispatchEvent(Ya),Ya.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ui.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ui.multiply(e.parent.matrixWorld)),e.applyMatrix4(ui),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(lh),Ir.child=e,this.dispatchEvent(Ir),Ir.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gs,e,M0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gs,y0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){const h=l[c];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),f=o(e.images),h=o(e.shapes),u=o(e.skeletons),d=o(e.animations),m=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),f.length>0&&(i.images=f),h.length>0&&(i.shapes=h),u.length>0&&(i.skeletons=u),d.length>0&&(i.animations=d),m.length>0&&(i.nodes=m)}return i.object=r,i;function o(a){const l=[];for(const c in a){const f=a[c];delete f.metadata,l.push(f)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}}Nt.DEFAULT_UP=new F(0,1,0);Nt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Nt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const zn=new F,hi=new F,$a=new F,fi=new F,Lr=new F,Ur=new F,ch=new F,ja=new F,Ka=new F,Za=new F,Ja=new Dt,Qa=new Dt,el=new Dt;class Hn{constructor(e=new F,t=new F,i=new F){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),zn.subVectors(e,t),r.cross(zn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){zn.subVectors(r,t),hi.subVectors(i,t),$a.subVectors(e,t);const o=zn.dot(zn),a=zn.dot(hi),l=zn.dot($a),c=hi.dot(hi),f=hi.dot($a),h=o*c-a*a;if(h===0)return s.set(0,0,0),null;const u=1/h,d=(c*l-a*f)*u,m=(o*f-a*l)*u;return s.set(1-d-m,m,d)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,fi)===null?!1:fi.x>=0&&fi.y>=0&&fi.x+fi.y<=1}static getInterpolation(e,t,i,r,s,o,a,l){return this.getBarycoord(e,t,i,r,fi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,fi.x),l.addScaledVector(o,fi.y),l.addScaledVector(a,fi.z),l)}static getInterpolatedAttribute(e,t,i,r,s,o){return Ja.setScalar(0),Qa.setScalar(0),el.setScalar(0),Ja.fromBufferAttribute(e,t),Qa.fromBufferAttribute(e,i),el.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Ja,s.x),o.addScaledVector(Qa,s.y),o.addScaledVector(el,s.z),o}static isFrontFacing(e,t,i,r){return zn.subVectors(i,t),hi.subVectors(e,t),zn.cross(hi).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return zn.subVectors(this.c,this.b),hi.subVectors(this.a,this.b),zn.cross(hi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Hn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Hn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return Hn.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return Hn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Hn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let o,a;Lr.subVectors(r,i),Ur.subVectors(s,i),ja.subVectors(e,i);const l=Lr.dot(ja),c=Ur.dot(ja);if(l<=0&&c<=0)return t.copy(i);Ka.subVectors(e,r);const f=Lr.dot(Ka),h=Ur.dot(Ka);if(f>=0&&h<=f)return t.copy(r);const u=l*h-f*c;if(u<=0&&l>=0&&f<=0)return o=l/(l-f),t.copy(i).addScaledVector(Lr,o);Za.subVectors(e,s);const d=Lr.dot(Za),m=Ur.dot(Za);if(m>=0&&d<=m)return t.copy(s);const _=d*c-l*m;if(_<=0&&c>=0&&m<=0)return a=c/(c-m),t.copy(i).addScaledVector(Ur,a);const g=f*m-d*h;if(g<=0&&h-f>=0&&d-m>=0)return ch.subVectors(s,r),a=(h-f)/(h-f+(d-m)),t.copy(r).addScaledVector(ch,a);const p=1/(g+_+u);return o=_*p,a=u*p,t.copy(i).addScaledVector(Lr,o).addScaledVector(Ur,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const rd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ri={h:0,s:0,l:0},Mo={h:0,s:0,l:0};function tl(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class $e{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=hn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,st.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=st.workingColorSpace){return this.r=e,this.g=t,this.b=i,st.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=st.workingColorSpace){if(e=tu(e,1),t=Je(t,0,1),i=Je(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=tl(o,s,e+1/3),this.g=tl(o,s,e),this.b=tl(o,s,e-1/3)}return st.colorSpaceToWorking(this,r),this}setStyle(e,t=hn){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=hn){const i=rd[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=xi(e.r),this.g=xi(e.g),this.b=xi(e.b),this}copyLinearToSRGB(e){return this.r=jr(e.r),this.g=jr(e.g),this.b=jr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=hn){return st.workingToColorSpace(Jt.copy(this),e),Math.round(Je(Jt.r*255,0,255))*65536+Math.round(Je(Jt.g*255,0,255))*256+Math.round(Je(Jt.b*255,0,255))}getHexString(e=hn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=st.workingColorSpace){st.workingToColorSpace(Jt.copy(this),t);const i=Jt.r,r=Jt.g,s=Jt.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let l,c;const f=(a+o)/2;if(a===o)l=0,c=0;else{const h=o-a;switch(c=f<=.5?h/(o+a):h/(2-o-a),o){case i:l=(r-s)/h+(r<s?6:0);break;case r:l=(s-i)/h+2;break;case s:l=(i-r)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=f,e}getRGB(e,t=st.workingColorSpace){return st.workingToColorSpace(Jt.copy(this),t),e.r=Jt.r,e.g=Jt.g,e.b=Jt.b,e}getStyle(e=hn){st.workingToColorSpace(Jt.copy(this),e);const t=Jt.r,i=Jt.g,r=Jt.b;return e!==hn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Ri),this.setHSL(Ri.h+e,Ri.s+t,Ri.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ri),e.getHSL(Mo);const i=Fs(Ri.h,Mo.h,t),r=Fs(Ri.s,Mo.s,t),s=Fs(Ri.l,Mo.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Jt=new $e;$e.NAMES=rd;let E0=0;class cs extends as{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:E0++}),this.uuid=ls(),this.name="",this.type="Material",this.blending=$r,this.side=Vi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Pl,this.blendDst=Dl,this.blendEquation=rr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $e(0,0,0),this.blendAlpha=0,this.depthFunc=ts,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=$u,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Tr,this.stencilZFail=Tr,this.stencilZPass=Tr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==$r&&(i.blending=this.blending),this.side!==Vi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Pl&&(i.blendSrc=this.blendSrc),this.blendDst!==Dl&&(i.blendDst=this.blendDst),this.blendEquation!==rr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ts&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==$u&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Tr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Tr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Tr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(t){const s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class an extends cs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new $e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.combine=Yc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Ft=new F,yo=new Ke;let b0=0;class Pn{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:b0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=ju,this.updateRanges=[],this.gpuType=ti,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)yo.fromBufferAttribute(this,t),yo.applyMatrix3(e),this.setXY(t,yo.x,yo.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Ft.fromBufferAttribute(this,t),Ft.applyMatrix3(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Ft.fromBufferAttribute(this,t),Ft.applyMatrix4(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ft.fromBufferAttribute(this,t),Ft.applyNormalMatrix(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ft.fromBufferAttribute(this,t),Ft.transformDirection(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Hr(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=rn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Hr(t,this.array)),t}setX(e,t){return this.normalized&&(t=rn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Hr(t,this.array)),t}setY(e,t){return this.normalized&&(t=rn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Hr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=rn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Hr(t,this.array)),t}setW(e,t){return this.normalized&&(t=rn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=rn(t,this.array),i=rn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=rn(t,this.array),i=rn(i,this.array),r=rn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=rn(t,this.array),i=rn(i,this.array),r=rn(r,this.array),s=rn(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ju&&(e.usage=this.usage),e}}class sd extends Pn{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class od extends Pn{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class xt extends Pn{constructor(e,t,i){super(new Float32Array(e),t,i)}}let T0=0;const bn=new ft,nl=new Nt,Nr=new F,_n=new Dn,_s=new Dn,qt=new F;class ln extends as{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:T0++}),this.uuid=ls(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(nd(e)?od:sd)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Xe().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return bn.makeRotationFromQuaternion(e),this.applyMatrix4(bn),this}rotateX(e){return bn.makeRotationX(e),this.applyMatrix4(bn),this}rotateY(e){return bn.makeRotationY(e),this.applyMatrix4(bn),this}rotateZ(e){return bn.makeRotationZ(e),this.applyMatrix4(bn),this}translate(e,t,i){return bn.makeTranslation(e,t,i),this.applyMatrix4(bn),this}scale(e,t,i){return bn.makeScale(e,t,i),this.applyMatrix4(bn),this}lookAt(e){return nl.lookAt(e),nl.updateMatrix(),this.applyMatrix4(nl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Nr).negate(),this.translate(Nr.x,Nr.y,Nr.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new xt(i,3))}else{const i=Math.min(e.length,t.count);for(let r=0;r<i;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Dn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];_n.setFromBufferAttribute(s),this.morphTargetsRelative?(qt.addVectors(this.boundingBox.min,_n.min),this.boundingBox.expandByPoint(qt),qt.addVectors(this.boundingBox.max,_n.max),this.boundingBox.expandByPoint(qt)):(this.boundingBox.expandByPoint(_n.min),this.boundingBox.expandByPoint(_n.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Er);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){const i=this.boundingSphere.center;if(_n.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const a=t[s];_s.setFromBufferAttribute(a),this.morphTargetsRelative?(qt.addVectors(_n.min,_s.min),_n.expandByPoint(qt),qt.addVectors(_n.max,_s.max),_n.expandByPoint(qt)):(_n.expandByPoint(_s.min),_n.expandByPoint(_s.max))}_n.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)qt.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(qt));if(t)for(let s=0,o=t.length;s<o;s++){const a=t[s],l=this.morphTargetsRelative;for(let c=0,f=a.count;c<f;c++)qt.fromBufferAttribute(a,c),l&&(Nr.fromBufferAttribute(e,c),qt.add(Nr)),r=Math.max(r,i.distanceToSquared(qt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Pn(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let R=0;R<i.count;R++)a[R]=new F,l[R]=new F;const c=new F,f=new F,h=new F,u=new Ke,d=new Ke,m=new Ke,_=new F,g=new F;function p(R,y,S){c.fromBufferAttribute(i,R),f.fromBufferAttribute(i,y),h.fromBufferAttribute(i,S),u.fromBufferAttribute(s,R),d.fromBufferAttribute(s,y),m.fromBufferAttribute(s,S),f.sub(c),h.sub(c),d.sub(u),m.sub(u);const D=1/(d.x*m.y-m.x*d.y);isFinite(D)&&(_.copy(f).multiplyScalar(m.y).addScaledVector(h,-d.y).multiplyScalar(D),g.copy(h).multiplyScalar(d.x).addScaledVector(f,-m.x).multiplyScalar(D),a[R].add(_),a[y].add(_),a[S].add(_),l[R].add(g),l[y].add(g),l[S].add(g))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let R=0,y=x.length;R<y;++R){const S=x[R],D=S.start,L=S.count;for(let k=D,V=D+L;k<V;k+=3)p(e.getX(k+0),e.getX(k+1),e.getX(k+2))}const M=new F,v=new F,w=new F,A=new F;function T(R){w.fromBufferAttribute(r,R),A.copy(w);const y=a[R];M.copy(y),M.sub(w.multiplyScalar(w.dot(y))).normalize(),v.crossVectors(A,y);const D=v.dot(l[R])<0?-1:1;o.setXYZW(R,M.x,M.y,M.z,D)}for(let R=0,y=x.length;R<y;++R){const S=x[R],D=S.start,L=S.count;for(let k=D,V=D+L;k<V;k+=3)T(e.getX(k+0)),T(e.getX(k+1)),T(e.getX(k+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Pn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,d=i.count;u<d;u++)i.setXYZ(u,0,0,0);const r=new F,s=new F,o=new F,a=new F,l=new F,c=new F,f=new F,h=new F;if(e)for(let u=0,d=e.count;u<d;u+=3){const m=e.getX(u+0),_=e.getX(u+1),g=e.getX(u+2);r.fromBufferAttribute(t,m),s.fromBufferAttribute(t,_),o.fromBufferAttribute(t,g),f.subVectors(o,s),h.subVectors(r,s),f.cross(h),a.fromBufferAttribute(i,m),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,g),a.add(f),l.add(f),c.add(f),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,d=t.count;u<d;u+=3)r.fromBufferAttribute(t,u+0),s.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),f.subVectors(o,s),h.subVectors(r,s),f.cross(h),i.setXYZ(u+0,f.x,f.y,f.z),i.setXYZ(u+1,f.x,f.y,f.z),i.setXYZ(u+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)qt.fromBufferAttribute(e,t),qt.normalize(),e.setXYZ(t,qt.x,qt.y,qt.z)}toNonIndexed(){function e(a,l){const c=a.array,f=a.itemSize,h=a.normalized,u=new c.constructor(l.length*f);let d=0,m=0;for(let _=0,g=l.length;_<g;_++){a.isInterleavedBufferAttribute?d=l[_]*a.data.stride+a.offset:d=l[_]*f;for(let p=0;p<f;p++)u[m++]=c[d++]}return new Pn(u,f,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new ln,i=this.index.array,r=this.attributes;for(const a in r){const l=r[a],c=e(l,i);t.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let f=0,h=c.length;f<h;f++){const u=c[f],d=e(u,i);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],f=[];for(let h=0,u=c.length;h<u;h++){const d=c[h];f.push(d.toJSON(e.data))}f.length>0&&(r[l]=f,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const c in r){const f=r[c];this.setAttribute(c,f.clone(t))}const s=e.morphAttributes;for(const c in s){const f=[],h=s[c];for(let u=0,d=h.length;u<d;u++)f.push(h[u].clone(t));this.morphAttributes[c]=f}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,f=o.length;c<f;c++){const h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const uh=new ft,ji=new iu,So=new Er,hh=new F,Eo=new F,bo=new F,To=new F,il=new F,wo=new F,fh=new F,Ao=new F;class zt extends Nt{constructor(e=new ln,t=new an){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){wo.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const f=a[l],h=s[l];f!==0&&(il.fromBufferAttribute(h,e),o?wo.addScaledVector(il,f):wo.addScaledVector(il.sub(t),f))}t.add(wo)}return t}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),So.copy(i.boundingSphere),So.applyMatrix4(s),ji.copy(e.ray).recast(e.near),!(So.containsPoint(ji.origin)===!1&&(ji.intersectSphere(So,hh)===null||ji.origin.distanceToSquared(hh)>(e.far-e.near)**2))&&(uh.copy(s).invert(),ji.copy(e.ray).applyMatrix4(uh),!(i.boundingBox!==null&&ji.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ji)))}_computeIntersections(e,t,i){let r;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,f=s.attributes.uv1,h=s.attributes.normal,u=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,_=u.length;m<_;m++){const g=u[m],p=o[g.materialIndex],x=Math.max(g.start,d.start),M=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let v=x,w=M;v<w;v+=3){const A=a.getX(v),T=a.getX(v+1),R=a.getX(v+2);r=Ro(this,p,e,i,c,f,h,A,T,R),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{const m=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let g=m,p=_;g<p;g+=3){const x=a.getX(g),M=a.getX(g+1),v=a.getX(g+2);r=Ro(this,o,e,i,c,f,h,x,M,v),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,_=u.length;m<_;m++){const g=u[m],p=o[g.materialIndex],x=Math.max(g.start,d.start),M=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let v=x,w=M;v<w;v+=3){const A=v,T=v+1,R=v+2;r=Ro(this,p,e,i,c,f,h,A,T,R),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{const m=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let g=m,p=_;g<p;g+=3){const x=g,M=g+1,v=g+2;r=Ro(this,o,e,i,c,f,h,x,M,v),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}}}function w0(n,e,t,i,r,s,o,a){let l;if(e.side===dn?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===Vi,a),l===null)return null;Ao.copy(a),Ao.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(Ao);return c<t.near||c>t.far?null:{distance:c,point:Ao.clone(),object:n}}function Ro(n,e,t,i,r,s,o,a,l,c){n.getVertexPosition(a,Eo),n.getVertexPosition(l,bo),n.getVertexPosition(c,To);const f=w0(n,e,t,i,Eo,bo,To,fh);if(f){const h=new F;Hn.getBarycoord(fh,Eo,bo,To,h),r&&(f.uv=Hn.getInterpolatedAttribute(r,a,l,c,h,new Ke)),s&&(f.uv1=Hn.getInterpolatedAttribute(s,a,l,c,h,new Ke)),o&&(f.normal=Hn.getInterpolatedAttribute(o,a,l,c,h,new F),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));const u={a,b:l,c,normal:new F,materialIndex:0};Hn.getNormal(Eo,bo,To,u.normal),f.face=u,f.barycoord=h}return f}class si extends ln{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],f=[],h=[];let u=0,d=0;m("z","y","x",-1,-1,i,t,e,o,s,0),m("z","y","x",1,-1,i,t,-e,o,s,1),m("x","z","y",1,1,e,i,t,r,o,2),m("x","z","y",1,-1,e,i,-t,r,o,3),m("x","y","z",1,-1,e,t,i,r,s,4),m("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new xt(c,3)),this.setAttribute("normal",new xt(f,3)),this.setAttribute("uv",new xt(h,2));function m(_,g,p,x,M,v,w,A,T,R,y){const S=v/T,D=w/R,L=v/2,k=w/2,V=A/2,W=T+1,Y=R+1;let Q=0,G=0;const le=new F;for(let fe=0;fe<Y;fe++){const Se=fe*D-k;for(let ke=0;ke<W;ke++){const nt=ke*S-L;le[_]=nt*x,le[g]=Se*M,le[p]=V,c.push(le.x,le.y,le.z),le[_]=0,le[g]=0,le[p]=A>0?1:-1,f.push(le.x,le.y,le.z),h.push(ke/T),h.push(1-fe/R),Q+=1}}for(let fe=0;fe<R;fe++)for(let Se=0;Se<T;Se++){const ke=u+Se+W*fe,nt=u+Se+W*(fe+1),ot=u+(Se+1)+W*(fe+1),Qe=u+(Se+1)+W*fe;l.push(ke,nt,Qe),l.push(nt,ot,Qe),G+=6}a.addGroup(d,G,y),d+=G,u+=Q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new si(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function ss(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function sn(n){const e={};for(let t=0;t<n.length;t++){const i=ss(n[t]);for(const r in i)e[r]=i[r]}return e}function A0(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function ad(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:st.workingColorSpace}const R0={clone:ss,merge:sn};var C0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,P0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Si extends cs{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=C0,this.fragmentShader=P0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ss(e.uniforms),this.uniformsGroups=A0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class ld extends Nt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ft,this.projectionMatrix=new ft,this.projectionMatrixInverse=new ft,this.coordinateSystem=ni,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ci=new F,dh=new Ke,ph=new Ke;class Tn extends ld{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=qs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Ns*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return qs*2*Math.atan(Math.tan(Ns*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ci.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ci.x,Ci.y).multiplyScalar(-e/Ci.z),Ci.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ci.x,Ci.y).multiplyScalar(-e/Ci.z)}getViewSize(e,t){return this.getViewBounds(e,dh,ph),t.subVectors(ph,dh)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Ns*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Fr=-90,zr=1;class D0 extends Nt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Tn(Fr,zr,e,t);r.layers=this.layers,this.add(r);const s=new Tn(Fr,zr,e,t);s.layers=this.layers,this.add(s);const o=new Tn(Fr,zr,e,t);o.layers=this.layers,this.add(o);const a=new Tn(Fr,zr,e,t);a.layers=this.layers,this.add(a);const l=new Tn(Fr,zr,e,t);l.layers=this.layers,this.add(l);const c=new Tn(Fr,zr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,l]=t;for(const c of t)this.remove(c);if(e===ni)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===na)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,c,f]=this.children,h=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,o),e.setRenderTarget(i,2,r),e.render(t,a),e.setRenderTarget(i,3,r),e.render(t,l),e.setRenderTarget(i,4,r),e.render(t,c),i.texture.generateMipmaps=_,e.setRenderTarget(i,5,r),e.render(t,f),e.setRenderTarget(h,u,d),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}}class cd extends tn{constructor(e=[],t=ns,i,r,s,o,a,l,c,f){super(e,t,i,r,s,o,a,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class I0 extends yi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new cd(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new si(5,5,5),s=new Si({name:"CubemapFromEquirect",uniforms:ss(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:dn,blending:Bi});s.uniforms.tEquirect.value=t;const o=new zt(r,s),a=t.minFilter;return t.minFilter===_r&&(t.minFilter=Wn),new D0(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}}class As extends Nt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const L0={type:"move"};class rl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new As,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new As,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new As,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const _ of e.hand.values()){const g=t.getJointPose(_,i),p=this._getHandJoint(c,_);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const f=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],u=f.position.distanceTo(h.position),d=.02,m=.005;c.inputState.pinching&&u>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(L0)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new As;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}class su{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new $e(e),this.density=t}clone(){return new su(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class ou extends Nt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new In,this.environmentIntensity=1,this.environmentRotation=new In,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class ud extends tn{constructor(e=null,t=1,i=1,r,s,o,a,l,c=yn,f=yn,h,u){super(null,o,a,l,c,f,r,s,h,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class mh extends Pn{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Or=new ft,gh=new ft,Co=[],_h=new Dn,U0=new ft,vs=new zt,xs=new Er;class oi extends zt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new mh(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,U0)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Dn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Or),_h.copy(e.boundingBox).applyMatrix4(Or),this.boundingBox.union(_h)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Er),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Or),xs.copy(e.boundingSphere).applyMatrix4(Or),this.boundingSphere.union(xs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=e*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(e,t){const i=this.matrixWorld,r=this.count;if(vs.geometry=this.geometry,vs.material=this.material,vs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),xs.copy(this.boundingSphere),xs.applyMatrix4(i),e.ray.intersectsSphere(xs)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Or),gh.multiplyMatrices(i,Or),vs.matrixWorld=gh,vs.raycast(e,Co);for(let o=0,a=Co.length;o<a;o++){const l=Co[o];l.instanceId=s,l.object=this,t.push(l)}Co.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new mh(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new ud(new Float32Array(r*this.count),r,this.count,ya,ti));const s=this.morphTexture.source.data.data;let o=0;for(let c=0;c<i.length;c++)o+=i[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=r*e;s[l]=a,s.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const sl=new F,N0=new F,F0=new Xe;class Ii{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=sl.subVectors(i,t).cross(N0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(sl),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||F0.getNormalMatrix(e),r=this.coplanarPoint(sl).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ki=new Er,z0=new Ke(.5,.5),Po=new F;class Sa{constructor(e=new Ii,t=new Ii,i=new Ii,r=new Ii,s=new Ii,o=new Ii){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=ni,i=!1){const r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],c=s[3],f=s[4],h=s[5],u=s[6],d=s[7],m=s[8],_=s[9],g=s[10],p=s[11],x=s[12],M=s[13],v=s[14],w=s[15];if(r[0].setComponents(c-o,d-f,p-m,w-x).normalize(),r[1].setComponents(c+o,d+f,p+m,w+x).normalize(),r[2].setComponents(c+a,d+h,p+_,w+M).normalize(),r[3].setComponents(c-a,d-h,p-_,w-M).normalize(),i)r[4].setComponents(l,u,g,v).normalize(),r[5].setComponents(c-l,d-u,p-g,w-v).normalize();else if(r[4].setComponents(c-l,d-u,p-g,w-v).normalize(),t===ni)r[5].setComponents(c+l,d+u,p+g,w+v).normalize();else if(t===na)r[5].setComponents(l,u,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ki.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ki.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ki)}intersectsSprite(e){Ki.center.set(0,0,0);const t=z0.distanceTo(e.center);return Ki.radius=.7071067811865476+t,Ki.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ki)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(Po.x=r.normal.x>0?e.max.x:e.min.x,Po.y=r.normal.y>0?e.max.y:e.min.y,Po.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Po)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Ea extends tn{constructor(e,t,i,r,s,o,a,l,c){super(e,t,i,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ba extends tn{constructor(e,t,i=yr,r,s,o,a=yn,l=yn,c,f=Ws,h=1){if(f!==Ws&&f!==Xs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:e,height:t,depth:h};super(u,r,s,o,a,l,f,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new nu(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class hd extends tn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class no extends ln{constructor(e=1,t=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};const c=this;r=Math.floor(r),s=Math.floor(s);const f=[],h=[],u=[],d=[];let m=0;const _=[],g=i/2;let p=0;x(),o===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(f),this.setAttribute("position",new xt(h,3)),this.setAttribute("normal",new xt(u,3)),this.setAttribute("uv",new xt(d,2));function x(){const v=new F,w=new F;let A=0;const T=(t-e)/i;for(let R=0;R<=s;R++){const y=[],S=R/s,D=S*(t-e)+e;for(let L=0;L<=r;L++){const k=L/r,V=k*l+a,W=Math.sin(V),Y=Math.cos(V);w.x=D*W,w.y=-S*i+g,w.z=D*Y,h.push(w.x,w.y,w.z),v.set(W,T,Y).normalize(),u.push(v.x,v.y,v.z),d.push(k,1-S),y.push(m++)}_.push(y)}for(let R=0;R<r;R++)for(let y=0;y<s;y++){const S=_[y][R],D=_[y+1][R],L=_[y+1][R+1],k=_[y][R+1];(e>0||y!==0)&&(f.push(S,D,k),A+=3),(t>0||y!==s-1)&&(f.push(D,L,k),A+=3)}c.addGroup(p,A,0),p+=A}function M(v){const w=m,A=new Ke,T=new F;let R=0;const y=v===!0?e:t,S=v===!0?1:-1;for(let L=1;L<=r;L++)h.push(0,g*S,0),u.push(0,S,0),d.push(.5,.5),m++;const D=m;for(let L=0;L<=r;L++){const V=L/r*l+a,W=Math.cos(V),Y=Math.sin(V);T.x=y*Y,T.y=g*S,T.z=y*W,h.push(T.x,T.y,T.z),u.push(0,S,0),A.x=W*.5+.5,A.y=Y*.5*S+.5,d.push(A.x,A.y),m++}for(let L=0;L<r;L++){const k=w+L,V=D+L;v===!0?f.push(V,V+1,k):f.push(V+1,V,k),R+=3}c.addGroup(p,R,v===!0?1:2),p+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new no(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class io extends ln{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};const s=[],o=[];a(r),c(i),f(),this.setAttribute("position",new xt(s,3)),this.setAttribute("normal",new xt(s.slice(),3)),this.setAttribute("uv",new xt(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(x){const M=new F,v=new F,w=new F;for(let A=0;A<t.length;A+=3)d(t[A+0],M),d(t[A+1],v),d(t[A+2],w),l(M,v,w,x)}function l(x,M,v,w){const A=w+1,T=[];for(let R=0;R<=A;R++){T[R]=[];const y=x.clone().lerp(v,R/A),S=M.clone().lerp(v,R/A),D=A-R;for(let L=0;L<=D;L++)L===0&&R===A?T[R][L]=y:T[R][L]=y.clone().lerp(S,L/D)}for(let R=0;R<A;R++)for(let y=0;y<2*(A-R)-1;y++){const S=Math.floor(y/2);y%2===0?(u(T[R][S+1]),u(T[R+1][S]),u(T[R][S])):(u(T[R][S+1]),u(T[R+1][S+1]),u(T[R+1][S]))}}function c(x){const M=new F;for(let v=0;v<s.length;v+=3)M.x=s[v+0],M.y=s[v+1],M.z=s[v+2],M.normalize().multiplyScalar(x),s[v+0]=M.x,s[v+1]=M.y,s[v+2]=M.z}function f(){const x=new F;for(let M=0;M<s.length;M+=3){x.x=s[M+0],x.y=s[M+1],x.z=s[M+2];const v=g(x)/2/Math.PI+.5,w=p(x)/Math.PI+.5;o.push(v,1-w)}m(),h()}function h(){for(let x=0;x<o.length;x+=6){const M=o[x+0],v=o[x+2],w=o[x+4],A=Math.max(M,v,w),T=Math.min(M,v,w);A>.9&&T<.1&&(M<.2&&(o[x+0]+=1),v<.2&&(o[x+2]+=1),w<.2&&(o[x+4]+=1))}}function u(x){s.push(x.x,x.y,x.z)}function d(x,M){const v=x*3;M.x=e[v+0],M.y=e[v+1],M.z=e[v+2]}function m(){const x=new F,M=new F,v=new F,w=new F,A=new Ke,T=new Ke,R=new Ke;for(let y=0,S=0;y<s.length;y+=9,S+=6){x.set(s[y+0],s[y+1],s[y+2]),M.set(s[y+3],s[y+4],s[y+5]),v.set(s[y+6],s[y+7],s[y+8]),A.set(o[S+0],o[S+1]),T.set(o[S+2],o[S+3]),R.set(o[S+4],o[S+5]),w.copy(x).add(M).add(v).divideScalar(3);const D=g(w);_(A,S+0,x,D),_(T,S+2,M,D),_(R,S+4,v,D)}}function _(x,M,v,w){w<0&&x.x===1&&(o[M]=x.x-1),v.x===0&&v.z===0&&(o[M]=w/2/Math.PI+.5)}function g(x){return Math.atan2(x.z,-x.x)}function p(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new io(e.vertices,e.indices,e.radius,e.details)}}class au extends io{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,r=1/i,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-i,0,-r,i,0,r,-i,0,r,i,-r,-i,0,-r,i,0,r,-i,0,r,i,0,-i,0,-r,i,0,-r,-i,0,r,i,0,r],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new au(e.radius,e.detail)}}class lu extends io{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new lu(e.radius,e.detail)}}class cu extends io{constructor(e=1,t=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,r,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new cu(e.radius,e.detail)}}class Ln extends ln{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,o=t/2,a=Math.floor(i),l=Math.floor(r),c=a+1,f=l+1,h=e/a,u=t/l,d=[],m=[],_=[],g=[];for(let p=0;p<f;p++){const x=p*u-o;for(let M=0;M<c;M++){const v=M*h-s;m.push(v,-x,0),_.push(0,0,1),g.push(M/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let x=0;x<a;x++){const M=x+c*p,v=x+c*(p+1),w=x+1+c*(p+1),A=x+1+c*p;d.push(M,v,A),d.push(v,w,A)}this.setIndex(d),this.setAttribute("position",new xt(m,3)),this.setAttribute("normal",new xt(_,3)),this.setAttribute("uv",new xt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ln(e.width,e.height,e.widthSegments,e.heightSegments)}}class ro extends ln{constructor(e=.5,t=1,i=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:o},i=Math.max(3,i),r=Math.max(1,r);const a=[],l=[],c=[],f=[];let h=e;const u=(t-e)/r,d=new F,m=new Ke;for(let _=0;_<=r;_++){for(let g=0;g<=i;g++){const p=s+g/i*o;d.x=h*Math.cos(p),d.y=h*Math.sin(p),l.push(d.x,d.y,d.z),c.push(0,0,1),m.x=(d.x/t+1)/2,m.y=(d.y/t+1)/2,f.push(m.x,m.y)}h+=u}for(let _=0;_<r;_++){const g=_*(i+1);for(let p=0;p<i;p++){const x=p+g,M=x,v=x+i+1,w=x+i+2,A=x+1;a.push(M,v,A),a.push(v,w,A)}}this.setIndex(a),this.setAttribute("position",new xt(l,3)),this.setAttribute("normal",new xt(c,3)),this.setAttribute("uv",new xt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ro(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Ta extends ln{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let c=0;const f=[],h=new F,u=new F,d=[],m=[],_=[],g=[];for(let p=0;p<=i;p++){const x=[],M=p/i;let v=0;p===0&&o===0?v=.5/t:p===i&&l===Math.PI&&(v=-.5/t);for(let w=0;w<=t;w++){const A=w/t;h.x=-e*Math.cos(r+A*s)*Math.sin(o+M*a),h.y=e*Math.cos(o+M*a),h.z=e*Math.sin(r+A*s)*Math.sin(o+M*a),m.push(h.x,h.y,h.z),u.copy(h).normalize(),_.push(u.x,u.y,u.z),g.push(A+v,1-M),x.push(c++)}f.push(x)}for(let p=0;p<i;p++)for(let x=0;x<t;x++){const M=f[p][x+1],v=f[p][x],w=f[p+1][x],A=f[p+1][x+1];(p!==0||o>0)&&d.push(M,v,A),(p!==i-1||l<Math.PI)&&d.push(v,w,A)}this.setIndex(d),this.setAttribute("position",new xt(m,3)),this.setAttribute("normal",new xt(_,3)),this.setAttribute("uv",new xt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ta(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class wa extends ln{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s},i=Math.floor(i),r=Math.floor(r);const o=[],a=[],l=[],c=[],f=new F,h=new F,u=new F;for(let d=0;d<=i;d++)for(let m=0;m<=r;m++){const _=m/r*s,g=d/i*Math.PI*2;h.x=(e+t*Math.cos(g))*Math.cos(_),h.y=(e+t*Math.cos(g))*Math.sin(_),h.z=t*Math.sin(g),a.push(h.x,h.y,h.z),f.x=e*Math.cos(_),f.y=e*Math.sin(_),u.subVectors(h,f).normalize(),l.push(u.x,u.y,u.z),c.push(m/r),c.push(d/i)}for(let d=1;d<=i;d++)for(let m=1;m<=r;m++){const _=(r+1)*d+m-1,g=(r+1)*(d-1)+m-1,p=(r+1)*(d-1)+m,x=(r+1)*d+m;o.push(_,g,x),o.push(g,p,x)}this.setIndex(o),this.setAttribute("position",new xt(a,3)),this.setAttribute("normal",new xt(l,3)),this.setAttribute("uv",new xt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new wa(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class fd extends cs{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new $e(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=eu,this.normalScale=new Ke(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class uu extends cs{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new $e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=eu,this.normalScale=new Ke(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.combine=Yc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class O0 extends cs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Um,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class B0 extends cs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class dd extends Nt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new $e(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class pd extends dd{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Nt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new $e(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const ol=new ft,vh=new F,xh=new F;class k0{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ke(512,512),this.mapType=ri,this.map=null,this.mapPass=null,this.matrix=new ft,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Sa,this._frameExtents=new Ke(1,1),this._viewportCount=1,this._viewports=[new Dt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;vh.setFromMatrixPosition(e.matrixWorld),t.position.copy(vh),xh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(xh),t.updateMatrixWorld(),ol.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ol,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(ol)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class md extends ld{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,o=i+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=f*this.view.offsetY,l=a-f*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class H0 extends k0{constructor(){super(new md(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class V0 extends dd{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Nt.DEFAULT_UP),this.updateMatrix(),this.target=new Nt,this.shadow=new H0}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class G0 extends Tn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}const Mh=new ft;class W0{constructor(e,t,i=0,r=1/0){this.ray=new iu(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new ru,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Mh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Mh),this}intersectObject(e,t=!0,i=[]){return _c(e,this,i,t),i.sort(yh),i}intersectObjects(e,t=!0,i=[]){for(let r=0,s=e.length;r<s;r++)_c(e[r],this,i,t);return i.sort(yh),i}}function yh(n,e){return n.distance-e.distance}function _c(n,e,t,i){let r=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(r=!1),r===!0&&i===!0){const s=n.children;for(let o=0,a=s.length;o<a;o++)_c(s[o],e,t,!0)}}function Sh(n,e,t,i){const r=X0(i);switch(t){case Jf:return n*e;case ya:return n*e/r.components*r.byteLength;case Zc:return n*e/r.components*r.byteLength;case ed:return n*e*2/r.components*r.byteLength;case Jc:return n*e*2/r.components*r.byteLength;case Qf:return n*e*3/r.components*r.byteLength;case Xn:return n*e*4/r.components*r.byteLength;case Qc:return n*e*4/r.components*r.byteLength;case zo:case Oo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Bo:case ko:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Wl:case ql:return Math.max(n,16)*Math.max(e,8)/4;case Gl:case Xl:return Math.max(n,8)*Math.max(e,8)/2;case Yl:case $l:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case jl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Kl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Zl:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Jl:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Ql:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case ec:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case tc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case nc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case ic:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case rc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case sc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case oc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case ac:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case lc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case cc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case uc:case hc:case fc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case dc:case pc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case mc:case gc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function X0(n){switch(n){case ri:case $f:return{byteLength:1,components:1};case Vs:case jf:case eo:return{byteLength:2,components:1};case jc:case Kc:return{byteLength:2,components:4};case yr:case $c:case ti:return{byteLength:4,components:1};case Kf:case Zf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:qc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=qc);function gd(){let n=null,e=!1,t=null,i=null;function r(s,o){t(s,o),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function q0(n){const e=new WeakMap;function t(a,l){const c=a.array,f=a.usage,h=c.byteLength,u=n.createBuffer();n.bindBuffer(l,u),n.bufferData(l,c,f),a.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,l,c){const f=l.array,h=l.updateRanges;if(n.bindBuffer(c,a),h.length===0)n.bufferSubData(c,0,f);else{h.sort((d,m)=>d.start-m.start);let u=0;for(let d=1;d<h.length;d++){const m=h[u],_=h[d];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++u,h[u]=_)}h.length=u+1;for(let d=0,m=h.length;d<m;d++){const _=h[d];n.bufferSubData(c,_.start*f.BYTES_PER_ELEMENT,f,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const f=e.get(a);(!f||f.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var Y0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,$0=`#ifdef USE_ALPHAHASH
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
#endif`,j0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,K0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Z0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,J0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Q0=`#ifdef USE_AOMAP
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
#endif`,eg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,tg=`#ifdef USE_BATCHING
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
#endif`,ng=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ig=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,rg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,sg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,og=`#ifdef USE_IRIDESCENCE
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
#endif`,ag=`#ifdef USE_BUMPMAP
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
#endif`,lg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,cg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ug=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,hg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,fg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,dg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,pg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,mg=`#if defined( USE_COLOR_ALPHA )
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
#endif`,gg=`#define PI 3.141592653589793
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
} // validated`,_g=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,vg=`vec3 transformedNormal = objectNormal;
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
#endif`,xg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Mg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,yg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Sg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Eg="gl_FragColor = linearToOutputTexel( gl_FragColor );",bg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Tg=`#ifdef USE_ENVMAP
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
#endif`,wg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ag=`#ifdef USE_ENVMAP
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
#endif`,Rg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Cg=`#ifdef USE_ENVMAP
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
#endif`,Pg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Dg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ig=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Lg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ug=`#ifdef USE_GRADIENTMAP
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
}`,Ng=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Fg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,zg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Og=`uniform bool receiveShadow;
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
#endif`,Bg=`#ifdef USE_ENVMAP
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
#endif`,kg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Hg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Vg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Gg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Wg=`PhysicalMaterial material;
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
#endif`,Xg=`struct PhysicalMaterial {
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
}`,qg=`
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
#endif`,Yg=`#if defined( RE_IndirectDiffuse )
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
#endif`,$g=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,jg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Kg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Qg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,e_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,t_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,n_=`#if defined( USE_POINTS_UV )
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
#endif`,i_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,r_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,s_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,o_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,a_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,l_=`#ifdef USE_MORPHTARGETS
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
#endif`,c_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,u_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,h_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,f_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,d_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,p_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,m_=`#ifdef USE_NORMALMAP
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
#endif`,g_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,__=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,v_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,x_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,M_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,y_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,S_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,E_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,b_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,T_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,w_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,A_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,R_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,C_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,P_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,D_=`float getShadowMask() {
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
}`,I_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,L_=`#ifdef USE_SKINNING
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
#endif`,U_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,N_=`#ifdef USE_SKINNING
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
#endif`,F_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,z_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,O_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,B_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,k_=`#ifdef USE_TRANSMISSION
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
#endif`,H_=`#ifdef USE_TRANSMISSION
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
#endif`,V_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,G_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,W_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,X_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const q_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Y_=`uniform sampler2D t2D;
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
}`,$_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,j_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,K_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Z_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,J_=`#include <common>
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
}`,Q_=`#if DEPTH_PACKING == 3200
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
}`,ev=`#define DISTANCE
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
}`,tv=`#define DISTANCE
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
}`,nv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,iv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rv=`uniform float scale;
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
}`,sv=`uniform vec3 diffuse;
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
}`,ov=`#include <common>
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
}`,av=`uniform vec3 diffuse;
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
}`,lv=`#define LAMBERT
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
}`,cv=`#define LAMBERT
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
}`,uv=`#define MATCAP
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
}`,hv=`#define MATCAP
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
}`,fv=`#define NORMAL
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
}`,dv=`#define NORMAL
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
}`,pv=`#define PHONG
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
}`,mv=`#define PHONG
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
}`,gv=`#define STANDARD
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
}`,_v=`#define STANDARD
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
}`,vv=`#define TOON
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
}`,xv=`#define TOON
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
}`,Mv=`uniform float size;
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
}`,yv=`uniform vec3 diffuse;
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
}`,Sv=`#include <common>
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
}`,Ev=`uniform vec3 color;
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
}`,bv=`uniform float rotation;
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
}`,Tv=`uniform vec3 diffuse;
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
}`,Ye={alphahash_fragment:Y0,alphahash_pars_fragment:$0,alphamap_fragment:j0,alphamap_pars_fragment:K0,alphatest_fragment:Z0,alphatest_pars_fragment:J0,aomap_fragment:Q0,aomap_pars_fragment:eg,batching_pars_vertex:tg,batching_vertex:ng,begin_vertex:ig,beginnormal_vertex:rg,bsdfs:sg,iridescence_fragment:og,bumpmap_pars_fragment:ag,clipping_planes_fragment:lg,clipping_planes_pars_fragment:cg,clipping_planes_pars_vertex:ug,clipping_planes_vertex:hg,color_fragment:fg,color_pars_fragment:dg,color_pars_vertex:pg,color_vertex:mg,common:gg,cube_uv_reflection_fragment:_g,defaultnormal_vertex:vg,displacementmap_pars_vertex:xg,displacementmap_vertex:Mg,emissivemap_fragment:yg,emissivemap_pars_fragment:Sg,colorspace_fragment:Eg,colorspace_pars_fragment:bg,envmap_fragment:Tg,envmap_common_pars_fragment:wg,envmap_pars_fragment:Ag,envmap_pars_vertex:Rg,envmap_physical_pars_fragment:Bg,envmap_vertex:Cg,fog_vertex:Pg,fog_pars_vertex:Dg,fog_fragment:Ig,fog_pars_fragment:Lg,gradientmap_pars_fragment:Ug,lightmap_pars_fragment:Ng,lights_lambert_fragment:Fg,lights_lambert_pars_fragment:zg,lights_pars_begin:Og,lights_toon_fragment:kg,lights_toon_pars_fragment:Hg,lights_phong_fragment:Vg,lights_phong_pars_fragment:Gg,lights_physical_fragment:Wg,lights_physical_pars_fragment:Xg,lights_fragment_begin:qg,lights_fragment_maps:Yg,lights_fragment_end:$g,logdepthbuf_fragment:jg,logdepthbuf_pars_fragment:Kg,logdepthbuf_pars_vertex:Zg,logdepthbuf_vertex:Jg,map_fragment:Qg,map_pars_fragment:e_,map_particle_fragment:t_,map_particle_pars_fragment:n_,metalnessmap_fragment:i_,metalnessmap_pars_fragment:r_,morphinstance_vertex:s_,morphcolor_vertex:o_,morphnormal_vertex:a_,morphtarget_pars_vertex:l_,morphtarget_vertex:c_,normal_fragment_begin:u_,normal_fragment_maps:h_,normal_pars_fragment:f_,normal_pars_vertex:d_,normal_vertex:p_,normalmap_pars_fragment:m_,clearcoat_normal_fragment_begin:g_,clearcoat_normal_fragment_maps:__,clearcoat_pars_fragment:v_,iridescence_pars_fragment:x_,opaque_fragment:M_,packing:y_,premultiplied_alpha_fragment:S_,project_vertex:E_,dithering_fragment:b_,dithering_pars_fragment:T_,roughnessmap_fragment:w_,roughnessmap_pars_fragment:A_,shadowmap_pars_fragment:R_,shadowmap_pars_vertex:C_,shadowmap_vertex:P_,shadowmask_pars_fragment:D_,skinbase_vertex:I_,skinning_pars_vertex:L_,skinning_vertex:U_,skinnormal_vertex:N_,specularmap_fragment:F_,specularmap_pars_fragment:z_,tonemapping_fragment:O_,tonemapping_pars_fragment:B_,transmission_fragment:k_,transmission_pars_fragment:H_,uv_pars_fragment:V_,uv_pars_vertex:G_,uv_vertex:W_,worldpos_vertex:X_,background_vert:q_,background_frag:Y_,backgroundCube_vert:$_,backgroundCube_frag:j_,cube_vert:K_,cube_frag:Z_,depth_vert:J_,depth_frag:Q_,distanceRGBA_vert:ev,distanceRGBA_frag:tv,equirect_vert:nv,equirect_frag:iv,linedashed_vert:rv,linedashed_frag:sv,meshbasic_vert:ov,meshbasic_frag:av,meshlambert_vert:lv,meshlambert_frag:cv,meshmatcap_vert:uv,meshmatcap_frag:hv,meshnormal_vert:fv,meshnormal_frag:dv,meshphong_vert:pv,meshphong_frag:mv,meshphysical_vert:gv,meshphysical_frag:_v,meshtoon_vert:vv,meshtoon_frag:xv,points_vert:Mv,points_frag:yv,shadow_vert:Sv,shadow_frag:Ev,sprite_vert:bv,sprite_frag:Tv},pe={common:{diffuse:{value:new $e(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xe}},envmap:{envMap:{value:null},envMapRotation:{value:new Xe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xe},normalScale:{value:new Ke(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $e(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new $e(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0},uvTransform:{value:new Xe}},sprite:{diffuse:{value:new $e(16777215)},opacity:{value:1},center:{value:new Ke(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}}},Jn={basic:{uniforms:sn([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.fog]),vertexShader:Ye.meshbasic_vert,fragmentShader:Ye.meshbasic_frag},lambert:{uniforms:sn([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new $e(0)}}]),vertexShader:Ye.meshlambert_vert,fragmentShader:Ye.meshlambert_frag},phong:{uniforms:sn([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new $e(0)},specular:{value:new $e(1118481)},shininess:{value:30}}]),vertexShader:Ye.meshphong_vert,fragmentShader:Ye.meshphong_frag},standard:{uniforms:sn([pe.common,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.roughnessmap,pe.metalnessmap,pe.fog,pe.lights,{emissive:{value:new $e(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag},toon:{uniforms:sn([pe.common,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.gradientmap,pe.fog,pe.lights,{emissive:{value:new $e(0)}}]),vertexShader:Ye.meshtoon_vert,fragmentShader:Ye.meshtoon_frag},matcap:{uniforms:sn([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,{matcap:{value:null}}]),vertexShader:Ye.meshmatcap_vert,fragmentShader:Ye.meshmatcap_frag},points:{uniforms:sn([pe.points,pe.fog]),vertexShader:Ye.points_vert,fragmentShader:Ye.points_frag},dashed:{uniforms:sn([pe.common,pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ye.linedashed_vert,fragmentShader:Ye.linedashed_frag},depth:{uniforms:sn([pe.common,pe.displacementmap]),vertexShader:Ye.depth_vert,fragmentShader:Ye.depth_frag},normal:{uniforms:sn([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,{opacity:{value:1}}]),vertexShader:Ye.meshnormal_vert,fragmentShader:Ye.meshnormal_frag},sprite:{uniforms:sn([pe.sprite,pe.fog]),vertexShader:Ye.sprite_vert,fragmentShader:Ye.sprite_frag},background:{uniforms:{uvTransform:{value:new Xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ye.background_vert,fragmentShader:Ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xe}},vertexShader:Ye.backgroundCube_vert,fragmentShader:Ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ye.cube_vert,fragmentShader:Ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ye.equirect_vert,fragmentShader:Ye.equirect_frag},distanceRGBA:{uniforms:sn([pe.common,pe.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ye.distanceRGBA_vert,fragmentShader:Ye.distanceRGBA_frag},shadow:{uniforms:sn([pe.lights,pe.fog,{color:{value:new $e(0)},opacity:{value:1}}]),vertexShader:Ye.shadow_vert,fragmentShader:Ye.shadow_frag}};Jn.physical={uniforms:sn([Jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xe},clearcoatNormalScale:{value:new Ke(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xe},sheen:{value:0},sheenColor:{value:new $e(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xe},transmissionSamplerSize:{value:new Ke},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xe},attenuationDistance:{value:0},attenuationColor:{value:new $e(0)},specularColor:{value:new $e(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xe},anisotropyVector:{value:new Ke},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xe}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag};const Do={r:0,b:0,g:0},Zi=new In,wv=new ft;function Av(n,e,t,i,r,s,o){const a=new $e(0);let l=s===!0?0:1,c,f,h=null,u=0,d=null;function m(M){let v=M.isScene===!0?M.background:null;return v&&v.isTexture&&(v=(M.backgroundBlurriness>0?t:e).get(v)),v}function _(M){let v=!1;const w=m(M);w===null?p(a,l):w&&w.isColor&&(p(w,1),v=!0);const A=n.xr.getEnvironmentBlendMode();A==="additive"?i.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(M,v){const w=m(v);w&&(w.isCubeTexture||w.mapping===Ma)?(f===void 0&&(f=new zt(new si(1,1,1),new Si({name:"BackgroundCubeMaterial",uniforms:ss(Jn.backgroundCube.uniforms),vertexShader:Jn.backgroundCube.vertexShader,fragmentShader:Jn.backgroundCube.fragmentShader,side:dn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(A,T,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(f)),Zi.copy(v.backgroundRotation),Zi.x*=-1,Zi.y*=-1,Zi.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Zi.y*=-1,Zi.z*=-1),f.material.uniforms.envMap.value=w,f.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(wv.makeRotationFromEuler(Zi)),f.material.toneMapped=st.getTransfer(w.colorSpace)!==pt,(h!==w||u!==w.version||d!==n.toneMapping)&&(f.material.needsUpdate=!0,h=w,u=w.version,d=n.toneMapping),f.layers.enableAll(),M.unshift(f,f.geometry,f.material,0,0,null)):w&&w.isTexture&&(c===void 0&&(c=new zt(new Ln(2,2),new Si({name:"BackgroundMaterial",uniforms:ss(Jn.background.uniforms),vertexShader:Jn.background.vertexShader,fragmentShader:Jn.background.fragmentShader,side:Vi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=w,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=st.getTransfer(w.colorSpace)!==pt,w.matrixAutoUpdate===!0&&w.updateMatrix(),c.material.uniforms.uvTransform.value.copy(w.matrix),(h!==w||u!==w.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,h=w,u=w.version,d=n.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function p(M,v){M.getRGB(Do,ad(n)),i.buffers.color.setClear(Do.r,Do.g,Do.b,v,o)}function x(){f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,v=1){a.set(M),l=v,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,p(a,l)},render:_,addToRenderList:g,dispose:x}}function Rv(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=u(null);let s=r,o=!1;function a(S,D,L,k,V){let W=!1;const Y=h(k,L,D);s!==Y&&(s=Y,c(s.object)),W=d(S,k,L,V),W&&m(S,k,L,V),V!==null&&e.update(V,n.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,v(S,D,L,k),V!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function l(){return n.createVertexArray()}function c(S){return n.bindVertexArray(S)}function f(S){return n.deleteVertexArray(S)}function h(S,D,L){const k=L.wireframe===!0;let V=i[S.id];V===void 0&&(V={},i[S.id]=V);let W=V[D.id];W===void 0&&(W={},V[D.id]=W);let Y=W[k];return Y===void 0&&(Y=u(l()),W[k]=Y),Y}function u(S){const D=[],L=[],k=[];for(let V=0;V<t;V++)D[V]=0,L[V]=0,k[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:L,attributeDivisors:k,object:S,attributes:{},index:null}}function d(S,D,L,k){const V=s.attributes,W=D.attributes;let Y=0;const Q=L.getAttributes();for(const G in Q)if(Q[G].location>=0){const fe=V[G];let Se=W[G];if(Se===void 0&&(G==="instanceMatrix"&&S.instanceMatrix&&(Se=S.instanceMatrix),G==="instanceColor"&&S.instanceColor&&(Se=S.instanceColor)),fe===void 0||fe.attribute!==Se||Se&&fe.data!==Se.data)return!0;Y++}return s.attributesNum!==Y||s.index!==k}function m(S,D,L,k){const V={},W=D.attributes;let Y=0;const Q=L.getAttributes();for(const G in Q)if(Q[G].location>=0){let fe=W[G];fe===void 0&&(G==="instanceMatrix"&&S.instanceMatrix&&(fe=S.instanceMatrix),G==="instanceColor"&&S.instanceColor&&(fe=S.instanceColor));const Se={};Se.attribute=fe,fe&&fe.data&&(Se.data=fe.data),V[G]=Se,Y++}s.attributes=V,s.attributesNum=Y,s.index=k}function _(){const S=s.newAttributes;for(let D=0,L=S.length;D<L;D++)S[D]=0}function g(S){p(S,0)}function p(S,D){const L=s.newAttributes,k=s.enabledAttributes,V=s.attributeDivisors;L[S]=1,k[S]===0&&(n.enableVertexAttribArray(S),k[S]=1),V[S]!==D&&(n.vertexAttribDivisor(S,D),V[S]=D)}function x(){const S=s.newAttributes,D=s.enabledAttributes;for(let L=0,k=D.length;L<k;L++)D[L]!==S[L]&&(n.disableVertexAttribArray(L),D[L]=0)}function M(S,D,L,k,V,W,Y){Y===!0?n.vertexAttribIPointer(S,D,L,V,W):n.vertexAttribPointer(S,D,L,k,V,W)}function v(S,D,L,k){_();const V=k.attributes,W=L.getAttributes(),Y=D.defaultAttributeValues;for(const Q in W){const G=W[Q];if(G.location>=0){let le=V[Q];if(le===void 0&&(Q==="instanceMatrix"&&S.instanceMatrix&&(le=S.instanceMatrix),Q==="instanceColor"&&S.instanceColor&&(le=S.instanceColor)),le!==void 0){const fe=le.normalized,Se=le.itemSize,ke=e.get(le);if(ke===void 0)continue;const nt=ke.buffer,ot=ke.type,Qe=ke.bytesPerElement,J=ot===n.INT||ot===n.UNSIGNED_INT||le.gpuType===$c;if(le.isInterleavedBufferAttribute){const te=le.data,Me=te.stride,Be=le.offset;if(te.isInstancedInterleavedBuffer){for(let Pe=0;Pe<G.locationSize;Pe++)p(G.location+Pe,te.meshPerAttribute);S.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let Pe=0;Pe<G.locationSize;Pe++)g(G.location+Pe);n.bindBuffer(n.ARRAY_BUFFER,nt);for(let Pe=0;Pe<G.locationSize;Pe++)M(G.location+Pe,Se/G.locationSize,ot,fe,Me*Qe,(Be+Se/G.locationSize*Pe)*Qe,J)}else{if(le.isInstancedBufferAttribute){for(let te=0;te<G.locationSize;te++)p(G.location+te,le.meshPerAttribute);S.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let te=0;te<G.locationSize;te++)g(G.location+te);n.bindBuffer(n.ARRAY_BUFFER,nt);for(let te=0;te<G.locationSize;te++)M(G.location+te,Se/G.locationSize,ot,fe,Se*Qe,Se/G.locationSize*te*Qe,J)}}else if(Y!==void 0){const fe=Y[Q];if(fe!==void 0)switch(fe.length){case 2:n.vertexAttrib2fv(G.location,fe);break;case 3:n.vertexAttrib3fv(G.location,fe);break;case 4:n.vertexAttrib4fv(G.location,fe);break;default:n.vertexAttrib1fv(G.location,fe)}}}}x()}function w(){R();for(const S in i){const D=i[S];for(const L in D){const k=D[L];for(const V in k)f(k[V].object),delete k[V];delete D[L]}delete i[S]}}function A(S){if(i[S.id]===void 0)return;const D=i[S.id];for(const L in D){const k=D[L];for(const V in k)f(k[V].object),delete k[V];delete D[L]}delete i[S.id]}function T(S){for(const D in i){const L=i[D];if(L[S.id]===void 0)continue;const k=L[S.id];for(const V in k)f(k[V].object),delete k[V];delete L[S.id]}}function R(){y(),o=!0,s!==r&&(s=r,c(s.object))}function y(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:R,resetDefaultState:y,dispose:w,releaseStatesOfGeometry:A,releaseStatesOfProgram:T,initAttributes:_,enableAttribute:g,disableUnusedAttributes:x}}function Cv(n,e,t){let i;function r(c){i=c}function s(c,f){n.drawArrays(i,c,f),t.update(f,i,1)}function o(c,f,h){h!==0&&(n.drawArraysInstanced(i,c,f,h),t.update(f,i,h))}function a(c,f,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,f,0,h);let d=0;for(let m=0;m<h;m++)d+=f[m];t.update(d,i,1)}function l(c,f,h,u){if(h===0)return;const d=e.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<c.length;m++)o(c[m],f[m],u[m]);else{d.multiDrawArraysInstancedWEBGL(i,c,0,f,0,u,0,h);let m=0;for(let _=0;_<h;_++)m+=f[_]*u[_];t.update(m,i,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Pv(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const T=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(T){return!(T!==Xn&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){const R=T===eo&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==ri&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==ti&&!R)}function l(T){if(T==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const f=l(c);f!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);const h=t.logarithmicDepthBuffer===!0,u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),x=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=m>0,A=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:x,maxVaryings:M,maxFragmentUniforms:v,vertexTextures:w,maxSamples:A}}function Dv(n){const e=this;let t=null,i=0,r=!1,s=!1;const o=new Ii,a=new Xe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){const d=h.length!==0||u||i!==0||r;return r=u,i=h.length,d},this.beginShadows=function(){s=!0,f(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,u){t=f(h,u,0)},this.setState=function(h,u,d){const m=h.clippingPlanes,_=h.clipIntersection,g=h.clipShadows,p=n.get(h);if(!r||m===null||m.length===0||s&&!g)s?f(null):c();else{const x=s?0:i,M=x*4;let v=p.clippingState||null;l.value=v,v=f(m,u,M,d);for(let w=0;w!==M;++w)v[w]=t[w];p.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function f(h,u,d,m){const _=h!==null?h.length:0;let g=null;if(_!==0){if(g=l.value,m!==!0||g===null){const p=d+_*4,x=u.matrixWorldInverse;a.getNormalMatrix(x),(g===null||g.length<p)&&(g=new Float32Array(p));for(let M=0,v=d;M!==_;++M,v+=4)o.copy(h[M]).applyMatrix4(x,a),o.normal.toArray(g,v),g[v+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,g}}function Iv(n){let e=new WeakMap;function t(o,a){return a===Bl?o.mapping=ns:a===kl&&(o.mapping=is),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===Bl||a===kl)if(e.has(o)){const l=e.get(o).texture;return t(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new I0(l.height);return c.fromEquirectangularTexture(n,o),e.set(o,c),o.addEventListener("dispose",r),t(c.texture,o.mapping)}else return null}}return o}function r(o){const a=o.target;a.removeEventListener("dispose",r);const l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}const Xr=4,Eh=[.125,.215,.35,.446,.526,.582],sr=20,al=new md,bh=new $e;let ll=null,cl=0,ul=0,hl=!1;const nr=(1+Math.sqrt(5))/2,Br=1/nr,Th=[new F(-nr,Br,0),new F(nr,Br,0),new F(-Br,0,nr),new F(Br,0,nr),new F(0,nr,-Br),new F(0,nr,Br),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)],Lv=new F;class wh{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100,s={}){const{size:o=256,position:a=Lv}=s;ll=this._renderer.getRenderTarget(),cl=this._renderer.getActiveCubeFace(),ul=this._renderer.getActiveMipmapLevel(),hl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,r,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ch(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Rh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ll,cl,ul),this._renderer.xr.enabled=hl,e.scissorTest=!1,Io(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ns||e.mapping===is?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ll=this._renderer.getRenderTarget(),cl=this._renderer.getActiveCubeFace(),ul=this._renderer.getActiveMipmapLevel(),hl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Wn,minFilter:Wn,generateMipmaps:!1,type:eo,format:Xn,colorSpace:rs,depthBuffer:!1},r=Ah(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ah(e,t,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Uv(s)),this._blurMaterial=Nv(s,e,t)}return r}_compileMaterial(e){const t=new zt(this._lodPlanes[0],e);this._renderer.compile(t,al)}_sceneToCubeUV(e,t,i,r,s){const l=new Tn(90,1,t,i),c=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(bh),h.toneMapping=ki,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(r),h.clearDepth(),h.setRenderTarget(null));const _=new an({name:"PMREM.Background",side:dn,depthWrite:!1,depthTest:!1}),g=new zt(new si,_);let p=!1;const x=e.background;x?x.isColor&&(_.color.copy(x),e.background=null,p=!0):(_.color.copy(bh),p=!0);for(let M=0;M<6;M++){const v=M%3;v===0?(l.up.set(0,c[M],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+f[M],s.y,s.z)):v===1?(l.up.set(0,0,c[M]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+f[M],s.z)):(l.up.set(0,c[M],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+f[M]));const w=this._cubeSize;Io(r,v*w,M>2?w:0,w,w),h.setRenderTarget(r),p&&h.render(g,l),h.render(e,l)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,e.background=x}_textureToCubeUV(e,t){const i=this._renderer,r=e.mapping===ns||e.mapping===is;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ch()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Rh());const s=r?this._cubemapMaterial:this._equirectMaterial,o=new zt(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;const l=this._cubeSize;Io(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,al)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Th[(r-s-1)%Th.length];this._blur(e,s-1,s,o,a)}t.autoClear=i}_blur(e,t,i,r,s){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,r,"latitudinal",s),this._halfBlur(o,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const f=3,h=new zt(this._lodPlanes[r],c),u=c.uniforms,d=this._sizeLods[i]-1,m=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*sr-1),_=s/m,g=isFinite(s)?1+Math.floor(f*_):sr;g>sr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${sr}`);const p=[];let x=0;for(let T=0;T<sr;++T){const R=T/_,y=Math.exp(-R*R/2);p.push(y),T===0?x+=y:T<g&&(x+=2*y)}for(let T=0;T<p.length;T++)p[T]=p[T]/x;u.envMap.value=e.texture,u.samples.value=g,u.weights.value=p,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);const{_lodMax:M}=this;u.dTheta.value=m,u.mipInt.value=M-i;const v=this._sizeLods[r],w=3*v*(r>M-Xr?r-M+Xr:0),A=4*(this._cubeSize-v);Io(t,w,A,3*v,2*v),l.setRenderTarget(t),l.render(h,al)}}function Uv(n){const e=[],t=[],i=[];let r=n;const s=n-Xr+1+Eh.length;for(let o=0;o<s;o++){const a=Math.pow(2,r);t.push(a);let l=1/a;o>n-Xr?l=Eh[o-n+Xr-1]:o===0&&(l=0),i.push(l);const c=1/(a-2),f=-c,h=1+c,u=[f,f,h,f,h,h,f,f,h,h,f,h],d=6,m=6,_=3,g=2,p=1,x=new Float32Array(_*m*d),M=new Float32Array(g*m*d),v=new Float32Array(p*m*d);for(let A=0;A<d;A++){const T=A%3*2/3-1,R=A>2?0:-1,y=[T,R,0,T+2/3,R,0,T+2/3,R+1,0,T,R,0,T+2/3,R+1,0,T,R+1,0];x.set(y,_*m*A),M.set(u,g*m*A);const S=[A,A,A,A,A,A];v.set(S,p*m*A)}const w=new ln;w.setAttribute("position",new Pn(x,_)),w.setAttribute("uv",new Pn(M,g)),w.setAttribute("faceIndex",new Pn(v,p)),e.push(w),r>Xr&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Ah(n,e,t){const i=new yi(n,e,t);return i.texture.mapping=Ma,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Io(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function Nv(n,e,t){const i=new Float32Array(sr),r=new F(0,1,0);return new Si({name:"SphericalGaussianBlur",defines:{n:sr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:hu(),fragmentShader:`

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
		`,blending:Bi,depthTest:!1,depthWrite:!1})}function Rh(){return new Si({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:hu(),fragmentShader:`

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
		`,blending:Bi,depthTest:!1,depthWrite:!1})}function Ch(){return new Si({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:hu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Bi,depthTest:!1,depthWrite:!1})}function hu(){return`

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
	`}function Fv(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){const l=a.mapping,c=l===Bl||l===kl,f=l===ns||l===is;if(c||f){let h=e.get(a);const u=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return t===null&&(t=new wh(n)),h=c?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{const d=a.image;return c&&d&&d.height>0||f&&d&&r(d)?(t===null&&(t=new wh(n)),h=c?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",s),h.texture):null}}}return a}function r(a){let l=0;const c=6;for(let f=0;f<c;f++)a[f]!==void 0&&l++;return l===c}function s(a){const l=a.target;l.removeEventListener("dispose",s);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function zv(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&Ys("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function Ov(n,e,t,i){const r={},s=new WeakMap;function o(h){const u=h.target;u.index!==null&&e.remove(u.index);for(const m in u.attributes)e.remove(u.attributes[m]);u.removeEventListener("dispose",o),delete r[u.id];const d=s.get(u);d&&(e.remove(d),s.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function a(h,u){return r[u.id]===!0||(u.addEventListener("dispose",o),r[u.id]=!0,t.memory.geometries++),u}function l(h){const u=h.attributes;for(const d in u)e.update(u[d],n.ARRAY_BUFFER)}function c(h){const u=[],d=h.index,m=h.attributes.position;let _=0;if(d!==null){const x=d.array;_=d.version;for(let M=0,v=x.length;M<v;M+=3){const w=x[M+0],A=x[M+1],T=x[M+2];u.push(w,A,A,T,T,w)}}else if(m!==void 0){const x=m.array;_=m.version;for(let M=0,v=x.length/3-1;M<v;M+=3){const w=M+0,A=M+1,T=M+2;u.push(w,A,A,T,T,w)}}else return;const g=new(nd(u)?od:sd)(u,1);g.version=_;const p=s.get(h);p&&e.remove(p),s.set(h,g)}function f(h){const u=s.get(h);if(u){const d=h.index;d!==null&&u.version<d.version&&c(h)}else c(h);return s.get(h)}return{get:a,update:l,getWireframeAttribute:f}}function Bv(n,e,t){let i;function r(u){i=u}let s,o;function a(u){s=u.type,o=u.bytesPerElement}function l(u,d){n.drawElements(i,d,s,u*o),t.update(d,i,1)}function c(u,d,m){m!==0&&(n.drawElementsInstanced(i,d,s,u*o,m),t.update(d,i,m))}function f(u,d,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,s,u,0,m);let g=0;for(let p=0;p<m;p++)g+=d[p];t.update(g,i,1)}function h(u,d,m,_){if(m===0)return;const g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<u.length;p++)c(u[p]/o,d[p],_[p]);else{g.multiDrawElementsInstancedWEBGL(i,d,0,s,u,0,_,0,m);let p=0;for(let x=0;x<m;x++)p+=d[x]*_[x];t.update(p,i,1)}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=f,this.renderMultiDrawInstances=h}function kv(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function Hv(n,e,t){const i=new WeakMap,r=new Dt;function s(o,a,l){const c=o.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=f!==void 0?f.length:0;let u=i.get(a);if(u===void 0||u.count!==h){let S=function(){R.dispose(),i.delete(a),a.removeEventListener("dispose",S)};var d=S;u!==void 0&&u.texture.dispose();const m=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],M=a.morphAttributes.color||[];let v=0;m===!0&&(v=1),_===!0&&(v=2),g===!0&&(v=3);let w=a.attributes.position.count*v,A=1;w>e.maxTextureSize&&(A=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);const T=new Float32Array(w*A*4*h),R=new id(T,w,A,h);R.type=ti,R.needsUpdate=!0;const y=v*4;for(let D=0;D<h;D++){const L=p[D],k=x[D],V=M[D],W=w*A*4*D;for(let Y=0;Y<L.count;Y++){const Q=Y*y;m===!0&&(r.fromBufferAttribute(L,Y),T[W+Q+0]=r.x,T[W+Q+1]=r.y,T[W+Q+2]=r.z,T[W+Q+3]=0),_===!0&&(r.fromBufferAttribute(k,Y),T[W+Q+4]=r.x,T[W+Q+5]=r.y,T[W+Q+6]=r.z,T[W+Q+7]=0),g===!0&&(r.fromBufferAttribute(V,Y),T[W+Q+8]=r.x,T[W+Q+9]=r.y,T[W+Q+10]=r.z,T[W+Q+11]=V.itemSize===4?r.w:1)}}u={count:h,texture:R,size:new Ke(w,A)},i.set(a,u),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let m=0;for(let g=0;g<c.length;g++)m+=c[g];const _=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(n,"morphTargetBaseInfluence",_),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:s}}function Vv(n,e,t,i){let r=new WeakMap;function s(l){const c=i.render.frame,f=l.geometry,h=e.get(l,f);if(r.get(h)!==c&&(e.update(h),r.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){const u=l.skeleton;r.get(u)!==c&&(u.update(),r.set(u,c))}return h}function o(){r=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:o}}const _d=new tn,Ph=new ba(1,1),vd=new id,xd=new m0,Md=new cd,Dh=[],Ih=[],Lh=new Float32Array(16),Uh=new Float32Array(9),Nh=new Float32Array(4);function us(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=Dh[r];if(s===void 0&&(s=new Float32Array(r),Dh[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function Gt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Wt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Aa(n,e){let t=Ih[e];t===void 0&&(t=new Int32Array(e),Ih[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Gv(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Wv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;n.uniform2fv(this.addr,e),Wt(t,e)}}function Xv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Gt(t,e))return;n.uniform3fv(this.addr,e),Wt(t,e)}}function qv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;n.uniform4fv(this.addr,e),Wt(t,e)}}function Yv(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Gt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Wt(t,e)}else{if(Gt(t,i))return;Nh.set(i),n.uniformMatrix2fv(this.addr,!1,Nh),Wt(t,i)}}function $v(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Gt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Wt(t,e)}else{if(Gt(t,i))return;Uh.set(i),n.uniformMatrix3fv(this.addr,!1,Uh),Wt(t,i)}}function jv(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Gt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Wt(t,e)}else{if(Gt(t,i))return;Lh.set(i),n.uniformMatrix4fv(this.addr,!1,Lh),Wt(t,i)}}function Kv(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Zv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;n.uniform2iv(this.addr,e),Wt(t,e)}}function Jv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Gt(t,e))return;n.uniform3iv(this.addr,e),Wt(t,e)}}function Qv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;n.uniform4iv(this.addr,e),Wt(t,e)}}function ex(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function tx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;n.uniform2uiv(this.addr,e),Wt(t,e)}}function nx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Gt(t,e))return;n.uniform3uiv(this.addr,e),Wt(t,e)}}function ix(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;n.uniform4uiv(this.addr,e),Wt(t,e)}}function rx(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(Ph.compareFunction=td,s=Ph):s=_d,t.setTexture2D(e||s,r)}function sx(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||xd,r)}function ox(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||Md,r)}function ax(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||vd,r)}function lx(n){switch(n){case 5126:return Gv;case 35664:return Wv;case 35665:return Xv;case 35666:return qv;case 35674:return Yv;case 35675:return $v;case 35676:return jv;case 5124:case 35670:return Kv;case 35667:case 35671:return Zv;case 35668:case 35672:return Jv;case 35669:case 35673:return Qv;case 5125:return ex;case 36294:return tx;case 36295:return nx;case 36296:return ix;case 35678:case 36198:case 36298:case 36306:case 35682:return rx;case 35679:case 36299:case 36307:return sx;case 35680:case 36300:case 36308:case 36293:return ox;case 36289:case 36303:case 36311:case 36292:return ax}}function cx(n,e){n.uniform1fv(this.addr,e)}function ux(n,e){const t=us(e,this.size,2);n.uniform2fv(this.addr,t)}function hx(n,e){const t=us(e,this.size,3);n.uniform3fv(this.addr,t)}function fx(n,e){const t=us(e,this.size,4);n.uniform4fv(this.addr,t)}function dx(n,e){const t=us(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function px(n,e){const t=us(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function mx(n,e){const t=us(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function gx(n,e){n.uniform1iv(this.addr,e)}function _x(n,e){n.uniform2iv(this.addr,e)}function vx(n,e){n.uniform3iv(this.addr,e)}function xx(n,e){n.uniform4iv(this.addr,e)}function Mx(n,e){n.uniform1uiv(this.addr,e)}function yx(n,e){n.uniform2uiv(this.addr,e)}function Sx(n,e){n.uniform3uiv(this.addr,e)}function Ex(n,e){n.uniform4uiv(this.addr,e)}function bx(n,e,t){const i=this.cache,r=e.length,s=Aa(t,r);Gt(i,s)||(n.uniform1iv(this.addr,s),Wt(i,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||_d,s[o])}function Tx(n,e,t){const i=this.cache,r=e.length,s=Aa(t,r);Gt(i,s)||(n.uniform1iv(this.addr,s),Wt(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||xd,s[o])}function wx(n,e,t){const i=this.cache,r=e.length,s=Aa(t,r);Gt(i,s)||(n.uniform1iv(this.addr,s),Wt(i,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||Md,s[o])}function Ax(n,e,t){const i=this.cache,r=e.length,s=Aa(t,r);Gt(i,s)||(n.uniform1iv(this.addr,s),Wt(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||vd,s[o])}function Rx(n){switch(n){case 5126:return cx;case 35664:return ux;case 35665:return hx;case 35666:return fx;case 35674:return dx;case 35675:return px;case 35676:return mx;case 5124:case 35670:return gx;case 35667:case 35671:return _x;case 35668:case 35672:return vx;case 35669:case 35673:return xx;case 5125:return Mx;case 36294:return yx;case 36295:return Sx;case 36296:return Ex;case 35678:case 36198:case 36298:case 36306:case 35682:return bx;case 35679:case 36299:case 36307:return Tx;case 35680:case 36300:case 36308:case 36293:return wx;case 36289:case 36303:case 36311:case 36292:return Ax}}class Cx{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=lx(t.type)}}class Px{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Rx(t.type)}}class Dx{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,t[a.id],i)}}}const fl=/(\w+)(\])?(\[|\.)?/g;function Fh(n,e){n.seq.push(e),n.map[e.id]=e}function Ix(n,e,t){const i=n.name,r=i.length;for(fl.lastIndex=0;;){const s=fl.exec(i),o=fl.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){Fh(t,c===void 0?new Cx(a,n,e):new Px(a,n,e));break}else{let h=t.map[a];h===void 0&&(h=new Dx(a),Fh(t,h)),t=h}}}class Ho{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);Ix(s,o,this)}}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){const a=t[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in t&&i.push(o)}return i}}function zh(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const Lx=37297;let Ux=0;function Nx(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}const Oh=new Xe;function Fx(n){st._getMatrix(Oh,st.workingColorSpace,n);const e=`mat3( ${Oh.elements.map(t=>t.toFixed(4))} )`;switch(st.getTransfer(n)){case ta:return[e,"LinearTransferOETF"];case pt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Bh(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+Nx(n.getShaderSource(e),a)}else return s}function zx(n,e){const t=Fx(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Ox(n,e){let t;switch(e){case wm:t="Linear";break;case Am:t="Reinhard";break;case Rm:t="Cineon";break;case Cm:t="ACESFilmic";break;case Dm:t="AgX";break;case Im:t="Neutral";break;case Pm:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Lo=new F;function Bx(){st.getLuminanceCoefficients(Lo);const n=Lo.x.toFixed(4),e=Lo.y.toFixed(4),t=Lo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function kx(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Rs).join(`
`)}function Hx(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Vx(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),o=s.name;let a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Rs(n){return n!==""}function kh(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Hh(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Gx=/^[ \t]*#include +<([\w\d./]+)>/gm;function vc(n){return n.replace(Gx,Xx)}const Wx=new Map;function Xx(n,e){let t=Ye[e];if(t===void 0){const i=Wx.get(e);if(i!==void 0)t=Ye[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return vc(t)}const qx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Vh(n){return n.replace(qx,Yx)}function Yx(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Gh(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function $x(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===xa?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===sm?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===di&&(e="SHADOWMAP_TYPE_VSM"),e}function jx(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case ns:case is:e="ENVMAP_TYPE_CUBE";break;case Ma:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Kx(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===is&&(e="ENVMAP_MODE_REFRACTION"),e}function Zx(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Yc:e="ENVMAP_BLENDING_MULTIPLY";break;case bm:e="ENVMAP_BLENDING_MIX";break;case Tm:e="ENVMAP_BLENDING_ADD";break}return e}function Jx(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Qx(n,e,t,i){const r=n.getContext(),s=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=$x(t),c=jx(t),f=Kx(t),h=Zx(t),u=Jx(t),d=kx(t),m=Hx(s),_=r.createProgram();let g,p,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Rs).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Rs).join(`
`),p.length>0&&(p+=`
`)):(g=[Gh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Rs).join(`
`),p=[Gh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+f:"",t.envMap?"#define "+h:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ki?"#define TONE_MAPPING":"",t.toneMapping!==ki?Ye.tonemapping_pars_fragment:"",t.toneMapping!==ki?Ox("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ye.colorspace_pars_fragment,zx("linearToOutputTexel",t.outputColorSpace),Bx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Rs).join(`
`)),o=vc(o),o=kh(o,t),o=Hh(o,t),a=vc(a),a=kh(a,t),a=Hh(a,t),o=Vh(o),a=Vh(a),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===Ku?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ku?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const M=x+g+o,v=x+p+a,w=zh(r,r.VERTEX_SHADER,M),A=zh(r,r.FRAGMENT_SHADER,v);r.attachShader(_,w),r.attachShader(_,A),t.index0AttributeName!==void 0?r.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(_,0,"position"),r.linkProgram(_);function T(D){if(n.debug.checkShaderErrors){const L=r.getProgramInfoLog(_)||"",k=r.getShaderInfoLog(w)||"",V=r.getShaderInfoLog(A)||"",W=L.trim(),Y=k.trim(),Q=V.trim();let G=!0,le=!0;if(r.getProgramParameter(_,r.LINK_STATUS)===!1)if(G=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,_,w,A);else{const fe=Bh(r,w,"vertex"),Se=Bh(r,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(_,r.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+W+`
`+fe+`
`+Se)}else W!==""?console.warn("THREE.WebGLProgram: Program Info Log:",W):(Y===""||Q==="")&&(le=!1);le&&(D.diagnostics={runnable:G,programLog:W,vertexShader:{log:Y,prefix:g},fragmentShader:{log:Q,prefix:p}})}r.deleteShader(w),r.deleteShader(A),R=new Ho(r,_),y=Vx(r,_)}let R;this.getUniforms=function(){return R===void 0&&T(this),R};let y;this.getAttributes=function(){return y===void 0&&T(this),y};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=r.getProgramParameter(_,Lx)),S},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Ux++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=w,this.fragmentShader=A,this}let eM=0;class tM{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new nM(e),t.set(e,i)),i}}class nM{constructor(e){this.id=eM++,this.code=e,this.usedTimes=0}}function iM(n,e,t,i,r,s,o){const a=new ru,l=new tM,c=new Set,f=[],h=r.logarithmicDepthBuffer,u=r.vertexTextures;let d=r.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(y){return c.add(y),y===0?"uv":`uv${y}`}function g(y,S,D,L,k){const V=L.fog,W=k.geometry,Y=y.isMeshStandardMaterial?L.environment:null,Q=(y.isMeshStandardMaterial?t:e).get(y.envMap||Y),G=Q&&Q.mapping===Ma?Q.image.height:null,le=m[y.type];y.precision!==null&&(d=r.getMaxPrecision(y.precision),d!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",d,"instead."));const fe=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Se=fe!==void 0?fe.length:0;let ke=0;W.morphAttributes.position!==void 0&&(ke=1),W.morphAttributes.normal!==void 0&&(ke=2),W.morphAttributes.color!==void 0&&(ke=3);let nt,ot,Qe,J;if(le){const ut=Jn[le];nt=ut.vertexShader,ot=ut.fragmentShader}else nt=y.vertexShader,ot=y.fragmentShader,l.update(y),Qe=l.getVertexShaderID(y),J=l.getFragmentShaderID(y);const te=n.getRenderTarget(),Me=n.state.buffers.depth.getReversed(),Be=k.isInstancedMesh===!0,Pe=k.isBatchedMesh===!0,et=!!y.map,Kt=!!y.matcap,I=!!Q,Mt=!!y.aoMap,Ge=!!y.lightMap,ze=!!y.bumpMap,be=!!y.normalMap,yt=!!y.displacementMap,Te=!!y.emissiveMap,qe=!!y.metalnessMap,Xt=!!y.roughnessMap,It=y.anisotropy>0,C=y.clearcoat>0,E=y.dispersion>0,H=y.iridescence>0,Z=y.sheen>0,ne=y.transmission>0,j=It&&!!y.anisotropyMap,Ce=C&&!!y.clearcoatMap,ce=C&&!!y.clearcoatNormalMap,we=C&&!!y.clearcoatRoughnessMap,Ae=H&&!!y.iridescenceMap,se=H&&!!y.iridescenceThicknessMap,_e=Z&&!!y.sheenColorMap,Fe=Z&&!!y.sheenRoughnessMap,Re=!!y.specularMap,me=!!y.specularColorMap,We=!!y.specularIntensityMap,U=ne&&!!y.transmissionMap,oe=ne&&!!y.thicknessMap,he=!!y.gradientMap,xe=!!y.alphaMap,ie=y.alphaTest>0,ee=!!y.alphaHash,Ee=!!y.extensions;let He=ki;y.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(He=n.toneMapping);const _t={shaderID:le,shaderType:y.type,shaderName:y.name,vertexShader:nt,fragmentShader:ot,defines:y.defines,customVertexShaderID:Qe,customFragmentShaderID:J,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:d,batching:Pe,batchingColor:Pe&&k._colorsTexture!==null,instancing:Be,instancingColor:Be&&k.instanceColor!==null,instancingMorph:Be&&k.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:te===null?n.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:rs,alphaToCoverage:!!y.alphaToCoverage,map:et,matcap:Kt,envMap:I,envMapMode:I&&Q.mapping,envMapCubeUVHeight:G,aoMap:Mt,lightMap:Ge,bumpMap:ze,normalMap:be,displacementMap:u&&yt,emissiveMap:Te,normalMapObjectSpace:be&&y.normalMapType===Fm,normalMapTangentSpace:be&&y.normalMapType===eu,metalnessMap:qe,roughnessMap:Xt,anisotropy:It,anisotropyMap:j,clearcoat:C,clearcoatMap:Ce,clearcoatNormalMap:ce,clearcoatRoughnessMap:we,dispersion:E,iridescence:H,iridescenceMap:Ae,iridescenceThicknessMap:se,sheen:Z,sheenColorMap:_e,sheenRoughnessMap:Fe,specularMap:Re,specularColorMap:me,specularIntensityMap:We,transmission:ne,transmissionMap:U,thicknessMap:oe,gradientMap:he,opaque:y.transparent===!1&&y.blending===$r&&y.alphaToCoverage===!1,alphaMap:xe,alphaTest:ie,alphaHash:ee,combine:y.combine,mapUv:et&&_(y.map.channel),aoMapUv:Mt&&_(y.aoMap.channel),lightMapUv:Ge&&_(y.lightMap.channel),bumpMapUv:ze&&_(y.bumpMap.channel),normalMapUv:be&&_(y.normalMap.channel),displacementMapUv:yt&&_(y.displacementMap.channel),emissiveMapUv:Te&&_(y.emissiveMap.channel),metalnessMapUv:qe&&_(y.metalnessMap.channel),roughnessMapUv:Xt&&_(y.roughnessMap.channel),anisotropyMapUv:j&&_(y.anisotropyMap.channel),clearcoatMapUv:Ce&&_(y.clearcoatMap.channel),clearcoatNormalMapUv:ce&&_(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:we&&_(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Ae&&_(y.iridescenceMap.channel),iridescenceThicknessMapUv:se&&_(y.iridescenceThicknessMap.channel),sheenColorMapUv:_e&&_(y.sheenColorMap.channel),sheenRoughnessMapUv:Fe&&_(y.sheenRoughnessMap.channel),specularMapUv:Re&&_(y.specularMap.channel),specularColorMapUv:me&&_(y.specularColorMap.channel),specularIntensityMapUv:We&&_(y.specularIntensityMap.channel),transmissionMapUv:U&&_(y.transmissionMap.channel),thicknessMapUv:oe&&_(y.thicknessMap.channel),alphaMapUv:xe&&_(y.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(be||It),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!W.attributes.uv&&(et||xe),fog:!!V,useFog:y.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:y.flatShading===!0&&y.wireframe===!1,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:Me,skinning:k.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:Se,morphTextureStride:ke,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&D.length>0,shadowMapType:n.shadowMap.type,toneMapping:He,decodeVideoTexture:et&&y.map.isVideoTexture===!0&&st.getTransfer(y.map.colorSpace)===pt,decodeVideoTextureEmissive:Te&&y.emissiveMap.isVideoTexture===!0&&st.getTransfer(y.emissiveMap.colorSpace)===pt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===ei,flipSided:y.side===dn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Ee&&y.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ee&&y.extensions.multiDraw===!0||Pe)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return _t.vertexUv1s=c.has(1),_t.vertexUv2s=c.has(2),_t.vertexUv3s=c.has(3),c.clear(),_t}function p(y){const S=[];if(y.shaderID?S.push(y.shaderID):(S.push(y.customVertexShaderID),S.push(y.customFragmentShaderID)),y.defines!==void 0)for(const D in y.defines)S.push(D),S.push(y.defines[D]);return y.isRawShaderMaterial===!1&&(x(S,y),M(S,y),S.push(n.outputColorSpace)),S.push(y.customProgramCacheKey),S.join()}function x(y,S){y.push(S.precision),y.push(S.outputColorSpace),y.push(S.envMapMode),y.push(S.envMapCubeUVHeight),y.push(S.mapUv),y.push(S.alphaMapUv),y.push(S.lightMapUv),y.push(S.aoMapUv),y.push(S.bumpMapUv),y.push(S.normalMapUv),y.push(S.displacementMapUv),y.push(S.emissiveMapUv),y.push(S.metalnessMapUv),y.push(S.roughnessMapUv),y.push(S.anisotropyMapUv),y.push(S.clearcoatMapUv),y.push(S.clearcoatNormalMapUv),y.push(S.clearcoatRoughnessMapUv),y.push(S.iridescenceMapUv),y.push(S.iridescenceThicknessMapUv),y.push(S.sheenColorMapUv),y.push(S.sheenRoughnessMapUv),y.push(S.specularMapUv),y.push(S.specularColorMapUv),y.push(S.specularIntensityMapUv),y.push(S.transmissionMapUv),y.push(S.thicknessMapUv),y.push(S.combine),y.push(S.fogExp2),y.push(S.sizeAttenuation),y.push(S.morphTargetsCount),y.push(S.morphAttributeCount),y.push(S.numDirLights),y.push(S.numPointLights),y.push(S.numSpotLights),y.push(S.numSpotLightMaps),y.push(S.numHemiLights),y.push(S.numRectAreaLights),y.push(S.numDirLightShadows),y.push(S.numPointLightShadows),y.push(S.numSpotLightShadows),y.push(S.numSpotLightShadowsWithMaps),y.push(S.numLightProbes),y.push(S.shadowMapType),y.push(S.toneMapping),y.push(S.numClippingPlanes),y.push(S.numClipIntersection),y.push(S.depthPacking)}function M(y,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),S.gradientMap&&a.enable(22),y.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),y.push(a.mask)}function v(y){const S=m[y.type];let D;if(S){const L=Jn[S];D=R0.clone(L.uniforms)}else D=y.uniforms;return D}function w(y,S){let D;for(let L=0,k=f.length;L<k;L++){const V=f[L];if(V.cacheKey===S){D=V,++D.usedTimes;break}}return D===void 0&&(D=new Qx(n,S,y,s),f.push(D)),D}function A(y){if(--y.usedTimes===0){const S=f.indexOf(y);f[S]=f[f.length-1],f.pop(),y.destroy()}}function T(y){l.remove(y)}function R(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:v,acquireProgram:w,releaseProgram:A,releaseShaderCache:T,programs:f,dispose:R}}function rM(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,l){n.get(o)[a]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function sM(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Wh(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Xh(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(h,u,d,m,_,g){let p=n[e];return p===void 0?(p={id:h.id,object:h,geometry:u,material:d,groupOrder:m,renderOrder:h.renderOrder,z:_,group:g},n[e]=p):(p.id=h.id,p.object=h,p.geometry=u,p.material=d,p.groupOrder=m,p.renderOrder=h.renderOrder,p.z=_,p.group=g),e++,p}function a(h,u,d,m,_,g){const p=o(h,u,d,m,_,g);d.transmission>0?i.push(p):d.transparent===!0?r.push(p):t.push(p)}function l(h,u,d,m,_,g){const p=o(h,u,d,m,_,g);d.transmission>0?i.unshift(p):d.transparent===!0?r.unshift(p):t.unshift(p)}function c(h,u){t.length>1&&t.sort(h||sM),i.length>1&&i.sort(u||Wh),r.length>1&&r.sort(u||Wh)}function f(){for(let h=e,u=n.length;h<u;h++){const d=n[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:a,unshift:l,finish:f,sort:c}}function oM(){let n=new WeakMap;function e(i,r){const s=n.get(i);let o;return s===void 0?(o=new Xh,n.set(i,[o])):r>=s.length?(o=new Xh,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function aM(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new F,color:new $e};break;case"SpotLight":t={position:new F,direction:new F,color:new $e,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new $e,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new $e,groundColor:new $e};break;case"RectAreaLight":t={color:new $e,position:new F,halfWidth:new F,halfHeight:new F};break}return n[e.id]=t,t}}}function lM(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ke};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ke};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ke,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let cM=0;function uM(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function hM(n){const e=new aM,t=lM(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new F);const r=new F,s=new ft,o=new ft;function a(c){let f=0,h=0,u=0;for(let y=0;y<9;y++)i.probe[y].set(0,0,0);let d=0,m=0,_=0,g=0,p=0,x=0,M=0,v=0,w=0,A=0,T=0;c.sort(uM);for(let y=0,S=c.length;y<S;y++){const D=c[y],L=D.color,k=D.intensity,V=D.distance,W=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)f+=L.r*k,h+=L.g*k,u+=L.b*k;else if(D.isLightProbe){for(let Y=0;Y<9;Y++)i.probe[Y].addScaledVector(D.sh.coefficients[Y],k);T++}else if(D.isDirectionalLight){const Y=e.get(D);if(Y.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const Q=D.shadow,G=t.get(D);G.shadowIntensity=Q.intensity,G.shadowBias=Q.bias,G.shadowNormalBias=Q.normalBias,G.shadowRadius=Q.radius,G.shadowMapSize=Q.mapSize,i.directionalShadow[d]=G,i.directionalShadowMap[d]=W,i.directionalShadowMatrix[d]=D.shadow.matrix,x++}i.directional[d]=Y,d++}else if(D.isSpotLight){const Y=e.get(D);Y.position.setFromMatrixPosition(D.matrixWorld),Y.color.copy(L).multiplyScalar(k),Y.distance=V,Y.coneCos=Math.cos(D.angle),Y.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),Y.decay=D.decay,i.spot[_]=Y;const Q=D.shadow;if(D.map&&(i.spotLightMap[w]=D.map,w++,Q.updateMatrices(D),D.castShadow&&A++),i.spotLightMatrix[_]=Q.matrix,D.castShadow){const G=t.get(D);G.shadowIntensity=Q.intensity,G.shadowBias=Q.bias,G.shadowNormalBias=Q.normalBias,G.shadowRadius=Q.radius,G.shadowMapSize=Q.mapSize,i.spotShadow[_]=G,i.spotShadowMap[_]=W,v++}_++}else if(D.isRectAreaLight){const Y=e.get(D);Y.color.copy(L).multiplyScalar(k),Y.halfWidth.set(D.width*.5,0,0),Y.halfHeight.set(0,D.height*.5,0),i.rectArea[g]=Y,g++}else if(D.isPointLight){const Y=e.get(D);if(Y.color.copy(D.color).multiplyScalar(D.intensity),Y.distance=D.distance,Y.decay=D.decay,D.castShadow){const Q=D.shadow,G=t.get(D);G.shadowIntensity=Q.intensity,G.shadowBias=Q.bias,G.shadowNormalBias=Q.normalBias,G.shadowRadius=Q.radius,G.shadowMapSize=Q.mapSize,G.shadowCameraNear=Q.camera.near,G.shadowCameraFar=Q.camera.far,i.pointShadow[m]=G,i.pointShadowMap[m]=W,i.pointShadowMatrix[m]=D.shadow.matrix,M++}i.point[m]=Y,m++}else if(D.isHemisphereLight){const Y=e.get(D);Y.skyColor.copy(D.color).multiplyScalar(k),Y.groundColor.copy(D.groundColor).multiplyScalar(k),i.hemi[p]=Y,p++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=pe.LTC_FLOAT_1,i.rectAreaLTC2=pe.LTC_FLOAT_2):(i.rectAreaLTC1=pe.LTC_HALF_1,i.rectAreaLTC2=pe.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=h,i.ambient[2]=u;const R=i.hash;(R.directionalLength!==d||R.pointLength!==m||R.spotLength!==_||R.rectAreaLength!==g||R.hemiLength!==p||R.numDirectionalShadows!==x||R.numPointShadows!==M||R.numSpotShadows!==v||R.numSpotMaps!==w||R.numLightProbes!==T)&&(i.directional.length=d,i.spot.length=_,i.rectArea.length=g,i.point.length=m,i.hemi.length=p,i.directionalShadow.length=x,i.directionalShadowMap.length=x,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=x,i.pointShadowMatrix.length=M,i.spotLightMatrix.length=v+w-A,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=T,R.directionalLength=d,R.pointLength=m,R.spotLength=_,R.rectAreaLength=g,R.hemiLength=p,R.numDirectionalShadows=x,R.numPointShadows=M,R.numSpotShadows=v,R.numSpotMaps=w,R.numLightProbes=T,i.version=cM++)}function l(c,f){let h=0,u=0,d=0,m=0,_=0;const g=f.matrixWorldInverse;for(let p=0,x=c.length;p<x;p++){const M=c[p];if(M.isDirectionalLight){const v=i.directional[h];v.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(g),h++}else if(M.isSpotLight){const v=i.spot[d];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(g),d++}else if(M.isRectAreaLight){const v=i.rectArea[m];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(g),o.identity(),s.copy(M.matrixWorld),s.premultiply(g),o.extractRotation(s),v.halfWidth.set(M.width*.5,0,0),v.halfHeight.set(0,M.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),m++}else if(M.isPointLight){const v=i.point[u];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(g),u++}else if(M.isHemisphereLight){const v=i.hemi[_];v.direction.setFromMatrixPosition(M.matrixWorld),v.direction.transformDirection(g),_++}}}return{setup:a,setupView:l,state:i}}function qh(n){const e=new hM(n),t=[],i=[];function r(f){c.camera=f,t.length=0,i.length=0}function s(f){t.push(f)}function o(f){i.push(f)}function a(){e.setup(t)}function l(f){e.setupView(t,f)}const c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function fM(n){let e=new WeakMap;function t(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new qh(n),e.set(r,[a])):s>=o.length?(a=new qh(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}const dM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,pM=`uniform sampler2D shadow_pass;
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
}`;function mM(n,e,t){let i=new Sa;const r=new Ke,s=new Ke,o=new Dt,a=new O0({depthPacking:Nm}),l=new B0,c={},f=t.maxTextureSize,h={[Vi]:dn,[dn]:Vi,[ei]:ei},u=new Si({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ke},radius:{value:4}},vertexShader:dM,fragmentShader:pM}),d=u.clone();d.defines.HORIZONTAL_PASS=1;const m=new ln;m.setAttribute("position",new Pn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new zt(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=xa;let p=this.type;this.render=function(A,T,R){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;const y=n.getRenderTarget(),S=n.getActiveCubeFace(),D=n.getActiveMipmapLevel(),L=n.state;L.setBlending(Bi),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);const k=p!==di&&this.type===di,V=p===di&&this.type!==di;for(let W=0,Y=A.length;W<Y;W++){const Q=A[W],G=Q.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;r.copy(G.mapSize);const le=G.getFrameExtents();if(r.multiply(le),s.copy(G.mapSize),(r.x>f||r.y>f)&&(r.x>f&&(s.x=Math.floor(f/le.x),r.x=s.x*le.x,G.mapSize.x=s.x),r.y>f&&(s.y=Math.floor(f/le.y),r.y=s.y*le.y,G.mapSize.y=s.y)),G.map===null||k===!0||V===!0){const Se=this.type!==di?{minFilter:yn,magFilter:yn}:{};G.map!==null&&G.map.dispose(),G.map=new yi(r.x,r.y,Se),G.map.texture.name=Q.name+".shadowMap",G.camera.updateProjectionMatrix()}n.setRenderTarget(G.map),n.clear();const fe=G.getViewportCount();for(let Se=0;Se<fe;Se++){const ke=G.getViewport(Se);o.set(s.x*ke.x,s.y*ke.y,s.x*ke.z,s.y*ke.w),L.viewport(o),G.updateMatrices(Q,Se),i=G.getFrustum(),v(T,R,G.camera,Q,this.type)}G.isPointLightShadow!==!0&&this.type===di&&x(G,R),G.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(y,S,D)};function x(A,T){const R=e.update(_);u.defines.VSM_SAMPLES!==A.blurSamples&&(u.defines.VSM_SAMPLES=A.blurSamples,d.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new yi(r.x,r.y)),u.uniforms.shadow_pass.value=A.map.texture,u.uniforms.resolution.value=A.mapSize,u.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(T,null,R,u,_,null),d.uniforms.shadow_pass.value=A.mapPass.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(T,null,R,d,_,null)}function M(A,T,R,y){let S=null;const D=R.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(D!==void 0)S=D;else if(S=R.isPointLight===!0?l:a,n.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){const L=S.uuid,k=T.uuid;let V=c[L];V===void 0&&(V={},c[L]=V);let W=V[k];W===void 0&&(W=S.clone(),V[k]=W,T.addEventListener("dispose",w)),S=W}if(S.visible=T.visible,S.wireframe=T.wireframe,y===di?S.side=T.shadowSide!==null?T.shadowSide:T.side:S.side=T.shadowSide!==null?T.shadowSide:h[T.side],S.alphaMap=T.alphaMap,S.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,S.map=T.map,S.clipShadows=T.clipShadows,S.clippingPlanes=T.clippingPlanes,S.clipIntersection=T.clipIntersection,S.displacementMap=T.displacementMap,S.displacementScale=T.displacementScale,S.displacementBias=T.displacementBias,S.wireframeLinewidth=T.wireframeLinewidth,S.linewidth=T.linewidth,R.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const L=n.properties.get(S);L.light=R}return S}function v(A,T,R,y,S){if(A.visible===!1)return;if(A.layers.test(T.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&S===di)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,A.matrixWorld);const k=e.update(A),V=A.material;if(Array.isArray(V)){const W=k.groups;for(let Y=0,Q=W.length;Y<Q;Y++){const G=W[Y],le=V[G.materialIndex];if(le&&le.visible){const fe=M(A,le,y,S);A.onBeforeShadow(n,A,T,R,k,fe,G),n.renderBufferDirect(R,null,k,fe,A,G),A.onAfterShadow(n,A,T,R,k,fe,G)}}}else if(V.visible){const W=M(A,V,y,S);A.onBeforeShadow(n,A,T,R,k,W,null),n.renderBufferDirect(R,null,k,W,A,null),A.onAfterShadow(n,A,T,R,k,W,null)}}const L=A.children;for(let k=0,V=L.length;k<V;k++)v(L[k],T,R,y,S)}function w(A){A.target.removeEventListener("dispose",w);for(const R in c){const y=c[R],S=A.target.uuid;S in y&&(y[S].dispose(),delete y[S])}}}const gM={[Il]:Ll,[Ul]:zl,[Nl]:Ol,[ts]:Fl,[Ll]:Il,[zl]:Ul,[Ol]:Nl,[Fl]:ts};function _M(n,e){function t(){let U=!1;const oe=new Dt;let he=null;const xe=new Dt(0,0,0,0);return{setMask:function(ie){he!==ie&&!U&&(n.colorMask(ie,ie,ie,ie),he=ie)},setLocked:function(ie){U=ie},setClear:function(ie,ee,Ee,He,_t){_t===!0&&(ie*=He,ee*=He,Ee*=He),oe.set(ie,ee,Ee,He),xe.equals(oe)===!1&&(n.clearColor(ie,ee,Ee,He),xe.copy(oe))},reset:function(){U=!1,he=null,xe.set(-1,0,0,0)}}}function i(){let U=!1,oe=!1,he=null,xe=null,ie=null;return{setReversed:function(ee){if(oe!==ee){const Ee=e.get("EXT_clip_control");ee?Ee.clipControlEXT(Ee.LOWER_LEFT_EXT,Ee.ZERO_TO_ONE_EXT):Ee.clipControlEXT(Ee.LOWER_LEFT_EXT,Ee.NEGATIVE_ONE_TO_ONE_EXT),oe=ee;const He=ie;ie=null,this.setClear(He)}},getReversed:function(){return oe},setTest:function(ee){ee?te(n.DEPTH_TEST):Me(n.DEPTH_TEST)},setMask:function(ee){he!==ee&&!U&&(n.depthMask(ee),he=ee)},setFunc:function(ee){if(oe&&(ee=gM[ee]),xe!==ee){switch(ee){case Il:n.depthFunc(n.NEVER);break;case Ll:n.depthFunc(n.ALWAYS);break;case Ul:n.depthFunc(n.LESS);break;case ts:n.depthFunc(n.LEQUAL);break;case Nl:n.depthFunc(n.EQUAL);break;case Fl:n.depthFunc(n.GEQUAL);break;case zl:n.depthFunc(n.GREATER);break;case Ol:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}xe=ee}},setLocked:function(ee){U=ee},setClear:function(ee){ie!==ee&&(oe&&(ee=1-ee),n.clearDepth(ee),ie=ee)},reset:function(){U=!1,he=null,xe=null,ie=null,oe=!1}}}function r(){let U=!1,oe=null,he=null,xe=null,ie=null,ee=null,Ee=null,He=null,_t=null;return{setTest:function(ut){U||(ut?te(n.STENCIL_TEST):Me(n.STENCIL_TEST))},setMask:function(ut){oe!==ut&&!U&&(n.stencilMask(ut),oe=ut)},setFunc:function(ut,ai,jn){(he!==ut||xe!==ai||ie!==jn)&&(n.stencilFunc(ut,ai,jn),he=ut,xe=ai,ie=jn)},setOp:function(ut,ai,jn){(ee!==ut||Ee!==ai||He!==jn)&&(n.stencilOp(ut,ai,jn),ee=ut,Ee=ai,He=jn)},setLocked:function(ut){U=ut},setClear:function(ut){_t!==ut&&(n.clearStencil(ut),_t=ut)},reset:function(){U=!1,oe=null,he=null,xe=null,ie=null,ee=null,Ee=null,He=null,_t=null}}}const s=new t,o=new i,a=new r,l=new WeakMap,c=new WeakMap;let f={},h={},u=new WeakMap,d=[],m=null,_=!1,g=null,p=null,x=null,M=null,v=null,w=null,A=null,T=new $e(0,0,0),R=0,y=!1,S=null,D=null,L=null,k=null,V=null;const W=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Y=!1,Q=0;const G=n.getParameter(n.VERSION);G.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(G)[1]),Y=Q>=1):G.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),Y=Q>=2);let le=null,fe={};const Se=n.getParameter(n.SCISSOR_BOX),ke=n.getParameter(n.VIEWPORT),nt=new Dt().fromArray(Se),ot=new Dt().fromArray(ke);function Qe(U,oe,he,xe){const ie=new Uint8Array(4),ee=n.createTexture();n.bindTexture(U,ee),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ee=0;Ee<he;Ee++)U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY?n.texImage3D(oe,0,n.RGBA,1,1,xe,0,n.RGBA,n.UNSIGNED_BYTE,ie):n.texImage2D(oe+Ee,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ie);return ee}const J={};J[n.TEXTURE_2D]=Qe(n.TEXTURE_2D,n.TEXTURE_2D,1),J[n.TEXTURE_CUBE_MAP]=Qe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),J[n.TEXTURE_2D_ARRAY]=Qe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),J[n.TEXTURE_3D]=Qe(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),te(n.DEPTH_TEST),o.setFunc(ts),ze(!1),be(Wu),te(n.CULL_FACE),Mt(Bi);function te(U){f[U]!==!0&&(n.enable(U),f[U]=!0)}function Me(U){f[U]!==!1&&(n.disable(U),f[U]=!1)}function Be(U,oe){return h[U]!==oe?(n.bindFramebuffer(U,oe),h[U]=oe,U===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=oe),U===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=oe),!0):!1}function Pe(U,oe){let he=d,xe=!1;if(U){he=u.get(oe),he===void 0&&(he=[],u.set(oe,he));const ie=U.textures;if(he.length!==ie.length||he[0]!==n.COLOR_ATTACHMENT0){for(let ee=0,Ee=ie.length;ee<Ee;ee++)he[ee]=n.COLOR_ATTACHMENT0+ee;he.length=ie.length,xe=!0}}else he[0]!==n.BACK&&(he[0]=n.BACK,xe=!0);xe&&n.drawBuffers(he)}function et(U){return m!==U?(n.useProgram(U),m=U,!0):!1}const Kt={[rr]:n.FUNC_ADD,[am]:n.FUNC_SUBTRACT,[lm]:n.FUNC_REVERSE_SUBTRACT};Kt[cm]=n.MIN,Kt[um]=n.MAX;const I={[hm]:n.ZERO,[fm]:n.ONE,[dm]:n.SRC_COLOR,[Pl]:n.SRC_ALPHA,[xm]:n.SRC_ALPHA_SATURATE,[_m]:n.DST_COLOR,[mm]:n.DST_ALPHA,[pm]:n.ONE_MINUS_SRC_COLOR,[Dl]:n.ONE_MINUS_SRC_ALPHA,[vm]:n.ONE_MINUS_DST_COLOR,[gm]:n.ONE_MINUS_DST_ALPHA,[Mm]:n.CONSTANT_COLOR,[ym]:n.ONE_MINUS_CONSTANT_COLOR,[Sm]:n.CONSTANT_ALPHA,[Em]:n.ONE_MINUS_CONSTANT_ALPHA};function Mt(U,oe,he,xe,ie,ee,Ee,He,_t,ut){if(U===Bi){_===!0&&(Me(n.BLEND),_=!1);return}if(_===!1&&(te(n.BLEND),_=!0),U!==om){if(U!==g||ut!==y){if((p!==rr||v!==rr)&&(n.blendEquation(n.FUNC_ADD),p=rr,v=rr),ut)switch(U){case $r:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Xu:n.blendFunc(n.ONE,n.ONE);break;case qu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Yu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case $r:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Xu:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case qu:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Yu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}x=null,M=null,w=null,A=null,T.set(0,0,0),R=0,g=U,y=ut}return}ie=ie||oe,ee=ee||he,Ee=Ee||xe,(oe!==p||ie!==v)&&(n.blendEquationSeparate(Kt[oe],Kt[ie]),p=oe,v=ie),(he!==x||xe!==M||ee!==w||Ee!==A)&&(n.blendFuncSeparate(I[he],I[xe],I[ee],I[Ee]),x=he,M=xe,w=ee,A=Ee),(He.equals(T)===!1||_t!==R)&&(n.blendColor(He.r,He.g,He.b,_t),T.copy(He),R=_t),g=U,y=!1}function Ge(U,oe){U.side===ei?Me(n.CULL_FACE):te(n.CULL_FACE);let he=U.side===dn;oe&&(he=!he),ze(he),U.blending===$r&&U.transparent===!1?Mt(Bi):Mt(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),s.setMask(U.colorWrite);const xe=U.stencilWrite;a.setTest(xe),xe&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Te(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?te(n.SAMPLE_ALPHA_TO_COVERAGE):Me(n.SAMPLE_ALPHA_TO_COVERAGE)}function ze(U){S!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),S=U)}function be(U){U!==nm?(te(n.CULL_FACE),U!==D&&(U===Wu?n.cullFace(n.BACK):U===im?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Me(n.CULL_FACE),D=U}function yt(U){U!==L&&(Y&&n.lineWidth(U),L=U)}function Te(U,oe,he){U?(te(n.POLYGON_OFFSET_FILL),(k!==oe||V!==he)&&(n.polygonOffset(oe,he),k=oe,V=he)):Me(n.POLYGON_OFFSET_FILL)}function qe(U){U?te(n.SCISSOR_TEST):Me(n.SCISSOR_TEST)}function Xt(U){U===void 0&&(U=n.TEXTURE0+W-1),le!==U&&(n.activeTexture(U),le=U)}function It(U,oe,he){he===void 0&&(le===null?he=n.TEXTURE0+W-1:he=le);let xe=fe[he];xe===void 0&&(xe={type:void 0,texture:void 0},fe[he]=xe),(xe.type!==U||xe.texture!==oe)&&(le!==he&&(n.activeTexture(he),le=he),n.bindTexture(U,oe||J[U]),xe.type=U,xe.texture=oe)}function C(){const U=fe[le];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function E(){try{n.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function H(){try{n.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Z(){try{n.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ne(){try{n.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function j(){try{n.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ce(){try{n.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ce(){try{n.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function we(){try{n.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ae(){try{n.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function se(){try{n.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function _e(U){nt.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),nt.copy(U))}function Fe(U){ot.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),ot.copy(U))}function Re(U,oe){let he=c.get(oe);he===void 0&&(he=new WeakMap,c.set(oe,he));let xe=he.get(U);xe===void 0&&(xe=n.getUniformBlockIndex(oe,U.name),he.set(U,xe))}function me(U,oe){const xe=c.get(oe).get(U);l.get(oe)!==xe&&(n.uniformBlockBinding(oe,xe,U.__bindingPointIndex),l.set(oe,xe))}function We(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),f={},le=null,fe={},h={},u=new WeakMap,d=[],m=null,_=!1,g=null,p=null,x=null,M=null,v=null,w=null,A=null,T=new $e(0,0,0),R=0,y=!1,S=null,D=null,L=null,k=null,V=null,nt.set(0,0,n.canvas.width,n.canvas.height),ot.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:te,disable:Me,bindFramebuffer:Be,drawBuffers:Pe,useProgram:et,setBlending:Mt,setMaterial:Ge,setFlipSided:ze,setCullFace:be,setLineWidth:yt,setPolygonOffset:Te,setScissorTest:qe,activeTexture:Xt,bindTexture:It,unbindTexture:C,compressedTexImage2D:E,compressedTexImage3D:H,texImage2D:Ae,texImage3D:se,updateUBOMapping:Re,uniformBlockBinding:me,texStorage2D:ce,texStorage3D:we,texSubImage2D:Z,texSubImage3D:ne,compressedTexSubImage2D:j,compressedTexSubImage3D:Ce,scissor:_e,viewport:Fe,reset:We}}function vM(n,e,t,i,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ke,f=new WeakMap;let h;const u=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(C,E){return d?new OffscreenCanvas(C,E):ia("canvas")}function _(C,E,H){let Z=1;const ne=It(C);if((ne.width>H||ne.height>H)&&(Z=H/Math.max(ne.width,ne.height)),Z<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const j=Math.floor(Z*ne.width),Ce=Math.floor(Z*ne.height);h===void 0&&(h=m(j,Ce));const ce=E?m(j,Ce):h;return ce.width=j,ce.height=Ce,ce.getContext("2d").drawImage(C,0,0,j,Ce),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+j+"x"+Ce+")."),ce}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),C;return C}function g(C){return C.generateMipmaps}function p(C){n.generateMipmap(C)}function x(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(C,E,H,Z,ne=!1){if(C!==null){if(n[C]!==void 0)return n[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let j=E;if(E===n.RED&&(H===n.FLOAT&&(j=n.R32F),H===n.HALF_FLOAT&&(j=n.R16F),H===n.UNSIGNED_BYTE&&(j=n.R8)),E===n.RED_INTEGER&&(H===n.UNSIGNED_BYTE&&(j=n.R8UI),H===n.UNSIGNED_SHORT&&(j=n.R16UI),H===n.UNSIGNED_INT&&(j=n.R32UI),H===n.BYTE&&(j=n.R8I),H===n.SHORT&&(j=n.R16I),H===n.INT&&(j=n.R32I)),E===n.RG&&(H===n.FLOAT&&(j=n.RG32F),H===n.HALF_FLOAT&&(j=n.RG16F),H===n.UNSIGNED_BYTE&&(j=n.RG8)),E===n.RG_INTEGER&&(H===n.UNSIGNED_BYTE&&(j=n.RG8UI),H===n.UNSIGNED_SHORT&&(j=n.RG16UI),H===n.UNSIGNED_INT&&(j=n.RG32UI),H===n.BYTE&&(j=n.RG8I),H===n.SHORT&&(j=n.RG16I),H===n.INT&&(j=n.RG32I)),E===n.RGB_INTEGER&&(H===n.UNSIGNED_BYTE&&(j=n.RGB8UI),H===n.UNSIGNED_SHORT&&(j=n.RGB16UI),H===n.UNSIGNED_INT&&(j=n.RGB32UI),H===n.BYTE&&(j=n.RGB8I),H===n.SHORT&&(j=n.RGB16I),H===n.INT&&(j=n.RGB32I)),E===n.RGBA_INTEGER&&(H===n.UNSIGNED_BYTE&&(j=n.RGBA8UI),H===n.UNSIGNED_SHORT&&(j=n.RGBA16UI),H===n.UNSIGNED_INT&&(j=n.RGBA32UI),H===n.BYTE&&(j=n.RGBA8I),H===n.SHORT&&(j=n.RGBA16I),H===n.INT&&(j=n.RGBA32I)),E===n.RGB&&(H===n.UNSIGNED_INT_5_9_9_9_REV&&(j=n.RGB9_E5),H===n.UNSIGNED_INT_10F_11F_11F_REV&&(j=n.R11F_G11F_B10F)),E===n.RGBA){const Ce=ne?ta:st.getTransfer(Z);H===n.FLOAT&&(j=n.RGBA32F),H===n.HALF_FLOAT&&(j=n.RGBA16F),H===n.UNSIGNED_BYTE&&(j=Ce===pt?n.SRGB8_ALPHA8:n.RGBA8),H===n.UNSIGNED_SHORT_4_4_4_4&&(j=n.RGBA4),H===n.UNSIGNED_SHORT_5_5_5_1&&(j=n.RGB5_A1)}return(j===n.R16F||j===n.R32F||j===n.RG16F||j===n.RG32F||j===n.RGBA16F||j===n.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function v(C,E){let H;return C?E===null||E===yr||E===Gs?H=n.DEPTH24_STENCIL8:E===ti?H=n.DEPTH32F_STENCIL8:E===Vs&&(H=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===yr||E===Gs?H=n.DEPTH_COMPONENT24:E===ti?H=n.DEPTH_COMPONENT32F:E===Vs&&(H=n.DEPTH_COMPONENT16),H}function w(C,E){return g(C)===!0||C.isFramebufferTexture&&C.minFilter!==yn&&C.minFilter!==Wn?Math.log2(Math.max(E.width,E.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?E.mipmaps.length:1}function A(C){const E=C.target;E.removeEventListener("dispose",A),R(E),E.isVideoTexture&&f.delete(E)}function T(C){const E=C.target;E.removeEventListener("dispose",T),S(E)}function R(C){const E=i.get(C);if(E.__webglInit===void 0)return;const H=C.source,Z=u.get(H);if(Z){const ne=Z[E.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&y(C),Object.keys(Z).length===0&&u.delete(H)}i.remove(C)}function y(C){const E=i.get(C);n.deleteTexture(E.__webglTexture);const H=C.source,Z=u.get(H);delete Z[E.__cacheKey],o.memory.textures--}function S(C){const E=i.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),i.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(E.__webglFramebuffer[Z]))for(let ne=0;ne<E.__webglFramebuffer[Z].length;ne++)n.deleteFramebuffer(E.__webglFramebuffer[Z][ne]);else n.deleteFramebuffer(E.__webglFramebuffer[Z]);E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer[Z])}else{if(Array.isArray(E.__webglFramebuffer))for(let Z=0;Z<E.__webglFramebuffer.length;Z++)n.deleteFramebuffer(E.__webglFramebuffer[Z]);else n.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&n.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let Z=0;Z<E.__webglColorRenderbuffer.length;Z++)E.__webglColorRenderbuffer[Z]&&n.deleteRenderbuffer(E.__webglColorRenderbuffer[Z]);E.__webglDepthRenderbuffer&&n.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const H=C.textures;for(let Z=0,ne=H.length;Z<ne;Z++){const j=i.get(H[Z]);j.__webglTexture&&(n.deleteTexture(j.__webglTexture),o.memory.textures--),i.remove(H[Z])}i.remove(C)}let D=0;function L(){D=0}function k(){const C=D;return C>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+r.maxTextures),D+=1,C}function V(C){const E=[];return E.push(C.wrapS),E.push(C.wrapT),E.push(C.wrapR||0),E.push(C.magFilter),E.push(C.minFilter),E.push(C.anisotropy),E.push(C.internalFormat),E.push(C.format),E.push(C.type),E.push(C.generateMipmaps),E.push(C.premultiplyAlpha),E.push(C.flipY),E.push(C.unpackAlignment),E.push(C.colorSpace),E.join()}function W(C,E){const H=i.get(C);if(C.isVideoTexture&&qe(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&H.__version!==C.version){const Z=C.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(H,C,E);return}}else C.isExternalTexture&&(H.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,H.__webglTexture,n.TEXTURE0+E)}function Y(C,E){const H=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&H.__version!==C.version){J(H,C,E);return}t.bindTexture(n.TEXTURE_2D_ARRAY,H.__webglTexture,n.TEXTURE0+E)}function Q(C,E){const H=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&H.__version!==C.version){J(H,C,E);return}t.bindTexture(n.TEXTURE_3D,H.__webglTexture,n.TEXTURE0+E)}function G(C,E){const H=i.get(C);if(C.version>0&&H.__version!==C.version){te(H,C,E);return}t.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture,n.TEXTURE0+E)}const le={[Hl]:n.REPEAT,[gr]:n.CLAMP_TO_EDGE,[Vl]:n.MIRRORED_REPEAT},fe={[yn]:n.NEAREST,[Lm]:n.NEAREST_MIPMAP_NEAREST,[ho]:n.NEAREST_MIPMAP_LINEAR,[Wn]:n.LINEAR,[za]:n.LINEAR_MIPMAP_NEAREST,[_r]:n.LINEAR_MIPMAP_LINEAR},Se={[zm]:n.NEVER,[Gm]:n.ALWAYS,[Om]:n.LESS,[td]:n.LEQUAL,[Bm]:n.EQUAL,[Vm]:n.GEQUAL,[km]:n.GREATER,[Hm]:n.NOTEQUAL};function ke(C,E){if(E.type===ti&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===Wn||E.magFilter===za||E.magFilter===ho||E.magFilter===_r||E.minFilter===Wn||E.minFilter===za||E.minFilter===ho||E.minFilter===_r)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(C,n.TEXTURE_WRAP_S,le[E.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,le[E.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,le[E.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,fe[E.magFilter]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,fe[E.minFilter]),E.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,Se[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===yn||E.minFilter!==ho&&E.minFilter!==_r||E.type===ti&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){const H=e.get("EXT_texture_filter_anisotropic");n.texParameterf(C,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,r.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function nt(C,E){let H=!1;C.__webglInit===void 0&&(C.__webglInit=!0,E.addEventListener("dispose",A));const Z=E.source;let ne=u.get(Z);ne===void 0&&(ne={},u.set(Z,ne));const j=V(E);if(j!==C.__cacheKey){ne[j]===void 0&&(ne[j]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,H=!0),ne[j].usedTimes++;const Ce=ne[C.__cacheKey];Ce!==void 0&&(ne[C.__cacheKey].usedTimes--,Ce.usedTimes===0&&y(E)),C.__cacheKey=j,C.__webglTexture=ne[j].texture}return H}function ot(C,E,H){return Math.floor(Math.floor(C/H)/E)}function Qe(C,E,H,Z){const j=C.updateRanges;if(j.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,E.width,E.height,H,Z,E.data);else{j.sort((se,_e)=>se.start-_e.start);let Ce=0;for(let se=1;se<j.length;se++){const _e=j[Ce],Fe=j[se],Re=_e.start+_e.count,me=ot(Fe.start,E.width,4),We=ot(_e.start,E.width,4);Fe.start<=Re+1&&me===We&&ot(Fe.start+Fe.count-1,E.width,4)===me?_e.count=Math.max(_e.count,Fe.start+Fe.count-_e.start):(++Ce,j[Ce]=Fe)}j.length=Ce+1;const ce=n.getParameter(n.UNPACK_ROW_LENGTH),we=n.getParameter(n.UNPACK_SKIP_PIXELS),Ae=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,E.width);for(let se=0,_e=j.length;se<_e;se++){const Fe=j[se],Re=Math.floor(Fe.start/4),me=Math.ceil(Fe.count/4),We=Re%E.width,U=Math.floor(Re/E.width),oe=me,he=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,We),n.pixelStorei(n.UNPACK_SKIP_ROWS,U),t.texSubImage2D(n.TEXTURE_2D,0,We,U,oe,he,H,Z,E.data)}C.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,ce),n.pixelStorei(n.UNPACK_SKIP_PIXELS,we),n.pixelStorei(n.UNPACK_SKIP_ROWS,Ae)}}function J(C,E,H){let Z=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(Z=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(Z=n.TEXTURE_3D);const ne=nt(C,E),j=E.source;t.bindTexture(Z,C.__webglTexture,n.TEXTURE0+H);const Ce=i.get(j);if(j.version!==Ce.__version||ne===!0){t.activeTexture(n.TEXTURE0+H);const ce=st.getPrimaries(st.workingColorSpace),we=E.colorSpace===Ni?null:st.getPrimaries(E.colorSpace),Ae=E.colorSpace===Ni||ce===we?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ae);let se=_(E.image,!1,r.maxTextureSize);se=Xt(E,se);const _e=s.convert(E.format,E.colorSpace),Fe=s.convert(E.type);let Re=M(E.internalFormat,_e,Fe,E.colorSpace,E.isVideoTexture);ke(Z,E);let me;const We=E.mipmaps,U=E.isVideoTexture!==!0,oe=Ce.__version===void 0||ne===!0,he=j.dataReady,xe=w(E,se);if(E.isDepthTexture)Re=v(E.format===Xs,E.type),oe&&(U?t.texStorage2D(n.TEXTURE_2D,1,Re,se.width,se.height):t.texImage2D(n.TEXTURE_2D,0,Re,se.width,se.height,0,_e,Fe,null));else if(E.isDataTexture)if(We.length>0){U&&oe&&t.texStorage2D(n.TEXTURE_2D,xe,Re,We[0].width,We[0].height);for(let ie=0,ee=We.length;ie<ee;ie++)me=We[ie],U?he&&t.texSubImage2D(n.TEXTURE_2D,ie,0,0,me.width,me.height,_e,Fe,me.data):t.texImage2D(n.TEXTURE_2D,ie,Re,me.width,me.height,0,_e,Fe,me.data);E.generateMipmaps=!1}else U?(oe&&t.texStorage2D(n.TEXTURE_2D,xe,Re,se.width,se.height),he&&Qe(E,se,_e,Fe)):t.texImage2D(n.TEXTURE_2D,0,Re,se.width,se.height,0,_e,Fe,se.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){U&&oe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,xe,Re,We[0].width,We[0].height,se.depth);for(let ie=0,ee=We.length;ie<ee;ie++)if(me=We[ie],E.format!==Xn)if(_e!==null)if(U){if(he)if(E.layerUpdates.size>0){const Ee=Sh(me.width,me.height,E.format,E.type);for(const He of E.layerUpdates){const _t=me.data.subarray(He*Ee/me.data.BYTES_PER_ELEMENT,(He+1)*Ee/me.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ie,0,0,He,me.width,me.height,1,_e,_t)}E.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ie,0,0,0,me.width,me.height,se.depth,_e,me.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ie,Re,me.width,me.height,se.depth,0,me.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else U?he&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ie,0,0,0,me.width,me.height,se.depth,_e,Fe,me.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ie,Re,me.width,me.height,se.depth,0,_e,Fe,me.data)}else{U&&oe&&t.texStorage2D(n.TEXTURE_2D,xe,Re,We[0].width,We[0].height);for(let ie=0,ee=We.length;ie<ee;ie++)me=We[ie],E.format!==Xn?_e!==null?U?he&&t.compressedTexSubImage2D(n.TEXTURE_2D,ie,0,0,me.width,me.height,_e,me.data):t.compressedTexImage2D(n.TEXTURE_2D,ie,Re,me.width,me.height,0,me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?he&&t.texSubImage2D(n.TEXTURE_2D,ie,0,0,me.width,me.height,_e,Fe,me.data):t.texImage2D(n.TEXTURE_2D,ie,Re,me.width,me.height,0,_e,Fe,me.data)}else if(E.isDataArrayTexture)if(U){if(oe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,xe,Re,se.width,se.height,se.depth),he)if(E.layerUpdates.size>0){const ie=Sh(se.width,se.height,E.format,E.type);for(const ee of E.layerUpdates){const Ee=se.data.subarray(ee*ie/se.data.BYTES_PER_ELEMENT,(ee+1)*ie/se.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ee,se.width,se.height,1,_e,Fe,Ee)}E.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,_e,Fe,se.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Re,se.width,se.height,se.depth,0,_e,Fe,se.data);else if(E.isData3DTexture)U?(oe&&t.texStorage3D(n.TEXTURE_3D,xe,Re,se.width,se.height,se.depth),he&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,_e,Fe,se.data)):t.texImage3D(n.TEXTURE_3D,0,Re,se.width,se.height,se.depth,0,_e,Fe,se.data);else if(E.isFramebufferTexture){if(oe)if(U)t.texStorage2D(n.TEXTURE_2D,xe,Re,se.width,se.height);else{let ie=se.width,ee=se.height;for(let Ee=0;Ee<xe;Ee++)t.texImage2D(n.TEXTURE_2D,Ee,Re,ie,ee,0,_e,Fe,null),ie>>=1,ee>>=1}}else if(We.length>0){if(U&&oe){const ie=It(We[0]);t.texStorage2D(n.TEXTURE_2D,xe,Re,ie.width,ie.height)}for(let ie=0,ee=We.length;ie<ee;ie++)me=We[ie],U?he&&t.texSubImage2D(n.TEXTURE_2D,ie,0,0,_e,Fe,me):t.texImage2D(n.TEXTURE_2D,ie,Re,_e,Fe,me);E.generateMipmaps=!1}else if(U){if(oe){const ie=It(se);t.texStorage2D(n.TEXTURE_2D,xe,Re,ie.width,ie.height)}he&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,_e,Fe,se)}else t.texImage2D(n.TEXTURE_2D,0,Re,_e,Fe,se);g(E)&&p(Z),Ce.__version=j.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function te(C,E,H){if(E.image.length!==6)return;const Z=nt(C,E),ne=E.source;t.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+H);const j=i.get(ne);if(ne.version!==j.__version||Z===!0){t.activeTexture(n.TEXTURE0+H);const Ce=st.getPrimaries(st.workingColorSpace),ce=E.colorSpace===Ni?null:st.getPrimaries(E.colorSpace),we=E.colorSpace===Ni||Ce===ce?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,we);const Ae=E.isCompressedTexture||E.image[0].isCompressedTexture,se=E.image[0]&&E.image[0].isDataTexture,_e=[];for(let ee=0;ee<6;ee++)!Ae&&!se?_e[ee]=_(E.image[ee],!0,r.maxCubemapSize):_e[ee]=se?E.image[ee].image:E.image[ee],_e[ee]=Xt(E,_e[ee]);const Fe=_e[0],Re=s.convert(E.format,E.colorSpace),me=s.convert(E.type),We=M(E.internalFormat,Re,me,E.colorSpace),U=E.isVideoTexture!==!0,oe=j.__version===void 0||Z===!0,he=ne.dataReady;let xe=w(E,Fe);ke(n.TEXTURE_CUBE_MAP,E);let ie;if(Ae){U&&oe&&t.texStorage2D(n.TEXTURE_CUBE_MAP,xe,We,Fe.width,Fe.height);for(let ee=0;ee<6;ee++){ie=_e[ee].mipmaps;for(let Ee=0;Ee<ie.length;Ee++){const He=ie[Ee];E.format!==Xn?Re!==null?U?he&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Ee,0,0,He.width,He.height,Re,He.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Ee,We,He.width,He.height,0,He.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?he&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Ee,0,0,He.width,He.height,Re,me,He.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Ee,We,He.width,He.height,0,Re,me,He.data)}}}else{if(ie=E.mipmaps,U&&oe){ie.length>0&&xe++;const ee=It(_e[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,xe,We,ee.width,ee.height)}for(let ee=0;ee<6;ee++)if(se){U?he&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,_e[ee].width,_e[ee].height,Re,me,_e[ee].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,We,_e[ee].width,_e[ee].height,0,Re,me,_e[ee].data);for(let Ee=0;Ee<ie.length;Ee++){const _t=ie[Ee].image[ee].image;U?he&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Ee+1,0,0,_t.width,_t.height,Re,me,_t.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Ee+1,We,_t.width,_t.height,0,Re,me,_t.data)}}else{U?he&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,Re,me,_e[ee]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,We,Re,me,_e[ee]);for(let Ee=0;Ee<ie.length;Ee++){const He=ie[Ee];U?he&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Ee+1,0,0,Re,me,He.image[ee]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Ee+1,We,Re,me,He.image[ee])}}}g(E)&&p(n.TEXTURE_CUBE_MAP),j.__version=ne.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function Me(C,E,H,Z,ne,j){const Ce=s.convert(H.format,H.colorSpace),ce=s.convert(H.type),we=M(H.internalFormat,Ce,ce,H.colorSpace),Ae=i.get(E),se=i.get(H);if(se.__renderTarget=E,!Ae.__hasExternalTextures){const _e=Math.max(1,E.width>>j),Fe=Math.max(1,E.height>>j);ne===n.TEXTURE_3D||ne===n.TEXTURE_2D_ARRAY?t.texImage3D(ne,j,we,_e,Fe,E.depth,0,Ce,ce,null):t.texImage2D(ne,j,we,_e,Fe,0,Ce,ce,null)}t.bindFramebuffer(n.FRAMEBUFFER,C),Te(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Z,ne,se.__webglTexture,0,yt(E)):(ne===n.TEXTURE_2D||ne>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Z,ne,se.__webglTexture,j),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Be(C,E,H){if(n.bindRenderbuffer(n.RENDERBUFFER,C),E.depthBuffer){const Z=E.depthTexture,ne=Z&&Z.isDepthTexture?Z.type:null,j=v(E.stencilBuffer,ne),Ce=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ce=yt(E);Te(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ce,j,E.width,E.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,ce,j,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,j,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ce,n.RENDERBUFFER,C)}else{const Z=E.textures;for(let ne=0;ne<Z.length;ne++){const j=Z[ne],Ce=s.convert(j.format,j.colorSpace),ce=s.convert(j.type),we=M(j.internalFormat,Ce,ce,j.colorSpace),Ae=yt(E);H&&Te(E)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ae,we,E.width,E.height):Te(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ae,we,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,we,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Pe(C,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,C),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Z=i.get(E.depthTexture);Z.__renderTarget=E,(!Z.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),W(E.depthTexture,0);const ne=Z.__webglTexture,j=yt(E);if(E.depthTexture.format===Ws)Te(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ne,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ne,0);else if(E.depthTexture.format===Xs)Te(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ne,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ne,0);else throw new Error("Unknown depthTexture format")}function et(C){const E=i.get(C),H=C.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==C.depthTexture){const Z=C.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),Z){const ne=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,Z.removeEventListener("dispose",ne)};Z.addEventListener("dispose",ne),E.__depthDisposeCallback=ne}E.__boundDepthTexture=Z}if(C.depthTexture&&!E.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");const Z=C.texture.mipmaps;Z&&Z.length>0?Pe(E.__webglFramebuffer[0],C):Pe(E.__webglFramebuffer,C)}else if(H){E.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[Z]),E.__webglDepthbuffer[Z]===void 0)E.__webglDepthbuffer[Z]=n.createRenderbuffer(),Be(E.__webglDepthbuffer[Z],C,!1);else{const ne=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,j=E.__webglDepthbuffer[Z];n.bindRenderbuffer(n.RENDERBUFFER,j),n.framebufferRenderbuffer(n.FRAMEBUFFER,ne,n.RENDERBUFFER,j)}}else{const Z=C.texture.mipmaps;if(Z&&Z.length>0?t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),Be(E.__webglDepthbuffer,C,!1);else{const ne=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,j=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,j),n.framebufferRenderbuffer(n.FRAMEBUFFER,ne,n.RENDERBUFFER,j)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Kt(C,E,H){const Z=i.get(C);E!==void 0&&Me(Z.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),H!==void 0&&et(C)}function I(C){const E=C.texture,H=i.get(C),Z=i.get(E);C.addEventListener("dispose",T);const ne=C.textures,j=C.isWebGLCubeRenderTarget===!0,Ce=ne.length>1;if(Ce||(Z.__webglTexture===void 0&&(Z.__webglTexture=n.createTexture()),Z.__version=E.version,o.memory.textures++),j){H.__webglFramebuffer=[];for(let ce=0;ce<6;ce++)if(E.mipmaps&&E.mipmaps.length>0){H.__webglFramebuffer[ce]=[];for(let we=0;we<E.mipmaps.length;we++)H.__webglFramebuffer[ce][we]=n.createFramebuffer()}else H.__webglFramebuffer[ce]=n.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){H.__webglFramebuffer=[];for(let ce=0;ce<E.mipmaps.length;ce++)H.__webglFramebuffer[ce]=n.createFramebuffer()}else H.__webglFramebuffer=n.createFramebuffer();if(Ce)for(let ce=0,we=ne.length;ce<we;ce++){const Ae=i.get(ne[ce]);Ae.__webglTexture===void 0&&(Ae.__webglTexture=n.createTexture(),o.memory.textures++)}if(C.samples>0&&Te(C)===!1){H.__webglMultisampledFramebuffer=n.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let ce=0;ce<ne.length;ce++){const we=ne[ce];H.__webglColorRenderbuffer[ce]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,H.__webglColorRenderbuffer[ce]);const Ae=s.convert(we.format,we.colorSpace),se=s.convert(we.type),_e=M(we.internalFormat,Ae,se,we.colorSpace,C.isXRRenderTarget===!0),Fe=yt(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,Fe,_e,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ce,n.RENDERBUFFER,H.__webglColorRenderbuffer[ce])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(H.__webglDepthRenderbuffer=n.createRenderbuffer(),Be(H.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(j){t.bindTexture(n.TEXTURE_CUBE_MAP,Z.__webglTexture),ke(n.TEXTURE_CUBE_MAP,E);for(let ce=0;ce<6;ce++)if(E.mipmaps&&E.mipmaps.length>0)for(let we=0;we<E.mipmaps.length;we++)Me(H.__webglFramebuffer[ce][we],C,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,we);else Me(H.__webglFramebuffer[ce],C,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0);g(E)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ce){for(let ce=0,we=ne.length;ce<we;ce++){const Ae=ne[ce],se=i.get(Ae);let _e=n.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(_e=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(_e,se.__webglTexture),ke(_e,Ae),Me(H.__webglFramebuffer,C,Ae,n.COLOR_ATTACHMENT0+ce,_e,0),g(Ae)&&p(_e)}t.unbindTexture()}else{let ce=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ce=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ce,Z.__webglTexture),ke(ce,E),E.mipmaps&&E.mipmaps.length>0)for(let we=0;we<E.mipmaps.length;we++)Me(H.__webglFramebuffer[we],C,E,n.COLOR_ATTACHMENT0,ce,we);else Me(H.__webglFramebuffer,C,E,n.COLOR_ATTACHMENT0,ce,0);g(E)&&p(ce),t.unbindTexture()}C.depthBuffer&&et(C)}function Mt(C){const E=C.textures;for(let H=0,Z=E.length;H<Z;H++){const ne=E[H];if(g(ne)){const j=x(C),Ce=i.get(ne).__webglTexture;t.bindTexture(j,Ce),p(j),t.unbindTexture()}}}const Ge=[],ze=[];function be(C){if(C.samples>0){if(Te(C)===!1){const E=C.textures,H=C.width,Z=C.height;let ne=n.COLOR_BUFFER_BIT;const j=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ce=i.get(C),ce=E.length>1;if(ce)for(let Ae=0;Ae<E.length;Ae++)t.bindFramebuffer(n.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ae,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ce.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ae,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer);const we=C.texture.mipmaps;we&&we.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let Ae=0;Ae<E.length;Ae++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(ne|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(ne|=n.STENCIL_BUFFER_BIT)),ce){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ce.__webglColorRenderbuffer[Ae]);const se=i.get(E[Ae]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,se,0)}n.blitFramebuffer(0,0,H,Z,0,0,H,Z,ne,n.NEAREST),l===!0&&(Ge.length=0,ze.length=0,Ge.push(n.COLOR_ATTACHMENT0+Ae),C.depthBuffer&&C.resolveDepthBuffer===!1&&(Ge.push(j),ze.push(j),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,ze)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ge))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ce)for(let Ae=0;Ae<E.length;Ae++){t.bindFramebuffer(n.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ae,n.RENDERBUFFER,Ce.__webglColorRenderbuffer[Ae]);const se=i.get(E[Ae]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ce.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ae,n.TEXTURE_2D,se,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){const E=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}}function yt(C){return Math.min(r.maxSamples,C.samples)}function Te(C){const E=i.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function qe(C){const E=o.render.frame;f.get(C)!==E&&(f.set(C,E),C.update())}function Xt(C,E){const H=C.colorSpace,Z=C.format,ne=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||H!==rs&&H!==Ni&&(st.getTransfer(H)===pt?(Z!==Xn||ne!==ri)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),E}function It(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=k,this.resetTextureUnits=L,this.setTexture2D=W,this.setTexture2DArray=Y,this.setTexture3D=Q,this.setTextureCube=G,this.rebindTextures=Kt,this.setupRenderTarget=I,this.updateRenderTargetMipmap=Mt,this.updateMultisampleRenderTarget=be,this.setupDepthRenderbuffer=et,this.setupFrameBufferTexture=Me,this.useMultisampledRTT=Te}function xM(n,e){function t(i,r=Ni){let s;const o=st.getTransfer(r);if(i===ri)return n.UNSIGNED_BYTE;if(i===jc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Kc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Kf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Zf)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===$f)return n.BYTE;if(i===jf)return n.SHORT;if(i===Vs)return n.UNSIGNED_SHORT;if(i===$c)return n.INT;if(i===yr)return n.UNSIGNED_INT;if(i===ti)return n.FLOAT;if(i===eo)return n.HALF_FLOAT;if(i===Jf)return n.ALPHA;if(i===Qf)return n.RGB;if(i===Xn)return n.RGBA;if(i===Ws)return n.DEPTH_COMPONENT;if(i===Xs)return n.DEPTH_STENCIL;if(i===ya)return n.RED;if(i===Zc)return n.RED_INTEGER;if(i===ed)return n.RG;if(i===Jc)return n.RG_INTEGER;if(i===Qc)return n.RGBA_INTEGER;if(i===zo||i===Oo||i===Bo||i===ko)if(o===pt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===zo)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Oo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Bo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ko)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===zo)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Oo)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Bo)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ko)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Gl||i===Wl||i===Xl||i===ql)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Gl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Wl)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Xl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ql)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Yl||i===$l||i===jl)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Yl||i===$l)return o===pt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===jl)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Kl||i===Zl||i===Jl||i===Ql||i===ec||i===tc||i===nc||i===ic||i===rc||i===sc||i===oc||i===ac||i===lc||i===cc)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Kl)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Zl)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Jl)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ql)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ec)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===tc)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===nc)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ic)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===rc)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===sc)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===oc)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ac)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===lc)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===cc)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===uc||i===hc||i===fc)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===uc)return o===pt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===hc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===fc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===dc||i===pc||i===mc||i===gc)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===dc)return s.COMPRESSED_RED_RGTC1_EXT;if(i===pc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===mc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===gc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Gs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const MM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,yM=`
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

}`;class SM{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new hd(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new Si({vertexShader:MM,fragmentShader:yM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new zt(new Ln(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class EM extends as{constructor(e,t){super();const i=this;let r=null,s=1,o=null,a="local-floor",l=1,c=null,f=null,h=null,u=null,d=null,m=null;const _=typeof XRWebGLBinding<"u",g=new SM,p={},x=t.getContextAttributes();let M=null,v=null;const w=[],A=[],T=new Ke;let R=null;const y=new Tn;y.viewport=new Dt;const S=new Tn;S.viewport=new Dt;const D=[y,S],L=new G0;let k=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let te=w[J];return te===void 0&&(te=new rl,w[J]=te),te.getTargetRaySpace()},this.getControllerGrip=function(J){let te=w[J];return te===void 0&&(te=new rl,w[J]=te),te.getGripSpace()},this.getHand=function(J){let te=w[J];return te===void 0&&(te=new rl,w[J]=te),te.getHandSpace()};function W(J){const te=A.indexOf(J.inputSource);if(te===-1)return;const Me=w[te];Me!==void 0&&(Me.update(J.inputSource,J.frame,c||o),Me.dispatchEvent({type:J.type,data:J.inputSource}))}function Y(){r.removeEventListener("select",W),r.removeEventListener("selectstart",W),r.removeEventListener("selectend",W),r.removeEventListener("squeeze",W),r.removeEventListener("squeezestart",W),r.removeEventListener("squeezeend",W),r.removeEventListener("end",Y),r.removeEventListener("inputsourceschange",Q);for(let J=0;J<w.length;J++){const te=A[J];te!==null&&(A[J]=null,w[J].disconnect(te))}k=null,V=null,g.reset();for(const J in p)delete p[J];e.setRenderTarget(M),d=null,u=null,h=null,r=null,v=null,Qe.stop(),i.isPresenting=!1,e.setPixelRatio(R),e.setSize(T.width,T.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){s=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return h===null&&_&&(h=new XRWebGLBinding(r,t)),h},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(J){if(r=J,r!==null){if(M=e.getRenderTarget(),r.addEventListener("select",W),r.addEventListener("selectstart",W),r.addEventListener("selectend",W),r.addEventListener("squeeze",W),r.addEventListener("squeezestart",W),r.addEventListener("squeezeend",W),r.addEventListener("end",Y),r.addEventListener("inputsourceschange",Q),x.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(T),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Me=null,Be=null,Pe=null;x.depth&&(Pe=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Me=x.stencil?Xs:Ws,Be=x.stencil?Gs:yr);const et={colorFormat:t.RGBA8,depthFormat:Pe,scaleFactor:s};h=this.getBinding(),u=h.createProjectionLayer(et),r.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),v=new yi(u.textureWidth,u.textureHeight,{format:Xn,type:ri,depthTexture:new ba(u.textureWidth,u.textureHeight,Be,void 0,void 0,void 0,void 0,void 0,void 0,Me),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{const Me={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,t,Me),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new yi(d.framebufferWidth,d.framebufferHeight,{format:Xn,type:ri,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),Qe.setContext(r),Qe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Q(J){for(let te=0;te<J.removed.length;te++){const Me=J.removed[te],Be=A.indexOf(Me);Be>=0&&(A[Be]=null,w[Be].disconnect(Me))}for(let te=0;te<J.added.length;te++){const Me=J.added[te];let Be=A.indexOf(Me);if(Be===-1){for(let et=0;et<w.length;et++)if(et>=A.length){A.push(Me),Be=et;break}else if(A[et]===null){A[et]=Me,Be=et;break}if(Be===-1)break}const Pe=w[Be];Pe&&Pe.connect(Me)}}const G=new F,le=new F;function fe(J,te,Me){G.setFromMatrixPosition(te.matrixWorld),le.setFromMatrixPosition(Me.matrixWorld);const Be=G.distanceTo(le),Pe=te.projectionMatrix.elements,et=Me.projectionMatrix.elements,Kt=Pe[14]/(Pe[10]-1),I=Pe[14]/(Pe[10]+1),Mt=(Pe[9]+1)/Pe[5],Ge=(Pe[9]-1)/Pe[5],ze=(Pe[8]-1)/Pe[0],be=(et[8]+1)/et[0],yt=Kt*ze,Te=Kt*be,qe=Be/(-ze+be),Xt=qe*-ze;if(te.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(Xt),J.translateZ(qe),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),Pe[10]===-1)J.projectionMatrix.copy(te.projectionMatrix),J.projectionMatrixInverse.copy(te.projectionMatrixInverse);else{const It=Kt+qe,C=I+qe,E=yt-Xt,H=Te+(Be-Xt),Z=Mt*I/C*It,ne=Ge*I/C*It;J.projectionMatrix.makePerspective(E,H,Z,ne,It,C),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function Se(J,te){te===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(te.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(r===null)return;let te=J.near,Me=J.far;g.texture!==null&&(g.depthNear>0&&(te=g.depthNear),g.depthFar>0&&(Me=g.depthFar)),L.near=S.near=y.near=te,L.far=S.far=y.far=Me,(k!==L.near||V!==L.far)&&(r.updateRenderState({depthNear:L.near,depthFar:L.far}),k=L.near,V=L.far),L.layers.mask=J.layers.mask|6,y.layers.mask=L.layers.mask&3,S.layers.mask=L.layers.mask&5;const Be=J.parent,Pe=L.cameras;Se(L,Be);for(let et=0;et<Pe.length;et++)Se(Pe[et],Be);Pe.length===2?fe(L,y,S):L.projectionMatrix.copy(y.projectionMatrix),ke(J,L,Be)};function ke(J,te,Me){Me===null?J.matrix.copy(te.matrixWorld):(J.matrix.copy(Me.matrixWorld),J.matrix.invert(),J.matrix.multiply(te.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(te.projectionMatrix),J.projectionMatrixInverse.copy(te.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=qs*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(J){l=J,u!==null&&(u.fixedFoveation=J),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=J)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(L)},this.getCameraTexture=function(J){return p[J]};let nt=null;function ot(J,te){if(f=te.getViewerPose(c||o),m=te,f!==null){const Me=f.views;d!==null&&(e.setRenderTargetFramebuffer(v,d.framebuffer),e.setRenderTarget(v));let Be=!1;Me.length!==L.cameras.length&&(L.cameras.length=0,Be=!0);for(let I=0;I<Me.length;I++){const Mt=Me[I];let Ge=null;if(d!==null)Ge=d.getViewport(Mt);else{const be=h.getViewSubImage(u,Mt);Ge=be.viewport,I===0&&(e.setRenderTargetTextures(v,be.colorTexture,be.depthStencilTexture),e.setRenderTarget(v))}let ze=D[I];ze===void 0&&(ze=new Tn,ze.layers.enable(I),ze.viewport=new Dt,D[I]=ze),ze.matrix.fromArray(Mt.transform.matrix),ze.matrix.decompose(ze.position,ze.quaternion,ze.scale),ze.projectionMatrix.fromArray(Mt.projectionMatrix),ze.projectionMatrixInverse.copy(ze.projectionMatrix).invert(),ze.viewport.set(Ge.x,Ge.y,Ge.width,Ge.height),I===0&&(L.matrix.copy(ze.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Be===!0&&L.cameras.push(ze)}const Pe=r.enabledFeatures;if(Pe&&Pe.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&_){h=i.getBinding();const I=h.getDepthInformation(Me[0]);I&&I.isValid&&I.texture&&g.init(I,r.renderState)}if(Pe&&Pe.includes("camera-access")&&_){e.state.unbindTexture(),h=i.getBinding();for(let I=0;I<Me.length;I++){const Mt=Me[I].camera;if(Mt){let Ge=p[Mt];Ge||(Ge=new hd,p[Mt]=Ge);const ze=h.getCameraImage(Mt);Ge.sourceTexture=ze}}}}for(let Me=0;Me<w.length;Me++){const Be=A[Me],Pe=w[Me];Be!==null&&Pe!==void 0&&Pe.update(Be,te,c||o)}nt&&nt(J,te),te.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:te}),m=null}const Qe=new gd;Qe.setAnimationLoop(ot),this.setAnimationLoop=function(J){nt=J},this.dispose=function(){}}}const Ji=new In,bM=new ft;function TM(n,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,ad(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function r(g,p,x,M,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(g,p):p.isMeshToonMaterial?(s(g,p),h(g,p)):p.isMeshPhongMaterial?(s(g,p),f(g,p)):p.isMeshStandardMaterial?(s(g,p),u(g,p),p.isMeshPhysicalMaterial&&d(g,p,v)):p.isMeshMatcapMaterial?(s(g,p),m(g,p)):p.isMeshDepthMaterial?s(g,p):p.isMeshDistanceMaterial?(s(g,p),_(g,p)):p.isMeshNormalMaterial?s(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,x,M):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===dn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===dn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const x=e.get(p),M=x.envMap,v=x.envMapRotation;M&&(g.envMap.value=M,Ji.copy(v),Ji.x*=-1,Ji.y*=-1,Ji.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Ji.y*=-1,Ji.z*=-1),g.envMapRotation.value.setFromMatrix4(bM.makeRotationFromEuler(Ji)),g.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,x,M){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*x,g.scale.value=M*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function f(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function h(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function u(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,x){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===dn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function _(g,p){const x=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function wM(n,e,t,i){let r={},s={},o=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,M){const v=M.program;i.uniformBlockBinding(x,v)}function c(x,M){let v=r[x.id];v===void 0&&(m(x),v=f(x),r[x.id]=v,x.addEventListener("dispose",g));const w=M.program;i.updateUBOMapping(x,w);const A=e.render.frame;s[x.id]!==A&&(u(x),s[x.id]=A)}function f(x){const M=h();x.__bindingPointIndex=M;const v=n.createBuffer(),w=x.__size,A=x.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,w,A),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,M,v),v}function h(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(x){const M=r[x.id],v=x.uniforms,w=x.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let A=0,T=v.length;A<T;A++){const R=Array.isArray(v[A])?v[A]:[v[A]];for(let y=0,S=R.length;y<S;y++){const D=R[y];if(d(D,A,y,w)===!0){const L=D.__offset,k=Array.isArray(D.value)?D.value:[D.value];let V=0;for(let W=0;W<k.length;W++){const Y=k[W],Q=_(Y);typeof Y=="number"||typeof Y=="boolean"?(D.__data[0]=Y,n.bufferSubData(n.UNIFORM_BUFFER,L+V,D.__data)):Y.isMatrix3?(D.__data[0]=Y.elements[0],D.__data[1]=Y.elements[1],D.__data[2]=Y.elements[2],D.__data[3]=0,D.__data[4]=Y.elements[3],D.__data[5]=Y.elements[4],D.__data[6]=Y.elements[5],D.__data[7]=0,D.__data[8]=Y.elements[6],D.__data[9]=Y.elements[7],D.__data[10]=Y.elements[8],D.__data[11]=0):(Y.toArray(D.__data,V),V+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,L,D.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(x,M,v,w){const A=x.value,T=M+"_"+v;if(w[T]===void 0)return typeof A=="number"||typeof A=="boolean"?w[T]=A:w[T]=A.clone(),!0;{const R=w[T];if(typeof A=="number"||typeof A=="boolean"){if(R!==A)return w[T]=A,!0}else if(R.equals(A)===!1)return R.copy(A),!0}return!1}function m(x){const M=x.uniforms;let v=0;const w=16;for(let T=0,R=M.length;T<R;T++){const y=Array.isArray(M[T])?M[T]:[M[T]];for(let S=0,D=y.length;S<D;S++){const L=y[S],k=Array.isArray(L.value)?L.value:[L.value];for(let V=0,W=k.length;V<W;V++){const Y=k[V],Q=_(Y),G=v%w,le=G%Q.boundary,fe=G+le;v+=le,fe!==0&&w-fe<Q.storage&&(v+=w-fe),L.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=v,v+=Q.storage}}}const A=v%w;return A>0&&(v+=w-A),x.__size=v,x.__cache={},this}function _(x){const M={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(M.boundary=4,M.storage=4):x.isVector2?(M.boundary=8,M.storage=8):x.isVector3||x.isColor?(M.boundary=16,M.storage=12):x.isVector4?(M.boundary=16,M.storage=16):x.isMatrix3?(M.boundary=48,M.storage=48):x.isMatrix4?(M.boundary=64,M.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),M}function g(x){const M=x.target;M.removeEventListener("dispose",g);const v=o.indexOf(M.__bindingPointIndex);o.splice(v,1),n.deleteBuffer(r[M.id]),delete r[M.id],delete s[M.id]}function p(){for(const x in r)n.deleteBuffer(r[x]);o=[],r={},s={}}return{bind:l,update:c,dispose:p}}class AM{constructor(e={}){const{canvas:t=l0(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;const m=new Uint32Array(4),_=new Int32Array(4);let g=null,p=null;const x=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ki,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const v=this;let w=!1;this._outputColorSpace=hn;let A=0,T=0,R=null,y=-1,S=null;const D=new Dt,L=new Dt;let k=null;const V=new $e(0);let W=0,Y=t.width,Q=t.height,G=1,le=null,fe=null;const Se=new Dt(0,0,Y,Q),ke=new Dt(0,0,Y,Q);let nt=!1;const ot=new Sa;let Qe=!1,J=!1;const te=new ft,Me=new F,Be=new Dt,Pe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let et=!1;function Kt(){return R===null?G:1}let I=i;function Mt(b,z){return t.getContext(b,z)}try{const b={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${qc}`),t.addEventListener("webglcontextlost",he,!1),t.addEventListener("webglcontextrestored",xe,!1),t.addEventListener("webglcontextcreationerror",ie,!1),I===null){const z="webgl2";if(I=Mt(z,b),I===null)throw Mt(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let Ge,ze,be,yt,Te,qe,Xt,It,C,E,H,Z,ne,j,Ce,ce,we,Ae,se,_e,Fe,Re,me,We;function U(){Ge=new zv(I),Ge.init(),Re=new xM(I,Ge),ze=new Pv(I,Ge,e,Re),be=new _M(I,Ge),ze.reversedDepthBuffer&&u&&be.buffers.depth.setReversed(!0),yt=new kv(I),Te=new rM,qe=new vM(I,Ge,be,Te,ze,Re,yt),Xt=new Iv(v),It=new Fv(v),C=new q0(I),me=new Rv(I,C),E=new Ov(I,C,yt,me),H=new Vv(I,E,C,yt),se=new Hv(I,ze,qe),ce=new Dv(Te),Z=new iM(v,Xt,It,Ge,ze,me,ce),ne=new TM(v,Te),j=new oM,Ce=new fM(Ge),Ae=new Av(v,Xt,It,be,H,d,l),we=new mM(v,H,ze),We=new wM(I,yt,ze,be),_e=new Cv(I,Ge,yt),Fe=new Bv(I,Ge,yt),yt.programs=Z.programs,v.capabilities=ze,v.extensions=Ge,v.properties=Te,v.renderLists=j,v.shadowMap=we,v.state=be,v.info=yt}U();const oe=new EM(v,I);this.xr=oe,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const b=Ge.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=Ge.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(b){b!==void 0&&(G=b,this.setSize(Y,Q,!1))},this.getSize=function(b){return b.set(Y,Q)},this.setSize=function(b,z,X=!0){if(oe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Y=b,Q=z,t.width=Math.floor(b*G),t.height=Math.floor(z*G),X===!0&&(t.style.width=b+"px",t.style.height=z+"px"),this.setViewport(0,0,b,z)},this.getDrawingBufferSize=function(b){return b.set(Y*G,Q*G).floor()},this.setDrawingBufferSize=function(b,z,X){Y=b,Q=z,G=X,t.width=Math.floor(b*X),t.height=Math.floor(z*X),this.setViewport(0,0,b,z)},this.getCurrentViewport=function(b){return b.copy(D)},this.getViewport=function(b){return b.copy(Se)},this.setViewport=function(b,z,X,q){b.isVector4?Se.set(b.x,b.y,b.z,b.w):Se.set(b,z,X,q),be.viewport(D.copy(Se).multiplyScalar(G).round())},this.getScissor=function(b){return b.copy(ke)},this.setScissor=function(b,z,X,q){b.isVector4?ke.set(b.x,b.y,b.z,b.w):ke.set(b,z,X,q),be.scissor(L.copy(ke).multiplyScalar(G).round())},this.getScissorTest=function(){return nt},this.setScissorTest=function(b){be.setScissorTest(nt=b)},this.setOpaqueSort=function(b){le=b},this.setTransparentSort=function(b){fe=b},this.getClearColor=function(b){return b.copy(Ae.getClearColor())},this.setClearColor=function(){Ae.setClearColor(...arguments)},this.getClearAlpha=function(){return Ae.getClearAlpha()},this.setClearAlpha=function(){Ae.setClearAlpha(...arguments)},this.clear=function(b=!0,z=!0,X=!0){let q=0;if(b){let B=!1;if(R!==null){const re=R.texture.format;B=re===Qc||re===Jc||re===Zc}if(B){const re=R.texture.type,ge=re===ri||re===yr||re===Vs||re===Gs||re===jc||re===Kc,ye=Ae.getClearColor(),ve=Ae.getClearAlpha(),Ue=ye.r,Oe=ye.g,De=ye.b;ge?(m[0]=Ue,m[1]=Oe,m[2]=De,m[3]=ve,I.clearBufferuiv(I.COLOR,0,m)):(_[0]=Ue,_[1]=Oe,_[2]=De,_[3]=ve,I.clearBufferiv(I.COLOR,0,_))}else q|=I.COLOR_BUFFER_BIT}z&&(q|=I.DEPTH_BUFFER_BIT),X&&(q|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",he,!1),t.removeEventListener("webglcontextrestored",xe,!1),t.removeEventListener("webglcontextcreationerror",ie,!1),Ae.dispose(),j.dispose(),Ce.dispose(),Te.dispose(),Xt.dispose(),It.dispose(),H.dispose(),me.dispose(),We.dispose(),Z.dispose(),oe.dispose(),oe.removeEventListener("sessionstart",jn),oe.removeEventListener("sessionend",Tu),Wi.stop()};function he(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function xe(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;const b=yt.autoReset,z=we.enabled,X=we.autoUpdate,q=we.needsUpdate,B=we.type;U(),yt.autoReset=b,we.enabled=z,we.autoUpdate=X,we.needsUpdate=q,we.type=B}function ie(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function ee(b){const z=b.target;z.removeEventListener("dispose",ee),Ee(z)}function Ee(b){He(b),Te.remove(b)}function He(b){const z=Te.get(b).programs;z!==void 0&&(z.forEach(function(X){Z.releaseProgram(X)}),b.isShaderMaterial&&Z.releaseShaderCache(b))}this.renderBufferDirect=function(b,z,X,q,B,re){z===null&&(z=Pe);const ge=B.isMesh&&B.matrixWorld.determinant()<0,ye=jd(b,z,X,q,B);be.setMaterial(q,ge);let ve=X.index,Ue=1;if(q.wireframe===!0){if(ve=E.getWireframeAttribute(X),ve===void 0)return;Ue=2}const Oe=X.drawRange,De=X.attributes.position;let Ze=Oe.start*Ue,dt=(Oe.start+Oe.count)*Ue;re!==null&&(Ze=Math.max(Ze,re.start*Ue),dt=Math.min(dt,(re.start+re.count)*Ue)),ve!==null?(Ze=Math.max(Ze,0),dt=Math.min(dt,ve.count)):De!=null&&(Ze=Math.max(Ze,0),dt=Math.min(dt,De.count));const Ct=dt-Ze;if(Ct<0||Ct===1/0)return;me.setup(B,q,ye,X,ve);let vt,gt=_e;if(ve!==null&&(vt=C.get(ve),gt=Fe,gt.setIndex(vt)),B.isMesh)q.wireframe===!0?(be.setLineWidth(q.wireframeLinewidth*Kt()),gt.setMode(I.LINES)):gt.setMode(I.TRIANGLES);else if(B.isLine){let Ie=q.linewidth;Ie===void 0&&(Ie=1),be.setLineWidth(Ie*Kt()),B.isLineSegments?gt.setMode(I.LINES):B.isLineLoop?gt.setMode(I.LINE_LOOP):gt.setMode(I.LINE_STRIP)}else B.isPoints?gt.setMode(I.POINTS):B.isSprite&&gt.setMode(I.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)Ys("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),gt.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(Ge.get("WEBGL_multi_draw"))gt.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{const Ie=B._multiDrawStarts,Et=B._multiDrawCounts,it=B._multiDrawCount,pn=ve?C.get(ve).bytesPerElement:1,br=Te.get(q).currentProgram.getUniforms();for(let mn=0;mn<it;mn++)br.setValue(I,"_gl_DrawID",mn),gt.render(Ie[mn]/pn,Et[mn])}else if(B.isInstancedMesh)gt.renderInstances(Ze,Ct,B.count);else if(X.isInstancedBufferGeometry){const Ie=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Et=Math.min(X.instanceCount,Ie);gt.renderInstances(Ze,Ct,Et)}else gt.render(Ze,Ct)};function _t(b,z,X){b.transparent===!0&&b.side===ei&&b.forceSinglePass===!1?(b.side=dn,b.needsUpdate=!0,co(b,z,X),b.side=Vi,b.needsUpdate=!0,co(b,z,X),b.side=ei):co(b,z,X)}this.compile=function(b,z,X=null){X===null&&(X=b),p=Ce.get(X),p.init(z),M.push(p),X.traverseVisible(function(B){B.isLight&&B.layers.test(z.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),b!==X&&b.traverseVisible(function(B){B.isLight&&B.layers.test(z.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),p.setupLights();const q=new Set;return b.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;const re=B.material;if(re)if(Array.isArray(re))for(let ge=0;ge<re.length;ge++){const ye=re[ge];_t(ye,X,B),q.add(ye)}else _t(re,X,B),q.add(re)}),p=M.pop(),q},this.compileAsync=function(b,z,X=null){const q=this.compile(b,z,X);return new Promise(B=>{function re(){if(q.forEach(function(ge){Te.get(ge).currentProgram.isReady()&&q.delete(ge)}),q.size===0){B(b);return}setTimeout(re,10)}Ge.get("KHR_parallel_shader_compile")!==null?re():setTimeout(re,10)})};let ut=null;function ai(b){ut&&ut(b)}function jn(){Wi.stop()}function Tu(){Wi.start()}const Wi=new gd;Wi.setAnimationLoop(ai),typeof self<"u"&&Wi.setContext(self),this.setAnimationLoop=function(b){ut=b,oe.setAnimationLoop(b),b===null?Wi.stop():Wi.start()},oe.addEventListener("sessionstart",jn),oe.addEventListener("sessionend",Tu),this.render=function(b,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),oe.enabled===!0&&oe.isPresenting===!0&&(oe.cameraAutoUpdate===!0&&oe.updateCamera(z),z=oe.getCamera()),b.isScene===!0&&b.onBeforeRender(v,b,z,R),p=Ce.get(b,M.length),p.init(z),M.push(p),te.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),ot.setFromProjectionMatrix(te,ni,z.reversedDepth),J=this.localClippingEnabled,Qe=ce.init(this.clippingPlanes,J),g=j.get(b,x.length),g.init(),x.push(g),oe.enabled===!0&&oe.isPresenting===!0){const re=v.xr.getDepthSensingMesh();re!==null&&La(re,z,-1/0,v.sortObjects)}La(b,z,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(le,fe),et=oe.enabled===!1||oe.isPresenting===!1||oe.hasDepthSensing()===!1,et&&Ae.addToRenderList(g,b),this.info.render.frame++,Qe===!0&&ce.beginShadows();const X=p.state.shadowsArray;we.render(X,b,z),Qe===!0&&ce.endShadows(),this.info.autoReset===!0&&this.info.reset();const q=g.opaque,B=g.transmissive;if(p.setupLights(),z.isArrayCamera){const re=z.cameras;if(B.length>0)for(let ge=0,ye=re.length;ge<ye;ge++){const ve=re[ge];Au(q,B,b,ve)}et&&Ae.render(b);for(let ge=0,ye=re.length;ge<ye;ge++){const ve=re[ge];wu(g,b,ve,ve.viewport)}}else B.length>0&&Au(q,B,b,z),et&&Ae.render(b),wu(g,b,z);R!==null&&T===0&&(qe.updateMultisampleRenderTarget(R),qe.updateRenderTargetMipmap(R)),b.isScene===!0&&b.onAfterRender(v,b,z),me.resetDefaultState(),y=-1,S=null,M.pop(),M.length>0?(p=M[M.length-1],Qe===!0&&ce.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,x.pop(),x.length>0?g=x[x.length-1]:g=null};function La(b,z,X,q){if(b.visible===!1)return;if(b.layers.test(z.layers)){if(b.isGroup)X=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(z);else if(b.isLight)p.pushLight(b),b.castShadow&&p.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||ot.intersectsSprite(b)){q&&Be.setFromMatrixPosition(b.matrixWorld).applyMatrix4(te);const ge=H.update(b),ye=b.material;ye.visible&&g.push(b,ge,ye,X,Be.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||ot.intersectsObject(b))){const ge=H.update(b),ye=b.material;if(q&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Be.copy(b.boundingSphere.center)):(ge.boundingSphere===null&&ge.computeBoundingSphere(),Be.copy(ge.boundingSphere.center)),Be.applyMatrix4(b.matrixWorld).applyMatrix4(te)),Array.isArray(ye)){const ve=ge.groups;for(let Ue=0,Oe=ve.length;Ue<Oe;Ue++){const De=ve[Ue],Ze=ye[De.materialIndex];Ze&&Ze.visible&&g.push(b,ge,Ze,X,Be.z,De)}}else ye.visible&&g.push(b,ge,ye,X,Be.z,null)}}const re=b.children;for(let ge=0,ye=re.length;ge<ye;ge++)La(re[ge],z,X,q)}function wu(b,z,X,q){const B=b.opaque,re=b.transmissive,ge=b.transparent;p.setupLightsView(X),Qe===!0&&ce.setGlobalState(v.clippingPlanes,X),q&&be.viewport(D.copy(q)),B.length>0&&lo(B,z,X),re.length>0&&lo(re,z,X),ge.length>0&&lo(ge,z,X),be.buffers.depth.setTest(!0),be.buffers.depth.setMask(!0),be.buffers.color.setMask(!0),be.setPolygonOffset(!1)}function Au(b,z,X,q){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[q.id]===void 0&&(p.state.transmissionRenderTarget[q.id]=new yi(1,1,{generateMipmaps:!0,type:Ge.has("EXT_color_buffer_half_float")||Ge.has("EXT_color_buffer_float")?eo:ri,minFilter:_r,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:st.workingColorSpace}));const re=p.state.transmissionRenderTarget[q.id],ge=q.viewport||D;re.setSize(ge.z*v.transmissionResolutionScale,ge.w*v.transmissionResolutionScale);const ye=v.getRenderTarget(),ve=v.getActiveCubeFace(),Ue=v.getActiveMipmapLevel();v.setRenderTarget(re),v.getClearColor(V),W=v.getClearAlpha(),W<1&&v.setClearColor(16777215,.5),v.clear(),et&&Ae.render(X);const Oe=v.toneMapping;v.toneMapping=ki;const De=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),p.setupLightsView(q),Qe===!0&&ce.setGlobalState(v.clippingPlanes,q),lo(b,X,q),qe.updateMultisampleRenderTarget(re),qe.updateRenderTargetMipmap(re),Ge.has("WEBGL_multisampled_render_to_texture")===!1){let Ze=!1;for(let dt=0,Ct=z.length;dt<Ct;dt++){const vt=z[dt],gt=vt.object,Ie=vt.geometry,Et=vt.material,it=vt.group;if(Et.side===ei&&gt.layers.test(q.layers)){const pn=Et.side;Et.side=dn,Et.needsUpdate=!0,Ru(gt,X,q,Ie,Et,it),Et.side=pn,Et.needsUpdate=!0,Ze=!0}}Ze===!0&&(qe.updateMultisampleRenderTarget(re),qe.updateRenderTargetMipmap(re))}v.setRenderTarget(ye,ve,Ue),v.setClearColor(V,W),De!==void 0&&(q.viewport=De),v.toneMapping=Oe}function lo(b,z,X){const q=z.isScene===!0?z.overrideMaterial:null;for(let B=0,re=b.length;B<re;B++){const ge=b[B],ye=ge.object,ve=ge.geometry,Ue=ge.group;let Oe=ge.material;Oe.allowOverride===!0&&q!==null&&(Oe=q),ye.layers.test(X.layers)&&Ru(ye,z,X,ve,Oe,Ue)}}function Ru(b,z,X,q,B,re){b.onBeforeRender(v,z,X,q,B,re),b.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),B.onBeforeRender(v,z,X,q,b,re),B.transparent===!0&&B.side===ei&&B.forceSinglePass===!1?(B.side=dn,B.needsUpdate=!0,v.renderBufferDirect(X,z,q,B,b,re),B.side=Vi,B.needsUpdate=!0,v.renderBufferDirect(X,z,q,B,b,re),B.side=ei):v.renderBufferDirect(X,z,q,B,b,re),b.onAfterRender(v,z,X,q,B,re)}function co(b,z,X){z.isScene!==!0&&(z=Pe);const q=Te.get(b),B=p.state.lights,re=p.state.shadowsArray,ge=B.state.version,ye=Z.getParameters(b,B.state,re,z,X),ve=Z.getProgramCacheKey(ye);let Ue=q.programs;q.environment=b.isMeshStandardMaterial?z.environment:null,q.fog=z.fog,q.envMap=(b.isMeshStandardMaterial?It:Xt).get(b.envMap||q.environment),q.envMapRotation=q.environment!==null&&b.envMap===null?z.environmentRotation:b.envMapRotation,Ue===void 0&&(b.addEventListener("dispose",ee),Ue=new Map,q.programs=Ue);let Oe=Ue.get(ve);if(Oe!==void 0){if(q.currentProgram===Oe&&q.lightsStateVersion===ge)return Pu(b,ye),Oe}else ye.uniforms=Z.getUniforms(b),b.onBeforeCompile(ye,v),Oe=Z.acquireProgram(ye,ve),Ue.set(ve,Oe),q.uniforms=ye.uniforms;const De=q.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(De.clippingPlanes=ce.uniform),Pu(b,ye),q.needsLights=Zd(b),q.lightsStateVersion=ge,q.needsLights&&(De.ambientLightColor.value=B.state.ambient,De.lightProbe.value=B.state.probe,De.directionalLights.value=B.state.directional,De.directionalLightShadows.value=B.state.directionalShadow,De.spotLights.value=B.state.spot,De.spotLightShadows.value=B.state.spotShadow,De.rectAreaLights.value=B.state.rectArea,De.ltc_1.value=B.state.rectAreaLTC1,De.ltc_2.value=B.state.rectAreaLTC2,De.pointLights.value=B.state.point,De.pointLightShadows.value=B.state.pointShadow,De.hemisphereLights.value=B.state.hemi,De.directionalShadowMap.value=B.state.directionalShadowMap,De.directionalShadowMatrix.value=B.state.directionalShadowMatrix,De.spotShadowMap.value=B.state.spotShadowMap,De.spotLightMatrix.value=B.state.spotLightMatrix,De.spotLightMap.value=B.state.spotLightMap,De.pointShadowMap.value=B.state.pointShadowMap,De.pointShadowMatrix.value=B.state.pointShadowMatrix),q.currentProgram=Oe,q.uniformsList=null,Oe}function Cu(b){if(b.uniformsList===null){const z=b.currentProgram.getUniforms();b.uniformsList=Ho.seqWithValue(z.seq,b.uniforms)}return b.uniformsList}function Pu(b,z){const X=Te.get(b);X.outputColorSpace=z.outputColorSpace,X.batching=z.batching,X.batchingColor=z.batchingColor,X.instancing=z.instancing,X.instancingColor=z.instancingColor,X.instancingMorph=z.instancingMorph,X.skinning=z.skinning,X.morphTargets=z.morphTargets,X.morphNormals=z.morphNormals,X.morphColors=z.morphColors,X.morphTargetsCount=z.morphTargetsCount,X.numClippingPlanes=z.numClippingPlanes,X.numIntersection=z.numClipIntersection,X.vertexAlphas=z.vertexAlphas,X.vertexTangents=z.vertexTangents,X.toneMapping=z.toneMapping}function jd(b,z,X,q,B){z.isScene!==!0&&(z=Pe),qe.resetTextureUnits();const re=z.fog,ge=q.isMeshStandardMaterial?z.environment:null,ye=R===null?v.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:rs,ve=(q.isMeshStandardMaterial?It:Xt).get(q.envMap||ge),Ue=q.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,Oe=!!X.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),De=!!X.morphAttributes.position,Ze=!!X.morphAttributes.normal,dt=!!X.morphAttributes.color;let Ct=ki;q.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Ct=v.toneMapping);const vt=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,gt=vt!==void 0?vt.length:0,Ie=Te.get(q),Et=p.state.lights;if(Qe===!0&&(J===!0||b!==S)){const nn=b===S&&q.id===y;ce.setState(q,b,nn)}let it=!1;q.version===Ie.__version?(Ie.needsLights&&Ie.lightsStateVersion!==Et.state.version||Ie.outputColorSpace!==ye||B.isBatchedMesh&&Ie.batching===!1||!B.isBatchedMesh&&Ie.batching===!0||B.isBatchedMesh&&Ie.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&Ie.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&Ie.instancing===!1||!B.isInstancedMesh&&Ie.instancing===!0||B.isSkinnedMesh&&Ie.skinning===!1||!B.isSkinnedMesh&&Ie.skinning===!0||B.isInstancedMesh&&Ie.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Ie.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Ie.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Ie.instancingMorph===!1&&B.morphTexture!==null||Ie.envMap!==ve||q.fog===!0&&Ie.fog!==re||Ie.numClippingPlanes!==void 0&&(Ie.numClippingPlanes!==ce.numPlanes||Ie.numIntersection!==ce.numIntersection)||Ie.vertexAlphas!==Ue||Ie.vertexTangents!==Oe||Ie.morphTargets!==De||Ie.morphNormals!==Ze||Ie.morphColors!==dt||Ie.toneMapping!==Ct||Ie.morphTargetsCount!==gt)&&(it=!0):(it=!0,Ie.__version=q.version);let pn=Ie.currentProgram;it===!0&&(pn=co(q,z,B));let br=!1,mn=!1,hs=!1;const bt=pn.getUniforms(),Sn=Ie.uniforms;if(be.useProgram(pn.program)&&(br=!0,mn=!0,hs=!0),q.id!==y&&(y=q.id,mn=!0),br||S!==b){be.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),bt.setValue(I,"projectionMatrix",b.projectionMatrix),bt.setValue(I,"viewMatrix",b.matrixWorldInverse);const cn=bt.map.cameraPosition;cn!==void 0&&cn.setValue(I,Me.setFromMatrixPosition(b.matrixWorld)),ze.logarithmicDepthBuffer&&bt.setValue(I,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&bt.setValue(I,"isOrthographic",b.isOrthographicCamera===!0),S!==b&&(S=b,mn=!0,hs=!0)}if(B.isSkinnedMesh){bt.setOptional(I,B,"bindMatrix"),bt.setOptional(I,B,"bindMatrixInverse");const nn=B.skeleton;nn&&(nn.boneTexture===null&&nn.computeBoneTexture(),bt.setValue(I,"boneTexture",nn.boneTexture,qe))}B.isBatchedMesh&&(bt.setOptional(I,B,"batchingTexture"),bt.setValue(I,"batchingTexture",B._matricesTexture,qe),bt.setOptional(I,B,"batchingIdTexture"),bt.setValue(I,"batchingIdTexture",B._indirectTexture,qe),bt.setOptional(I,B,"batchingColorTexture"),B._colorsTexture!==null&&bt.setValue(I,"batchingColorTexture",B._colorsTexture,qe));const En=X.morphAttributes;if((En.position!==void 0||En.normal!==void 0||En.color!==void 0)&&se.update(B,X,pn),(mn||Ie.receiveShadow!==B.receiveShadow)&&(Ie.receiveShadow=B.receiveShadow,bt.setValue(I,"receiveShadow",B.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(Sn.envMap.value=ve,Sn.flipEnvMap.value=ve.isCubeTexture&&ve.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&z.environment!==null&&(Sn.envMapIntensity.value=z.environmentIntensity),mn&&(bt.setValue(I,"toneMappingExposure",v.toneMappingExposure),Ie.needsLights&&Kd(Sn,hs),re&&q.fog===!0&&ne.refreshFogUniforms(Sn,re),ne.refreshMaterialUniforms(Sn,q,G,Q,p.state.transmissionRenderTarget[b.id]),Ho.upload(I,Cu(Ie),Sn,qe)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Ho.upload(I,Cu(Ie),Sn,qe),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&bt.setValue(I,"center",B.center),bt.setValue(I,"modelViewMatrix",B.modelViewMatrix),bt.setValue(I,"normalMatrix",B.normalMatrix),bt.setValue(I,"modelMatrix",B.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){const nn=q.uniformsGroups;for(let cn=0,Ua=nn.length;cn<Ua;cn++){const Xi=nn[cn];We.update(Xi,pn),We.bind(Xi,pn)}}return pn}function Kd(b,z){b.ambientLightColor.needsUpdate=z,b.lightProbe.needsUpdate=z,b.directionalLights.needsUpdate=z,b.directionalLightShadows.needsUpdate=z,b.pointLights.needsUpdate=z,b.pointLightShadows.needsUpdate=z,b.spotLights.needsUpdate=z,b.spotLightShadows.needsUpdate=z,b.rectAreaLights.needsUpdate=z,b.hemisphereLights.needsUpdate=z}function Zd(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(b,z,X){const q=Te.get(b);q.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),Te.get(b.texture).__webglTexture=z,Te.get(b.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:X,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,z){const X=Te.get(b);X.__webglFramebuffer=z,X.__useDefaultFramebuffer=z===void 0};const Jd=I.createFramebuffer();this.setRenderTarget=function(b,z=0,X=0){R=b,A=z,T=X;let q=!0,B=null,re=!1,ge=!1;if(b){const ve=Te.get(b);if(ve.__useDefaultFramebuffer!==void 0)be.bindFramebuffer(I.FRAMEBUFFER,null),q=!1;else if(ve.__webglFramebuffer===void 0)qe.setupRenderTarget(b);else if(ve.__hasExternalTextures)qe.rebindTextures(b,Te.get(b.texture).__webglTexture,Te.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const De=b.depthTexture;if(ve.__boundDepthTexture!==De){if(De!==null&&Te.has(De)&&(b.width!==De.image.width||b.height!==De.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");qe.setupDepthRenderbuffer(b)}}const Ue=b.texture;(Ue.isData3DTexture||Ue.isDataArrayTexture||Ue.isCompressedArrayTexture)&&(ge=!0);const Oe=Te.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Oe[z])?B=Oe[z][X]:B=Oe[z],re=!0):b.samples>0&&qe.useMultisampledRTT(b)===!1?B=Te.get(b).__webglMultisampledFramebuffer:Array.isArray(Oe)?B=Oe[X]:B=Oe,D.copy(b.viewport),L.copy(b.scissor),k=b.scissorTest}else D.copy(Se).multiplyScalar(G).floor(),L.copy(ke).multiplyScalar(G).floor(),k=nt;if(X!==0&&(B=Jd),be.bindFramebuffer(I.FRAMEBUFFER,B)&&q&&be.drawBuffers(b,B),be.viewport(D),be.scissor(L),be.setScissorTest(k),re){const ve=Te.get(b.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+z,ve.__webglTexture,X)}else if(ge){const ve=z;for(let Ue=0;Ue<b.textures.length;Ue++){const Oe=Te.get(b.textures[Ue]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+Ue,Oe.__webglTexture,X,ve)}}else if(b!==null&&X!==0){const ve=Te.get(b.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,ve.__webglTexture,X)}y=-1},this.readRenderTargetPixels=function(b,z,X,q,B,re,ge,ye=0){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ve=Te.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&ge!==void 0&&(ve=ve[ge]),ve){be.bindFramebuffer(I.FRAMEBUFFER,ve);try{const Ue=b.textures[ye],Oe=Ue.format,De=Ue.type;if(!ze.textureFormatReadable(Oe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ze.textureTypeReadable(De)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=b.width-q&&X>=0&&X<=b.height-B&&(b.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+ye),I.readPixels(z,X,q,B,Re.convert(Oe),Re.convert(De),re))}finally{const Ue=R!==null?Te.get(R).__webglFramebuffer:null;be.bindFramebuffer(I.FRAMEBUFFER,Ue)}}},this.readRenderTargetPixelsAsync=async function(b,z,X,q,B,re,ge,ye=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ve=Te.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&ge!==void 0&&(ve=ve[ge]),ve)if(z>=0&&z<=b.width-q&&X>=0&&X<=b.height-B){be.bindFramebuffer(I.FRAMEBUFFER,ve);const Ue=b.textures[ye],Oe=Ue.format,De=Ue.type;if(!ze.textureFormatReadable(Oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ze.textureTypeReadable(De))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ze=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Ze),I.bufferData(I.PIXEL_PACK_BUFFER,re.byteLength,I.STREAM_READ),b.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+ye),I.readPixels(z,X,q,B,Re.convert(Oe),Re.convert(De),0);const dt=R!==null?Te.get(R).__webglFramebuffer:null;be.bindFramebuffer(I.FRAMEBUFFER,dt);const Ct=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await c0(I,Ct,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Ze),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,re),I.deleteBuffer(Ze),I.deleteSync(Ct),re}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,z=null,X=0){const q=Math.pow(2,-X),B=Math.floor(b.image.width*q),re=Math.floor(b.image.height*q),ge=z!==null?z.x:0,ye=z!==null?z.y:0;qe.setTexture2D(b,0),I.copyTexSubImage2D(I.TEXTURE_2D,X,0,0,ge,ye,B,re),be.unbindTexture()};const Qd=I.createFramebuffer(),ep=I.createFramebuffer();this.copyTextureToTexture=function(b,z,X=null,q=null,B=0,re=null){re===null&&(B!==0?(Ys("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),re=B,B=0):re=0);let ge,ye,ve,Ue,Oe,De,Ze,dt,Ct;const vt=b.isCompressedTexture?b.mipmaps[re]:b.image;if(X!==null)ge=X.max.x-X.min.x,ye=X.max.y-X.min.y,ve=X.isBox3?X.max.z-X.min.z:1,Ue=X.min.x,Oe=X.min.y,De=X.isBox3?X.min.z:0;else{const En=Math.pow(2,-B);ge=Math.floor(vt.width*En),ye=Math.floor(vt.height*En),b.isDataArrayTexture?ve=vt.depth:b.isData3DTexture?ve=Math.floor(vt.depth*En):ve=1,Ue=0,Oe=0,De=0}q!==null?(Ze=q.x,dt=q.y,Ct=q.z):(Ze=0,dt=0,Ct=0);const gt=Re.convert(z.format),Ie=Re.convert(z.type);let Et;z.isData3DTexture?(qe.setTexture3D(z,0),Et=I.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(qe.setTexture2DArray(z,0),Et=I.TEXTURE_2D_ARRAY):(qe.setTexture2D(z,0),Et=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,z.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,z.unpackAlignment);const it=I.getParameter(I.UNPACK_ROW_LENGTH),pn=I.getParameter(I.UNPACK_IMAGE_HEIGHT),br=I.getParameter(I.UNPACK_SKIP_PIXELS),mn=I.getParameter(I.UNPACK_SKIP_ROWS),hs=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,vt.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,vt.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Ue),I.pixelStorei(I.UNPACK_SKIP_ROWS,Oe),I.pixelStorei(I.UNPACK_SKIP_IMAGES,De);const bt=b.isDataArrayTexture||b.isData3DTexture,Sn=z.isDataArrayTexture||z.isData3DTexture;if(b.isDepthTexture){const En=Te.get(b),nn=Te.get(z),cn=Te.get(En.__renderTarget),Ua=Te.get(nn.__renderTarget);be.bindFramebuffer(I.READ_FRAMEBUFFER,cn.__webglFramebuffer),be.bindFramebuffer(I.DRAW_FRAMEBUFFER,Ua.__webglFramebuffer);for(let Xi=0;Xi<ve;Xi++)bt&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Te.get(b).__webglTexture,B,De+Xi),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Te.get(z).__webglTexture,re,Ct+Xi)),I.blitFramebuffer(Ue,Oe,ge,ye,Ze,dt,ge,ye,I.DEPTH_BUFFER_BIT,I.NEAREST);be.bindFramebuffer(I.READ_FRAMEBUFFER,null),be.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(B!==0||b.isRenderTargetTexture||Te.has(b)){const En=Te.get(b),nn=Te.get(z);be.bindFramebuffer(I.READ_FRAMEBUFFER,Qd),be.bindFramebuffer(I.DRAW_FRAMEBUFFER,ep);for(let cn=0;cn<ve;cn++)bt?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,En.__webglTexture,B,De+cn):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,En.__webglTexture,B),Sn?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,nn.__webglTexture,re,Ct+cn):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,nn.__webglTexture,re),B!==0?I.blitFramebuffer(Ue,Oe,ge,ye,Ze,dt,ge,ye,I.COLOR_BUFFER_BIT,I.NEAREST):Sn?I.copyTexSubImage3D(Et,re,Ze,dt,Ct+cn,Ue,Oe,ge,ye):I.copyTexSubImage2D(Et,re,Ze,dt,Ue,Oe,ge,ye);be.bindFramebuffer(I.READ_FRAMEBUFFER,null),be.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else Sn?b.isDataTexture||b.isData3DTexture?I.texSubImage3D(Et,re,Ze,dt,Ct,ge,ye,ve,gt,Ie,vt.data):z.isCompressedArrayTexture?I.compressedTexSubImage3D(Et,re,Ze,dt,Ct,ge,ye,ve,gt,vt.data):I.texSubImage3D(Et,re,Ze,dt,Ct,ge,ye,ve,gt,Ie,vt):b.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,re,Ze,dt,ge,ye,gt,Ie,vt.data):b.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,re,Ze,dt,vt.width,vt.height,gt,vt.data):I.texSubImage2D(I.TEXTURE_2D,re,Ze,dt,ge,ye,gt,Ie,vt);I.pixelStorei(I.UNPACK_ROW_LENGTH,it),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,pn),I.pixelStorei(I.UNPACK_SKIP_PIXELS,br),I.pixelStorei(I.UNPACK_SKIP_ROWS,mn),I.pixelStorei(I.UNPACK_SKIP_IMAGES,hs),re===0&&z.generateMipmaps&&I.generateMipmap(Et),be.unbindTexture()},this.initRenderTarget=function(b){Te.get(b).__webglFramebuffer===void 0&&qe.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?qe.setTextureCube(b,0):b.isData3DTexture?qe.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?qe.setTexture2DArray(b,0):qe.setTexture2D(b,0),be.unbindTexture()},this.resetState=function(){A=0,T=0,R=null,be.reset(),me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ni}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=st._getDrawingBufferColorSpace(e),t.unpackColorSpace=st._getUnpackColorSpace()}}function RM(n,e,t){const i=n.clone(),r=e.clone().multiplyScalar(-Math.max(0,n.max.y+4)/e.y);return i.union(n.clone().translate(r)).expandByScalar(t)}function Yh(n,e,t,i){const r=n.min,s=n.max,o=new F;let a=t,l=i,c=0,f=0;for(const h of[r.x,s.x])for(const u of[r.y,s.y])for(const d of[r.z,s.z]){if(o.set(h,u,d).applyMatrix4(e.matrixWorldInverse),o.z>=-e.near)return;o.applyMatrix4(e.projectionMatrix);const m=(o.x+1)*t/2,_=(o.y+1)*i/2;a=Math.min(a,Math.floor(m)-2),l=Math.min(l,Math.floor(_)-2),c=Math.max(c,Math.ceil(m)+2),f=Math.max(f,Math.ceil(_)+2)}return a=Math.max(0,a),l=Math.max(0,l),{x:a,y:l,w:Math.max(0,Math.min(t,c)-a),h:Math.max(0,Math.min(i,f)-l)}}const Rn=96,Vn=new Uint8Array(Rn*Rn),CM=Float64Array.from({length:Rn*Rn},(n,e)=>Ne(e%Rn-48,Math.floor(e/Rn)-48)),PM=Array.from({length:192},(n,e)=>[Math.sin(e*Math.PI/96),Math.cos(e*Math.PI/96)]),Fi=new Uint8Array(Rn*Rn),$h=new Uint8Array(Fi.length);let dl=0;const jh=new WeakMap,Kh=new Uint16Array(Fi.length),pl=new Uint8Array(Fi.length);function DM(n,e){Fi.fill(0);for(const t of e)if(!(t.hp<=0||t.kind==="wall"||t.kind==="fence"))for(let i=Math.max(-48,Math.ceil(t.z-t.d/2));i<48&&i<t.z+t.d/2;i++)for(let r=Math.max(-48,Math.ceil(t.x-t.w/2));r<48&&r<t.x+t.w/2;r++)Ei($(r,i),t)&&(Fi[r+48+Rn*(i+48)]=1);Fi.some((t,i)=>t!==$h[i])&&(dl++,$h.set(Fi));for(let t=0;t<Vn.length;t++)Vn[t]=Vn[t]>50?108:48;for(const t of n)for(let i of K(t)){const r=xf(t.vehicle?.kind),s=i.port?.sign??0,o=jh.get(i);if(o&&o.x===i.x&&o.z===i.z&&o.sign===s&&o.range===r&&o.generation===dl){for(let c=0;c<o.cells.length;c++)Vn[o.cells[c]]=255;continue}let a=0;pl.fill(0);const l=Ne(i.x,i.z);for(const[c,f]of PM)if(!(i.port&&(f*i.port.sign<=0||Math.abs(c)>=3*Math.abs(f))))for(let h=0;h<r;h++){let u=Math.round(i.x+h*c),d=Math.round(i.z+h*f);if(u<-48||u>=48||d<-48||d>=48)break;let m=u+48+Rn*(d+48);if(pl[m]||(pl[m]=1,Kh[a++]=m,Vn[m]=255),Fi[m]&&(!i.port||h>1)||CM[m]>l+1.55)break}jh.set(i,{x:i.x,z:i.z,range:r,sign:s,generation:dl,cells:Kh.slice(0,a)})}}const Ot=new ou,Ht=new Tn(41,1,.3,230),ht=new AM({antialias:!1});document.body.append(ht.domElement);Ot.background=new $e(14145216);Ot.fog=new su(14998212,.006);const fn=new V0(16769974,2.55);fn.position.set(-32,47,-18);fn.castShadow=!0;Object.assign(fn.shadow.camera,{left:-48,right:48,top:48,bottom:-48,far:140});fn.shadow.mapSize.set(2048,2048);fn.shadow.normalBias=.045;ht.shadowMap.enabled=!0;ht.shadowMap.autoUpdate=!1;ht.shadowMap.needsUpdate=!0;ht.shadowMap.type=xa;const IM=new pd(15134463,10784881,1.66),$n=new ou;$n.background=Ot.background;$n.fog=Ot.fog;Ot.background=null;const yd=fn.clone();yd.castShadow=!1;Ot.add(yd,IM);$n.add(fn,new pd(15134463,10784881,1.66));const Rt=new F(0,0,5);let Mi=.27,$t=46;function on(n=0,e=1){Mi+=n,$t=a0.clamp($t*e,10,80),Rt.clampScalar(-35,35),Ht.position.set(Math.sin(Mi)*.73,.69,Math.cos(Mi)*.73).multiplyScalar($t).add(Rt),Ht.lookAt(Rt),Ht.updateMatrixWorld()}let fu=1;function Sd(n=1,e=1){fu=e;const t=e<=1?rm:xa;if(ht.shadowMap.type!==t){ht.shadowMap.type=t;const r=new Set;$n.traverse(s=>{if(s instanceof zt&&s.receiveShadow)for(const o of Array.isArray(s.material)?s.material:[s.material])r.add(o)});for(const s of r)s.needsUpdate=!0;Ca()}const i=[512,1024,1536,2048][e];fn.shadow.mapSize.x!==i&&(fn.shadow.map?.dispose(),fn.shadow.map=null,fn.shadow.mapSize.set(i,i),ht.shadowMap.needsUpdate=!0,Kr=""),ht.setPixelRatio(n),ht.setSize(innerWidth,innerHeight),Ht.aspect=innerWidth/innerHeight,Ht.updateProjectionMatrix(),on()}const Ms=new W0,LM=new Ii(new F(0,1,0),0);function xn(n,e){Ms.setFromCamera(new Ke(n/innerWidth*2-1,1-e/innerHeight*2),Ht);const t=Ms.ray.intersectPlane(LM,new F);for(let i=0;i<5;i++)Ms.ray.at((Ne(t.x,t.z)-Ms.ray.origin.y)/Ms.ray.direction.y,t);return t}const ra=new yi(1,1);ra.depthTexture=new ba(1,1);let Kr="",sa=0,zs="";const Ed=new yi(1,1);Ed.depthTexture=new ba(1,1);const Ra=new ou;Ra.background=$n.background;Ra.fog=$n.fog;const oa=new ud(Vn,Rn,Rn,ya);oa.magFilter=oa.minFilter=Wn;const bd=new ft,$s=new zt(new Ln(2,2),new Si({uniforms:{vision:{value:oa},inverseVP:{value:bd},img:{value:ra.texture},depth:{value:ra.depthTexture}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`uniform mat4 inverseVP;uniform sampler2D img,depth,vision;varying vec2 v;void main(){
gl_FragDepth=texture2D(depth,v).r;
vec4 world=inverseVP*vec4(v*2.-1.,gl_FragDepth*2.-1.,1.);
vec2 pos=world.xz/world.w;
float visibility=texture2D(vision,(pos+48.5)/96.).r;
if(max(abs(pos.x),abs(pos.y))>35.5)visibility*=.56;
gl_FragColor=texture2D(img,v);
gl_FragColor.rgb=mix(vec3(.009,.019,.026),gl_FragColor.rgb,visibility);
#include <colorspace_fragment>
}`}));$s.frustumCulled=!1;$s.renderOrder=-100;Ot.add($s);let or;function Ca(n){if(n&&Kr&&!ht.shadowMap.needsUpdate){or=n,ht.shadowMap.needsUpdate=!0;return}or=void 0,Kr="",ht.shadowMap.needsUpdate=!0}const du=()=>[Rt.x,Rt.z,Mi,$t].join();function Td(){zs=du(),sa=0}function UM(){return performance.now()<sa||zs!==du()}let xc=!1;function NM(){xc=!1;let{width:n,height:e}=ht.domElement;const t=du(),i=performance.now();zs&&t!==zs&&(sa=i+220),zs=t;const r=i<sa;let s=[n,e,t,r].join();if(Kr!=s||or){xc=!0;const a=r?Ed:ra,l=r?Math.min(1,[360,440,580,720][fu]/n):1;a.setSize(Math.round(n*l),Math.round(e*l));const c=!r&&$n.userData.cutaway?.();c&&(ht.shadowMap.needsUpdate=!0);const f=fn.shadow.map;if(or&&!r&&!c&&Kr===s&&f){const u=384/f.width,d=Yh(or,fn.shadow.camera,f.width,f.height);d&&(f.scissor.set(d.x,d.y,d.w,d.h),f.scissorTest=!0);const m=Yh(RM(or,fn.position,u),Ht,a.width,a.height);m&&(a.scissor.set(m.x,m.y,m.w,m.h),a.scissorTest=!0)}or=void 0;const h=ht.shadowMap.needsUpdate;r&&(ht.shadowMap.needsUpdate=!1),ht.setRenderTarget(a),ht.render(r?Ra:$n,Ht),a.scissorTest=!1,f&&(f.scissorTest=!1),ht.setRenderTarget(null),r&&(ht.shadowMap.needsUpdate=h),$s.material.uniforms.img.value=a.texture,$s.material.uniforms.depth.value=a.depthTexture,bd.multiplyMatrices(Ht.matrixWorld,Ht.projectionMatrixInverse),Kr=s}const o=ht.shadowMap.needsUpdate;return ht.shadowMap.needsUpdate=!1,ht.render(Ot,Ht),ht.shadowMap.needsUpdate=o,r}const mi=document.createElementNS("http://www.w3.org/2000/svg","svg");mi.id="fireArc";mi.innerHTML='<path id="fan"/><path id="axis"/><path id="tip"/>';let Zh="",Jh=[],Qh;function FM(n,e,t,i,r){mi.parentElement||document.getElementById("hud").prepend(mi);const s=n?.mg?K(n):[],o=n&&os(n);if(!n||!o||s.length<2||n.boarding!=null||s.some(D=>D.route.length||D.walk>.2)){mi.style.display="none";return}mi.style.display="block",mi.classList.toggle("ready",Oc(n));const a=[o.x,o.z,n.axis,o.port?.sign,t].join();(Qh!==e||a!==Zh)&&(Qh=e,Zh=a,Jh=lp(o,n.axis,e));const l=D=>D.x.toFixed(1)+" "+D.z.toFixed(1),c=D=>new F(D.x,Ne(D.x,D.z)+.18,D.z).applyMatrix4(Ht.matrixWorldInverse),f=D=>{const L=D.clone().applyMatrix4(Ht.projectionMatrix);return{x:(L.x+1)*i/2,z:(1-L.y)*r/2}},h=c(o),u=Jh.map(c),d=-Ht.near,m=(D,L)=>D.clone().lerp(L,(d-D.z)/(L.z-D.z)),_=[h,...u],g=[];let p=_[_.length-1];for(const D of _)D.z<=d!=p.z<=d&&g.push(m(p,D)),D.z<=d&&g.push(D),p=D;if(g.length<3){mi.style.display="none";return}const x=(D,L)=>{const k=mi.children[D];k.getAttribute("d")!==L&&k.setAttribute("d",L)};x(0,"M"+g.map(D=>l(f(D))).join("L")+"Z");const M=u[32];if(h.z>d&&M.z>d){x(1,""),x(2,"");return}const v=f(h.z>d?m(h,M):h),w=f(M.z>d?m(h,M):M),A=N(v,w);x(1,"M"+l(v)+"L"+l(w));const T=(w.x-v.x)/(A||1),R=(w.z-v.z)/(A||1),y=(D,L)=>l({x:v.x+T*D-R*L,z:v.z+R*D+T*L}),S=Math.min(A-3,58);x(2,A<22?"":"M"+y(S-11,6)+"L"+y(S,0)+"L"+y(S-11,-6))}function aa(n){return n instanceof Uint8Array?n.slice():Array.isArray(n)?n.map(aa):n&&typeof n=="object"?Object.fromEntries(Object.entries(n).map(([e,t])=>[e,aa(t)])):n}function zM(n,e){const{random:t,...i}=n;return aa({schema:1,state:i,view:e,at:Date.now()})}function OM(n){if(n.schema!==1||!Array.isArray(n.state?.squads)||!n.state.blocks?.length||n.view.fog.length!==9216||n.state.winner!==-1)throw new Error("Несовместимое сохранение");const e=aa(n.state),t=new Gc(e.blocks);Object.assign(t,e);for(const i of t.squads){i.axis??=i.men[i.gunner]?.angle??(i.team?0:Math.PI),i.morale??=1,i.regroupUntil??=0;const r=i.men[i.gunner];i.beltTime??=i.mg&&i.belt===24&&r?.reload>0?Math.max(0,r.cool):0,i.strength??=i.men.filter(s=>s.hp>0).length,i.byRush??=!1,i.bounding??=!1,i.leg??=0,i.wave??=0,i.stance??=0,i.entry??=1,i.inside??=!1;for(const s of i.men)s.covering??=!1,s.fireteam??=i.men.indexOf(s)%2,s.pose??=0,s.alert??=0,s.fatigue??=0}return t}let Qi;function wd(){if(Qi)return Qi;const n=new Promise((e,t)=>{let i=!1;const r=indexedDB.open("pereprava",1),s=o=>{i=!0,t(o)};r.onupgradeneeded=()=>r.result.createObjectStore("matches"),r.onsuccess=()=>{const o=r.result;if(i){o.close();return}const a=()=>{Qi===n&&(Qi=void 0)};o.onversionchange=()=>{o.close(),a()},o.onclose=a,e(o)},r.onerror=()=>s(r.error),r.onblocked=()=>s(new Error("Хранилище занято"))});return Qi=n,n.catch(()=>{Qi===n&&(Qi=void 0)}),n}async function BM(n,e){const t=await wd();await new Promise((i,r)=>{const s=t.transaction("matches","readwrite");s.oncomplete=()=>i(),s.onabort=()=>r(s.error),s.objectStore("matches").put(e,n)})}async function kM(n){const e=await wd();return new Promise((t,i)=>{const r=e.transaction("matches").objectStore("matches").get(n);r.onsuccess=()=>t(r.result),r.onerror=()=>i(r.error)})}const ef=n=>document.getElementById(n);let ys=0;function Ad(n,e,t,i,r){return BM(t,zM(n,{x:Rt.x,z:Rt.z,yaw:Mi,zoom:$t,selected:[...e],groups:i.map(s=>[...s]),reports:[...r.values()],fog:Vn.slice()}))}function Rd(n,e,t,i,r){const s=++ys,o=ef("save");o&&(o.onclick=async()=>{try{await Ad(n,e,"manual",t,i),ys===s&&(o.textContent="Сохранено",Rd(n,e,t,i,r))}catch{ys===s&&(o.textContent="Ошибка записи")}});for(const a of["manual","auto"]){const l=ef(a);kM(a).then(c=>{!c||ys!==s||(l.hidden=!1,l.textContent=(a==="auto"?"Авто":"Загрузить")+" · "+(c.state.player?"ГЕР":"США")+" "+Math.floor(c.state.time)+" с",l.onclick=()=>{try{r(OM(c),c.view)}catch{l.textContent="Ошибка чтения"}})}).catch(()=>{o&&ys===s&&(o.textContent="Нет доступа")})}}let js=[];const pu=new Map,so=new Map;let Ks=0,vr=0,Mc=[];function HM(n,e){if(Ks!==n||vr!==e){Mc=[];const t=Math.max(70,(n-160)/10),i=Math.max(36,(e-158)/8);for(let r=84;r<=e-74;r+=i)for(let s=80;s<=n-80;s+=t)Mc.push($(s,r))}Ks=n,vr=e,js=[],pu.clear(),so.clear()}function Uo(n,e,t){js.push({...n,w:e,h:t})}function VM(n,e){js.push({...n,w:e*1.35,h:e})}const mu=[[0,0],[0,-29],[0,29],[-48,0],[48,0],[-48,-29],[48,-29],[0,-58],[-90,0],[90,0],[0,58]],GM=[...mu,[-140,0],[140,0],[-140,-29],[140,-29],[-140,29],[140,29]],WM=[[0,0],[-140,0],[140,0],[0,-36],[0,36],[-140,-36],[140,-36],[-140,36],[140,36],[0,-72],[0,72]];function la(n,e,t,i=mu){if(!(n.x<0||n.x>Ks||n.z<0||n.z>vr-45))for(const[r,s]of i){const o=n.x+r,a=n.z+s;if(!(a<t+54||a>vr-74||o<e/2||o>Ks-e/2)&&!(o<Math.min(153,vr*.22+18)+e/2&&a<vr*.22+48)&&!js.some(l=>Math.abs(l.x-o)<(l.w+e)/2+4&&Math.abs(l.z-a)<(l.h+t)/2+4))return js.push({x:o,z:a,w:e,h:t}),$(o,a)}}function XM(n,e,t){const i=la($(e.x,e.z-13),t?107:50,23,so.size?GM:mu);return i&&pu.set(n,i),i}function qM(n,e){return la(n,Math.max(48,e.length*7+10),14)}function YM(n,e){let t=la(e,132,30,WM);if(!t&&e.x>=0&&e.x<=Ks&&e.z>=0&&e.z<=vr-45){const i=Mc.map(r=>[r.x-e.x,r.z-e.z]).sort((r,s)=>r[0]*r[0]+r[1]*r[1]-s[0]*s[0]-s[1]*s[1]);t=la(e,132,30,i)}return t&&so.set(n,t),t}const tf=.32;function Cd(n,e){return Math.abs(e)>(Math.abs(n)<3.8?3.85:3.15)}function $M(){let n=new Map,e=-1;return{reset(){n.clear(),e=-1},update(t,i,r){const s=new Map;(i<e||i-e>.5)&&n.clear(),e=i;for(const o of t){const a=o.men[0];if(!o.vehicle||!a?.hp)continue;const l=o.vehicle.kind,c=l==="scout",f=c?1:l==="carrier"?1.04:l==="light"?1.06:l==="heavy"?1.19*1.16:1.19,h=c?.32:l==="heavy"?.69:l==="carrier"||l==="light"?.46:.59;for(const u of[-1,1]){const d=o.id*2+(u===1?1:0),m=a.x+Math.cos(a.angle)*f*u,_=a.z-Math.sin(a.angle)*f*u,g=n.get(d),p={x:m,z:_,remaining:tf};if(s.set(d,p),!g)continue;const x=m-g.x,M=_-g.z,v=Math.hypot(x,M);if(v>5)continue;let w=g.remaining;for(;w<=v;w+=tf){const A=g.x+x*w/v,T=g.z+M*w/v;Cd(A,T)&&r({x:A,z:T,width:h,tire:c,angle:Math.atan2(x,M)})}p.remaining=w-v}}n=s}}}function jM(n){return{clouds:n?Math.min(10,Math.floor(80/n)):0,fragments:n?Math.min(9,Math.floor(96/n)):0}}let Cn,gu;const zi={},nf=new WeakSet,ml=new WeakMap,rf=new WeakMap,Pi=new Map;let gl=0,_l=0,sf=-1;function _u(){if(!Cn){let n;try{n=new AudioContext;const e=n.createGain();e.gain.value=0,e.connect(n.destination),Cn=n,gu=e,Cn.suspend().catch(console.warn)}catch(e){return n?.close().catch(console.warn),console.warn(e),!1}for(let e of["rifle","impact","cannon","motor","reload","stride","crash","breeze","distant"])fetch("./"+e+".wav").then(t=>t.arrayBuffer()).then(t=>Cn.decodeAudioData(t)).then(t=>zi[e]=t).catch(console.warn)}return!0}function KM(){_u()&&Cn.resume().catch(console.warn)}function yc(n,e){const t=Cn.createBufferSource(),i=Cn.createGain(),r=Cn.createStereoPanner();return t.buffer=n,t.loop=e,i.gain.value=0,t.connect(i).connect(r).connect(gu),t.start(),{source:t,pan:r,gain:i}}function Pd(n,e,t){const i=e.x-Rt.x,r=e.z-Rt.z,s=t/(1+Math.hypot(i,r,$t*.25)*.075);n.gain.gain.setTargetAtTime(s,Cn.currentTime,.012),n.pan.pan.value=Math.max(-1,Math.min(1,(i*Math.cos(Mi)-r*Math.sin(Mi))/Math.max(8,$t*.43)))}function Ss(n,e,t,i=10){if(!zi[n]||gl>=i)return;const r=yc(zi[n],!1);gl++,r.source.onended=()=>gl--,Pd(r,e,t)}function ZM(n,e,t,i){if(!Cn)return;gu.gain.setTargetAtTime(i?0:1,Cn.currentTime,.016),t<sf&&(_l=0),sf=t;const r=new Set;if(!i){zi.breeze&&(Pi.has(-1)||Pi.set(-1,yc(zi.breeze,!0)),Pi.get(-1).gain.gain.setTargetAtTime(.33,Cn.currentTime,.4),r.add(-1)),t>=_l&&zi.distant&&(Ss("distant",{x:-20,z:0},.5,5),_l=t+18+6*Math.sin(t));for(const s of n)if(!nf.has(s)){if(nf.add(s),s.age>.2)continue;const o=s.kind==="rocket"?"cannon":s.kind==="bounce"?"impact":s.kind??"rifle";Ss(o,s.from,s.kind?.66:.32,s.kind?10:7),s.breakage&&Ss("crash",s.from,.75)}for(const s of e)if(s.vehicle&&s.men[0].hp>0&&zi.motor){const o=s.men[0];Pi.has(s.id)||Pi.set(s.id,yc(zi.motor,!0));const a=Pi.get(s.id);r.add(s.id),a.source.playbackRate.value=.79+o.walk*.08,Pd(a,o,.08+o.walk*.025)}else if(!s.vehicle){for(const o of s.men)if(o.hp>0){const a=Math.floor(o.phase/Math.PI);o.walk>.15&&ml.has(o)&&ml.get(o)!==a&&Ss("stride",o,.095,3),ml.set(o,a),o.reload>0&&o.reload>(rf.get(o)??0)&&Ss("reload",o,.35,6),rf.set(o,o.reload)}}}for(const[s,o]of Pi)r.has(s)||(o.source.stop(),Pi.delete(s))}const Li=new oi(new si,new an({color:16768914}),64);Li.frustumCulled=!1;const Pa=new zt(new ro(4.27,4.36,72),new an({color:16766856,transparent:!0,opacity:.76}));Pa.rotation.x=-Math.PI/2;Pa.position.y=.21;Ot.add(Li,Pa);function JM(){const n=document.createElement("canvas");n.width=n.height=64;const e=n.getContext("2d");let t=e.createRadialGradient(32,32,1,32,32,31);return t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.48,"rgba(255,255,255,.62)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,64,64),new Ea(n)}const vu=JM(),Gn=new oi(new Ln(2.4,2.4),new an({transparent:!0,map:vu,opacity:.87,depthWrite:!1}),100);Gn.frustumCulled=!1;Ot.add(Gn);const QM=new $e;let Sc=100;function Vr(n,e,t,i,r){Gn.count>=Sc||(lt.quaternion.copy(Ht.quaternion),lt.position.set(n,e,t),lt.scale.setScalar(i),lt.updateMatrix(),Gn.setMatrixAt(Gn.count,lt.matrix),Gn.setColorAt(Gn.count++,QM.setHex(r)))}const ar=new oi(new si,new an({color:5982517}),96);ar.frustumCulled=!1;Ot.add(ar);const e1=[0,1].map(()=>{const n=new zt(new ro(qr-.17,qr,48),new an({color:16734262,transparent:!0,depthTest:!1,depthWrite:!1}));return n.rotation.x=-Math.PI/2,n.renderOrder=8,Ot.add(n),n}),lt=new Nt;function xu(n,e,t,i,r){ZM(n,i,r,e),ar.count=0,Gn.count=0;const s=Math.max(0,n.length-32);let o=0;for(let c=s;c<n.length;c++){const f=n[c].kind;(f==="impact"||f==="bounce")&&o++}const{clouds:a,fragments:l}=jM(o);Sc=100-o*a,i1(i,r),e1.forEach((c,f)=>{const h=t.find(u=>u.team===f&&u.kind==="barrage");c.visible=!!h,h&&(c.material.opacity=.6+.3*Math.sin(r*8),c.position.set(h.from.x,Ne(h.from.x,h.from.z)+.1,h.from.z))});for(const c of t){if(c.kind==="barrage"){const d=c.duration-c.age;d<.55&&Vr(c.to.x,Ne(c.to.x,c.to.z)+d*30,c.to.z,.24,16766618);continue}const f=c.age/c.duration,h=c.from.x+(c.to.x-c.from.x)*f,u=c.from.z+(c.to.z-c.from.z)*f;Vr(h,Ne(h,u)+2-f+.7*Math.sin(Math.PI*f),u,.165,16768132)}for(const c of i)if(c.vehicle&&c.men[0].hp<60){const f=c.men[0];for(let h=0;h<9;h++){const u=(r*.45+h/9)%1;Vr(f.x+1.6*u,Ne(f.x,f.z)+1.6+u*4,f.z+.28*Math.sin(h),.25+u*.55,f.hp<=0&&u<.18?16748327:3552305)}}Li.count=0;for(let c=s;c<n.length;c++){const f=n[c];let h=f.from,u=f.to;if(f.kind==="impact"||f.kind==="bounce"){Sc+=a;const _=f.age;for(let g=0;g<l;g++){const p=Math.floor(g*9/l),x=.18+(2+p*.47)*_-6*_*_;x<=0||(lt.position.set(h.x+Math.cos(p*2.4)*_*3,Ne(h.x,h.z)+x,h.z+Math.sin(p*2.4)*_*3),lt.rotation.set(p+_*8,p-_*4,_*9),lt.scale.set(.12,.1,.27),lt.updateMatrix(),ar.count<96&&ar.setMatrixAt(ar.count++,lt.matrix))}for(let g=0;g<a;g++){const p=a===10?g:g*2*Math.PI/a;Vr(h.x+Math.cos(p)*Math.min(.25,_)*7+_,Ne(h.x,h.z)+.3+_*(p+2)*.28,h.z+Math.sin(p)*Math.min(.25,_)*7,(.55+Math.sqrt(_)*1.7)*(1-_/1.2),f.age<.1?16758849:8680284)}continue}if(f.kind==="cannon"){const _=4/Math.max(1,Math.hypot(h.x-u.x,h.z-u.z));Vr(h.x+(u.x-h.x)*_,Ne(h.x,h.z)+2,h.z+(u.z-h.z)*_,.6-f.age*2,16760649);continue}let d=new F(h.x,Ne(h.x,h.z)+(f.muzzle??1.4),h.z),m=new F(u.x,Ne(u.x,u.z)+(f.chest??1),u.z);lt.position.copy(d).lerp(m,.17+f.age*4),lt.lookAt(m),lt.scale.set(.042,.042,d.distanceTo(m)*.23),lt.updateMatrix(),Li.setMatrixAt(Li.count++,lt.matrix),lt.position.copy(d).lerp(m,Math.min(1,1.3/Math.max(.01,d.distanceTo(m)))),lt.scale.setScalar(.17),lt.updateMatrix(),Li.setMatrixAt(Li.count++,lt.matrix)}ar.instanceMatrix.needsUpdate=!0,Gn.instanceMatrix.needsUpdate=!0,Gn.instanceColor&&(Gn.instanceColor.needsUpdate=!0),Li.instanceMatrix.needsUpdate=!0}const lr=new oi(new Ln(2.9,2.9),new an({map:vu,color:1904904,transparent:!0,opacity:.72,depthWrite:!1}),96);lr.frustumCulled=!1;Ot.add(lr);let of;function t1(n){if(!(lr.count===n.length&&of===n.at(-1))){of=n.at(-1),lr.count=0;for(const{x:e,z:t}of n)lt.rotation.set(-Math.PI/2+Math.atan((Ne(e,t-1)-Ne(e,t+1))*.5),Math.atan((Ne(e-1,t)-Ne(e+1,t))*.5),0),lt.position.set(e,Ne(e,t)+.055,t),lt.scale.set(1.15,.92,1),lt.updateMatrix(),lr.setMatrixAt(lr.count++,lt.matrix);lr.instanceMatrix.needsUpdate=!0}}const cr=new oi(new Ln(1,1),new an({map:vu,transparent:!0,color:1511689,opacity:.66,depthWrite:!1}),160);function Dd(n,e){const t=document.createElement("canvas");t.width=64,t.height=48;const i=t.getContext("2d"),r=(l,c,f,h,u)=>{i.fillStyle="rgba(255,255,255,"+u+")",i.fillRect(l,c,f,h)},s=i.createLinearGradient(0,0,64,0);for(const[l,c]of[[0,0],[.15,.42],[.85,.42],[1,0]])s.addColorStop(l,"rgba(255,255,255,"+c+")");if(i.fillStyle=s,i.fillRect(0,0,64,48),n){for(const l of[7,21,35,49])r(l,0,7,48,.58);for(let l=0;l<4;l++)r(4,12*l,56,4,.45)}else for(const l of[2,24]){r(5,l,54,14,.62),r(12,l+4,40,5,.88);for(const c of[0,56])r(c,l+5,8,13,.68)}const o=new oi(new Ln(1,.34),new an({map:new Ea(t),color:3548953,transparent:!0,opacity:.48,depthWrite:!1}),e);o.count=0,o.name=n?"tire-marks":"tread-marks",o.frustumCulled=!1,o.renderOrder=-12,Ot.add(o);let a=0;return{clear(){a=o.count=0},stamp(l){o.setMatrixAt(a,Nd(l.x,l.z,l.angle,l.width,1)),a=(a+1)%e,o.count=Math.min(o.count+1,e),o.instanceMatrix.needsUpdate=!0}}}const Id=Dd(!1,640),Ld=Dd(!0,240),Ud=$M();cr.frustumCulled=!1;Ot.add(cr);let Vo=-1;function n1(n,e){return Math.abs(n)<3.5&&Math.abs(e)<3.54?.17:Ne(n,e)+.055}function Nd(n,e,t,i,r){const s=Math.atan((Ne(n,e-1)-Ne(n,e+1))*.5),o=Math.atan((Ne(n+1,e)-Ne(n-1,e))*.5);return lt.position.set(n,n1(n,e),e),lt.rotation.set(s,0,o),lt.rotateY(t),lt.rotateX(-Math.PI/2),lt.scale.set(i,r,1),lt.updateMatrix(),lt.matrix}function Ec(){Ud.reset(),Id.clear(),Ld.clear(),Vo=-1}function i1(n,e){(e<Vo||Vo<0)&&Ec(),Vo=e,Ud.update(n,e,t=>(t.tire?Ld:Id).stamp(t)),cr.count=0;for(const t of n)for(const i of t.men)if(!(i.hp<=0)){if(!t.vehicle){cr.count<160&&cr.setMatrixAt(cr.count++,Nd(i.x+.2,i.z+.11,i.angle,1.08,1.35));continue}if(!(i.walk<.08))for(let r=0;r<3;r++){const s=(e*1.4+r/3)%1,o=i.x-1.9*Math.sin(i.angle)*Math.sign(t.vehicle.speed)+.35*r,a=i.z-1.9*Math.cos(i.angle)*Math.sign(t.vehicle.speed);Cd(o,a)&&Vr(o,Ne(o,a)+s*.8,a,.16*i.walk*(1-s),11639672)}}cr.instanceMatrix.needsUpdate=!0}const mt=n=>document.getElementById(n);function ca(){return{heavy:"Тяжёлый Тигр I",destroyer:"ПТ-САУ M10",carrier:"БТР",scout:"Бронеавтомобиль",light:"Лёгкий танк",barrage:"Артобстрел",mg:"Пулемёт · 3",infantry:"Стрелки",armor:"Средний танк",drill:"Меткость +12%",replace:"Пополнение +1",repair:"Ремонт",rally:"Снять подавление"}}const Fd=["infantry","mg","scout","light","carrier","armor","heavy","destroyer","barrage","replace","repair","drill","rally"],af=[7983871,16482405,16241034,10066312],lf=Array.from({length:7},(n,e)=>{const t=e>=5?5.95:4.4,i=new ro(t-.15,t,64);i.rotateX(-Math.PI/2);const r=new zt(i,new an({transparent:!0,opacity:.9,depthWrite:!1}));return r.visible=!1,Ot.add(r),r});let Di,bc=[],vl;function r1(n,e){const t=n.supply,i=t.nodes[e];return i.contested||i.owner===-1?2:i.owner===n.player?Qt(t,n.player,e)?0:3:1}function s1(n){Rt.set(n.x,0,n.z),on(),mt("hq").hidden=!0}function o1(n){mt("hud").insertAdjacentHTML("beforeend",`
<button id="openHQ"></button>
<div id="sites"></div>
<section hidden id="hq">
<div class="head"><strong>Штаб</strong><b id="limit"></b><button id="closeHQ">Закрыть</button></div>
<p id="hqLesson" hidden></p>
<div id="holdings"></div><div id="income"></div><div id="queue"></div>
<div id="orders"></div>
<p id="why">Удерживайте склад и переправы. Серый сектор отрезан.</p>
<nav id="jumps"></nav>
</section>`),mt("openHQ").onclick=()=>{mt("hq").hidden=!mt("hq").hidden},mt("closeHQ").onclick=()=>mt("hq").hidden=!0;for(const e of Fd){const t=document.createElement("button"),i=pr[e];t.id="buy-"+e,kn(t,ca()[e]+"<span>"+[i.men?i.men+" рез.":"",i.ammo?i.ammo+" боеп.":"",i.fuel?i.fuel+" топл.":"",i.time?i.time+" с":""].filter(Boolean).join(" · ")+"</span>"),t.onclick=()=>{const r=bc.length===1?Di.squads[bc[0]]:void 0;if(e==="barrage"){const o=Vc(Di,Di.player,e);if(o){mt("why").textContent=o;return}mt("hq").hidden=!0,n();return}const s=un(Di,Di.player,e,r);mt("why").textContent=s||(e==="mg"?"Заказ принят. Остановите двух или трёх бойцов на 1,6 с для огня очередями.":ca()[e]+(i.time?" — заказ принят":" — выполнено"))},mt("orders").append(t)}for(let e of[5,0,2,3,4,1]){let t=document.createElement("button");t.textContent=e===5?"База":["Юг","Сев.","З","Мост","В"][e],t.id="go-"+e,t.onclick=()=>s1(e===5?_i[Di.player]:Di.supply.nodes[e]),mt("jumps").append(t)}}function a1(n,e,t,i){Di=n,bc=e;const r=n.supply;if(Pa.visible=!r&&!n.annihilation,mt("hud").classList.toggle("supply",!!r),mt("openHQ").hidden=mt("sites").hidden=!r,(i||!r||vl!==n)&&(mt("hq").hidden=!0),vl!==n&&(vl=n,mt("buy-heavy").hidden=n.player!==1,mt("buy-destroyer").hidden=n.player!==0,mt("why").textContent="Удерживайте склад и переправы. Серый сектор отрезан.",lf.forEach((h,u)=>{if(h.visible=!!r,!r)return;const d=u>=5?_i[u-5]:r.nodes[u];h.position.set(d.x,0,d.z);const m=h.geometry.attributes.position;for(let _=0;_<m.count;_++)m.setY(_,Ne(d.x+m.getX(_),d.z+m.getZ(_))+(u===3?.21:.12));m.needsUpdate=!0})),!r)return;const s=n.player,o=r.teams[s],a=Ko(r,s),l=Ko(r,1-s),c=o.queue;kn(mt("openHQ"),"<b>ШТАБ"+(c?" · "+Math.max(0,Math.ceil(c.due-n.time))+" с":"")+"</b><span>"+Math.floor(o.men)+" Р　"+Math.floor(o.ammo)+" Б　"+Math.floor(o.fuel)+" Т</span>"),kn(mt("score"),"<span>"+Math.ceil(n.score[s])+"</span><small>ФЛАГИ　"+a.flags+" / "+l.flags+"</small><span>"+Math.ceil(n.score[1-s])+"</span>");let f="";for(const h of[0,1]){const u=n.shells.find(m=>m.kind==="barrage"&&m.team===h);if(!u)continue;const d=so.get(h);d&&(f+='<b class="incoming" style="left:'+d.x+"px;top:"+d.z+'px">'+(h===s?"Залп":"Обстрел")+" · "+Math.ceil(u.duration-u.age)+" с</b>")}if(lf.forEach((h,u)=>{const d=u>=5?_i[u-5]:r.nodes[u],m=u>=5?u-5===s?0:1:r1(n,u);h.material.color.setHex(af[m]);const _=t({x:d.x,z:d.z+(n.player?3.1:-3.1)},.3),g=r.nodes[u],p=g?Math.floor(Math.abs(g.progress)*100):0;let x=u>=5?"База":bp()[u];g?.contested?x+=" · бой":p>0&&p<100?x+=" "+p+"%":m===3&&(x+=" ×");const M=qM(_,x);M&&(f+='<span style="left:'+M.x+"px;top:"+M.z+"px;color:#"+af[m].toString(16)+'">'+x+"</span>")}),kn(mt("sites"),f),!mt("hq").hidden){mt("limit").textContent="Армия "+Df(n,s)+" / "+Pf,mt("holdings").textContent="Резервы "+Math.floor(o.men)+"　 Боеприпасы "+Math.floor(o.ammo)+"　 Топливо "+Math.floor(o.fuel),mt("income").textContent="В минуту　+"+Math.round(a.men*60)+" резервов　+"+Math.round(a.ammo*60)+" боепр.　+"+Math.round(a.fuel*60)+" топлива",mt("queue").textContent=c?ca()[c.unit]+" · "+Math.max(0,Math.ceil(c.due-n.time))+" с":o.trained?"Подготовка завершена":"Производство свободно";for(const h of Fd){const u=Vc(n,s,h,e.length===1?n.squads[e[0]]:void 0),d=mt("buy-"+h);d.classList.toggle("unavailable",!!u),d.title=u||ca()[h]}}}const xr=document.createElement("canvas");xr.width=xr.height=216;xr.id="mini";const Le=xr.getContext("2d");function l1(){document.getElementById("hud").append(xr),xr.onpointerdown=n=>{let e=xr.getBoundingClientRect();Rt.set(((n.clientX-e.left)/e.width-.5)*72,0,((n.clientY-e.top)/e.height-.5)*72),on()}}function c1(n,e,t,i,r=!1,s=[],o=[]){Le.setTransform(3,0,0,3,108,108),Le.fillStyle="#4b503e",Le.fillRect(-36,-36,72,72),Le.fillStyle="#365761",Le.fillRect(-36,-3,72,6),Le.fillStyle="#938468";for(let a of[-23,0,23])Le.fillRect(a-3,-3,6,6);for(let a of n)Le.fillStyle=a.hp<=0?"#514336":a.kind==="tree"?"#252d1c":"#a49479",Le.fillRect(a.x-a.w/2,a.z-a.d/2,a.w,a.d);for(let a=-36;a<36;a+=2)for(let l=-36;l<36;l+=2){let c=Vn[a+48+(l+48)*96];c!=255&&(Le.fillStyle=c<60?"#111821bb":"#11182170",Le.fillRect(a,l,2,2))}if(Le.lineWidth=.64,i){for(let a of[0,1]){const l=i.nodes[a];Le.strokeStyle=a===t?"#8dbddb98":"#e0937998",Le.beginPath(),Le.moveTo(_i[a].x,_i[a].z),Le.lineTo(l.x,l.z);for(const c of i.nodes.slice(2))Le.moveTo(l.x,l.z),Le.lineTo(c.x,c.z);Le.stroke()}i.nodes.forEach((a,l)=>{Le.strokeStyle=a.owner===-1||a.contested?"#ffdf93":a.owner===t?Qt(i,t,l)?"#77dcff":"#888":"#ff7055",Le.beginPath(),Le.arc(a.x,a.z,4,0,7),Le.stroke()})}else r||(Le.strokeStyle="#ffdf93",Le.beginPath(),Le.arc(0,0,4,0,7),Le.stroke());for(const a of o)Le.strokeStyle="#ffd3a4",Le.lineWidth=.85,Le.beginPath(),a.vehicle?Le.rect(a.x-2.4,a.z-2.4,4.8,4.8):Le.arc(a.x,a.z,2.5,0,Math.PI*2),Le.stroke();for(let a of e){const l=ue(a);Le.fillStyle=a.team==t?"#77dcff":"#ff7055",Le.beginPath(),Le.arc(l.x,l.z,2,0,7),Le.fill()}for(const a of[0,1]){const l=s.find(c=>c.kind==="barrage"&&c.team===a);l&&(Le.beginPath(),Le.arc(l.from.x,l.from.z,qr,0,Math.PI*2),Le.fillStyle=a===t?"#ffbb473f":"#ff462050",Le.strokeStyle=a===t?"#ffda82":"#ff5636",Le.lineWidth=1.1,Le.fill(),Le.stroke())}Le.lineWidth=.64,Le.strokeStyle="#ffffffa6",Le.beginPath();for(let[a,l]of[[0,0],[innerWidth,0],[innerWidth,innerHeight],[0,innerHeight]]){let c=xn(a,l);Le.lineTo(c.x,c.z)}Le.closePath(),Le.stroke()}function u1(n,e=0){const t=new WeakMap,i=new Map;return r=>{const s=Al(r);let o=t.get(r);if(!o||o.level!==s){if(e>0){const a=JSON.stringify([r.kind,r.x,r.z,r.w,r.d,s]);o=i.get(a),o?i.delete(a):o={level:s,data:n(r)},i.set(a,o),i.size>e&&i.delete(i.keys().next().value)}else o={level:s,data:n(r)};t.set(r,o)}return o.data}}const h1=new si,f1=new lu(.55),d1=new F(-32,47,-18).normalize(),p1=new an({vertexColors:!0}),Tc=new zt(new ln,p1);function m1(n){const e=[],t=[],i=[],r=new F,s=new F,o=new $e,a=new ft,l=new In;function c(h,u,d,m,_,g,p,x=0,M=h1){const v=e.length/3;a.makeRotationFromEuler(l.set(x,0,0)),o.setHex(p);const{position:w,normal:A}=M.attributes;for(let T=0;T<w.count;T++){r.fromBufferAttribute(w,T),r.set(r.x*m,r.y*_,r.z*g).applyMatrix4(a),e.push(r.x+h,r.y+u,r.z+d),s.fromBufferAttribute(A,T).applyMatrix4(a);const R=.64+.65*Math.max(0,s.dot(d1));t.push(o.r*R,o.g*R,o.b*R)}for(let T=0;T<(M.index?.count??w.count);T++)i.push(v+(M.index?.getX(T)??T))}for(const{x:h,z:u,w:d,d:m,kind:_,hp:g}of n){const p=Ne(h,u);if(g<=0){_!=="tree"&&c(h,p+.12,u,d,.36,m,7365201);continue}if(_==="house"){c(h,p+1.74,u,d,4.6,m,12298634);const x=(17123+(h+60)*541+(u+60)*173)*16807%2147483647/2147483647>.45?8669491:5001296;for(const M of[-1,1]){g>130&&c(h,p+4.96,u+M*1.57,d+.65,.22,4.05,x,M*.53);for(let v=-1;v<=1;v++)c(h+v*d*.32,p+2,u+M*m/2,1,2.7,.13,4801593)}}else if(_==="tree")c(h,p+2.6,u,.45,5.4,.45,5718832),c(h,p+6,u,5,7,5,5660724,0,f1);else if(_==="wall"){const x=g>60?.94:.4;c(h,p+x/2-.12,u,d,x,m,9865843)}else c(h,p+.62,u,d,.64,.14,8941132)}c(0,.035,0,6.9,.13,7,7953732);for(const h of[-1,1])c(h*3.46,.78,0,.14,.16,7,5326136);const f=new ln;f.setAttribute("position",new xt(e,3)),f.setAttribute("color",new xt(t,3)),f.setIndex(i),Tc.geometry.dispose(),Tc.geometry=f}function g1(){let n=document.createElement("canvas");n.width=n.height=256;let e=n.getContext("2d"),t=431;const i=()=>(t=t*16807%2147483647)/2147483647;for(let s=0;s<100;s++){let o=i()*6.28,a=Math.sqrt(i())*102,l=128+a*Math.sin(o),c=128+a*Math.cos(o),f=110+85*i()+.38*(128-c);for(let h=0;h<65;h++){let u=i()*6.28,d=i()*23,m=Math.floor(f+i()*64-32);e.fillStyle="rgb("+m+","+m+","+m+")",e.beginPath(),e.ellipse(l+Math.cos(u)*d,c+Math.sin(u)*d,2+i()*4,1+i()*2,u,0,7),e.fill()}}const r=new Ea(n);return r.colorSpace=hn,new uu({map:r,alphaTest:.43,side:ei})}let ua=23;const rt=()=>(ua=ua*16807%2147483647)/2147483647,ha=new Ln,_1=g1(),ur=new si,Go=new au(.55),Gr=new no(.38,.55,1,7),zd=new fd({roughness:.94,flatShading:!0});function Da(){return{parts:new Map,groups:new Map([ur,Gr,ha,Go].map(n=>[n,[]]))}}let ii=Da();const Es=new Nt,v1=u1(n=>{ii=Da(),x1(n);const e=new Dn,t=new Dn;for(const[i,r]of ii.parts){i.boundingBox||i.computeBoundingBox();for(const s of r)e.union(t.copy(i.boundingBox).applyMatrix4(s.matrix))}return{...ii,bounds:e}},256),xl=new Map,wc=new cu(.55);function gi(n,e,t,i,r,s,o,a,l=0,c=0,f=0){Es.position.set(t,i,r),Es.rotation.set(l,c,f),Es.scale.set(s,o,a),Es.updateMatrix(),ii.parts.has(n)||ii.parts.set(n,[]),ii.parts.get(n).push({matrix:Es.matrix.clone(),color:new $e(e)})}const at=gi.bind(null,ur),fa=new As;$n.add(fa);function x1({x:n,z:e,w:t,d:i,kind:r,hp:s}){const o=ii.parts,a=ii.groups,l=a.get(ur);ua=17123+(n+60)*541+(e+60)*173;let c=Ne(n,e);if(s<=0){if(r==="tree"&&gi(Gr,4863266,n,c+.27,e,.55,.85,.54),r==="house")for(let h=0;h<16;h++)at(7759443,n+(rt()-.5)*t,c+.15,e+(rt()-.5)*i,1.4,.58,.42,rt(),rt()*3);const f=r==="tree"||r==="fence";for(let h=0;h<(r==="house"?85:16);h++)gi(f?ur:Go,f?7888963:7497814,n+(rt()-.5)*t,c+.15,e+(rt()-.5)*i,f?.3+rt()*1.1:.7,f?.1:.65*rt(),f?.14:.65,rt(),rt());return}if(r==="fence"){for(let f=0;f<=t;f+=1.5)at(6377532,n-t/2+f,Ne(n-t/2+f,e)+.58,e,.13,1.25,.14);for(let f of[.36,.91])at(8941132,n,c+f,e,t,.15,.08)}else if(r=="house"){c=gf({x:n,z:e,w:t,d:i})-.115,at(6116679,n,c-.49,e,t,1.17,i);for(let u=0;u<12;u++)at(u%3===0?8678736:9533785,n,c+.108,e-i/2+(u+.5)*i/12,t,.014,i/12-.025);for(const u of[-1,1]){for(const d of[-.32,0,.32])at(12101513,n+d*t,c+.4,e+u*i/2,1.08,.13,.33);at(5588021,n+u*(t/2-.2),c+.135,e,.47,.04,1.18)}for(const u of[-1,1])at(9733224,n+u*t/2,c+.17,e,.18,.38,i),at(9733224,n,c+.17,e+u*i/2,t,.38,.18);const f={start:o.get(ur).length,end:0,cut:!1,bounds:new Dn(new F(n-t/2-1.6,c-.5,e-i/2-1.6),new F(n+t/2+1.6,c+(s<=130?4.1:6),e+i/2+1.6))};l.push(f);const h=rt()>.45?8669491:5001296;at(rt()>.4?12891285:10061938,n,c+1.74,e,t,4.6,i);for(let u of[-1,1]){if(s>130){at(h,n,c+4.96,e+u*1.57,t+.65,.22,4.05,u*.53);for(let m=0;m<10;m++)at(3747113,n,c+5.99-m*.203,e+u*(.07+m*.345),t+.72,.042,.065)}for(let m=-1;m<=1;m++)for(let _=0;_<2;_++){const g=n+m*t*.32,p=c+1.03+1.93*_,x=e+u*(i/2+.05);at(2631977,g,p,x,.88,1.28,.12),at(11708043,g,p-.67,x,1.19,.11,.36),at(8550241,g,p,x,.07,1.32,.17);for(let M of[-1,1])at(4543046,g+M*.68,p,x,.35,1.31,.1)}let d=n+u*(t/2+.035);at(5060652,d,c+1.01,e,.12,2.19,1.22),at(7561806,d+u*.23,c+.04,e,.64,.3,1.69),at(6178102,d+u*.16,c+2.22,e,.49,.14,1.65);for(let m of[-1,1])at(3223335,d,c+2.98,e+m*1.5,.11,1.15,.87),at(12297866,d+u*.04,c+2.98,e+m*1.5,.13,1.15,.07),at(12297866,d+u*.04,c+2.98,e+m*1.5,.13,.07,.87),at(9668471,d+u*.04,c+2.37,e+m*1.5,.27,.1,1.1);if(s>130)for(let m=0;m<7;m++)at(11903876,n+u*(t/2-.1),c+4+m*.29,e,.2,.32,6-m*.86)}if(s<=130){at(4142123,n,c+4.06,e,t,.1,i),f.end=o.get(ur).length;return}at(8611410,n+1.9,c+5.8,e-.55,.74,2,.78),at(4799281,n+1.9,c+6.82,e-.55,.88,.21,.88),f.end=o.get(ur).length}else if(r=="wall"){let f=Math.ceil(Math.max(t,i));for(let h=0;h<f;h++)for(let u=0;u<(s<=60?2:4);u++){let d=h+.5-f/2+u%2*.18,m=n+(t>i?d:0),_=e+(i>t?d:0);at([9865843,7958369,10853255][Math.floor(rt()*3)],m,Ne(m,_)+u*.28-.025,_,t>i?.99:.64,.29,i>t?.99:.64,0,rt()*.08)}}else{let f=5+rt()*3;const h=[ha,Go,Gr].map(u=>{const d={start:o.get(u)?.length??0,end:0,cut:!1,bounds:new Dn(new F(n-4.1,c+.4,e-4.1),new F(n+4.1,c+f+3.5,e+4.1))};return a.get(u).push(d),()=>{d.end=o.get(u).length}});gi(Gr,5718832,n,c+f*.4,e,.56,f*.95,.56,.08);for(let u=0;u<42;u++){let d=u*2.4,m=Math.sqrt(rt())*2.35,_=rt()*2.6-m*.76,g=n+m*Math.sin(d),p=e+m*Math.cos(d);u<12&&gi(Go,3620900,g,c+f+_,p,1.8,1.7,1.8,d,_),u<8&&gi(Gr,5522482,n+m*.4*Math.sin(d),c+f-1.9,e+m*.4*Math.cos(d),.18,2.7,.18,.65,d),gi(ha,[8622913,7701564,9738322,7702321,8753475][u%5],g,c+f+_,p,3.2+rt(),3.7+rt(),1,-.6+rt()*.9,d)}for(const u of h)u();gi(Gr,5718832,n,c+.2,e,.55,.6,.55)}}function M1(){for(let n=-7;n<=7;n++)at(7953732,0,.035,n*.48,6.9,.13,.465);for(let n of[-1,1]){at(5326136,3.46*n,.78,0,.14,.16,7);for(let e=-3;e<=3;e+=2)at(6639932,n*3.46,.1,e,.24,1.85,.24)}ua=714;for(let n=0;n<2400;n++){let e=rt()*86-43,t=rt()*80-40;if(Math.abs(e)<3||Math.abs(t)<3)continue;let i=rt()*.32;gi(wc,n%2?8551485:6645550,e,Ne(e,t),t,.12+rt()*.33,i,.24)}}let er=[],Ac=0;function Mu(n){const e=n.map(v1);if(e.length===er.length&&e.every((a,l)=>a===er[l]))return;const t=new Dn;for(let a=0;a<Math.max(e.length,er.length);a++)e[a]!==er[a]&&(er[a]&&t.union(er[a].bounds),e[a]&&t.union(e[a].bounds));er=e,m1(n);const{parts:i,groups:r}=Da();function s(a){for(const[l,c]of a.parts){i.has(l)||i.set(l,[]);const f=i.get(l);for(const h of a.groups.get(l))r.get(l).push({...h,start:h.start+f.length,end:h.end+f.length});f.push(...c)}}for(const a of e)s(a);for(const[a,l]of xl)l.visible=i.has(a);const o=[];$n.userData.cutaway=()=>{let a=!1;for(const l of o)l()&&(a=!0);return a};for(let[a,l]of i){const c=xl.get(a),f=c&&c.instanceMatrix.count>=l.length?c:new oi(a,a===ha?_1:zd,Math.ceil(l.length*1.2));f!==c&&(c&&(fa.remove(c),c.dispose()),f.castShadow=!0,f.receiveShadow=!0,xl.set(a,f),fa.add(f)),f.count=l.length,l.forEach((u,d)=>{f.setMatrixAt(d,u.matrix),f.setColorAt(d,u.color)}),f.instanceMatrix.needsUpdate=!0,f.instanceColor.needsUpdate=!0,f.boundingSphere??=new Er(new F,90);const h=r.get(a);if(h?.length){const u=new iu,d=new F,m=new ft().makeTranslation(0,-100,0);o.push(()=>{u.origin.copy(Rt),u.origin.y=Ne(Rt.x,Rt.z)+.9,u.direction.subVectors(Ht.position,u.origin).normalize();let _=!1;for(const g of h){const p=$t<26&&(g.bounds.containsPoint(u.origin)||!!u.intersectBox(g.bounds,d)&&u.origin.distanceTo(d)<$t);if(p!==g.cut){g.cut=p,_=!0;for(let x=g.start;x<g.end;x++)f.setMatrixAt(x,p?m:l[x].matrix)}}return _&&(f.instanceMatrix.needsUpdate=!0),_})}}return Ac++,t.isEmpty()?void 0:t}function y1(n){let e=document.createElement("canvas");e.width=e.height=2048;let t=e.getContext("2d");t.fillStyle="#86834b",t.fillRect(0,0,2048,2048),t.translate(1024,1024),t.scale(16,16);for(let h=0;h<7e3;h++)t.fillStyle=h%2?"#32371512":"#c0ac6319",t.beginPath(),t.arc(rt()*128-64,rt()*128-64,rt()*2.3,0,7),t.fill();for(let h of[-1,1]){t.fillStyle="#ae884e",t.fillRect(12*h,20*h,30*h,19*h);for(let u=0;u<52;u++)t.fillStyle="#71583066",t.fillRect(h*(12+u*.57),20*h,.18,19*h)}for(let h=-10;h<=10;h++){t.lineWidth=h==0?4.9:.22,t.strokeStyle=h==0?"#bc9f72":Math.abs(h)==5?"#77543799":"#b09770aa",t.beginPath();for(let u=-65;u<=65;u++)t.lineTo(h*.24+1.32*Math.sin(u*.18)+rt()*.19,u);t.stroke();for(let u of[-1,1]){t.beginPath();for(let d=-50;d<50;d++)t.lineTo(d,u*(4.6+Math.sin(d*.21))+h*.168+rt()*.2);t.stroke()}}for(let h of n){let u=t.createRadialGradient(h.x,h.z,0,h.x,h.z,Math.max(h.w,h.d)*.6+1.8);u.addColorStop(0,"#1f2317bb"),u.addColorStop(1,"#34362200"),t.fillStyle=u,t.fillRect(h.x-8,h.z-8,16,16)}for(let h=0;h<95;h++)t.fillStyle=h%2?"#d3dec414":"#39565e25",t.fillRect(-64,rt()*5.7-2.85,128,.14);let i=t.getImageData(0,0,2048,2048),r=i.data;for(let h=0;h<r.length;h+=4){let u=Math.abs(Math.floor(h/8192)/16-64),d=Math.abs(h%8192/64-64),m=(rt()-.5)*42;if(u<2.72+rt()*.27&&Math.abs(d-23)>3)r[h]=68+m*.36,r[h+1]=97+m*.36,r[h+2]=95+m*.36;else for(let _=0;_<3;_++)r[h+_]+=m}t.putImageData(i,0,0);const s=new Ea(e);s.colorSpace=hn,s.anisotropy=4;const o=new Ln(128,128,160,160);o.rotateX(-Math.PI/2);let a=o.attributes.position;for(let h=0;h<a.count;h++)a.setY(h,Ne(a.getX(h),a.getZ(h)));o.computeVertexNormals();let l=new zt(o,new uu({map:s}));const c=new Ln(128,128,48,48);c.rotateX(-Math.PI/2);const f=c.attributes.position;for(let h=0;h<f.count;h++)f.setY(h,Ne(f.getX(h),f.getZ(h)));Ra.add(Tc,new zt(c,new an({map:s,color:15392713}))),l.receiveShadow=!0,$n.add(l),ii=Da(),M1();for(const[h,u]of ii.parts){const d=new oi(h,zd,u.length);d.name=h===wc?"grass":"bridge",d.castShadow=h!==wc,d.receiveShadow=!0,u.forEach((m,_)=>{d.setMatrixAt(_,m.matrix),d.setColorAt(_,m.color)}),fa.add(d)}Mu(n)}function Od(n,e){const t=Ne(n,e),i=Math.min(3.45-Math.abs(n),3.59-Math.abs(e));return t+Math.max(0,.1-t)*Math.min(1,Math.max(0,.5+i/.48))}function S1(n,e,t,i="armor",r=Od){const s=i==="heavy",o=i==="scout",a=i==="light",l=i==="carrier",c=s?1.16:1,f=s?1.08:1,h=s?1.14:1,u=(o?1:l?1.04:a?1.06:1.19)*c,d=(o?1.4:a?1.6:l?1.9:2.16)*h,m=Math.sin(t),_=Math.cos(t),g=(L,k)=>r(n+L*_+k*m,e-L*m+k*_),p=[],x=[];let M=0,v=0,w=0;const A=d/3;for(let L=-3;L<=3;L++){const k=g(-u,L*A),V=g(u,L*A);p.push(k),x.push(V),M+=k+V,v+=V-k,w+=(k+V)*L}const T=M/14;v/=14*u,w/=56*A;const R=-Math.atan(w),y=Math.atan(v*Math.cos(R));for(const L of[-1,1]){const k=L<0?p:x;for(let V=0;V<7;V++){const W=k[V]-T-v*L*u-w*(V-3)*A;k[V]=Math.max(-.14,Math.min(.14,W/f))}}function S(L,k){const V=Math.max(0,Math.min(6,3+k*h/A)),W=Math.min(5,Math.floor(V)),Y=L<0?p:x;return Y[W]+(Y[W+1]-Y[W])*(V-W)}function D(L,k){const V=(1+Math.cos(k.angle))/2;if(V<1e-6)return;const W=(S(L,k.z+.1)-S(L,k.z-.1))/.2;k.y+=V*S(L,k.z),k.angle-=Math.atan(W)*V}return{y:T,pitch:R,roll:y,offset:S,flex:D}}const On=6,Mr=10,da=(On+1)*(Mr+1);function cf(n){const e=new ln,t=[],i=[];for(let r=0;r<n;r++)for(let s=0;s<=Mr;s++)for(let o=0;o<=On;o++){const a=Math.min(o,On-o),l=Math.min(s,Mr-s),c=Math.min(1,a/1.5,l/1.7);if(t.push(.012,.009,.006,c*.59),o<On&&s<Mr){const f=r*da+s*(On+1)+o;i.push(f,f+On+1,f+1,f+1,f+On+1,f+On+2)}}return e.setAttribute("color",new xt(t,4)),e.setAttribute("position",new Pn(new Float32Array(da*n*3),3).setUsage(Wm)),e.setIndex(i),e}function E1(n){let e=8,t=0;const i=new zt(cf(e),new an({transparent:!0,vertexColors:!0,depthWrite:!1,fog:!1}));return i.frustumCulled=!1,i.renderOrder=-10,i.name="vehicle-contact",n.add(i),{begin(){t=0},add(r){if(t===e){const d=i.geometry;i.geometry=cf(e*=2),i.geometry.attributes.position.array.set(d.attributes.position.array),d.dispose()}const s=r.men[0],o=r.vehicle.kind,a=Math.sin(s.angle),l=Math.cos(s.angle),c=o==="heavy"?2.42:o==="scout"||o==="carrier"||o==="light"?1.76:2.08,f=o==="heavy"?3.8:o==="scout"||o==="light"?2.8:3.37,h=i.geometry.attributes.position;let u=t++*da;for(let d=0;d<=Mr;d++)for(let m=0;m<=On;m++){const _=c*(2*m/On-1),g=f*(2*d/Mr-1),p=s.x+_*l+g*a,x=s.z-_*a+g*l;h.setXYZ(u++,p,Od(p,x)+.034,x)}},finish(){if(i.visible=t>0,i.geometry.setDrawRange(0,t*On*Mr*6),!t)return;const r=i.geometry.getAttribute("position");r.clearUpdateRanges(),r.addUpdateRange(0,t*da*3),r.needsUpdate=!0}}}function b1(n,e,t,i,r){return(n-t*1.19*i*e)/r}const Cs=2.16,pi=.47,Ps=2*Cs,Rc=Math.PI*pi,Wo=2*(Ps+Rc),Bd=50,uf=Wo/Bd;function T1(n){let e=(n%Wo+Wo)%Wo;if(e<Ps)return{z:Cs-e,y:.54-pi,angle:0};if(e-=Ps,e<Rc){const i=e/pi;return{z:-Cs-pi*Math.sin(i),y:.54-pi*Math.cos(i),angle:i}}if(e-=Rc,e<Ps)return{z:e-Cs,y:.54+pi,angle:Math.PI};const t=(e-Ps)/pi;return{z:Cs+pi*Math.sin(t),y:.54+pi*Math.cos(t),angle:Math.PI+t}}const tr=n=>{const e=Math.max(0,Math.min(1,n));return e*e*(3-2*e)};function w1(n,e,t,i,r=n.reload*Tl/2.6,s=!1){const o=Math.min(1,n.walk/2.6),a=n.port?0:(1-tr(e/(fr*.38)))*(1-tr(n.pose-1)),l=a*o*Math.sin(n.phase),c=s?0:a*.265+l*.045,f=s?1-tr((e-.4)/(Yr-.4))+tr((e-Yr)/(kc-Yr)):1,h=.2+(t-.148*a+.014*l-.2)*f,u=(i-.055*a-.027*n.kick)*f,d=Math.sin(c),m=Math.cos(c),_=1-Math.max(0,Math.min(1,r/Tl)),g=(T,R)=>tr((_-T)/(R-T)),p=(g(0,.15)-g(.81,1))*(1-a),x=(g(.18,.43)-g(.49,.74))*(1-a),M=(g(.04,.18)-g(.74,.9))*(1-a),v={x:-.05-.29*x,distance:.54-.235*x,up:-.09-.093*x,fresh:_>=.46||r<=0,lid:M};function w(T,R=0){return{y:h-T*d+R*m,z:u+T*m+R*d}}function A(T){const R=T>0,y=R?w(.26,-.105):w(.575+p*(v.distance-.575),-.063+p*(v.up+.063)),S={x:R?.11:.04+p*(v.x-.135-.04),...y},D=S.x-T*.2,L=S.y-t,k=S.z-i,V=Math.hypot(D,L,k),W=D/V,Y=L/V,Q=k/V,G=T*(.55+.5*tr(n.pose-1)),le=-1+.55*tr(n.pose-1),fe=W*G+Y*le,Se=G-fe*W,ke=le-fe*Y,nt=-fe*Q,ot=Math.sqrt(Math.max(0,.343**2-V**2/4))/Math.hypot(Se,ke,nt),Qe={x:T*.2+D/2+Se*ot,y:t+L/2+ke*ot,z:i+k/2+nt*ot};return{hand:S,elbow:Qe}}return{y:h,z:u,lower:c,point:w,arm:A,box:v}}function A1(n,e,t,i,r,s=0){const o=Math.min(1,Math.max(0,(t/fr-.38)/.62)),a=o*o*(3-2*o),l=i+.32*Math.sin(s)-.055*Math.cos(s),c=.083+e*(.045+.155*a),f=r-(.32*Math.cos(s)+.055*Math.sin(s))*(1-a)+.055*a,h=Math.sin(n.angle),u=Math.cos(n.angle),d=Ne(n.x+c*u+f*h,n.z-c*h+f*u)-Ne(n.x,n.z)-.05,m=l+a*(d+.02-l);return{x:c,y:m,z:f,opened:a}}const Ml=E1(Ot),yu=[new si,new Ta(.5,9,7),new no(.46,.52,1,9),new wa(.54,.023,5,26)],R1=[yu[0],new Ta(.5,6,4),new no(.46,.52,1,5),new wa(.54,.023,3,16)],kd=new Sa,yl=new Er,C1=new uu,Hd=new fd;let vn=!1;function Sl(n,e,t){return yl.center.set(n,Ne(n,e)+1,e),yl.radius=t,kd.intersectsSphere(yl)}const pa=yu.map((n,e)=>{let t=new oi(n,e===3?new an:Hd,2048);return t.castShadow=!1,t.frustumCulled=!1,Ot.add(t),t}),Pt=new Nt,bs=new Nt,Vd=new ft,hf=new $e;function O(n,e,t,i,r,s,o,a,l=0,c=0){bs.position.set(t,i,r),bs.scale.set(s,o,a),bs.rotation.set(l,0,c),bs.updateMatrix();let f=pa[n];if(f.count===f.instanceMatrix.count){const h=new oi(f.geometry,f.material,f.count*2);h.frustumCulled=!1,h.instanceMatrix.array.set(f.instanceMatrix.array),h.setColorAt(0,hf),h.instanceColor.array.set(f.instanceColor.array),h.count=f.count,Ot.remove(f),f.dispose(),Ot.add(h),f=pa[n]=h}f.setMatrixAt(f.count,Vd.multiplyMatrices(Pt.matrix,bs.matrix)),f.setColorAt(f.count++,hf.setHex(e))}function kr(n,e,t,i,r,s,o,a){const l=s-t,c=o-i,f=a-r;O(2,n,(t+s)/2,(i+o)/2,(r+a)/2,e,Math.hypot(l,c,f)+.05,e,Math.atan2(f,c),-Math.atan2(l,Math.hypot(c,f)))}function P1(n,e){kd.setFromProjectionMatrix(Vd.multiplyMatrices(Ht.projectionMatrix,Ht.matrixWorldInverse)),vn=$t>54||UM()||$t>30&&fu<=1;const t=vn&&ht.domElement.height/($t*.748)<16;pa.forEach((i,r)=>{i.count=0,i.geometry=(vn?R1:yu)[r],r!==3&&(i.material=vn?C1:Hd)}),Ml.begin();for(const i of n)i.vehicle&&Sl(i.men[0].x,i.men[0].z,5)&&(Ml.add(i),D1(i,e.includes(i.id)));Ml.finish();for(const i of n){const r=i.retrieval;if(!(!r||i.gunner<0||i.setup>=Yr||!Sl(r.x,r.z,1.65))){Pt.position.set(r.x,Ne(r.x,r.z)+.25,r.z),Pt.rotation.set(0,r.angle,0),Pt.updateMatrix(),O(0,3684658,.083,0,.43,.081,.104,.87),O(0,2698797,.083,0,.45,.15,.17,.48),O(0,6579007,-.05,-.09,.54,.18,.21,.26),O(2,2631202,.083,.022,.94,.055,.48,.055,Math.PI/2);for(const s of[-1,1])kr(2501414,.035,.083+s*.032,0,.8,.083+s*.2,-.22,.855)}}for(let i of n)for(let r of K(i)){if(i.vehicle||!Sl(r.x,r.z,1.65))continue;Pt.rotation.set(0,0,0,"XYZ"),Pt.position.set(r.x,(r.port?.floor??Ne(r.x,r.z))+.05,r.z),Pt.rotation.x=r.hit>0?-.13:0,Pt.rotation.y=r.angle,Pt.updateMatrix();let s=i.team?5527894:8418375,o=i.team?3949380:4868657,a=3024159;const l=Math.min(1,r.pose),c=Math.max(0,r.pose-1),f=Math.sin(r.phase)*Math.min(1,r.walk/2.6),h=i.retrieval&&r===i.men[i.gunner]&&i.setup<Yr,u=!h&&i.mg&&i.strength>=2&&r===i.men[i.gunner],d=u&&!r.port&&c>.85&&i.setup>0,m=Math.sin(Math.PI*r.reload/2.6),_=.91-.37*l-.34*c+.045*Math.abs(f),g=-.14*l-.08*c,p=i.retrieval?.lifting&&r===i.men[i.gunner]?Math.max(0,1-Math.abs(i.setup-Yr)/.4):0,x=.14+c*1.14+.17*Math.abs(f)+p*(1-c)*1.14,M=_+.5*Math.cos(x),v=g+.5*Math.sin(x),w=u||h&&i.retrieval?.lifting&&i.setup>.4?w1(r,i.setup,M,v,i.beltTime,!!i.retrieval&&i.setup<kc):void 0,A=w?.lower??(.5-.29*c)*m,T=w?0:.092*r.kick,R=w?.y??M,y=w?.z??v-T;e.includes(i.id)&&O(3,7988470,0,.035,0,1,1,1,Math.PI/2);for(const L of[-1,1]){const k=L*f,V=L===1,W=(.485-(V?.035:.36)*l)*(1-c)+.124*c,Y=(.065+.19*k+(V?.24:-.08)*l)*(1-c)-.62*c,Q=(.28*k+(V?.29:-.47)*l)*(1-c)-1.04*c,G=.095+.12*Math.max(0,Math.cos(r.phase)*L)*Math.min(1,r.walk/2.6),le=L*(.115+.09*c);kr(o,.2,L*.1,_,g,le,W,Y),kr(o,.166,le,W,Y,le,G,Q),O(0,a,le,G,Q+.04,.17,.165,.3,c*.38);const fe=w?.arm(L),Se=V?.28:.61,ke=fe?.hand.x??.077,nt=fe?.hand.z??v+Se*Math.cos(A)-T,ot=fe?.hand.y??M-Se*Math.sin(A)-.055,Qe=fe?.elbow.x??L*.3,J=fe?.elbow.y??M-.245-A*.16+.065*c,te=fe?.elbow.z??v+(V?.04:.31);kr(s,.174,L*.2,M,v,Qe,J,te),kr(s,.142,Qe,J,te,ke,ot,nt),!t&&(O(1,11765347,ke,ot,nt,.13,.14,.15),O(0,5919029,.17*L,_+.105,g+.165,.146,.18,.09,x))}O(2,s,0,(_+M)/2,(g+v)/2,.505,.62,.37,x),t||O(2,a,0,_+.058,g,.51,.09,.39,x),O(0,o,0,M-.15*Math.cos(x)+.214*Math.sin(x),v-.15*Math.sin(x)-.214*Math.cos(x),.385,.41,.225,x);const S=M+.197-.068*c,D=v+.062+.139*c;if(O(1,11897960,-.025,S,D,.275,.37,.29),O(1,o,-.025,S+.13,D-.025,.406,.279,.413),t||O(2,o,-.025,S+.083,D,.42,.05,.445),!(h&&i.retrieval?.lifting)){if(O(0,u?3684658:5256479,.083,R-.43*Math.sin(A),y+.43*Math.cos(A),.081,.104,.87,A),w){if(!t){const V=w.point(.26,-.09);O(0,3156e3,.083,V.y,V.z,.072,.16,.065,A-.16);const{y:W,z:Y}=w.point(.8,-.025);O(0,2435362,.083,W,Y,.128,.095,.087,A);for(const Q of[-1,1]){const G=A1(r,Q,d?i.setup:0,W,Y,A);kr(2501414,.035,.083+Q*.032,W,Y,G.x,G.y,G.z),G.opened>.5&&O(0,1514777,G.x,G.y,G.z,.076,.034,.1)}O(0,1777180,.083,w.point(.99,.09).y,w.point(.99,.09).z,.034,.097,.041,A)}O(0,2698797,.083,w.point(.45).y,w.point(.45).z,.15,.17,.48,A);const L=w.box,k=w.point(L.distance,L.up);if(O(0,L.fresh?6579007:4736817,L.x,k.y,k.z,.18,.21,.26,A),!t){const V=w.point(.66,.09),W=A+L.lid*1.12;O(0,4475202,.083,V.y+.135*Math.sin(W),V.z-.135*Math.cos(W),.155,.034,.27,W);const Y=w.point(L.distance,L.up+.103);if(O(0,3685416,L.x,Y.y,Y.z,.19,.026,.27,A),L.fresh)for(let Q=0;Q<Math.min(4,i.belt);Q++){const G=w.point(L.distance,L.up+.13+.013*Q);O(0,11766595,L.x-.055+.038*Q,G.y,G.z,.029,.03,.13,A)}}O(2,3684918,.083,w.point(.87,.022).y,w.point(.87,.022).z,.09,.54,.09,Math.PI/2+A)}O(2,2631202,.083,R+.022-.94*Math.sin(A),y+.94*Math.cos(A),.047,.48,.047,Math.PI/2+A)}}for(let i of pa)if(i.count)for(const r of[i.instanceMatrix,i.instanceColor])r&&(r.clearUpdateRanges(),r.addUpdateRange(0,i.count*r.itemSize),r.needsUpdate=!0)}function D1(n,e){const t=n.men[0],i=n.vehicle,r=t.hp<=0,s=r?3156258:n.team?10061669:5594424,o=r?2235931:3422001,a=2105117,l=S1(t.x,t.z,t.angle,i.kind);Pt.scale.setScalar(1),Pt.position.set(t.x,l.y+(i.kind==="light"?.03:.008),t.z),Pt.rotation.set(l.pitch,t.angle,l.roll,"YXZ"),Pt.updateMatrix();function c(){Pt.rotateY(i.turret-t.angle),r&&(Pt.rotateX(.18),Pt.rotateZ(.16)),Pt.updateMatrix()}function f(m,_,g){const p=t.phase-m*t.angle;for(let x=0;x<g;x++){const M=_+x*.22+(-p%.22+.22)%.22;O(0,o,m,.1+l.offset(m,M),M,.48,.15,.13)}}if(e&&!r&&O(3,9100534,0,.09,0,5.7,5.7,1,Math.PI/2),i.kind==="carrier"){const m=n.team?.33:0;O(0,o,0,.62,0,1.73,.54,4.76),O(0,s,0,.92,-.6,2.1,.38,3.8),O(0,s,0,1.03,1.78,1.73,.64,1.48,-.1),O(0,o,0,1.02,2.53,1.55,.61,.09);for(let _=-4;_<=4;_++)O(0,s,_*.16,1.04,2.59,.07,.53,.06);O(0,s,0,1.51,.94,2,.75,.19,-.36),O(0,s,0,1.39,-2.46,2.02,.92,.16,.12),O(0,o,0,1.13,-.98,1.89,.1,2.75);for(const _ of[-1,1]){const g=_*1.04;O(0,s,g,1.42,-.75,.14,.95,3.55,0,_*m),O(0,o,_*.47,1.65,.99,.59,.13,.09,-.36),O(0,s,g,1.04,1.68,.56,.11,1.32),O(1,13547653,_*.79,1.31,2.31,.24,.21,.23),O(0,5654328,_*.68,1.24,-1.07,.42,.18,2.48),O(0,s,g*1.08,.96,-.84,.5,.1,3.07);for(const p of[.075,.78])O(0,a,g,p,-.85,.44,.14,2.78);vn||f(g,-2.18,13);for(const p of[-2,-1.41,-.82,-.23,.36,1.76]){const x=p>1?.97:.66,M=(p>1?.48:.42)+l.offset(_,p);O(2,a,g,M,p,x,.41,x,0,Math.PI/2),O(2,s,g+_*.22,M,p,x*.71,.05,x*.71,0,Math.PI/2),O(2,o,g+_*.26,M,p,.19,.07,.19,0,Math.PI/2),vn||O(0,o,g+_*.25,M+.16*Math.cos((t.phase-g*t.angle)*2/x),p+.16*Math.sin((t.phase-g*t.angle)*2/x),.04,.07,.07)}}if(!vn){for(const _ of[-1,1]){O(0,o,1.14*_,1.55,.65,.045,.36,.15),O(0,s,1.06*_,1.89,-.75,.11,.08,3.55),O(0,o,_*.93,.93,-2.47,.15,.22,.12),O(0,8535085,_*.93,.99,-2.54,.12,.08,.05);for(let g=0;g<3;g++){const p=-1.98+g*.47;O(0,6709833,_*1.14,1.34,p,.21,.53,.42),O(0,o,_*1.26,1.33,p,.025,.54,.055),O(0,o,_*1.26,1.33,p,.025,.048,.42)}for(let g=0;g<8;g++)O(1,9932145,1.14*_,1.73,.79-g*.42,.044,.044,.044);O(0,o,_*.86,1.04,2.52,.11,.07,.29),O(2,o,_*.55,1.43,1.81,.06,1.31,.06,Math.PI/2)}O(2,o,-.94,2.69,-2.01,.028,1.93,.028),O(0,5983287,0,1.44,-2.61,1.55,.37,.31);for(const _ of[-1,1])O(0,o,_*.51,1.44,-2.62,.08,.4,.34)}if(i.passenger!=null&&!r)for(let _=0;_<(i.riders??0);_++){const g=_%2?.63:-.63,p=-.31-.7*Math.floor(_/2);if(O(0,n.team?5527894:8418375,g,1.59,p,.43,.57,.45),O(1,11766377,g,1.9,p,.28,.31,.28),!vn){const x=Math.sign(g),M=n.team?5527894:8418375;for(const v of[-1,1])O(2,M,g-x*.14,1.61,p+v*.22,.15,.43,.15,0,-x*.49),O(2,4537904,g-x*.28,1.46,p+v*.11,.17,.42,.17,0,Math.PI/2);O(0,5849902,g-x*.22,1.82,p+.16,.065,.83,.09,-.22),O(2,o,g-x*.22,2.31,p+.05,.041,.32,.041,-.22),O(2,n.team?4014654:5461559,g,1.96,p,.43,.04,.43)}O(1,n.team?4014654:5461559,g,2.01,p,.42,.27,.42)}O(0,o,0,1.92,0,.09,.83,.09),c(),O(0,o,0,2.28,.08,.21,.19,.68),O(2,o,0,2.28,.93,.075,1.06,.075,Math.PI/2),n.team&&O(0,s,0,2.18,.35,.87,.49,.08,-.24);return}if(i.kind==="scout"||i.kind==="light"){const m=i.kind==="scout",_=m?1.39:1.55;O(0,o,0,.68,0,1.52,.62,3.8),O(0,s,0,_-.34,-.16,m?1.88:2.08,.67,3.58),O(0,s,0,_-.5,1.78,m?1.88:2.08,.86,.27,-.7),O(0,s,0,_-.37,-1.92,1.77,.62,.22,.38);for(const p of[-1,1]){const x=p*(m?1:1.06);if(O(0,s,x,1.01,0,.49,.11,4.14),!m){for(const v of[.04,.87])O(0,a,x,v,0,.46,.14,3.73);vn||f(x,-1.85,17)}const M=m?n.team?[-1.28,1.28]:[-1.51,-.47,1.38]:n.team?[-1.59,-.76,0,.76,1.59]:[-1.6,-.94,-.32,.32,.94,1.6];for(const v of M){const w=m?.94:n.team?.82:.68,A=(m?.47:w*.5+.075)+l.offset(p,v);if(O(2,a,x,A,v,w,.41,w,0,Math.PI/2),O(2,s,x+p*.217,A,v,w*.68,.055,w*.68,0,Math.PI/2),O(2,o,x+p*.257,A,v,.22,.08,.22,0,Math.PI/2),!vn)for(let T=0;T<4;T++){const R=2*(t.phase-x*t.angle)/w+T*Math.PI/2;O(0,o,x+p*.25,A+.21*Math.cos(R),v+.21*Math.sin(R),.04,.054,.054)}}O(1,14863509,p*.74,_-.14,1.64,.18,.18,.15),O(0,o,p*.47,_+.02,1.11,.44,.07,.29),O(0,s,p*.93,_-.16,-.74,.23,.47,.86)}for(let p=0;p<6;p++)O(0,o,0,_+.015,-1.05-p*.13,1.15,.048,.077);c(),O(2,o,0,_+.06,0,1.58,.14,1.58),O(m||!n.team?2:0,s,0,_+.43,0,1.47,.66,1.53),m?(O(2,a,0,_+.77,0,1.15,.045,1.18),O(1,s,.29,_+.84,-.15,.38,.32,.38),O(0,o,0,_+.94,.37,.11,.14,.95)):(O(2,o,.26,_+.79,-.26,.62,.11,.62),O(2,s,.26,_+.89,-.26,.58,.11,.58),O(0,s,0,_+.43,-.69,1.18,.54,.42)),O(2,o,-.56,_+1.24,-.39,.027,1.65,.027),O(0,o,0,_+.43,.75,.66,.42,.26);const g=n.team?1.29:1.67;O(2,s,0,_+.43,.78+g/2-i.recoil,.13,g,.13,Math.PI/2),O(2,o,0,_+.43,.78+g-i.recoil,.15,.22,.15,Math.PI/2);return}const h=i.kind==="heavy",u=i.kind==="destroyer";h&&(Pt.scale.set(1.16,1.08,1.14),Pt.updateMatrix()),O(0,o,0,.78,0,2,.85,4.8),O(0,s,0,1.23,-.12,2.56,.68,4.47),O(0,s,0,1.13,2.14,2.48,.94,.35,-.62);for(let m of[-1,1]){let _=m*1.19;const g=b1(t.phase,t.angle,m,Pt.scale.x,Pt.scale.z),p=!vn&&$t<31;if(O(0,a,_,.94,0,.54,.15,4.5),!p)O(0,a,_,.08,0,.54,.15,4.5);else for(let M=0;M<6;M++){const v=-2.16+.72*M,w=l.offset(m,v),A=l.offset(m,v+.72);O(0,a,_,.08+(w+A)/2,v+.36,.54,.12,Math.hypot(.72,A-w)+.008,-Math.atan2(A-w,.72))}let x=n.team?8:6;for(let M=0;M<x;M++){const v=-1.69+3.38*M/(x-1),w=h?.79:n.team?.48:.64;h&&(_=m*(M%2?1.25:1.13));const A=g*2/w,T=w*.5+.112+l.offset(m,v);if(O(2,a,_,T,v,w,.5,w,0,Math.PI/2),p)for(const R of[-1,1])O(0,o,_+m*.292,T+R*w*.26*Math.cos(A),v+R*w*.26*Math.sin(A),.04,.066,.066,A);O(2,s,_+m*.26,T,v,w*.76,.05,w*.76,0,Math.PI/2),O(2,o,_+m*.29,T,v,.19,.06,.19,0,Math.PI/2)}_=m*1.19;for(let M of[-1,1]){const v=.54+.5*l.offset(m,M*2.16);O(2,a,_,v,2.16*M,.97,.53,.97,0,Math.PI/2),O(2,s,_+.26*m,v,2.16*M,.74,.07,.74,0,Math.PI/2)}if(_=m*1.19,p)for(let M=0;M<Bd;M++){const v=T1(M*uf+g);l.flex(m,v);const w=i.tracks&&m===1&&M%10===0;O(0,w?6766375:M%3===0?4933952:o,_,v.y,v.z,.606,.108,uf*.86,v.angle)}if(O(0,s,_,1.08,0,.66,.12,5.04),O(1,13942937,m*.93,1.43,2.18,.21,.21,.16),O(0,o,m*.97,1.64,-1.85,.42,.3,.59),h){O(2,o,.64*m,1.26,-2.46,.36,.95,.36),O(2,s,.64*m,1.76,-2.46,.41,.07,.41),O(0,s,m*1.49,1.06,0,.18,.32,4.52);for(let M=0;M<6;M++)O(0,o,m*1.59,1.06,-1.86+.74*M,.04,.25,.042)}else if(n.team)for(let M=0;M<4;M++)O(0,s,m*1.54,1,-1.58+M*1.03,.08,.95,1)}for(let m=0;m<8;m++)O(0,o,0,1.58,-1.19-m*.14,1.44,.045,.076);if(!vn&&$t<31){const m=r?o:n.team?11903094:7502162;for(const _ of[-1,1]){O(2,o,_*.59,1.58,1.54,.64,.06,.65),O(2,s,_*.59,1.64,1.54,.59,.08,.61),O(0,m,_*.59,1.72,1.66,.25,.12,.15),O(0,a,_*.59,1.73,1.742,.18,.052,.025),O(0,o,_*.93,1.55,2.18,.34,.043,.24),O(0,o,_*1.36,1.16,-.54,.25,.08,1.5);for(const g of[-1.12,-.07])O(0,m,_*1.36,1.23,g,.29,.066,.087);if(h){O(2,o,_*.45,1.63,-1.7,.78,.1,.78),O(2,s,_*.45,1.69,-1.7,.32,.08,.32);for(let g=0;g<5;g++)O(0,m,_*.45,1.69,-1.94+g*.12,.58,.04,.039)}}if(!n.team){O(2,6774852,.03,1.76,-2.09,.39,1.51,.39,0,Math.PI/2);for(const _ of[-1,1])O(2,4209198,.45*_,1.76,-2.09,.43,.075,.43,0,Math.PI/2)}}if((i.engine||t.hp<70)&&O(1,1644826,-.62,1.63,-1.52,.84,.15,.8),c(),O(2,o,0,1.66,0,1.92,.23,1.92),u){O(2,a,0,1.79,0,1.84,.08,1.88),O(0,s,0,2.1,.88,1.9,.84,.22,-.26),O(0,o,0,2,1.08,.88,.71,.45,-.14);for(const m of[-1,1])O(0,s,m*.94,2.08,-.07,.16,.83,1.93,0,m*.27),O(0,s,m*.54,2.15,-1.08,.92,.69,.48),O(0,o,m*.55,2.5,-1.09,.8,.05,.39),r||(O(1,4474930,m*.48,2.11,-.18,.53,.6,.45),O(1,11305823,m*.48,2.43,-.15,.29,.33,.3),O(1,4343857,m*.48,2.57,-.15,.41,.28,.43));O(0,o,0,2.16,.35-i.recoil,.38,.41,1.26),O(2,o,-.65,2.77,-1,.06,.61,.06),O(0,o,-.65,3.05,-.7,.12,.14,1.28),O(0,s,-.78,3.04,-.99,.24,.23,.32)}else if(h){O(2,s,0,2.07,0,2.12,.95,2.19),O(0,s,0,2.05,-1.1,1.88,.72,.57),O(0,o,0,2.44,-1.1,1.9,.045,.55),O(2,o,.48,2.6,-.42,.77,.24,.77),O(2,s,.48,2.76,-.42,.81,.11,.81),O(2,s,-.42,2.58,.04,.59,.08,.59),O(0,s,0,2.04,.93,1.66,.81,.45);for(let m of[-1,1])for(let _=-1;_<=1;_++)O(0,o,m*1.04,2.13,_*.24,.14,.55,.18);O(2,o,0,2,1.21,.49,.45,.49,Math.PI/2),O(2,o,0,2,4.5-i.recoil,.31,.43,.31,Math.PI/2)}else O(n.team?0:2,s,0,2,-.02,1.92,.85,2.19),O(0,s,0,2.02,-1.04,1.5,.69,.55),O(2,o,.48,2.44,-.31,.76,.2,.76),O(2,s,.48,2.58,-.31,.8,.12,.8),O(2,o,-.45,2.44,-.15,.57,.08,.57),O(2,o,-.79,3.01,-.73,.026,1.8,.026),O(0,o,0,2.01,1.02,.97,.6,.32);if(!vn&&$t<31){if(u)for(const m of[-1,1]){O(0,o,m*.79,2.29,-.47,.15,.19,.66);for(let _=0;_<4;_++)O(2,11571797,m*.79,2.4,-.68+_*.137,.085,.12,.085)}else{const m=h?2.82:2.64,_=h?-.42:-.31;O(0,o,.48,m,_,.24,.078,.073);for(let g=0;g<8;g++){const p=g*Math.PI/4;O(2,s,.48+.338*Math.cos(p),m-.146,_+.338*Math.sin(p),.092,.147,.092)}}O(2,i.gun?a:o,0,2,1.39-i.recoil,.29,.55,.29,Math.PI/2)}let d=h?3.72:u?3.68:n.team?3.24:2.76;O(2,s,0,2,1+d/2-i.recoil,.18,d,.18,Math.PI/2),O(2,o,0,2,1+d-i.recoil,.23,.24,.23,Math.PI/2),O(2,1447446,0,2,1.13+d-i.recoil,.14,.03,.14,Math.PI/2),Pt.scale.setScalar(1)}function I1(n,e,t,i){let r=new Map,s=!1,o=!1,a;const l=ht.domElement;l.onpointerdown=c=>{window.clearTimeout(a),l.setPointerCapture(c.pointerId),r.set(c.pointerId,c),s=r.size>1,s&&t(),o=!s&&e(c.clientX,c.clientY),!o&&!s&&(a=window.setTimeout(()=>{!s&&r.has(c.pointerId)&&(o=i(c.clientX,c.clientY))},380))},l.onpointermove=c=>{let f=r.get(c.pointerId);if(!f)return;if(o){e(c.clientX,c.clientY),r.set(c.pointerId,c);return}const h=[...r.values()].find(u=>u!==f);if(h){let u=h.clientX,d=h.clientY,m=g=>Math.atan2(g.clientY-d,g.clientX-u),_=g=>Math.max(10,Math.hypot(g.clientY-d,g.clientX-u));on(m(c)-m(f),_(f)/_(c))}else{if(!s&&Math.hypot(c.clientX-f.clientX,c.clientY-f.clientY)<7)return;s=!0,Rt.add(xn(f.clientX,f.clientY).sub(xn(c.clientX,c.clientY))),on()}r.set(c.pointerId,c)},l.onpointerup=c=>{window.clearTimeout(a),!s&&r.has(c.pointerId)&&(!o||e(c.clientX,c.clientY))&&n(c.clientX,c.clientY),o=!1,t(),r.delete(c.pointerId)},l.onpointercancel=c=>{window.clearTimeout(a),o=!1,t(),r.delete(c.pointerId),s=!0},l.onwheel=c=>on(0,Math.exp(c.deltaY*.001)),l.oncontextmenu=c=>c.preventDefault(),onresize=()=>Sd(),onkeydown=c=>{(c.key=="q"||c.key=="e")&&on(c.key=="q"?-.15:.15)}}const Zs=new tm;let tt=-1,Bt=!1,Js=!0,Ia=!1,je=Lc(),Qs=0;y1(je);const Gd=Yp();let P=new Gc(je,0,1,Math.random,!0),de=[0],Hi=Cl(),Zr=ea(),Ve=!0,Mn=!1,Zn=Gd.muted,Oi=Gd.quality,hr=!1;document.body.insertAdjacentHTML("beforeend",'<div id="hud"><div id="slotsPreview"></div><div id="tags"></div><div id="score"></div><div id="fps"></div><button id="pause">II</button><div id="hint"></div><div id="squadsBar"></div><div id="cards"></div><button id="lessonTarget" hidden></button><div id="actions"><div id="maneuvers"><button id="turn" hidden></button><button id="bounds" hidden></button><button id="house" hidden></button><button id="stance" hidden></button><button id="bomb" hidden>По цели</button></div><button id="repair" hidden>Ремонт</button><button id="reverse" hidden>Назад</button><button id="group">Группа</button><button id="stop">Стоп</button><button id="back">Отход</button></div><section id="menu"></section></div>');const ae=n=>document.getElementById(n),Cc=ae("menu");l1();o1(z1);const Ds=n=>n.vehicle?Yt(n.team,n.vehicle.kind).name:n.mg?"ПЛ"+(n.id-4):n.id<4?["А","Б"][n.id%2]:"П"+(n.id-4);function Pc(){const n=Ac;Mu(je),Ac!==n&&Ca()}let ma=15;function Su(){hr&&P.winner<0&&Ad(P,de,"auto",Hi,Zr).catch(()=>{kt="Автосохранение недоступно",St=P.time+3})}function oo(){en=void 0,ga=void 0,ct=!1,tt=-1,Bt=!1,Js=!0;for(const[r,s]of[["bomb","По цели"],["repair","Ремонт"],["reverse","Назад"],["group","Группа"],["stop","Стоп"],["back","Отход"]])ae(r).textContent=s;Ve=!0,Cc.hidden=!1,Cc.innerHTML=`<small>РУБЕЖ 1944 · НОРМАНДИЯ</small><h1>${P.winner<0?"Переправа":P.winner===2?"Ничья":P.winner==P.player?"Победа":"Поражение"}</h1><p id="brief">${P.winner<0?"Займите круг у моста. Удерживайте его 90 секунд или уничтожьте врага. Нажмите на стену, чтобы укрыться.":Math.floor(P.time)+" с боя · Выжило "+P.squads.filter(r=>r.team===P.player&&!r.vehicle).flatMap(r=>r.men).filter(r=>r.hp>0).length+(P.supply?" бойцов · Захватов "+P.supply.teams[P.player].captured:" из 10")}</p>${Qp(P)}
<div><select id="mode" aria-label="Режим"><option>Пехота и танки</option><option>Только пехота</option><option>Снабжение</option><option>Уничтожение</option><option>Обучение</option><option>Прорыв</option></select><select id="side" aria-label="Сторона"><option>США</option><option>Германия</option></select><select id="level" aria-label="Сложность"><option>Новичок</option><option>Тактик</option><option>Ветеран</option></select><select id="lesson" hidden aria-label="Тема обучения"><option value="infantry">Пехота</option><option value="armor">Танк</option><option value="supply">Снабжение</option><option value="transport">БТР</option><option value="recovery">Восстановление</option></select></div>
<div><button id="mute">${Zn?"Без звука":"Звук вкл."}</button><select id="quality"><option>Низкое</option><option>Среднее</option><option>Высокое</option><option>Ультра</option><option>Авто</option></select><button id="help" aria-label="Управление" title="Управление">?</button></div>
<div>${hr&&P.winner<0?'<button id="resume">Продолжить</button>':""}<button class="gold" id="new">${hr?"Новый бой":"Начать бой"}</button></div>
<div id="saves">${hr&&P.winner<0?'<button id="save">Сохранить</button>':""}<button hidden id="manual"></button><button hidden id="auto"></button></div>`,ae("help").onclick=$p,Rd(P,de,Hi,Zr,(r,s)=>{P=r,je=P.blocks,Qs=P.revision,Pc(),Ec(),ae("cards").replaceChildren(),Tt=void 0,Vn.set(s.fog),Sr=-1,Bs=0,de=s.selected,Hi=Cl(s.groups),Zr=ea(s.reports),hr=!0,Mn=Ut=ct=!1,St=0,ae("group").className="",Rt.set(s.x,0,s.z),on(s.yaw-Mi,s.zoom/$t),Td(),ma=P.time+15,El()});for(let[r,s]of[["side",P.player],["mode",Xp(P)],["level",P.level],["quality",Oi]])ae(r).selectedIndex=s;const n=ae("mode"),e=ae("lesson");e.value=qp(P);const t=ae("brief").textContent;function i(){L1();const r=n.selectedIndex===4;if(e.hidden=!r,ae("level").hidden=r,P.winner>=0)return;const s={recovery:"Пополните неполный отряд и отремонтируйте танк у связанного склада. Пополнение стоит 19 резервов, ремонт — 12 топлива. До конца урока враг удерживает свой берег.",infantry:"Освойте стрельбу с колена и перебежки к стене. Когда будете готовы, отправьте отряд к мосту.",armor:"Освойте разворот лобовой брони, задний ход и прицельный выстрел. До конца урока враг удерживает свой берег.",supply:"Закажите стрелков, дождитесь подкрепления и захватите связанный мост. До окончания урока враг удерживает свой берег.",transport:"Посадите пехоту в подготовленный БТР, перевезите к метке и высадите после остановки. До конца урока враг удерживает свой берег."};ae("brief").textContent=r?s[e.value]:n.selectedIndex===5?"Снабжение с M10 против Тигр I. США — бейте в борт с дистанции. Германия — держите лоб к противнику. Удерживайте переправы и склад.":n.selectedIndex===3?"Уничтожьте все вражеские подразделения. Счётчик врага показывает видимые отряды. Знак «?» отмечает последнюю позицию на 9 секунд.":n.selectedIndex===2?"Захватите переправы и удерживайте свой склад. Перевес по связанным флагам снимает очки противника. Заказывайте войска в штабе.":t}ae("side").onchange=ae("level").onchange=i,n.onchange=e.onchange=i,i(),ae("mute").onclick=()=>{Zn=!Zn,Zn||_u(),ku({quality:Oi,muted:Zn}),ae("mute").textContent=Zn?"Без звука":"Звук вкл."},ae("quality").onchange=()=>{Oi=ae("quality").selectedIndex,ku({quality:Oi,muted:Zn}),ao()},ae("new").onclick=()=>{Ec(),je=Lc(),St=0,Pc(),Qs=0,P=Bf(je,ae("side").selectedIndex,ae("level").selectedIndex,n.selectedIndex,e.value),ma=15,ae("cards").replaceChildren(),Tt=void 0,Vn.fill(0),Sr=-1,Bs=0,de=[P.player*2],Hi=Cl(),Zr=ea(),hr=!0,Mn=!1,St=0,Ut=ct=!1,ae("group").className="",Wd(P.player),El()},ae("resume")&&(ae("resume").onclick=El)}let wn=innerWidth,An=innerHeight;function ao(){wn=innerWidth,An=innerHeight;const n=Oi===4?Zs.level:Oi;Sd(em(n,innerWidth,innerHeight,devicePixelRatio),n),Js=!0,Zs.reset()}function Wd(n){Rt.set(0,0,n?-11:11),on(.27+Math.PI*n-Mi,46/$t),Td()}function L1(){hr||(je=Lc(),P=Bf(je,ae("side").selectedIndex,ae("level").selectedIndex,ae("mode").selectedIndex,ae("lesson").value),Qs=P.revision,Pc(),de=[P.player*2],Zr=ea(),Vn.fill(0),Sr=-1,Xo=0,ae("cards").replaceChildren(),Wd(P.player),Js=!0)}function El(){Ia||(Zs.reset(),qo=0,Yo=performance.now(),Os=performance.now(),Zn||KM(),Cc.hidden=!0,Ve=!1)}function Xd(n){tt=-1,Bt=!1,P.armorCourse?.step===0&&n.id===P.armorCourse.unit&&(P.armorCourse.step=1),P.supplyCourse?.step===3&&n.id===P.supplyCourse.unit&&(P.supplyCourse.step=4),P.recoveryCourse?.step===0&&n.id===P.recoveryCourse.infantry&&(P.recoveryCourse.step=1),P.recoveryCourse?.step===4&&n.id===P.recoveryCourse.armor&&(P.recoveryCourse.step=5),P.transportCourse?.step===0&&n.id===P.transportCourse.infantry&&(P.transportCourse.step=1),P.tutorial===0&&!P.armorCourse&&!P.supplyCourse&&!P.transportCourse&&!P.recoveryCourse&&(P.tutorial=1,P.trainee=n.id),Ut=ct=!1,Mn?de.includes(n.id)&&de.length>1?de=de.filter(e=>e!=n.id):de.includes(n.id)||de.push(n.id):de=[n.id]}const U1=new F;function jt(n,e=0){let t=U1.set(n.x,Ne(n.x,n.z)+e,n.z).project(Ht);return $((t.x+1)*wn/2,(1-t.y)*An/2)}let Bn=[],Tt,Sr=-1,Xo=0,ff;function N1(){const n=P.side(P.player);P.time>=Sr&&(DM(n,je),oa.needsUpdate=!0,Sr=P.time+.3);const e=P.contacts(P.player),t=Zp(Zr,e,n,je,P.time);Bn=[...n,...e],de=[...new Set(de.map(u=>P.squads[u].carrier??u))].filter(u=>K(P.squads[u]).length),!de.length&&n.length&&(de=[n[0].id],Ut=ct=!1);for(const[u,d]of df.entries()){const m=qf(P,Hi[u]);if(d.hidden=!Mn&&!m.length,d.hidden)continue;const _=(Mn?m.length?"↻ ":"+ ":"")+(u+1);d.textContent!==_&&(d.textContent=_),d.title=(Mn?"Назначить группу ":"Выбрать группу ")+(u+1),d.classList.toggle("active",m.length===de.length&&m.every(g=>de.includes(g)))}(P.time>=Xo||ff!==je||P.time<Xo-.1)&&(c1(je,Bn,P.player,P.supply,P.annihilation,P.shells,t),Xo=P.time+.1,ff=je);let i=["США","ГЕР"];P.annihilation?kn(ae("score"),"<span>"+i[P.player]+"　"+n.length+"</span><small>ОТРЯДЫ</small><span>"+i[1-P.player]+"　видно "+e.length+"</span>"):P.supply||kn(ae("score"),`<span>${i[P.player]}　${Math.ceil(P.score[P.player])}</span><small>МОСТ　${P.zone==0?"◇":i[P.zone>0?0:1]+" "+Math.round(Math.abs(P.zone)*100)+"%"}</small><span>${Math.ceil(P.score[1-P.player])}　${i[1-P.player]}</span>`);const r=Bn.filter(u=>u.team!==P.player).flatMap(K);for(let u of n){let d="s"+u.id;if(!ae(d)){let M=document.createElement("button");M.id=d,ae("cards").append(M),M.onclick=()=>{if(!Ve){if(de.includes(u.id)&&!Mn){let v=ue(u);Rt.set(v.x,0,v.z),on()}Xd(u)}}}let m=ae(d),_=u.vehicle?[]:K(u).map(M=>Vf(M,u.team,r,je)),g=_.filter(Boolean).length,p=_.filter(M=>M>=.5).length;m.classList.toggle("active",de.includes(u.id));const x=String(de.includes(u.id));if(m.getAttribute("aria-pressed")!==x&&m.setAttribute("aria-pressed",x),u.vehicle){const M=u.vehicle;kn(m,Ds(u)+(M.passenger!=null?" + "+Ds(P.squads[M.passenger]):"")+" · "+(M.repair?"Ремонт":M.traffic?"Уступает":M.tracks?"Ходовая":M.engine?"Мотор":M.gun?"Башня":Math.ceil(u.men[0].hp)+"%")+'<i style="background:linear-gradient(90deg,#91caa2 '+u.men[0].hp+'%,#454b47 0)"></i>');continue}kn(m,Ds(u)+"　"+K(u).length+"/"+u.men.length+"　"+(u.house!=null?u.inside?"В доме":"К дому":u.boarding!=null?"Посадка":u.stress>.5?"Подавлен":u.mg?K(u).length<2?"Один":u.retrieval&&u.setup<kc?"Подбор":u.beltTime>0?"Лента "+Math.ceil(u.beltTime):Oc(u)?"Готов":u.setup>0?"Установка":"Перенос":u.bounding?"Рывок":u.morale<.38?"Дух низок":g?p?"Тяж. "+p+(g>p?" + "+(g-p):""):"Лёгк. "+g:K(u).some(M=>M.fatigue>.6)?"Усталость":"Стрелки")+'<i style="background:linear-gradient(90deg,#91caa2 '+K(u).reduce((M,v)=>M+v.hp,0)/u.men.length+'%,#454b47 0)"></i><small class="spirit">Дух '+Math.round(u.morale*100)+"%　Опыт "+u.xp+(jo(u)?" · "+["","I","II"][jo(u)]:"")+"</small>")}for(let u of[...ae("cards").children])n.some(d=>"s"+d.id==u.id)||u.remove();jp(ae("cards"),de);const s=de.length===1?P.squads[de[0]]:void 0,o=ae("turn");o.classList.toggle("hull",!!s?.vehicle),o.hidden=!s?.vehicle&&(!s?.mg||K(s).length<2||s.boarding!=null||s.house!=null&&!s.inside),(o.hidden||s?.id!==tt)&&(tt=-1),o.hidden||(o.textContent=tt>=0?"Отмена":s?.vehicle?"Корпус":"Сектор"),o.classList.toggle("active",tt>=0||s?.vehicle?.facing!=null),FM(o.hidden?void 0:s,je,P.revision,wn,An);const a=ae("stance"),l=ae("house");l.hidden=!s||!!s.vehicle||s.boarding!=null||!s.inside&&s.house==null&&!bf(P,s),!l.hidden&&s&&(l.textContent=s.inside?"Выйти":s.house!=null?"Отмена":"Занять дом"),a.hidden=s?.house!=null||!s||!!s.vehicle||s.boarding!=null,!a.hidden&&s&&(a.textContent=["Поза · авто","С колена","Лёжа "+K(s).filter(u=>u.pose>1.8).length+"/"+K(s).length][s.stance],a.classList.toggle("active",s.stance>0));const c=ae("bounds");c.hidden=a.hidden||!s||K(s).length<2,!c.hidden&&s&&(c.textContent=s.bounding?"Вместе":s.byRush?"Отменить":"Перебежки",c.classList.toggle("active",s.byRush||s.bounding));const f=s?.vehicle?.kind==="carrier"||s&&!s.vehicle&&n.some(u=>u.vehicle?.kind==="carrier"&&u.vehicle.passenger==null);ae("bomb").hidden=s?.house!=null||!s?.vehicle&&!f;const h=f?s?.vehicle?.passenger!=null?"Высадить":s?.boarding!=null?"Отмена":"Посадка":"По цели";if(ae("bomb").textContent!==h&&(ae("bomb").textContent=h),ae("bomb").classList.toggle("ride",!!f&&!s?.vehicle),ae("bomb").classList.toggle("active",ct||!!s?.vehicle?.aim),ae("repair").hidden=ae("reverse").hidden=!s?.vehicle,ae("repair").classList.toggle("active",!!s?.vehicle?.repair),ae("reverse").classList.toggle("active",Ut&&!!s?.vehicle),ae("hint").hidden=!!P.supply||Ve||P.time>5||An<450||!!s?.vehicle,ae("hint").textContent="Касание — приказ · Удерживайте для проверки укрытия",HM(wn,An),P.tutorial>=0&&!Ve){Uo($(wn/2,80),wn*.8,64);const u=ae("lessonTarget");u.hidden||Uo($(parseFloat(u.style.left),parseFloat(u.style.top)),155,60)}if(df.some(u=>!u.hidden)){const u=ae("squadsBar").getBoundingClientRect();Uo($(u.x+u.width/2,u.y+u.height/2),u.width,u.height)}if(P.shells.some(u=>u.kind==="barrage"))for(const u of["score","pause","openHQ","actions","maneuvers","cards","mini"]){const d=ae(u).getBoundingClientRect();d.width&&d.height&&Uo($(d.x+d.width/2,d.y+d.height/2),d.width,d.height)}for(const u of[0,1]){const d=P.shells.find(m=>m.kind==="barrage"&&m.team===u);if(d){const m=jt(d.from,.6);YM(u,$(m.x,m.z-32))}}for(const u of Bn)if(u.vehicle){const d=ue(u);VM(jt(d,1.2),Math.min(160,An*3.1/$t))}kn(ae("tags"),(so.size?[...Bn].sort((u,d)=>+!!d.vehicle-+!!u.vehicle):Bn).map(u=>{const d=XM(u.id,jt(ue(u),u.inside?6.5:u.vehicle?3.3:2.25),!!u.vehicle);return d?`<div class="tag ${u.team!=P.player?"enemy":de.includes(u.id)?"sel":""}" style="left:${d.x}px;top:${d.z+13}px">${Ds(u)}　${u.vehicle?Math.ceil(u.men[0].hp)+"%":K(u).length}</div>`:""}).join("")+t.map(u=>{const d=jt(u,1.5);if(d.x<16||d.x>wn-16||d.z<64||d.z>An-58)return"";const m=Math.min(1,(Xf-P.time+u.time)/3);return`<div class="memory ${u.vehicle?"armoured":""}" aria-label="Последняя позиция" style="left:${Math.round(d.x)}px;top:${Math.round(d.z)}px;opacity:${m.toFixed(1)}"><b>?</b></div>`}).join("")+(Tt?'<div class="tag" style="left:'+jt(Tt).x+"px;top:"+jt(Tt).z+'px">⌖</div>':""))}let ga,en;function Eu(n){return de.length===n.length&&n.every((e,t)=>P.squads[de[t]]===e)}function F1(){const n=ae("slotsPreview");if(!en||Ve||!Eu(en.squads)||Bt||tt>=0){en=void 0,kn(n,"");return}const e=Bn.filter(s=>s.team!==P.player).flatMap(K);n.classList.toggle("multiple",en.squads.length>1);const t=Gf(en.squads,en.p,je,e,P.squads);if(kn(n,t?.map(({dest:s,quality:o,squad:a})=>{const l=jt(s,.15);return`<i data-unit="${a}" class="${o>=.5?"hard":o?"light":"open"}" style="left:${Math.round(l.x)}px;top:${Math.round(l.z)}px"></i>`}).join("")??""),!t)return"Здесь нельзя построиться";const i=t.filter(s=>s.quality>=.5).length,r=t.filter(s=>s.quality>0&&s.quality<.5).length;return(e.length?"От врага":"С фронта")+" · Тяж. "+i+" · Лёгк. "+r+" · Открыто "+(t.length-i-r)}let Ut=!1,ct=!1,kt="",St=0;ae("turn").onclick=()=>{Ve||(Bt=ct=Ut=!1,tt=tt<0?de[0]:-1,St=0)};function z1(){tt=-1,Bt=!0,ct=Ut=!1}ae("bomb").onclick=()=>{tt=-1,Bt=!1;const n=P.squads[de[0]];if(!(!n||Ve)){if(!n.vehicle||n.vehicle.kind==="carrier"){ct=Ut=!1;const e=P.side(P.player).sort((i,r)=>N(ue(i),ue(n))-N(ue(r),ue(n))),t=n.vehicle?n:e.find(i=>i.vehicle?.kind==="carrier"&&i.vehicle.passenger==null);if(!t)return;if(n.boarding!=null){n.boarding=void 0;for(const i of K(n))i.route=[];kt="Посадка отменена"}else if(t.vehicle.passenger!=null){const i=t.vehicle.passenger;kt=Hc(P,t),kt||(de=[i],kt="Отряд высажен")}else{const i=n.vehicle?e.find(r=>!r.vehicle&&r.boarding==null&&r.house==null):n;kt=i?Rf(P,t,i)||"К машине · "+Ds(i):"Нет свободного отряда"}St=P.time+2.5;return}ct=!ct,Ut=!1}};ae("repair").onclick=()=>{tt=-1,Bt=!1;const n=P.squads[de[0]];if(!(Ve||!n?.vehicle)){if(ct=!1,P.supply&&!n.vehicle.repair){const e=un(P,P.player,"repair",n);e&&(kt=e,St=P.time+2);return}Gi(n),n.vehicle.facing=void 0,n.vehicle.aim=void 0,n.vehicle.repair=!n.vehicle.repair,n.men[0].route=[],Ut=ct=!1}};ae("reverse").onclick=()=>{tt=-1,Bt=!1,ct=!1,Ut=!Ut};function qd(n,e){return Bn.find(t=>{let i=pu.get(t.id);return i&&Math.abs(i.x-n)<(t.vehicle?43:25)&&Math.abs(i.z-e)<17})??Bn.find(t=>[jt(ue(t),t.vehicle?3.6:2.6),...K(t).map(i=>jt(i,1))].some(i=>N($(n,e),i)<22))}function Yd(n,e){if(en){const{squads:o,p:a}=en;!Ve&&Eu(o)&&Gf(o,a,je,[],P.squads)&&(Vu(o,a,je,P.squads),Tt=a,St=0);return}if(Ve)return;if(tt>=0){const o=P.squads[tt];if(tt=-1,o.vehicle){Np(o,xn(n,e))?(Na(P,o.id,"hull",xn(n,e)),Tt=void 0,kt="Разворот корпуса"):kt="Укажите точку дальше от машины",St=P.time+1.5;return}if(wl(o,xn(n,e))){qn(o);for(const a of K(o))a.route=[];o.goal=ue(o),o.target=-1,Tt=void 0}else kt=o.inside?"Выберите направление перед окном":"Укажите точку дальше от расчёта",St=P.time+2;return}if(Bt){const o=xn(n,e);tt=-1,Bt=!1,kt=un(P,P.player,"barrage",void 0,$(o.x,o.z))||"Батарея открывает огонь",St=P.time+2;return}if(ct&&de.length===1&&P.squads[de[0]].vehicle){const o=P.squads[de[0]];ct=!1,Ip(o,xn(n,e),je)?(Tt=o.vehicle.aim,Na(P,o.id,"fire",xn(n,e))):(kt="Цель вне допустимой дальности",St=P.time+2);return}const t=qd(n,e);if(t?.team===P.player){Xd(t);return}let i=xn(n,e);if(Math.max(Math.abs(i.x),Math.abs(i.z))>35)return;if(!t&&de.length===1){const o=P.squads[de[0]],a=je.find(l=>l.kind==="house"&&l.hp>0&&Ei(i,l));if(a&&!o.vehicle&&o.house==null){kt=Bc(P,o,a)||"К боковому входу",Tt=o.goal,St=P.time+2;return}}const r=de.map(o=>P.squads[o]);if(!t&&P.tutorial<0&&r.length>1&&r.some(o=>o.vehicle)){Tt=$(i.x,i.z);const o=Kp(r,Tt,je,P.squads);Ut=ct=!1,o?(kt="Машинам тесно. Выберите другую точку",St=P.time+2.5):St=0;return}if(!t&&P.tutorial<0&&Xc(r)){Tt=$(i.x,i.z),Vu(r,Tt,je,P.squads),Ut=ct=!1,St=0;return}const s=P.tutorial<0?va(r,P.squads):[];for(let[o,a]of de.entries()){let l=P.squads[a];if(t){if(l.vehicle&&(Gi(l),l.vehicle.repair=!1,l.vehicle.facing=void 0,l.vehicle.aim=void 0),qn(l),l.target=t.id,l.mg&&!t.vehicle&&K(l).length>=2){const c=os(l),f=K(t).find(h=>N(c,h)<zc.range&&wt(c,h,je));if(f&&wl(l,f)){K(l).forEach(h=>h.route=[]),l.goal=ue(l);continue}}N(ue(l),ue(t))<(l.vehicle?Yt(l.team,l.vehicle.kind).range-.5:t.vehicle?8:16)?K(l).forEach(c=>c.route=[]):(At(l,ue(t),je,!1,s),l.target=t.id)}else{if(P.tutorial<=1&&P.tutorial>=0&&!P.armorCourse&&!P.supplyCourse&&!P.transportCourse&&!P.recoveryCourse){const c=P.player?-1:1;l.byRush&&N(i,$(-6*c,6*c))<3.8?(P.tutorial=1,P.lesson=2,P.trainee=l.id):P.tutorial=2}St=0,Tt=$(i.x,i.z),At(l,$(i.x+3*o,i.z),je,l.byRush,s),l.vehicle&&(l.vehicle.reverse=Ut,Ut&&Na(P,l.id,"reverse",i))}}Ut=ct=!1}I1(Yd,(n,e)=>{if(en){if(Ve||!Eu(en.squads)||Bt||tt>=0)return!1;const i=xn(n,e);return en.p=$(i.x,i.z),!0}if(Ve||de.length!==1||!P.squads[de[0]]?.vehicle||!ct&&tt!==de[0])return!1;const t=xn(n,e);return ga=$(t.x,t.z),!0},()=>{ga=void 0,en=void 0},(n,e)=>{const t=de.map(r=>P.squads[r]);if(Ve||P.tutorial>=0||Bt||tt>=0||!Xc(t)||qd(n,e))return!1;const i=xn(n,e);return je.some(r=>r.hp>0&&r.kind==="house"&&Ei(i,r))?!1:(en={squads:t,p:$(i.x,i.z)},!0)});ae("house").onclick=()=>{tt=-1;const n=P.squads[de[0]];if(Ve||!n||n.vehicle||de.length!==1)return;if(n.house!=null){es(n,je);return}const e=bf(P,n);e&&(kt=Bc(P,n,e)||"К боковому входу",St=P.time+2,Tt=n.goal)};ae("bounds").onclick=()=>{const n=P.squads[de[0]];if(!(Ve||!n||n.vehicle||de.length!==1)){if(tt=-1,Bt=!1,n.bounding){qn(n);return}n.byRush=!n.byRush,n.byRush||(St=0),n.byRush&&P.tutorial<0&&(kt="Укажите цель перебежек",St=P.time+2)}};ae("stance").onclick=()=>{tt=-1;const n=P.squads[de[0]];Ve||!n||n.vehicle||de.length!==1||(n.stance=(n.stance+1)%3)};function $d(n,e){if(Ve||P.winner>=0)return;const t=qf(P,e?de:Hi[n]);if(t.length){if(e)Hi[n]=t,kt="Группа "+(n+1)+" сохранена",St=P.time+2;else{if(t.length===de.length&&t.every(i=>de.includes(i))){const i=t.map(r=>ue(P.squads[r]));Rt.set(i.reduce((r,s)=>r+s.x,0)/t.length,0,i.reduce((r,s)=>r+s.z,0)/t.length),on()}de=t,St=0}tt=-1,Bt=Ut=ct=Mn=!1,ae("group").classList.remove("active")}}const df=Hi.map((n,e)=>{const t=document.createElement("button");return t.id="squadKey"+(e+1),t.hidden=!0,t.onclick=()=>$d(e,Mn),ae("squadsBar").append(t),t});addEventListener("keydown",n=>{Ve||n.repeat||n.altKey||n.metaKey||n.shiftKey||!/^[123]$/.test(n.key)||(n.preventDefault(),$d(Number(n.key)-1,n.ctrlKey))});ae("group").onclick=()=>{tt=-1,Bt=!1,Ve||(Mn=!Mn,Ut=ct=!1,kt="Выберите отряды и номер · ↻ заменить",St=Mn?P.time+4:0,ae("group").classList.toggle("active",Mn))};ae("stop").onclick=()=>{if(en){en=void 0;return}if(Bt||ct||tt>=0){ct=!1,tt=-1,Bt=!1;return}if(!Ve)for(let n of de){Tt=void 0,P.squads[n].inside||es(P.squads[n],je),P.squads[n].retrieval&&Yn(P.squads[n]),qn(P.squads[n]),P.squads[n].boarding=void 0,P.squads[n].target=-1,ct=Ut=!1;const e=P.squads[n].vehicle;e&&(Gi(P.squads[n]),e.facing=void 0,e.aim=void 0,e.repair=!1),K(P.squads[n]).forEach(t=>t.route=[])}};ae("back").onclick=()=>{if(tt=-1,Bt=!1,!Ve)for(let n of de)At(P.squads[n],$(n%2*4,P.player?-25:25),je)};ae("pause").onclick=()=>{Ve||oo()};function bu(){Ve||(xu([],!0,[],[],P.time),Su(),oo())}document.addEventListener("visibilitychange",()=>{document.hidden&&bu()});document.addEventListener("freeze",bu);window.addEventListener("pagehide",bu);ht.domElement.addEventListener("webglcontextlost",n=>{n.preventDefault(),Ia=!0,Ve||(Su(),oo()),xu([],!0,[],[],P.time)});ht.domElement.addEventListener("webglcontextrestored",()=>{Ia=!1,Ca(),Sr=-1,ao()});onresize=ao;ao();oo();Zn||_u();let Os=performance.now(),Bs=0,qo=0,Yo=Os,bl;function Kn(n){const e=n?ae(n):void 0;e!==bl&&(bl?.classList.remove("lessonFocus"),e?.classList.add("lessonFocus"),bl=e,n?.startsWith("buy-")&&e?.scrollIntoView({block:"center"}))}function O1(){const n=ae("lessonTarget");n.hidden=!0;const e=ae("hint");if(e.classList.toggle("practice",P.tutorial>=0),ae("hqLesson").hidden=!0,(Ve||!P.supplyCourse&&!P.transportCourse&&!P.recoveryCourse)&&Kn(),Ve||P.tutorial<0)return;e.hidden=!1;const t=P.squads[de[0]],i=P.player?-1:1,r=P.recoveryCourse;if(r){const l=r,c=P.squads[l.infantry],f=P.squads[l.armor],h=ae("hq");if(l.step<9&&(!c.men.some(m=>m.hp>0)||!K(f).length)){Kn(),e.textContent="Учебное подразделение потеряно. Начните новый урок через паузу.";return}const u=l.step<=3?c:f,d=de.length===1&&t?.id===u.id;if(e.textContent=["1 / 6　Выберите выделенный неполный отряд","2 / 6　Нажмите «К складу», чтобы подвести стрелков","2 / 6　Дождитесь прибытия стрелков к складу","3 / 6　Откройте штаб. «Пополнение +1» стоит 19 резервов.","4 / 6　Выберите выделенную карточку повреждённого танка","4 / 6　Нажмите «К складу», чтобы подвести танк","4 / 6　Дождитесь прибытия и остановки танка","5 / 6　Нажмите «Ремонт». Будет списано 12 топлива.","5 / 6　Дождитесь ремонта · "+Math.ceil(f.men[0].hp)+"%","6 / 6　Урок пройден. Отряд пополнен, танк исправен. Удерживайте связь со складом."][l.step],l.step===4&&(h.hidden=!0),l.step===0||l.step===4||l.step<9&&!d){h.hidden=!0,Kn("s"+u.id),l.step>0&&l.step!==4&&(e.textContent=u===c?"Выберите выделенный неполный отряд":"Выберите выделенную карточку танка");return}if(Kn(l.step===3?h.hidden?"openHQ":"buy-replace":l.step===7?"repair":void 0),l.step===3&&!h.hidden&&(ae("hqLesson").hidden=!1,ae("hqLesson").textContent=e.textContent,e.hidden=!0),(l.step===1||l.step===5)&&h.hidden){const m=Qo(P,l.step===1?"infantry":"armor"),_=jt(m,.6);n.hidden=!1,n.classList.remove("wallTarget"),n.textContent="К складу",n.style.left=Math.max(70,Math.min(wn-90,_.x))+"px",n.style.top=Math.max(119,Math.min(An-184,_.z))+"px",n.onclick=()=>{Ve||de.length!==1||de[0]!==u.id||(At(u,m,je),Tt=m,Rt.set(m.x,0,m.z+4*i),on())}}return}const s=P.transportCourse;if(s){const l=P.squads[s.infantry],c=P.squads[s.carrier];if(!l.men.some(u=>u.hp>0)||!K(c).length){Kn(),e.textContent="Учебный отряд или БТР потерян. Начните новый урок через паузу.";return}if(s.step<6&&c.vehicle.passenger!=null&&c.vehicle.passenger!==l.id){const u=de.length===1&&t?.id===c.id;Kn(u?"bomb":"s"+c.id),e.textContent=u?"Высадите другой отряд, чтобы освободить учебный БТР":"Выберите учебный БТР. В нём другой отряд.";return}const f=s.step<=2?l:c,h=de.length===1&&t?.id===f.id;if(Kn(s.step===0||!h&&s.step<6?"s"+f.id:s.step===1||s.step===5?"bomb":void 0),e.textContent=["1 / 5　Выберите выделенную карточку стрелков","2 / 5　Нажмите «Посадка». Отряд подойдёт к БТР.","2 / 5　Дождитесь посадки. «Отмена» прерывает её.","3 / 5　Нажмите метку «Позиция» для перевозки","3 / 5　Дождитесь прибытия и остановки БТР","4 / 5　Нажмите «Высадить»","5 / 5　Урок пройден. Пехота высажена. Продолжайте бой за мост."][s.step],s.step>0&&s.step<6&&!h){e.textContent=f===c?"Выберите выделенную карточку БТР":"Выберите выделенную карточку стрелков";return}if(s.step===3&&h){const u=wf(P),d=jt(u);n.hidden=!1,n.classList.remove("wallTarget"),n.textContent="Позиция",n.style.left=Math.max(70,Math.min(wn-90,d.x))+"px",n.style.top=Math.max(119,Math.min(An-184,d.z))+"px",n.onclick=()=>{Ve||de.length!==1||de[0]!==c.id||(At(c,u,je),Tt=u,Rt.set(u.x,0,u.z+4*i),on())}}return}const o=P.supplyCourse;if(o){const l=o,c=ae("hq");if(l.step===0&&!c.hidden&&(l.step=1),Kn(l.step===0||l.step===1&&c.hidden?"openHQ":l.step===1?"buy-infantry":l.step===3?"s"+l.unit:void 0),e.textContent=["1 / 6　Откройте выделенный «Штаб»","2 / 6　Закажите «Стрелки» за 115 резервов","3 / 6　Дождитесь производства. Резервы уже списаны.","4 / 6　Выберите выделенную карточку подкрепления","5 / 6　Нажмите «Мост», чтобы отправить подкрепление","5 / 6　Войдите в круг и дождитесь захвата моста","6 / 6　Мост связан со складом. Наблюдайте за очками врага.","6 / 6　Урок пройден. Связанные флаги дают доход и снимают очки. Удерживайте склад."][l.step],!c.hidden&&l.step<=2){const f=ae("hqLesson");f.hidden=!1,f.textContent=e.textContent,e.hidden=!0}if(l.step===1&&c.hidden&&(e.textContent="2 / 6　Откройте штаб и закажите «Стрелки»"),l.step===3&&(c.hidden=!0),l.step>=3&&l.step<7&&!K(P.squads[l.unit]).length){Kn(),e.textContent="Подкрепление потеряно. Начните новый урок через паузу.";return}if(l.step>=4&&l.step<=5){const f=P.squads[l.unit];if(!f||!K(f).length)e.textContent="Подкрепление потеряно. Начните новый урок через паузу.";else if(de.length!==1||t?.id!==l.unit)Kn("s"+l.unit),e.textContent="Выберите карточку учебного подкрепления";else if(c.hidden){const h=P.supply.nodes[3],u=jt(h,.6);n.hidden=!1,n.classList.remove("wallTarget"),n.textContent="Мост",n.style.left=Math.max(70,Math.min(wn-90,u.x))+"px",n.style.top=Math.max(119,Math.min(An-184,u.z))+"px",n.onclick=()=>{Ve||de.length!==1||de[0]!==l.unit||(At(f,h,je),Tt=h,Rt.set(h.x,0,h.z+4*i),on())}}}return}const a=P.armorCourse;if(a&&a.step<7){if(P.squads[a.unit].men[0].hp<=0){e.textContent="Учебный танк потерян. Начните новый урок через паузу.";return}if(a.step===0||de.length!==1||t?.id!==a.unit){e.textContent="1 / 5　Выберите карточку танка";return}e.textContent=["","2 / 5　Нажмите «Корпус», затем метку «Направление»","2 / 5　Дождитесь разворота лобовой брони","3 / 5　Нажмите «Назад», затем метку «Позиция»","3 / 5　Танк отходит, сохраняя лоб к угрозе","4 / 5　Нажмите «По цели», затем метку «Мишень»","4 / 5　Дождитесь поворота башни и выстрела"][a.step];const c=a.step===1&&tt===a.unit?"hull":a.step===3&&Ut?"reverse":a.step===5&&ct?"fire":void 0;if(c){const f=Ls(P,c),h=jt(f);n.hidden=!1,n.classList.remove("wallTarget"),n.textContent=c==="hull"?"Направление":c==="reverse"?"Позиция":"Мишень",n.style.left=Math.max(70,Math.min(wn-90,h.x))+"px",n.style.top=Math.max(119,Math.min(An-184,h.z))+"px",n.onclick=()=>{if(Ve||de.length!==1||de[0]!==a.unit)return;const u=jt(f);Yd(u.x,u.z)}}return}if(a?.step===7){e.textContent="5 / 5　Урок пройден. Подведите пехоту и танк к мосту.";return}if(P.tutorial===1&&t){if(t.house!=null)e.textContent="Выйдите из дома, чтобы продолжить";else if(de.length!==1||K(t).length<2)e.textContent="Выберите один полный отряд";else{const l=$(-6*i,6*i);t.id!==P.trainee&&(P.trainee=t.id,P.lesson=0),P.lesson===0&&t.stance===1&&(P.lesson=1),P.lesson===2&&N(ue(t),l)<2.7&&!t.bounding&&(P.lesson=3);const c=P.lesson===3?4:P.lesson===2?3:t.byRush?2:P.lesson?1:0;if(e.textContent=["2 / 6　Нажмите «Поза · авто», чтобы встать на колено","3 / 6　Нажмите «Перебежки»","4 / 6　Нажмите метку «Стена»","4 / 6　Одна группа бежит, вторая прикрывает","5 / 6　За стеной есть защита. Нажмите «Мост»"][c],P.lesson===2&&!t.bounding&&N(ue(t),l)>=2.7&&(P.lesson=1),c===2||c===4){const f=c===2?l:$(0,0),h=jt(f,.6);n.hidden=!1,n.classList.toggle("wallTarget",c===2),n.textContent=c===2?"Стена":"Мост",n.style.left=Math.max(50,Math.min(wn-76,h.x+(c===2?84:0)))+"px",n.style.top=Math.max(119,Math.min(An-184,h.z))+"px",n.onclick=()=>{Ve||(At(t,f,je,c===2),Tt=f,c===2?P.lesson=2:P.tutorial=2,Rt.set(f.x,0,f.z+4*i),on())}}}return}e.textContent=P.tutorial===0?"1 / 6　Выберите карточку стрелков":P.tutorial===2?"6 / 6　Войдите в круг у моста":"Удерживайте мост. Подведите второй отряд."}const ir=new URLSearchParams(location.search).has("profile"),Dc=[];ir&&Object.assign(window,{frameCosts:Dc});let pf=!0;function Ic(n){if(Ia||Ve&&!Js){requestAnimationFrame(Ic);return}const e=ir?performance.now():0;for(Js=!1,!Ve&&Oi===4&&Zs.sample(n-Os)&&ao(),Ve||(Bs+=Math.max(0,Math.min(.5,(n-Os)/1e3))),Os=n;Bs>=.05;)P.step(),Bs-=.05;!Ve&&P.time>=ma&&(ma=P.time+15,Su()),P.winner>=0&&!Ve&&oo(),Tt&&!de.some(u=>P.squads[u].vehicle?.aim||P.squads[u].vehicle?.traffic||K(P.squads[u]).some(d=>d.route.length))&&(Tt=void 0);const t=ir?performance.now():0;let i=-1;P.revision!==Qs&&(Ca(Mu(je)),Qs=P.revision,ir&&(i=performance.now()-t),Sr=-1),t1(P.craters),N1(),a1(P,de,jt,Ve),O1();const r=Jp(!Ve&&de.length===1&&(ct||tt===de[0])?P.squads[de[0]]:void 0,ct,ga,je,jt),s=F1();ae("hint").classList.toggle("direction",tt>=0||ct||!!s),!Ve&&tt>=0?(ae("hint").hidden=!1,ae("hint").textContent=P.squads[tt].vehicle?"Укажите направление лобовой брони":"Коснитесь карты для поворота · 90° / 23 м"):!Ve&&(Bt||ct||P.time<St)&&(ae("hint").hidden=!1,ae("hint").textContent=Bt?"Укажите видимую точку · Стоп для отмены":ct?"Ведите прицел · 3–"+Yt(P.player,P.squads[de[0]]?.vehicle?.kind).range+" м":kt),r&&(ae("hint").textContent=r),s&&(ae("hint").hidden=!1,ae("hint").textContent=s);const o=ir?performance.now():0,a=P.side(P.player),l=P.squads.filter(u=>u.vehicle&&!K(u).length&&(u.team===P.player||vi(u.men[0],a,je))),c=l.length?[...Bn,...l]:Bn;P1(c,de),xu(P.shots.filter(u=>vi(u.from,a,je)),Zn||Ve,P.shells.filter(u=>u.kind==="barrage"||vi(u.from,a,je)),c,P.time);const f=ir?performance.now():0,h=NM();pf&&(pf=!1,window.dispatchEvent(new Event("game-ready"))),ir&&!Ve&&Dc.length<1e3&&Dc.push([t-e,o-t,f-o,performance.now()-f,i,P.time,n,Number(h),Number(xc)]),qo++,n-Yo>=1500&&(ae("fps").textContent=(qo*1e3/(n-Yo)).toFixed(1)+" кадр/с"+(Oi===4?" · Авто "+(Zs.level+1):""),qo=0,Yo=n),requestAnimationFrame(Ic)}requestAnimationFrame(Ic);(location.protocol==="https:"||location.hostname==="localhost")&&"serviceWorker"in navigator&&!document.querySelector('script[src*="@vite/client"]')&&navigator.serviceWorker.register("./sw.js").catch(n=>console.warn("Автономная загрузка",n));
