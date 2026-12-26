(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();const ie=(n,e)=>({x:n,z:e}),G=(n,e)=>Math.hypot(n.x-e.x,n.z-e.z);function Ne(n,e){return Math.min(1,Math.max(0,(Math.abs(e)-3)/7))*(.55*Math.sin(n*.19)*Math.sin(e*.22)+2*Math.exp(-((n+22)**2+(e-18)**2)/130))}function Lh(n,e,t=0){return Math.abs(e)<2.7+t&&Math.abs(n)>3.4-t&&Math.abs(Math.abs(n)-23)>3-t}function Uh(n){let e=Ne(n.x,n.z);for(const t of[-1,0,1])for(const i of[-1,0,1])e=Math.max(e,Ne(n.x+t*n.w/2,n.z+i*n.d/2));return e+.12}function Nh(){let n=[];function e(t,i,r,s,o,a){n.push({kind:t,x:i,z:r,w:s,d:o,hp:a})}for(let t of[-1,1]){e("fence",14*t,20*t,8,.32,42),e("fence",-12*t,20*t,5,.32,42);for(let[i,r,s,o]of[[-12,9,7,6],[13,16,8,6],[-21,24,9,6],[28,9,6,6],[8,31,7,6]])e("house",i*t,r*t,s,o,300);for(let[i,r,s,o]of[[-6,6,6,.6],[7,10,6,.6],[-6,18,7,.6],[17,8,4,.6],[5,23,6,.6],[-18,13,5,.6],[17,24,.6,7]])e("wall",i*t,r*t,s,o,105);for(let[i,r]of[[-18,10],[12,9],[20,14],[-10,15],[-15,17],[27,20],[26,22],[-29,9],[7,19],[-27,17],[-26,18],[-28,17],[30,14],[-32,10]])e("tree",i*t,r*t,1,1,65)}return n}const Jr=(n,e,t=0)=>Math.abs(n.x-e.x)<e.w/2+t&&Math.abs(n.z-e.z)<e.d/2+t;function Tt(n,e,t){const i=n.port,r=e.port,s=e.x-n.x,o=e.z-n.z;for(const h of t){if(h.hp<=0||h.kind==="wall"||h.kind==="fence"||i&&t[i.index]===h&&(e.z-n.z)*i.sign>0&&Math.abs(e.x-n.x)<3*Math.abs(e.z-n.z)||r&&t[r.index]===h&&(n.z-e.z)*r.sign>0&&Math.abs(n.x-e.x)<3*Math.abs(n.z-e.z))continue;const f=h.x-n.x,u=h.z-n.z,p=h.w/2,m=h.d/2;if(!s&&Math.abs(f)>=p||!o&&Math.abs(u)>=m)continue;const _=s?(f-Math.sign(s)*p)/s:0,g=s?(f+Math.sign(s)*p)/s:1,d=o?(u-Math.sign(o)*m)/o:0,x=o?(u+Math.sign(o)*m)/o:1;if(Math.max(0,_,d)<Math.min(1,g,x))return!1}if(Math.min(n.x,e.x)>-7||Math.max(n.z,e.z)<3)return!0;const a=Math.ceil(G(n,e)*2),l=Ne(n.x,n.z)+1.5,c=Ne(e.x,e.z)+1.5;for(let h=1;h<a;h++){const f=h/a;if(Ne(n.x+f*s,n.z+f*o)>l+(c-l)*f)return!1}return!0}const iu=new WeakMap,ud=[];function pc(n,e,t){if(t>2||e.length<12)return e;let i=iu.get(e);if(!i||i.length!==e.length){const r=new Map;for(const s of e)for(let o=Math.floor((s.x-s.w/2-2)/6);o<=Math.floor((s.x+s.w/2+2)/6);o++)for(let a=Math.floor((s.z-s.d/2-2)/6);a<=Math.floor((s.z+s.d/2+2)/6);a++){const l=o+a*256;r.has(l)||r.set(l,[]),r.get(l).push(s)}i={cells:r,length:e.length},iu.set(e,i)}return i.cells.get(Math.floor(n.x/6)+Math.floor(n.z/6)*256)??ud}function Wt(n,e,t=.32){return Math.max(Math.abs(n.x),Math.abs(n.z))<=35&&!Lh(n.x,n.z,t)&&!pc(n,e,t).some(i=>i.hp>0&&Jr(n,i,t))}function Ds(n,e,t=[],i=.32){const r=Math.round(n.x),s=Math.round(n.z);for(let o=0;o<=10;o++){let a;for(let l=-o;l<=o;l++)for(let c=-o;c<=o;c++){if(Math.max(Math.abs(l),Math.abs(c))!==o)continue;const h=ie(r+l,s+c);Wt(h,e,i)&&!t.some(f=>G(f,h)<.95)&&(!a||G(h,n)<G(a,n))&&(a=h)}if(a)return a}return n}function Gr(n,e,t,i=.32){const r=f=>f.z*100+f.x,s=Ds(n,t,[],i);e=Ds(e,t,[],i);const o=[{p:s,g:0,f:0}],a=new Map,l=new Map([[r(s),0]]);let c=s;for(;o.length;){let f=0;for(let m=1;m<o.length;m++)o[m].f<o[f].f&&(f=m);const{p:u,g:p}=o.splice(f,1)[0];if(!(p>l.get(r(u)))){if(G(u,e)<G(c,e)&&(c=u),G(c,e)<.72||i<1&&p>G(n,e)+22&&G(c,e)<6)break;for(let m=-1;m<=1;m++)for(let _=-1;_<=1;_++){const g=ie(u.x+m,u.z+_),d=p+Math.hypot(m,_);(l.get(r(g))??1/0)<=d||!Wt(g,t,i)||m*_&&(!Wt(ie(u.x,g.z),t,i)||!Wt(ie(g.x,u.z),t,i))||(a.set(r(g),u),l.set(r(g),d),o.push({p:g,g:d,f:d+G(g,e)}))}}}let h=[];for(;a.has(r(c));)h.unshift(c),c=a.get(r(c));return G(n,s)>.42&&h.unshift(s),h}const As=9,Fh=79,No={min:.74,width:.55},mc=[{range:17,delay:1.6,damage:29,mag:8},{range:17.6,delay:1.88,damage:35,mag:5}],xs=[{name:"M4",speed:5.5,turn:1.02,slew:1.22,delay:4.2,armor:[74,42,34],penetration:82,damage:39,range:19.8},{name:"Pz IV",speed:4.9,turn:.92,slew:.96,delay:5.1,armor:[80,35,30],penetration:93,damage:45,range:20.2}],Oh=n=>n===0?"destroyer":"heavy",hd={armor:xs,carrier:[{name:"M3",speed:7.6,turn:1.28,slew:1.9,delay:.48,armor:[15,9,7],penetration:0,damage:18,range:15},{name:"Sd 251",speed:7.2,turn:1.32,slew:2.1,delay:.38,armor:[18,12,8],penetration:0,damage:15,range:14.5}],scout:[{name:"M8",speed:8.6,turn:1.75,slew:1.85,delay:2.7,armor:[21,13,9],penetration:43,damage:19,range:16},{name:"Sd 222",speed:8.2,turn:1.84,slew:2.05,delay:1.95,armor:[26,12,8],penetration:34,damage:14,range:15}],light:[{name:"M5A1",speed:6.8,turn:1.4,slew:1.55,delay:3.1,armor:[49,29,25],penetration:56,damage:27,range:18},{name:"Luchs",speed:7.1,turn:1.46,slew:1.75,delay:2.1,armor:[35,22,18],penetration:39,damage:18,range:17}]};function Xt(n,e="armor"){return e==="heavy"?{name:"Tiger I",speed:3.85,turn:.68,slew:.65,delay:5.9,armor:[108,76,68],penetration:118,damage:58,range:22}:e==="destroyer"?{name:"M10",speed:5.9,turn:1.04,slew:.46,delay:4.7,armor:[51,25,19],penetration:102,damage:51,range:25.5}:hd[e][n]}const zh=n=>n==="scout"?40:30,Ii=n=>n==="heavy"?1.83:n==="destroyer"?1.59:n==="scout"?1.26:n==="light"?1.38:n==="carrier"?1.45:1.64,Ms={heavy:11,destroyer:8,carrier:5,armor:8,light:6,scout:4,infantry:5,mg:4},Bh={heavy:{splash:4.1,damage:86,blast:138},destroyer:{splash:2.55,damage:54,blast:74},carrier:{splash:0,damage:0,blast:0},armor:{splash:3.7,damage:76,blast:108},light:{splash:2.8,damage:57,blast:54},scout:{splash:2.1,damage:43,blast:28},barrage:{splash:4.7,damage:91,blast:145}},Vn={delay:4,interval:.8,rounds:4,spread:3.6,cooldown:48,armorDamage:46,armorRadius:3,trackRadius:1.6},Or=Vn.spread+Bh.barrage.splash;function al(n){return n.hp<=0?0:n.kind==="house"&&n.hp<=130||n.kind==="wall"&&n.hp<=60?1:2}function fd(n,e,t=108){for(const i of n.blocks){if(i.hp<=0)continue;const r=Math.hypot(Math.max(0,Math.abs(e.x-i.x)-i.w/2),Math.max(0,Math.abs(e.z-i.z)-i.d/2));if(r>3.3)continue;const s=al(i);i.hp=Math.max(0,i.hp-t*(1-r/3.4)),s!==al(i)&&n.revision++}!Lh(e.x,e.z)&&Math.abs(e.z)>3.6&&!n.craters.some(i=>G(e,i)<1.45)&&(n.craters.push(ie(e.x,e.z)),n.craters.length>96&&n.craters.shift())}function gc(n,e,t){const i=Math.ceil(G(n,e)*6);for(let r=1;r<=i;r++){let s=r/i,o=ie(n.x+s*(e.x-n.x),n.z+s*(e.z-n.z));if(t.some(a=>a.hp>0&&a.kind!=="fence"&&Jr(o,a,.06))||Ne(o.x,o.z)>Ne(n.x,n.z)*(1-s)+Ne(e.x,e.z)*s+1.4)return o}return ie(e.x,e.z)}function kh(n,e,t){const i=n.vehicle,r=n.men[0];if(!i||i.kind==="carrier"||!r.hp||Math.max(Math.abs(e.x),Math.abs(e.z))>35)return;const s=gc(r,e,t),o=G(r,s);return{hit:s,distance:o,blocked:G(s,e)>.01,valid:o>=3&&o<=Xt(n.team,i.kind).range}}function dd(n,e,t){const i=n.vehicle,r=n.men[0],s=kh(n,e,t);if(!i||!s?.valid)return!1;const{hit:o}=s;return i.facing=void 0,i.aim=o,i.repair=i.reverse=!1,n.target=-1,r.route=[],!0}let Vr=!1;try{Vr=localStorage.getItem("language")==="en"}catch{}function I(n,e){return Vr?e:n}function Hh(n){Vr=n,document.documentElement.lang=n?"en":"ru",document.title=I("Рубеж 1944 · Переправа","Rubezh 1944 · Crossing");try{localStorage.setItem("language",n?"en":"ru")}catch{}}typeof document<"u"&&Hh(Vr);const Ai=document.createElementNS("http://www.w3.org/2000/svg","svg");Ai.id="sight";Ai.innerHTML='<path class="reach"/><path class="minimum"/><path class="front"/><path class="bearing"/><path class="ray"/><path class="blocked"/><path class="reticle"/>';const os=(n,e,t)=>ie(n.x+e*Math.sin(t),n.z+e*Math.cos(t)),Cn=n=>n.x.toFixed(1)+" "+n.z.toFixed(1);function Bi(n,e){const t=Ai.children[n];t.getAttribute("d")!==e&&t.setAttribute("d",e)}function pd(n,e,t,i,r){if(!n?.vehicle){Ai.style.display="none";return}Ai.parentNode||document.getElementById("hud").prepend(Ai),Ai.style.display="block";const s=n.men[0],o=n.vehicle,a=Xt(n.team,o.kind).range,l=g=>r(g,.22),c=l(s),h=(g,d=0,x=Math.PI,E=96)=>{let v="",w=!1;for(let A=0;A<=E;A++){const T=os(s,g,d+x*(2*A/E-1)),R=l(T);if(!Number.isFinite(R.x+R.z)||Math.abs(R.z)>innerHeight*4||Math.abs(R.x)>innerWidth*4||Math.max(Math.abs(T.x),Math.abs(T.z))>35){w=!1;continue}v+=(w?"L":"M")+Cn(R),w=!0}return v};Bi(0,e?h(a):""),Bi(1,e?h(3,0,Math.PI,36):"");const f=os(s,4,s.angle);Bi(2,h(3.35,s.angle,Math.acos(.64),24)+"M"+Cn(l(os(s,3.35,s.angle-.18)))+"L"+Cn(l(f))+"L"+Cn(l(os(s,3.35,s.angle+.18)))),Bi(3,e?"M"+Cn(c)+"L"+Cn(l(os(s,6,o.turret))):"");const u=t&&e?kh(n,t,i):void 0,p=!!t&&(e?!u?.valid:G(s,t)<.75);Ai.dataset.state=p?"invalid":u?.blocked?"blocked":"clear";const m=t&&l(u?.hit??t);return Bi(4,m?"M"+Cn(c)+"L"+Cn(m):""),Bi(5,u?.blocked&&m&&t?"M"+Cn(m)+"L"+Cn(l(t)):""),Bi(6,m?"M"+Cn(m)+"m-11 0a11 11 0 1 0 22 0a11 11 0 1 0 -22 0m-6 0h10m14 0h10m-17 -17v10m0 14v10":""),t?e?u?(p?u.distance<3?I("Слишком близко","Too close"):I("Вне дальности","Out of range"):u.blocked?I("Преграда","Obstruction"):I("До цели","Target"))+" · "+u.distance.toFixed(1)+I(" м"," m"):I("За границей карты","Outside map"):p?I("Слишком близко","Too close"):I("Отпустите для разворота","Release to pivot"):void 0}function md(n,e,t,i){const r=n.route.length>0&&!n.covering;n.fatigue=Math.min(1,Math.max(0,n.fatigue+i*(n.walk>2?e.bounding?.06:.037:r?-.009:-.077)));const s=e.mg&&e.men[e.gunner]===n&&e.strength>=2&&e.setup>0&&!e.bounding&&e.boarding==null;let o=0;if(e.inside)o=1;else if(r)o=e.stress>.27||e.stance!==0?.55:0;else if((s||e.stance||e.stress>.16||n.alert>0)&&(o=pc(n,t,1.25).some(c=>c.hp>0&&(c.kind==="wall"||c.kind==="fence")&&Jr(n,c,1.25))?1:e.stance||(s||e.stress>.57?2:1),o===2)){const c=Math.sin(n.angle),h=Math.cos(n.angle);e.men.some(f=>f!==n&&f.hp>0&&Math.abs((f.x-n.x)*h-(f.z-n.z)*c)<.48&&Math.abs((f.x-n.x)*c+(f.z-n.z)*h)<1.85)&&(o=1);for(const f of[-1,-.5,.5])if(!Wt(ie(n.x+f*c,n.z+f*h),t,.22)){o=1;break}}n.alert=Math.max(0,n.alert-i);const a=i*(r?4:2.55+.28*Math.sin(n.phase));n.pose+=Math.max(-a,Math.min(a,o-n.pose))}function Gh(n){return(n.walk?.8:1)*(1-.085*Math.min(n.pose,1)-.165*Math.max(0,n.pose-1))}function gd(n){return 1.43-.37*Math.min(1,n)-.64*Math.max(0,n-1)}function So(n){return gd(n.pose)+(n.port?n.port.floor-Ne(n.x,n.z):0)}function ru(n){return n.port?{...ie(n.x,n.z),port:n.port}:ie(n.x,n.z)}const _c={range:23,damage:15,mag:24,delay:1.75},tr=1.6,ll=3.7;function Qr(n){const e=n.men[n.gunner];return e?.hp>0?e:n.men.find(t=>t.hp>0)}function vc(n){return n.setup>=tr&&n.beltTime<=0&&n.men[n.gunner]?.hp>0}function Bn(n){if(n.retrieval){const e=n.men[n.gunner];e&&(e.route=[]),n.retrieval=void 0}n.setup=0,n.burst=0}function _d(n,e){if(!n.mg||(n.beltTime=Math.max(0,n.beltTime-e),n.retrieval&&!n.retrieval.lifting))return;const t=n.men.filter(s=>s.hp>0),i=Qr(n),r=i?n.men.indexOf(i):-1;if(r!==n.gunner&&(Bn(n),n.gunner=r),!i||t.length<2||n.carrier!=null||n.boarding!=null||n.bounding||t.some(s=>s.route.length||s.walk>.2)){Bn(n);return}if(n.setup<tr){const s=i,o=n.axis-s.angle;s.angle+=Math.atan2(Math.sin(o),Math.cos(o))*Math.min(1,e/Math.max(e,tr-n.setup))}return n.setup=Math.min(tr,n.setup+e),n.setup>=tr&&(n.retrieval=void 0),vc(n)?i:void 0}const Vh=Math.PI/4;function Wh(n,e,t){const i=G(e,t);return i>0&&(t.x-e.x)*Math.sin(n)+(t.z-e.z)*Math.cos(n)>=i*Math.cos(Vh)-1e-9}function cl(n,e){const t=n.men.filter(a=>a.hp>0),i=Qr(n);if(!i||!n.mg||t.length<2||n.carrier!=null||n.boarding!=null||!n.inside&&n.house!=null||G(i,e)<.25)return!1;const r=e.x-i.x,s=e.z-i.z;if(i.port&&(s*i.port.sign<=0||Math.abs(r)>=3*Math.abs(s)))return!1;const o=Math.atan2(r,s);return(n.retrieval||Math.cos(o-n.axis)<.999999)&&Bn(n),n.axis=o,!0}function vd(n,e,t){const i=[];for(let r=-32;r<=32;r++){const s=e+r*Vh/32,o=Math.sin(s),a=Math.cos(s),l=h=>ie(n.x+h*o,n.z+h*a);let c=_c.range;if(!Tt(n,l(c),t)){let h=0;for(let f=0;f<9;f++){const u=(h+c)/2;Tt(n,l(u),t)?h=u:c=u}c=h}i.push(l(c))}return i}const zr=.62,xc=1.06;function xd(n,e,t){if(!n.mg||n.retrieval||n.setup<=0||n.house!=null||n.boarding!=null||n.carrier!=null||n.bounding)return;const i=n.men[n.gunner];if(!i||i.hp>0||i.port)return;const r=n.men.filter(s=>s.hp>0);if(!(r.length<2||r.some(s=>s.route.length||s.walk>.2)))for(const s of r.sort((o,a)=>G(i,o)-G(i,a))){const o=G(i,s);if(o>3.5)break;const a=Math.max(1,Math.ceil(o/.15));let l=!0;for(let c=0;c<=a;c++){const h=ie(s.x+(i.x-s.x)*c/a,s.z+(i.z-s.z)*c/a);if(!Wt(h,e,.25)||t.some(f=>f.vehicle&&G(f.men[0],h)<1.85)){l=!1;break}}if(l){Bn(n),n.gunner=n.men.indexOf(s),n.retrieval={x:i.x,z:i.z,angle:i.angle,left:3,lifting:!1},s.route=[ie(i.x,i.z)];return}}}function Md(n,e){const t=n.retrieval;if(!t)return;const i=n.men[n.gunner];if(t.lifting||(t.left-=e),!i||i.hp<=0||n.men.filter(r=>r.hp>0).length<2||n.house!=null||n.boarding!=null||t.left<=0){i&&(i.route=[]),Bn(n);return}if(G(i,t)>.16){(!i.route.length||t.lifting)&&Bn(n);return}i.route=[],i.walk=0,t.lifting||(i.angle=t.angle),t.lifting=!0}function Fo(n){return n.xp>=12?2:n.xp>=5?1:0}function Sd(n,e,t=!1){const i=n.men.filter(l=>l.hp>0).length,r=Math.max(0,n.strength-i);n.strength=i;const s=Fo(n),o=n.stress<.18&&!n.men.some(l=>l.hp>0&&l.alert>0),a=t?.085:o?n.inside?.05:.03:n.stress>.62?-.062:0;n.morale=Math.min(1,Math.max(0,n.morale-r*(.175-.025*s)+e*a)),n.stress=Math.max(0,n.stress-e*(t?.42:.095)*(1+.12*s)*(.72+.28*n.morale))}function yd(n){return(1+.045*Fo(n))*(.7+.3*n.morale)}function zn(n){n.byRush=!1,n.bounding=!1,n.leg=0;for(const e of n.men)e.covering=!1}function Ed(n,e){const t=n.men.filter(r=>r.hp>0),i=t.filter(r=>r.route.length);if(!n.bounding||n.house!=null||n.boarding!=null||t.length<2||!i.length){zn(n);return}n.leg||(n.wave=0,t.forEach((r,s)=>r.fireteam=s%2)),(n.leg>=1.65||!i.some(r=>r.fireteam===n.wave))&&(n.wave=1-n.wave,n.leg=0),n.leg+=e;for(const r of t)r.covering=r.fireteam!==n.wave&&r.route.length>0,r.covering&&(r.walk=0,r.alert=Math.max(r.alert,.35),r.kick<=0&&r.cool<=0&&G(r,n.goal)>.1&&(r.angle=Math.atan2(n.goal.x-r.x,n.goal.z-r.z)))}function nr(n,e,t,i,r=!1){return{team:n,carrier:void 0,boarding:void 0,deadline:0,vehicle:void 0,id:i,goal:ie(e,t),target:-1,stress:0,stance:0,house:void 0,inside:!1,entry:1,xp:0,morale:1,mg:r,axis:n?0:Math.PI,gunner:0,retrieval:void 0,setup:0,belt:24,beltTime:0,burst:0,strength:r?3:5,byRush:!1,bounding:!1,wave:0,leg:0,patrol:0,holdUntil:0,regroupUntil:0,fordAvoid:void 0,fordTask:void 0,nextHold:0,men:Array.from({length:r?3:5},(s,o)=>({x:e+(n?-1:1)*(o%3-1)*1.35,z:t+(n?-1:1)*(o>=3?1.32:0),hp:100,arrivedAt:-1,covering:!1,fireteam:o%2,port:void 0,alert:0,pose:0,fatigue:0,angle:n?0:Math.PI,phase:o*1.7,walk:0,route:[],detour:void 0,cool:o*.17,ammo:n?5:8,hit:0,reload:0,kick:0}))}}const ee=n=>n.carrier!=null?[]:n.men.filter(e=>e.hp>0);function me(n){let e=ee(n);return e.length?e.reduce((t,i)=>ie(t.x+i.x/e.length,t.z+i.z/e.length),ie(0,0)):n.goal}function Vt(n,e,t,i=!1){if(n.carrier!=null)return;if(n.mg){Bn(n);const a=me(n);G(a,e)>.25&&(n.axis=Math.atan2(e.x-a.x,e.z-a.z))}if(Wr(n,t,e),zn(n),n.bounding=i&&!n.vehicle&&ee(n).length>1,n.boarding=void 0,n.goal=e,n.target=-1,n.vehicle){n.vehicle.aim=void 0,n.vehicle.facing=void 0,n.vehicle.reverse=n.vehicle.repair=!1,n.men[0].route=Gr(n.men[0],e,t,Ii(n.vehicle.kind));return}let r=t.find(a=>a.hp>0&&a.kind=="wall"&&G(e,a)<3.8),s=me(n);const o=[];ee(n).forEach((a,l)=>{let c=ie(e.x+(n.team?-1:1)*(l%3-1)*1.3,e.z+(n.team?-1:1)*Math.floor(l/3)*(n.stance===2?2.45:1.45));if(r){let h=l-(n.mg?1:2);c=r.w>r.d?ie(r.x+h,r.z+(s.z>r.z?1:-1)):ie(r.x+(s.x>r.x?1:-1),r.z+h)}c=Ds(c,t,o),o.push(c),a.route=Gr(a,c,t)})}function bd(n,e,t){for(const s of n)s.vehicle&&ee(s).length&&Od(s,e,n,t);for(const s of n)s.bounding&&Ed(s,t);const i=n.filter(s=>s.vehicle).map(s=>s.men[0]);let r=n.filter(s=>!s.vehicle).flatMap(ee);for(let s of n)for(let o of ee(s)){if(s.vehicle||(md(o,s,e,t),s.inside||o.covering))continue;if(o.route.length&&o.pose>1){o.walk=0;continue}for(const _ of i)if(G(o,_)<1.72){let d=Math.atan2(o.x-_.x,o.z-_.z),x=ie(o.x+Math.sin(d)*.24,o.z+Math.cos(d)*.24);Wt(x,e,.22)&&Object.assign(o,x)}for(;o.route.length&&G(o,o.route[0])<(o.route.length>1?.34:.13);)o.route.shift();const a=o.route[0];if(a&&o.detour!==a&&i.some(_=>_.walk<.1&&G(_,a)<1.76)){const _=i.filter(d=>d.walk<.1).map(d=>({x:d.x,z:d.z,kind:"hull",hp:1,w:2.96,d:2.96})),g=Gr(o,o.route.at(-1),[...e,..._]);g.length&&(o.route=g),o.detour=o.route[0]}const l=o.route[0];if(o.walk=0,!l)continue;const c=G(o,l);let h=(l.x-o.x)/c,f=(l.z-o.z)/c;for(let _ of r)if(_!==o){let g=G(o,_);g<.82&&g>.001&&(h+=(o.x-_.x)*(.82-g)*1.7/g,f+=(o.z-_.z)*(.82-g)*1.7/g)}const u=(h*(l.x-o.x)+f*(l.z-o.z))/c;u<.48&&(h+=(.48-u)*(l.x-o.x)/c+(l.z-o.z)*.35/c,f+=(.48-u)*(l.z-o.z)/c-(l.x-o.x)*.35/c);let p=(2.85+.14*Math.cos(o.phase))*(1-.72*s.stress)*(1-.21*o.fatigue)*(s.bounding?1.19:s.stance?.78:1),m=ie(o.x+h*p*t,o.z+f*p*t);if((!Wt(m,e,.24)||G(m,l)>=c)&&(m=ie(o.x+(l.x-o.x)/c*Math.min(p*t,c),o.z+(l.z-o.z)/c*Math.min(p*t,c))),!Wt(m,e,.21)){o.route=Gr(o,o.route.at(-1)??s.goal,e);continue}o.walk=G(o,m)/t,o.phase+=o.walk*t*4.1,o.angle=Math.atan2(h,f),Object.assign(o,m)}}function Xh(n,e){const t=me(e);return n.blocks.filter(i=>i.kind==="house"&&i.hp>0&&G(t,i)<17).sort((i,r)=>G(t,i)-G(t,r))[0]}function ir(n,e){return ie(n.x+e*(n.w/2+1),n.z)}function Mc(n,e,t){const i=n.blocks.indexOf(t);if(i<0||t.kind!=="house"||t.hp<=0||e.vehicle||e.carrier!=null||e.house!=null||!ee(e).length)return I("Вход недоступен","Cannot enter");if(n.squads.some(l=>l.house===i&&ee(l).length&&l.team===e.team))return I("Дом занят","Occupied");const r=me(e),s=[1,-1].filter(l=>Wt(ir(t,l),n.blocks)).sort((l,c)=>G(r,ir(t,l))-G(r,ir(t,c)))[0];if(!s)return I("Вход закрыт","Door blocked");const o=ir(t,s),a=ee(e).map(l=>Gr(l,o,n.blocks));return a.some((l,c)=>G(l.at(-1)??ee(e)[c],o)>1.3)?I("Нет пути","No route"):(zn(e),e.mg&&Bn(e),e.boarding=void 0,e.house=i,e.entry=s,e.goal=o,e.target=-1,e.deadline=n.time+30,ee(e).forEach((l,c)=>l.route=a[c]),"")}function Wr(n,e,t){if(n.house==null)return;n.mg&&Bn(n);const i=e[n.house],r=n.inside;n.house=void 0,n.inside=!1;const s=[];if(i&&t&&r){const o=t.x>i.x?1:-1;Wt(ir(i,o),e)&&(n.entry=o)}for(const o of ee(n))if(o.route=[],o.port=void 0,!(!r||!i))if(i.hp<=0)o.hp=Math.max(0,o.hp-36),o.hit=.4,n.stress=1,o.cool=Math.max(2,o.cool);else{const a=Ds(ir(i,n.entry),e,s);s.push(a),Object.assign(o,a),o.cool=Math.max(1,o.cool)}n.goal=me(n)}function su(n){for(const e of n.squads){if(e.house==null)continue;const t=n.blocks[e.house],i=ee(e);if(!t||t.hp<=0||!i.length){Wr(e,n.blocks);continue}if(e.inside)continue;const r=i.every(s=>G(s,e.goal)<1.9);if(n.time>=e.deadline||r&&n.squads.some(s=>s.inside&&s.house===e.house&&ee(s).length)){Wr(e,n.blocks);continue}!r||e.stress>.75||(e.inside=!0,i.forEach((s,o)=>{const a=(o<3?1:-1)*(e.team?1:-1);s.port={index:e.house,sign:a,floor:Uh(t)},s.x=t.x+[0,-1,1,-1,1][o]*.32*t.w,s.z=t.z+a*(t.d/2-.18),s.walk=0,s.route=[],s.angle=a>0?0:Math.PI,e.mg&&o===0&&(e.axis=s.angle),s.pose=1,s.cool=Math.max(s.cool,1.1)}),e.goal=me(e))}}function Td(n,e,t,i){if(n.level!==2||e.vehicle||e.boarding!=null)return!1;if(e.house!=null)return n.blocks[e.house].hp>130&&n.time<e.holdUntil&&(!e.inside||t.some(o=>ee(e).some(a=>ee(o).some(l=>G(a,l)<17&&Tt(a,l,n.blocks)))))?!0:(Wr(e,n.blocks),e.nextHold=n.time+5,!1);if(!t.length||n.time<e.nextHold||e.stress>.6||ee(e).length<3)return!1;const r=me(e);if(G(i,r)<4.4)return!1;for(const[s,o]of n.blocks.entries()){if(o.kind!=="house"||o.hp<=130||G(o,i)>13||G(r,o)>8||![1,-1].some(c=>G(r,ir(o,c))<4.2))continue;const a=e.team?1:-1,l={x:o.x,z:o.z+a*(o.d/2-.18),port:{index:s,sign:a}};if(t.some(c=>!c.vehicle&&ee(c).some(h=>G(l,h)<15&&Tt(l,h,n.blocks)))&&!Mc(n,e,o))return e.holdUntil=n.time+9,e.nextHold=n.time+16,!0}return!1}function qh(n,e,t){const i=Math.ceil(G(n,e)/.24);for(let r=1;r<i;r++){const s=r/i;if(!Wt(ie(n.x+(e.x-n.x)*s,n.z+(e.z-n.z)*s),t,.18))return!1}return!0}function Yh(n,e,t){const i=e.vehicle;if(i?.kind!=="carrier"||e.team!==t.team||!ee(e).length||t.house!=null||t.vehicle||!ee(t).length||i.passenger!=null||i.repair)return I("Посадка недоступна","Cannot board");if(n.squads.some(s=>s!==t&&s.boarding===e.id))return I("Уже идёт посадка","Already boarding");if(t.stress>.75)return I("Отряд подавлен","Squad pinned");const r=e.men[0];return r.route=[],e.goal=ie(r.x,r.z),i.reverse=!1,Vt(t,ie(r.x,r.z),n.blocks),t.boarding=e.id,t.deadline=n.time+24,""}function Sc(n,e){const t=e.vehicle;if(t?.passenger==null)return I("Нет пассажиров","No passengers");const i=e.men[0],r=i.hp<=0,s=n.squads[t.passenger];if(!r&&(Math.abs(t.speed)>.1||i.route.length))return I("Сначала остановитесь","Stop first");const o=s.men.filter(c=>c.hp>0),a=[],l=n.squads.filter(c=>c!==e&&c!==s);for(let c=2.7;c<=6.5&&a.length<o.length;c+=.9)for(let h=0;h<20&&a.length<o.length;h++){const f=i.angle+Math.PI+(h%2?1:-1)*Math.ceil(h/2)*Math.PI/10,u=ie(i.x+c*Math.sin(f),i.z+c*Math.cos(f));!Wt(u,n.blocks,.32)||!qh(i,u,n.blocks)||a.some(p=>G(p,u)<.96)||l.some(p=>p.vehicle?G(p.men[0],u)<Ii(p.vehicle.kind)+.45:ee(p).some(m=>G(m,u)<.88))||a.push(u)}return!r&&a.length<o.length?I("Нет места для высадки","No room to unload"):(delete t.passenger,delete t.riders,s.carrier=void 0,s.stress=r?1:Math.max(s.stress,.15),o.forEach((c,h)=>{r&&(c.hp=a[h]?Math.max(0,c.hp-45):0),a[h]&&Object.assign(c,a[h]),c.route=[],c.walk=0,c.cool=Math.max(c.cool,r?3:1)}),s.goal=me(s),"")}function ou(n){for(const e of n.squads){if(e.boarding!=null){const r=n.squads[e.boarding],s=r?.vehicle;if(!s||!ee(r).length||!ee(e).length||s.passenger!=null||s.repair||n.time>=e.deadline||r.men[0].route.length){e.boarding=void 0;for(const a of ee(e))a.route=[];continue}const o=r.men[0];if(Math.abs(s.speed)>.1||e.stress>.75||!ee(e).every(a=>G(a,o)<4.3&&qh(a,o,n.blocks)))continue;s.riders=ee(e).length,s.passenger=e.id,e.carrier=r.id,e.boarding=void 0,e.target=-1}if(e.carrier==null)continue;const t=n.squads[e.carrier],i=t.men[0];for(const r of e.men)r.hp>0&&(r.x=i.x,r.z=i.z,r.route.length=0,r.walk=0);i.hp<=0&&Sc(n,t)}}function wd(n,e){const t=n.contacts(e),i=e?-1:1,r=n.side(e),s=r.find(o=>o.vehicle);for(const[o,a]of r.entries()){const l=me(a),c=u=>G(me(u),l)-(u.vehicle&&a.vehicle?18:0)+(u.vehicle&&!a.vehicle?6:0),h=t.slice().sort((u,p)=>c(u)-c(p))[0],f=[ie(0,i*2),ie(0,-i*19),ie(20,-i*23),ie(23,0),ie(20,i*24),ie(0,i*28),ie(-24,i*23),ie(-23,0),ie(-23,-i*22),ie(-3,-i*30)];if(n.level>0&&xs[e].penetration<xs[1-e].penetration&&n.time<40&&a.vehicle&&l.z*i>-8&&(!h||G(l,me(h))>xs[e].range)){const u=ie(23*i,i*(Math.abs(l.x)<19?6:-10));(G(a.goal,u)>1||!ee(a)[0].route.length)&&Vt(a,u,n.blocks);continue}if(h){a.target=h.id;const u=me(h),p=a.vehicle?xs[e].range:h.vehicle?9:mc[e].range,m=G(l,u),g=(!a.vehicle&&h.vehicle?ee(a).slice(0,1):ee(a)).some(d=>ee(h).some(x=>G(d,x)<p&&Tt(d,x,n.blocks)));if(!a.vehicle&&n.level>0&&o===1&&m>16&&Math.abs(l.x)>12&&Math.sign(l.z)===i){const d=ie(23*Math.sign(l.x),-i*12);G(a.goal,d)>2&&Vt(a,d,n.blocks);continue}if(n.level>0&&!a.vehicle&&o===0&&s&&n.time<23&&m>19&&(G(l,me(s))>6||t.some(d=>d.vehicle&&d.men[0].hp>45))){for(const d of ee(a))d.route=[];a.goal=l;continue}if(g&&m<p+1){for(const d of ee(a))d.route=[];a.goal=l}else{const d=a.vehicle&&n.level>0&&n.time<80?ie(u.x+(l.x-u.x)*.46,u.z+(l.z-u.z)*.46):u;(G(d,a.goal)>3||!ee(a).some(x=>x.route.length))&&Vt(a,d,n.blocks),a.target=h.id}}else ee(a).some(u=>u.route.length)||(a.patrol===0&&(a.patrol=o===1?e?3:7:0),Vt(a,f[a.patrol%f.length],n.blocks),a.patrol++)}}const Ad=()=>[I("Южный склад","South depot"),I("Северный склад","North depot"),I("Брод W","West ford"),I("Мост","Bridge"),I("Брод E","East ford")],di=[ie(0,30),ie(0,-30)],$h=4.4,jh=30,rr={heavy:{men:205,ammo:0,fuel:84,time:22},destroyer:{men:145,ammo:0,fuel:52,time:15},mg:{men:105,ammo:0,fuel:0,time:11},infantry:{men:115,ammo:0,fuel:0,time:10},carrier:{men:95,ammo:0,fuel:24,time:9},scout:{men:85,ammo:0,fuel:20,time:8},light:{men:120,ammo:0,fuel:35,time:13},barrage:{men:0,ammo:45,fuel:0,time:0},armor:{men:150,ammo:0,fuel:65,time:17},replace:{men:19,ammo:0,fuel:0,time:0},repair:{men:0,ammo:0,fuel:12,time:0},drill:{men:55,ammo:45,fuel:0,time:0},rally:{men:0,ammo:30,fuel:0,time:0}};function as(n,e,t=-1){return{x:n,z:e,owner:t,progress:t===-1?0:t===0?1:-1,contested:!1}}function au(){return{men:160,ammo:45,fuel:38,opening:void 0,trained:!1,rallyUntil:0,nextRally:0,nextBarrage:0,fireSeed:0,queue:null,produced:0,replaced:0,captured:0}}function Rd(){return{nodes:[as(0,15,0),as(0,-15,1),as(-23,0),as(0,0),as(23,0)],teams:[au(),au()]}}function mn(n,e,t){const i=n.nodes[e];if(i.owner!==e||i.contested)return!1;const r=n.nodes[t];return r.owner!==e||r.contested?!1:t===e||t>=2||n.nodes.slice(2).some(s=>s.owner===e&&!s.contested)}function Lr(n,e,t){return G(t,di[e])<=6||n.nodes.some((i,r)=>mn(n,e,r)&&G(i,t)<=$h+1)}function Oo(n,e){let t=1,i=.1,r=.08,s=0;return n.nodes.forEach((o,a)=>{mn(n,e,a)&&(a<2?(t+=1.1,i+=.22,r+=.2):(s++,t+=.4,i+=a===2?1.15:.28,r+=a===4?1.05:.19))}),{men:t,ammo:i,fuel:r,flags:s}}function Kh(n,e){const t=n.supply?.teams[e].queue;return n.squads.filter(i=>i.team===e&&i.men.some(r=>r.hp>0)).reduce((i,r)=>i+(r.vehicle?Ms[r.vehicle.kind??"armor"]:r.mg?Ms.mg:Ms.infantry),0)+(t?Ms[t.unit]:0)}function yc(n,e,t,i){if(!n.supply||n.winner>=0)return I("Бой завершён","Match over");const r=n.supply.teams[e],s=rr[t];if(t==="heavy"||t==="destroyer"||t==="carrier"||t==="armor"||t==="mg"||t==="infantry"||t==="scout"||t==="light"){if((t==="heavy"||t==="destroyer")&&t!==Oh(e))return I("Другая армия","Wrong faction");if(r.queue)return I("Штаб занят","HQ busy");if(Kh(n,e)+Ms[t]>jh)return I("Лимит армии","Army limit");if(t!=="mg"&&t!=="infantry"&&n.side(e).filter(o=>o.vehicle).length>=2)return I("Максимум две машины","Two vehicles maximum")}if(t==="replace"||t==="repair"){if(!i||i.team!==e||!ee(i).length)return I("Выберите подразделение","Select a unit");if(t==="replace"&&i.house!=null)return I("Покиньте дом","Leave building");if(t==="replace"&&(i.vehicle||ee(i).length===i.men.length))return I("Нужен неполный отряд","Select a depleted squad");if(t==="repair"&&(!i.vehicle||i.men[0].hp>=100||i.vehicle.repair))return I("Ремонт не требуется","No repair needed");if(!Lr(n.supply,e,me(i)))return I("Нужна база или связанный сектор","Move to base or a connected sector")}return t==="barrage"&&(r.nextBarrage??0)>n.time?I("Орудия заняты","Battery busy")+" · "+Math.ceil(r.nextBarrage-n.time)+I(" с"," s"):t==="rally"&&r.nextRally>n.time?I("Связь восстанавливается","Rally cooling down"):t==="drill"&&r.trained?I("Подготовка завершена","Training complete"):r.men<s.men?I("Не хватает резервов","Insufficient manpower"):r.ammo<s.ammo?I("Не хватает боеприпасов","Insufficient ammo"):r.fuel<s.fuel?I("Не хватает топлива","Insufficient fuel"):""}function on(n,e,t,i,r){const s=yc(n,e,t,i);if(s)return s;const o=n.supply.teams[e],a=rr[t];if(t==="barrage"){if(!r||!Number.isFinite(r.x+r.z)||Math.max(Math.abs(r.x),Math.abs(r.z))>35||!Di(r,n.side(e),n.blocks))return I("Нужна видимая цель","Target must be visible");o.nextBarrage=n.time+Vn.cooldown,o.fireSeed||(o.fireSeed=(n.seed+(e+1)*7879)%2147483646+1);const l=()=>(o.fireSeed=o.fireSeed*16807%2147483647)/2147483647;for(let c=0;c<Vn.rounds;c++){const h=l()*2*Math.PI,f=c===0?0:Math.sqrt(l())*Vn.spread;n.shells.push({kind:"barrage",team:e,from:ie(r.x,r.z),to:ie(r.x+Math.cos(h)*f,r.z+Math.sin(h)*f),age:0,duration:Vn.delay+c*Vn.interval})}}if(o.men-=a.men,o.ammo-=a.ammo,o.fuel-=a.fuel,(t==="heavy"||t==="destroyer"||t==="carrier"||t==="mg"||t==="infantry"||t==="armor"||t==="light"||t==="scout")&&(o.queue={unit:t,due:n.time+a.time}),t==="drill"&&(o.trained=!0),t==="rally"){o.nextRally=n.time+35,o.rallyUntil=n.time+9;for(const l of n.side(e))l.stress=0,l.morale=Math.min(1,l.morale+.35)}if(t==="replace"&&i){const l=i.men.findIndex(h=>h.hp<=0),c=Ds(me(i),n.blocks,n.squads.flatMap(ee));i.mg&&i.men[i.gunner]?.hp<=0&&(Bn(i),i.gunner=i.men.indexOf(Qr(i))),i.men[l]={...nr(e,c.x,c.z,i.id).men[l],...c,arrivedAt:n.time,cool:1.5},i.strength=ee(i).length,i.morale=Math.min(1,i.morale+.08),o.replaced++}return t==="repair"&&i?.vehicle&&(i.vehicle.facing=void 0,i.vehicle.aim=void 0,i.vehicle.repair=!0,i.men[0].route=[]),""}function Cd(n,e){const t=n.supply.teams[e],i=t.queue;if(!i||n.time<i.due)return;const r=e?-1:1,s=n.squads.length;for(const o of[0,-5,4,-10,12,-14,16]){const a=ie(o*r,30*r),l=i.unit!=="infantry"&&i.unit!=="mg"?hl(e,s,a.x,a.z,i.unit):nr(e,a.x,a.z,s,i.unit==="mg");if(l.men.every(c=>Wt(c,n.blocks,l.vehicle?Ii(l.vehicle.kind):.32))&&!n.squads.some(c=>c.men.some(h=>(h.hp>0||c.vehicle)&&l.men.some(f=>G(f,h)<(l.vehicle?Ii(l.vehicle.kind)+.06:.45)+(c.vehicle?Ii(c.vehicle.kind)+.06:.45))))){n.squads.push(l),t.queue=null,t.produced++;return}}}function Pd(n,e){const t=n.supply,i=[0,1].map(o=>n.side(o).flatMap(ee));for(const o of t.nodes){const[a,l]=i.map(h=>h.some(f=>G(o,f)<=$h));if(o.contested=a&&l,a===l)continue;const c=a?0:1;o.progress=Math.max(-1,Math.min(1,o.progress+(a?1:-1)*e/5)),o.owner!==-1&&o.owner!==c&&(a?o.progress>=0:o.progress<=0)&&(o.owner=-1),Math.abs(o.progress)===1&&o.owner!==c&&(o.owner=c,t.teams[c].captured++)}const r=[Oo(t,0),Oo(t,1)];for(const o of[0,1]){const a=t.teams[o],l=r[o];a.men=Math.min(480,a.men+e*l.men),a.ammo=Math.min(180,a.ammo+e*l.ammo),a.fuel=Math.min(150,a.fuel+e*l.fuel),Cd(n,o);for(const h of n.side(o))h.vehicle?.repair&&!Lr(t,o,me(h))&&(h.vehicle.repair=!1);const c=r[1-o].flags-l.flags;c>0&&(n.score[o]=Math.max(0,n.score[o]-e*c))}n.zone=t.nodes[3].progress;const s=[0,1].map(o=>n.score[o]<=0||!n.side(o).length&&!t.teams[o].queue);(s[0]||s[1])&&(n.winner=s[0]&&s[1]?2:s[0]?1:0)}function Id(n,e,t,i,r){const s=n.supply,o=e.team,a=o?-1:1;if(!n.level||!mn(s,o,o)||!e.vehicle&&!e.fordTask)return;const l=_=>_.fordTask&&_.fordTask.until>n.time&&_.house==null&&_.boarding==null&&ee(_).length>=3&&s.nodes[_.fordTask.index].owner!==o,c=e.vehicle,h=c?t.filter(_=>l(_)&&!r.has(_.fordTask.index)).sort((_,g)=>G(me(e),s.nodes[_.fordTask.index])-G(me(e),s.nodes[g.fordTask.index]))[0]:l(e)?e:void 0;if(!h)return;const f=h.fordTask.index,u=s.nodes[f],p=zo(n,u,i),m=h.fordTask.last;if(c){if(!["armor","heavy","destroyer"].includes(c.kind??"armor")||e.men[0].hp<45||G(me(e),u)>25)return;if(r.add(f),p){const _=me(p);return G(_,me(e))<Xt(o,c.kind).range-.4&&Tt(_,me(e),n.blocks)?(e.men[0].route=[],e.goal=me(e),{index:f,target:p.id}):{index:f,point:ie(u.x,a*6),target:p.id}}return{index:f,point:ie(u.x,a*(m?8:1.5))}}if(p){if(G(e.goal,u)<5&&!ul(n,e,i,u)){for(const _ of ee(e))_.route=[];e.goal=me(e)}return{index:f}}return m?{index:f}:e.stress>.55?{index:f}:{index:f,point:ie(u.x,a*1.1)}}function Zh(n,e){if(!n.supply||!n.breakthrough||!n.level||n.time>=14)return"bridge";const t=n.supply.teams[e];if(!t.opening){const i=(Math.imul(n.seed^(e?22883:10609),e?22695477:1664525)>>>0)/4294967296;t.opening=i<.34?"bridge":i<.67?"screen":"flank"}return t.opening}function Dd(n,e){const t=e.team,i=n.supply;if(!i||e.id!==t*2||e.vehicle||e.house!=null||!mn(i,t,t)||e.stress>.45)return;const r=Zh(n,t),s=t?-1:1;if(r==="screen"&&n.time<8){const o=n.blocks.find(a=>a.kind==="wall"&&a.x===-6*s&&a.z===6*s&&a.hp>60);if(o)return{point:o,index:3}}if(r==="flank"){const o=t?2:4,a=i.nodes[o];if(a.owner!==t&&!a.contested)return{point:a,index:o}}}function Ld(n,e){const t=n.supply,i=t.teams[e],r=n.side(e),s=e?-1:1,o=n.contacts(e).map(u=>({...u,men:u.men.filter(p=>p.arrivedAt!==n.time)})).filter(u=>u.men.length);Zh(n,e);const a=r.filter(u=>u.vehicle),l=r.filter(u=>!u.vehicle);if(n.level>0&&i.ammo>=45&&(i.nextBarrage??0)<=n.time){const u=o.flatMap(ee),p=r.flatMap(ee),m=u.filter(_=>_.walk<.35&&!p.some(g=>G(_,g)<Or+.2)).map(_=>({m:_,count:u.filter(g=>G(_,g)<4&&g.walk<.35).length})).sort((_,g)=>g.count-_.count)[0];m&&m.count>=4&&on(n,e,"barrage",void 0,m.m)}if(!i.queue&&n.level>0&&a.length===1&&l.length>=2&&i.produced===0){const u=(Math.imul(n.seed^e*9973,48271)>>>0)%3,p=o.some(_=>_.vehicle)?"light":["carrier","light","scout"][u],m=!mn(t,e,e)||a[0].men[0].hp<70?rr.repair.fuel:0;i.fuel-rr[p].fuel>=m?on(n,e,p):i.fuel-rr.scout.fuel>=m&&on(n,e,"scout")}if(!i.queue&&n.level&&a.length===1&&l.length>=2&&l.some(u=>G(me(u),di[e])<11)&&i.produced>0&&on(n,e,"carrier"),!i.queue){const u=n.level>0&&!a.length&&l.length>=2,p=u&&i.fuel>48&&mn(t,e,4)&&l.length>=3;if(!(u&&(n.breakthrough||o.some(_=>_.vehicle))&&!on(n,e,Oh(e)))&&(!u||on(n,e,"armor")&&!p)){const _=n.level>0&&l.length>=2&&!n.squads.some(g=>g.team===e&&g.mg&&g.men.some(d=>d.hp>0))&&o.some(g=>!g.vehicle);on(n,e,_?"mg":"infantry")}}n.level&&r.some(u=>u.stress>.6||u.morale<.35)&&on(n,e,"rally"),n.level&&l.length>=3&&i.ammo>60&&on(n,e,"drill");const c=new Map;for(const u of a.filter(p=>p.vehicle?.kind==="carrier")){const p=me(u);if(u.vehicle.passenger!=null){o.some(_=>G(p,me(_))<13)||G(p,u.goal)<4||n.time>=u.holdUntil?(u.men[0].route=[],Sc(n,u)):u.men[0].route.length||Vt(u,u.goal,n.blocks);continue}const m=l.find(_=>G(me(_),p)<11&&G(p,di[e])<10&&_.boarding==null&&(!n.level||ee(_).length>(_.mg?1:2)));m&&!l.some(_=>_.boarding===u.id)&&!Yh(n,u,m)&&(u.goal=ie(t.nodes[2].owner!==e?-23:23,s*5),u.holdUntil=n.time+32)}const h=new Set;for(const u of l){const p=u.fordTask;p&&Jh(n,u,o),p&&(p.until<=n.time||t.nodes[p.index].owner===e||!mn(t,e,e)||u.boarding!=null||u.house!=null||ee(u).length<3)&&(p.until<=n.time&&(u.fordAvoid={index:p.index,until:n.time+10}),u.fordTask=void 0)}let f=!1;for(const u of[...l,...a]){let p=function(T){(G(u.goal,T)>1.35||!ee(u).some(R=>R.route.length)&&G(m,T)>4.3)&&Vt(u,T,n.blocks,n.level===2&&!u.vehicle&&u.stress>.22&&u.morale>=.4&&ee(u).length>=3&&G(m,T)>7&&o.length>0&&!n.shells.some(R=>R.kind==="barrage"&&R.age>0&&G(m,R.from)<Or))};if(u.boarding!=null||u.vehicle?.passenger!=null||l.some(T=>T.boarding===u.id))continue;u.vehicle&&(u.vehicle.facing=void 0);const m=me(u),_=o.slice().sort((T,R)=>G(m,me(T))-G(m,me(R)))[0],g=n.shells.find(T=>T.kind==="barrage"&&T.age>0&&G(m,T.from)<Or);if(n.level&&g&&!u.vehicle?.repair){const T=Math.atan2(m.x-g.from.x,m.z-g.from.z);p(ie(g.from.x+9*Math.sin(T),g.from.z+9*Math.cos(T)));continue}n.level&&Lr(t,e,m)&&(!u.vehicle&&ee(u).length<u.men.length&&on(n,e,"replace",u),u.vehicle&&u.men[0].hp<64&&on(n,e,"repair",u));const d=!u.vehicle&&ee(u).length<=(u.mg?1:2);if(n.level&&r.length>1&&d&&u.house==null&&Lr(t,e,m)){zn(u);for(const T of ee(u))T.route=[];u.goal=m;continue}if(u.vehicle?.repair||n.level&&u.stress>.65&&Lr(t,e,m)&&ee(u).length<3)continue;if(n.level&&r.length>1&&(u.vehicle?u.men[0].hp<32&&i.fuel>=rr.repair.fuel:d)&&!Lr(t,e,m)){p(t.nodes[e].owner===e&&!t.nodes[e].contested?t.nodes[e]:di[e]),u.vehicle&&(u.vehicle.reverse=!0);continue}if(u.retrieval)continue;if(u.mg&&n.level&&u.boarding==null&&u.house==null&&ee(u).length>=2){const T=Qr(u),R=o.find(M=>!M.vehicle&&ee(M).some(S=>G(T,S)<22.5&&Tt(T,S,n.blocks)));if(R){for(const S of ee(u))S.route=[];zn(u),u.goal=m,u.target=R.id;const M=ee(R).filter(S=>G(T,S)<22.5&&Tt(T,S,n.blocks));M.some(S=>Wh(u.axis,T,S))||cl(u,M[0]);continue}}if(n.level&&u.vehicle?.kind==="heavy"){const T=o.filter(R=>R.vehicle?.kind==="destroyer"&&Tt(m,me(R),n.blocks)).sort((R,M)=>G(m,me(R))-G(m,me(M)))[0];if(T){const R=me(T),M=G(m,R),S=Xt(e,"heavy").range-5;M>S+.5?Vt(u,ie(R.x+(m.x-R.x)*S/M,R.z+(m.z-R.z)*S/M),n.blocks):(u.men[0].route=[],u.goal=m),u.vehicle.facing=Math.atan2(R.x-m.x,R.z-m.z),u.target=T.id;continue}}if(u.vehicle?.kind==="destroyer"){const T=o.filter(R=>R.vehicle&&Tt(m,me(R),n.blocks)).sort((R,M)=>G(m,me(R))-G(m,me(M)))[0];if(T){const R=me(T),M=G(m,R);if(M>.1&&M<Xt(e,"destroyer").range+2){const S=Xt(e,"destroyer").range-.8;M<S-1.1?(p(ie(m.x+(m.x-R.x)*(S-M)/M,m.z+(m.z-R.z)*(S-M)/M)),u.vehicle.reverse=!0):M<=S+.6?(u.men[0].route=[],u.goal=m):Vt(u,ie(R.x+(m.x-R.x)*S/M,R.z+(m.z-R.z)*S/M),n.blocks),u.target=T.id;continue}}}if(u.id===4+e&&u.vehicle&&(f||n.breakthrough&&n.level&&n.time<8&&u.vehicle.kind==="heavy"&&i.opening==="bridge"&&mn(t,e,e)&&l.some(T=>T.house==null&&T.boarding==null&&!T.mg&&T.stress<=.45&&ee(T).length>=3&&G(T.goal,t.nodes[3])<7))){p(ie(-s*2,s*10));continue}if(n.time<u.regroupUntil&&mn(t,e,e))continue;const x=Id(n,u,l,o,h);if(x){x.point&&p(x.point),x.target!=null&&(u.target=x.target),c.set(x.index,(c.get(x.index)??0)+1);continue}if(n.level&&!u.vehicle&&!u.mg&&u.house==null&&mn(t,e,e)&&ee(u).length>=3){const T=t.nodes.find((R,M)=>(M===2||M===4)&&R.owner===e&&G(R,m)<5.5&&zo(n,R,o));if(T){const R=t.nodes.indexOf(T);c.set(R,(c.get(R)??0)+1);const M=zo(n,T,o),S=ee(u)[0];if(G(S,me(M))<=As&&Tt(S,me(M),n.blocks)){zn(u);for(const P of ee(u))P.route=[];u.goal=m,u.target=M.id}else p(ie(T.x,s*2.7));continue}}const E=Dd(n,u);if(E){if(E.index!==3&&ul(n,u,o,E.point))continue;E.index===3&&(f=!0),c.set(E.index,(c.get(E.index)??0)+1),(E.index===3||G(m,E.point)<7||!lu(n,u,o,E.point))&&p(E.point);continue}let v=-1/0,w=3;t.nodes.forEach((T,R)=>{let M=0;R===e?M=mn(t,e,R)?-30:100:R===1-e?M=n.level===2&&t.nodes.slice(2).filter(S=>S.owner===e).length>=2&&T.owner!==e?35:-50:(M=T.owner===e?4:T.owner===-1?32:40,u.vehicle?.kind==="scout"&&R!==3&&(M+=10),R===3&&(M+=n.level?5:14),n.level===2&&(u.vehicle?.kind==="armor"||u.vehicle?.kind==="heavy"||u.vehicle?.kind==="destroyer")&&R===3&&T.owner===-1&&l.some(S=>G(S.goal,T)<7)&&(M+=12),R===4&&!a.length&&(M+=6),n.level===2&&R!==3&&Math.sign(T.x)===Math.sign(m.x)&&Math.abs(m.x)>3&&(M+=5),n.level===2&&R===2&&i.ammo<25&&(M+=5),n.level===2&&T.owner===e&&o.some(S=>G(me(S),T)<10)&&(M+=21),u.vehicle&&l.some(S=>G(S.goal,T)<7)&&!a.some(S=>S!==u&&G(S.goal,T)<8)&&(M+=n.level?20:0)),T.contested&&(M+=13),u.fordAvoid?.index===R&&u.fordAvoid.until>n.time&&(M-=100),M-=G(T,m)*.51,M-=(c.get(R)??0)*(n.level?24:11),n.level===2&&(M-=o.filter(S=>G(me(S),T)<8).length*3),G(u.goal,T)<4.5&&(M+=7),M>v&&(v=M,w=R)}),c.set(w,(c.get(w)??0)+1);const A=t.nodes[w];(w===2||w===4)&&ul(n,u,o,A)||Td(n,u,o,A)||lu(n,u,o,A)||(u.vehicle&&w>=2&&l.some(T=>G(T.goal,A)<7)&&A.owner!==1-e?p(ie(A.x,s*6)):p(ie(A.x+s*(c.get(w)-1)*1.5,A.z+s*1.1)),_&&(u.target=o.find(T=>T.vehicle&&u.vehicle)?.id??_.id))}}function Ls(n,e,t){const i=n.port;if(i){const s=t[i.index];if(s?.hp>0&&(e.z-n.z)*i.sign>0)return s.hp>130?.76:.48}let r=G(n,e);if(!r)return 0;for(let s=.25;s<=Math.min(2,r);s+=.25){let o=ie(n.x+s*(e.x-n.x)/r,n.z+s*(e.z-n.z)/r);for(let a of pc(o,t,.08))if(Jr(o,a,.08)){if(a.hp<=0)return .3;if(a.kind==="fence")return .19;if(a.kind=="wall")return a.hp<=60?.39:.62}}return 0}function Di(n,e,t){return e.some(i=>ee(i).some(r=>G(r,n)<zh(i.vehicle?.kind)&&Tt(r,n,t)))}class Ec{constructor(e,t=0,i=1,r=Math.random,s=!1,o=!1,a=!1){this.blocks=e,this.player=t,this.level=i,this.mechanized=s,this.breakthrough=a,this.random=r===Math.random?()=>(this.seed=this.seed*16807%2147483647)/2147483647:r,(o||a)&&(this.supply=Rd(),this.score=[120,120],this.mechanized=!0),this.mechanized&&this.squads.push(hl(0,4,4,20,a?"destroyer":"armor"),hl(1,5,-4,-20,a?"heavy":"armor"))}blocks;player;level;mechanized;breakthrough;supply;annihilation=!1;tutorial=-1;lesson=0;trainee=-1;seed=Math.floor(Math.random()*2147483646)+1;random;revision=0;craters=[];time=0;zone=0;score=[90,90];winner=-1;shots=[];shells=[];next=0;squads=[nr(0,0,19,0),nr(0,-5,22,1),nr(1,0,-19,2),nr(1,5,-22,3)];side(e){return this.squads.filter(t=>t.team==e&&ee(t).length)}contacts(e){const t=this.side(e);return this.side(1-e).map(i=>({...i,men:ee(i).filter(r=>Di(r,t,this.blocks))})).filter(i=>i.men.length>0).map(i=>i.mg?{...i,retrieval:i.retrieval&&Di(i.retrieval,t,this.blocks)?i.retrieval:void 0,gunner:i.men.indexOf(this.squads[i.id].men[i.gunner])}:i)}seen(e,t){return ee(e).some(i=>Di(i,this.side(t),this.blocks))}think(e){if(this.annihilation)return wd(this,e);if(this.supply)return Ld(this,e);let t=this.contacts(e),i=this.side(e),r=e?-1:1;for(let[s,o]of i.entries()){if(o.vehicle){Hd(this,o);continue}let a=me(o),l=t.slice().sort((h,f)=>G(me(h),a)-G(me(f),a))[0],c=ie(0,r*1.6);this.level&&s>0&&(c=ie(-6*r,6*r)),this.level&&s===0&&this.time<4&&(c=ie(1*r,5*r)),s>0&&this.level&&l&&ee(o).length<=2&&i.length>1&&this.time<36?c=ie(0,r*18):this.level==2&&l&&s>0&&this.time<30&&Ls(me(l),a,this.blocks)>0?c=ie(23*r,-r*5):s>0&&(this.zone*r<-.3||this.time>=36)&&(c=ie(2*r,r*2)),(G(o.goal,c)>1.1||!ee(o).some(h=>h.route.length)&&G(a,c)>3)&&Vt(o,c,this.blocks),l&&(o.target=l.id)}}step(e=.05){if(this.winner>=0)return;this.time+=e,this.shots=this.shots.filter(s=>(s.age+=e)<(s.kind==="impact"||s.kind==="bounce"?1.2:.18)),this.time>=this.next&&(this.tutorial<0||this.tutorial>=2)&&(this.think(1-this.player),this.next=this.time+[5,2.5,1.25][this.level]),bd(this.squads,this.blocks,e),su(this),ou(this),this.shells=this.shells.filter(s=>(s.age+=e)<s.duration?!0:(kd(this,s),!1)),su(this);const t=Math.round(this.time*20)%2;for(let s of[...this.side(t),...this.side(1-t)]){if(s.vehicle){ee(s).length&&Bd(this,s,e);continue}Sd(s,e,(this.supply?.teams[s.team].rallyUntil??0)>this.time),s.mg&&(xd(s,this.blocks,this.squads),Md(s,e));const o=_d(s,e),a=this.side(1-s.team).map(l=>({f:l,men:ee(l)}));for(let l of ee(s)){const c=l===o,h=c?_c:mc[s.team];if(l.hit=Math.max(0,l.hit-e),l.reload=Math.max(0,l.reload-e),l.kick=Math.max(0,l.kick-e*5),(l.cool-=e)>0||s.mg&&l===s.men[s.gunner]&&s.strength>=2&&!c||l.walk>.2||l.route.length&&!l.covering)continue;let f=1/0,u,p;for(let{f:x,men:E}of a)for(let v of E){if(v.hp<=0||c&&!Wh(s.axis,l,v))continue;let w=G(l,v),A=w-(s.target==x.id?35:0);x.vehicle&&(s.mg||l!==ee(s)[0]||w>As)||w<h.range&&A<f&&Tt(l,v,this.blocks)&&(f=A,u=v,p=x)}if(!u||!p){c&&(s.burst=0),l.cool=.2;continue}l.kick=1,l.alert=3.5;let m=u;if(l.angle=Math.atan2(m.x-l.x,m.z-l.z),p.vehicle){const x=ef(p,l,Fh,29,this.random);this.shots.push({from:ru(l),to:ie(m.x,m.z),kind:"rocket",muzzle:So(l),age:0,hit:x}),x&&(s.xp+=2),l.cool=6;continue}let _=Ls(m,l,this.blocks),g=(this.supply?.teams[s.team].trained?1.12:1)*(.84-.021*G(l,m))*(1-.62*s.stress)*(1-_)*Gh(m)*(1-.12*l.fatigue)*yd(s)*(c?.69:1),d=this.random()<g;if(m.alert=3.5,p.stress=Math.min(1,p.stress+(c?.108:.062)*(1-_)),d&&(m.hp-=h.damage*(1-_*.52),m.hit=.18,s.xp++),this.shots.push({from:ru(l),muzzle:So(l),chest:So(m)-.1,to:ie(m.x+(d?0:this.random()*2-1),m.z),age:0,hit:d}),c){s.burst++,l.cool=.15,s.burst>=4&&(s.burst=0,l.cool=h.delay*(1+s.stress)),--s.belt<=0&&(s.belt=h.mag,s.burst=0,l.reload=2.6,s.beltTime=l.cool=ll);continue}l.cool=(h.delay+this.random()*.5)*(1+s.stress),--l.ammo<=0&&(l.reload=2.6,l.cool+=2.6,l.ammo=h.mag)}}if(ou(this),this.supply)return Pd(this,e);if(this.annihilation){const s=this.side(0).length,o=this.side(1).length;(!s||!o)&&(this.winner=s?0:o?1:2);return}this.tutorial===2&&this.side(this.player).some(s=>ee(s).some(o=>Math.hypot(o.x,o.z)<4.4))&&(this.tutorial=3);let i=[0,1].map(s=>this.side(s).flatMap(ee).filter(o=>Math.hypot(o.x,o.z)<4.4).length);(!i[0]||!i[1])&&(this.zone=Math.max(-1,Math.min(1,this.zone+Math.sign(i[0]-i[1])*e*.17)));for(let s of[0,1])this.zone==(s?1:-1)&&(this.score[s]=Math.max(0,this.score[s]-e));const r=[0,1].map(s=>!this.side(s).length||this.score[s]<=0);(r[0]||r[1])&&(this.winner=r[0]&&r[1]?2:r[0]?1:0)}}function zo(n,e,t){return t.find(i=>i.vehicle&&G(me(i),e)<Xt(i.team,i.vehicle.kind).range&&Tt(me(i),e,n.blocks))}function Jh(n,e,t){const i=e.fordTask;if(!i||!n.supply)return;const r=zo(n,n.supply.nodes[i.index],t);if(r){const o=me(r);i.last={...ie(o.x,o.z),id:r.id,until:n.time+9};return}const s=i.last;s&&(s.until<=n.time||t.some(o=>o.id===s.id)||Di(s,n.side(e.team),n.blocks))&&(i.last=void 0)}function Ud(n,e,t,i){const r=me(e);let s,o=1/0;for(const a of n.blocks){if(a.kind!=="wall"||a.hp<=0||G(r,a)>8||G(a,i)>12)continue;const l=a.w>a.d?ie(a.x,a.z+Math.sign(r.z-a.z)):ie(a.x+Math.sign(r.x-a.x),a.z);if(!Wt(l,n.blocks)||!Tt(l,t,n.blocks)||G(l,t)>mc[e.team].range-1||Ls(l,t,n.blocks)<.35)continue;const c=G(r,l)+G(l,i)*.4;c<o&&(s=a,o=c)}return s}function lu(n,e,t,i){if(!n.level||!t.length||e.vehicle)return!1;const r=me(e);let s,o=1/0;for(const c of t){const h=me(c),f=G(r,h);if(f>(c.vehicle?8:15)||!ee(e).some(p=>Tt(p,h,n.blocks)))continue;const u=f+(c.vehicle?-5:ee(c).length);u<o&&(o=u,s=c)}if(!s)return!1;const a=me(s);if(n.time<e.holdUntil)return e.target=s.id,!0;if(n.time<e.nextHold||G(r,i)<3.4)return!1;const l=s.vehicle?void 0:Ud(n,e,a,i);if(l)Vt(e,l,n.blocks);else{if(s.vehicle&&G(a,r)>7)return!1;for(const c of ee(e))c.route=[];e.goal=r}return e.target=s.id,e.holdUntil=n.time+(l?6:3),e.nextHold=e.holdUntil+4,!0}function Nd(n,e,t){const i=gc(e.men[0],t,n.blocks);return n.side(e.team).some(r=>r!==e&&!r.vehicle&&ee(r).some(s=>G(s,i)<3.4))}function ul(n,e,t,i){if(!n.level||e.vehicle||e.mg||e.house!=null)return!1;const r=me(e),s=e.team?-1:1;if(G(r,i)>13||r.z*s<-2)return!1;const o=ee(e),a=o[0],l=t.filter(_=>{if(!_.vehicle)return!1;const g=_.men[0],d=Xt(_.team,_.vehicle.kind).range;return G(g,i)<d&&Tt(g,i,n.blocks)||o.some(x=>G(x,g)<d&&Tt(x,g,n.blocks))});if(!l.length)return!1;const c=l.filter(_=>Xt(_.team,_.vehicle.kind).armor[Qh(_.men[0],a)]<Fh*(No.min+No.width)),h=c.find(_=>G(a,_.men[0])<=As&&Tt(a,_.men[0],n.blocks));if(h&&a.cool<=.5){zn(e);for(const _ of o)_.route=[];return e.goal=r,e.target=h.id,!0}if(l.length===1&&c.length&&!h&&a.cool<=.5&&e.stress<.3&&G(a,c[0].men[0])<As+4&&G(i,c[0].men[0])<As-1)return!1;let f,u=-1/0;for(const _ of[23,28,18,12,32])for(const g of[14,18,22]){const d=ie(Math.sign(i.x)*_,s*g);if(!Wt(d,n.blocks,1.5))continue;const E=Math.min(...l.map(v=>{const w=v.men[0],A=G(w,d);return A+(Tt(w,d,n.blocks)?A>Xt(v.team,v.vehicle.kind).range?12:0:30)}))-G(d,r)*1.1;E>u&&(f=d,u=E)}if(!f)return!1;Vt(e,f,n.blocks),e.regroupUntil=n.time+5;const p=i.x<0?2:4,m=n.supply?.nodes[e.team];return m?.owner===e.team&&!m.contested&&n.supply?.nodes[p].owner!==e.team&&o.length>=3&&e.fordTask?.index!==p&&(e.fordTask={index:p,until:n.time+22}),Jh(n,e,t),!0}function hl(n,e,t,i,r="armor"){const s=nr(n,t,i,e);return s.men=[{...s.men[0],x:t,z:i}],s.vehicle={kind:r,speed:0,turret:s.men[0].angle,reverse:!1,engine:!1,gun:!1,tracks:!1,recoil:0,repair:!1,blocked:0},s}function yo(n){return Math.atan2(Math.sin(n),Math.cos(n))}function Eo(n,e,t){return n+Math.max(-t,Math.min(t,e-n))}function Fd(n,e){const t=n.vehicle,i=n.men[0];return!t||i.hp<=0||G(i,e)<.75?!1:(i.route=[],n.goal=ie(i.x,i.z),n.target=-1,t.aim=void 0,t.reverse=t.repair=!1,t.facing=Math.atan2(e.x-i.x,e.z-i.z),!0)}function Od(n,e,t,i){const r=n.vehicle,s=n.men[0],o=Xt(n.team,r.kind);for(r.recoil=Math.max(0,r.recoil-i*1.6),s.hit=Math.max(0,s.hit-i),s.cool-=i,r.repair&&s.hit<=0&&Math.abs(r.speed)<.05&&(s.hp=Math.min(100,s.hp+i*4),s.hp>=100&&(r.tracks=r.engine=r.gun=r.repair=!1));s.route.length&&G(s,s.route[0])<.19;)s.route.shift();let a=s.route[0],l=0;if(!a&&r.facing!=null&&!r.repair&&Math.abs(r.speed)<.05&&(s.angle=Eo(s.angle,s.angle+yo(r.facing-s.angle),o.turn*i*(r.tracks?.42:1))),r.facing!=null&&Math.abs(yo(r.facing-s.angle))<1e-6&&(r.facing=void 0),a){const p=Math.atan2(a.x-s.x,a.z-s.z)+(r.reverse?Math.PI:0),m=yo(p-s.angle);s.angle=Eo(s.angle,s.angle+m,o.turn*i*(r.tracks?.42:1));const _=o.speed*(r.engine?.43:1)*(r.tracks?.52:1)*(r.reverse?.53:1);Math.abs(m)<.35&&(l=Math.min(_,Math.sqrt(8*Gd(s)))*(r.reverse?-1:1))}r.speed=Eo(r.speed,l,i*(Math.abs(l)>Math.abs(r.speed)?2.2:6));const c=r.speed*i,h=ie(s.x+Math.sin(s.angle)*c,s.z+Math.cos(s.angle)*c),f=Ii(r.kind),u=t.find(p=>p!==n&&p.vehicle&&G(p.men[0],h)<f+Ii(p.vehicle.kind)+.12&&G(p.men[0],h)<G(p.men[0],s));if(s.walk=0,!Wt(h,e,f-.12)||u){if(r.speed=0,++r.blocked>=6){const p=u?[...e,{...ie(u.men[0].x,u.men[0].z),w:3.5,d:3.5,kind:"hull",hp:1}]:e;s.route=Gr(s,n.goal,p,f),r.blocked=0}return}r.blocked=0,Object.assign(s,h),s.walk=Math.abs(r.speed),s.phase+=c}function Qh(n,e){const t=Math.cos(Math.atan2(e.x-n.x,e.z-n.z)-n.angle);return t>.64?0:t<-.64?2:1}function ef(n,e,t,i,r){const s=n.men[0],o=n.vehicle,a=Xt(n.team,o.kind).armor[Qh(s,e)];if(t*(No.min+r()*No.width)<a)return!1;s.hp=Math.max(0,s.hp-i),s.hit=.45,o.repair=!1;let l=r();return l<.14?o.engine=!0:l<.28?o.tracks=!0:l<.42&&(o.gun=!0),s.hp||(o.speed=0,s.route=[]),!0}const tf=n=>Math.max(.1,n/55);function zd(n,e,t=!1){const i=e.walk*(t?-1:1),r=Math.sin(e.angle)*i,s=Math.cos(e.angle)*i;let o=e;for(let a=0;a<3;a++){const l=tf(G(n,o));o=ie(e.x+r*l,e.z+s*l)}return o}function Bd(n,e,t){const i=e.vehicle,r=e.men[0],s=Xt(e.team,i.kind);if(i.repair)return;let o,a,l=1/0,c;for(const p of n.side(1-e.team))for(const m of ee(p)){if(i.kind==="carrier"&&p.vehicle)continue;const _=G(r,m),g=_-(p.vehicle?18:0)-(p.id===e.target?40:0);_<s.range&&g<l&&Tt(r,m,n.blocks)&&(l=g,c=m,o=m,a=p)}if(i.aim?c=i.aim:o&&i.kind!=="carrier"&&o.walk>.1&&(c=zd(r,o,(a?.vehicle?.speed??0)<0)),!c)return;const h=yo(Math.atan2(c.x-r.x,c.z-r.z)-i.turret);if(i.turret=Eo(i.turret,i.turret+h,s.slew*t*(i.gun?.36:1)),Math.abs(h)>.07||r.cool>0)return;if(i.kind==="carrier"&&a&&o){const p=Ls(o,r,n.blocks),m=n.random()<(r.walk>.2?.24:.51)*(1-p)*Gh(o);o.alert=3.5,a.stress=Math.min(1,a.stress+.14*(1-p)),m&&(o.hp-=s.damage,o.hit=.16),n.shots.push({from:ie(r.x,r.z),to:ie(o.x,o.z),muzzle:1.98,chest:So(o)-.1,age:0,hit:m}),r.cool=s.delay*(i.gun?1.7:1);return}const f=(.012+r.walk*.012)*G(r,c);let u=ie(c.x+f*(n.random()*2-1),c.z+f*(n.random()*2-1));if(!(!i.aim&&Nd(n,e,u))){if(i.aim){if(r.walk>.1)return;u=i.aim,i.aim=void 0}u=gc(r,u,n.blocks),i.recoil=.37,r.cool=s.delay*(i.gun?1.7:1),n.shells.push({from:ie(r.x,r.z),to:u,age:0,kind:i.kind,duration:tf(G(r,u)),team:e.team}),n.shots.push({from:ie(r.x,r.z),to:u,hit:!1,age:0,kind:"cannon"})}}function kd(n,e){const{from:t,to:i,team:r}=e,s=e.kind==="barrage",o=Bh[e.kind??"armor"],a=Xt(r,e.kind==="barrage"?void 0:e.kind);let l=!1;for(let h of n.squads)for(let f of ee(h)){const u=G(f,i);h.vehicle?s&&u<Vn.armorRadius?(f.hp=Math.max(0,f.hp-Math.round(Vn.armorDamage*(1-u/Vn.armorRadius))),f.hit=.45,h.vehicle.repair=!1,u<Vn.trackRadius&&(h.vehicle.tracks=!0),f.hp||(f.route=[],h.vehicle.speed=0)):!s&&u<Ii(h.vehicle.kind)+.04&&(l=!ef(h,t,a.penetration,a.damage,n.random)):u<o.splash&&Tt(i,f,n.blocks)&&(f.hp-=(1-u/o.splash)*o.damage,f.hit=.18,h.stress=Math.min(1,h.stress+.17))}const c=n.revision;fd(n,i,o.blast),n.shots.push({breakage:n.revision!==c,from:i,to:t,kind:l?"bounce":"impact",age:0,hit:!l})}function Hd(n,e){const t=e.vehicle,i=e.men[0],r=e.team?-1:1,s=n.side(1-e.team).filter(l=>n.seen(l,e.team)),o=n.level>0&&i.hp<35&&n.side(e.team).length>1,a=o?ie(0,r*18):ie(0,r*(n.side(e.team).length===1||n.time>42?1:7));if(o&&G(i,a)<3){t.repair=!0,i.route=[];return}G(e.goal,a)>1.2&&(Vt(e,a,n.blocks),t.reverse=o),e.target=s.find(l=>l.vehicle)?.id??-1}function Gd(n){const[e,t]=n.route;let i=G(n,e);if(!t)return i;const r=t.x-e.x,s=t.z-e.z;for(let o=1;o<n.route.length;o++){const a=n.route[o-1],l=n.route[o];if(l.x-a.x!==r||l.z-a.z!==s)break;i+=G(a,l)}return i}function fl(n){return Array.from({length:3},(e,t)=>Array.isArray(n?.[t])?[...n[t]]:[])}function nf(n,e){const t=new Set;for(const i of e){if(!Number.isSafeInteger(i))continue;const r=n.squads[i];if(!r||r.team!==n.player||!r.men.some(o=>o.hp>0))continue;const s=n.squads[r.carrier??i];s?.team===n.player&&ee(s).length&&t.add(s.id)}return[...t]}function Vd(n){if(n.winner<0||!n.supply)return"";const e=n.supply.teams[1-n.player].opening,t=e==="flank"?I("Обход через брод","Ford flank"):e==="screen"?I("Прикрытие у стены","Wall cover"):I("Бросок к мосту","Bridge push"),i=(s,o)=>"<tr><th>"+s+"</th>"+o.map(a=>"<td>"+a+"</td>").join("")+"</tr>",r=n.supply.teams.map((s,o)=>s.replaced+n.squads.filter(a=>a.team===o&&!a.vehicle).reduce((a,l)=>a+l.men.filter(c=>c.hp<=0).length,0));return'<section id="debrief"><table><thead><tr><th>'+I("Итоги боя","Battle report")+"</th><td>"+I("США","USA")+"</td><td>"+I("ГЕР","GER")+"</td></tr></thead><tbody>"+i(I("Очки","Points"),n.score.map(Math.ceil))+i(I("Захваты","Captures"),n.supply.teams.map(s=>s.captured))+i(I("Потери пехоты","Infantry lost"),r)+i(I("Потери техники","Vehicles lost"),[0,1].map(s=>n.squads.filter(o=>o.team===s&&o.vehicle&&o.men[0].hp<=0).length))+"</tbody></table>"+(e?"<small>"+I("Первый приказ ИИ · ","AI opening · ")+t+"</small>":"")+"</section>"}function Wd(n,e,t,i){return Math.min(Math.min(i,1.6)*[.58,.85,1,1.25][n],Math.sqrt([38e4,85e4,16e5,26e5][n]/(e*t)))}class Xd{level=1;samples=[];elapsed=0;headroom=0;reset(){this.samples.length=0,this.elapsed=this.headroom=0}sample(e){if(e<=0||e>500||(this.samples.push(e),this.elapsed+=e,this.elapsed<2200||this.samples.length<12))return!1;const t=this.samples.sort((s,o)=>s-o),i=t[Math.ceil(t.length*.9)-1],r=this.elapsed/t.length;return this.elapsed=this.samples.length=0,this.headroom=r<18&&i<22?this.headroom+1:0,this.level>0&&(r>36||i>54)?(this.level--,this.reset(),!0):this.level<3&&this.headroom>=4?(this.level++,this.reset(),!0):!1}}const cu=new WeakMap;function ci(n,e){cu.get(n)!==e&&(cu.set(n,e),n.innerHTML=e)}const bc="180",qd=0,uu=1,Yd=2,$d=0,ia=1,jd=2,si=3,Fi=0,cn=1,Wn=2,Li=0,Br=1,hu=2,fu=3,du=4,Kd=5,ji=100,Zd=101,Jd=102,Qd=103,ep=104,tp=200,np=201,ip=202,rp=203,dl=204,pl=205,sp=206,op=207,ap=208,lp=209,cp=210,up=211,hp=212,fp=213,dp=214,ml=0,gl=1,_l=2,Xr=3,vl=4,xl=5,Ml=6,Sl=7,Tc=0,pp=1,mp=2,Ui=0,gp=1,_p=2,vp=3,xp=4,Mp=5,Sp=6,yp=7,rf=300,qr=301,Yr=302,yl=303,El=304,ra=306,bl=1e3,sr=1001,Tl=1002,vn=1003,Ep=1004,Js=1005,Fn=1006,va=1007,or=1008,Kn=1009,sf=1010,of=1011,Us=1012,wc=1013,ur=1014,qn=1015,Ws=1016,Ac=1017,Rc=1018,Ns=1020,af=35902,lf=35899,cf=1021,uf=1022,On=1023,Fs=1026,Os=1027,sa=1028,Cc=1029,hf=1030,Pc=1031,Ic=1033,bo=33776,To=33777,wo=33778,Ao=33779,wl=35840,Al=35841,Rl=35842,Cl=35843,Pl=36196,Il=37492,Dl=37496,Ll=37808,Ul=37809,Nl=37810,Fl=37811,Ol=37812,zl=37813,Bl=37814,kl=37815,Hl=37816,Gl=37817,Vl=37818,Wl=37819,Xl=37820,ql=37821,Yl=36492,$l=36494,jl=36495,Kl=36283,Zl=36284,Jl=36285,Ql=36286,bp=3200,Tp=3201,Dc=0,wp=1,Ri="",an="srgb",$r="srgb-linear",Bo="linear",dt="srgb",dr=7680,pu=519,Ap=512,Rp=513,Cp=514,ff=515,Pp=516,Ip=517,Dp=518,Lp=519,mu=35044,Up=35048,gu="300 es",Yn=2e3,ko=2001;class es{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const jt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let _u=1234567;const Rs=Math.PI/180,zs=180/Math.PI;function ts(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(jt[n&255]+jt[n>>8&255]+jt[n>>16&255]+jt[n>>24&255]+"-"+jt[e&255]+jt[e>>8&255]+"-"+jt[e>>16&15|64]+jt[e>>24&255]+"-"+jt[t&63|128]+jt[t>>8&255]+"-"+jt[t>>16&255]+jt[t>>24&255]+jt[i&255]+jt[i>>8&255]+jt[i>>16&255]+jt[i>>24&255]).toLowerCase()}function Ze(n,e,t){return Math.max(e,Math.min(t,n))}function Lc(n,e){return(n%e+e)%e}function Np(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function Fp(n,e,t){return n!==e?(t-n)/(e-n):0}function Cs(n,e,t){return(1-t)*n+t*e}function Op(n,e,t,i){return Cs(n,e,1-Math.exp(-t*i))}function zp(n,e=1){return e-Math.abs(Lc(n,e*2)-e)}function Bp(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function kp(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Hp(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Gp(n,e){return n+Math.random()*(e-n)}function Vp(n){return n*(.5-Math.random())}function Wp(n){n!==void 0&&(_u=n);let e=_u+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Xp(n){return n*Rs}function qp(n){return n*zs}function Yp(n){return(n&n-1)===0&&n!==0}function $p(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function jp(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Kp(n,e,t,i,r){const s=Math.cos,o=Math.sin,a=s(t/2),l=o(t/2),c=s((e+i)/2),h=o((e+i)/2),f=s((e-i)/2),u=o((e-i)/2),p=s((i-e)/2),m=o((i-e)/2);switch(r){case"XYX":n.set(a*h,l*f,l*u,a*c);break;case"YZY":n.set(l*u,a*h,l*f,a*c);break;case"ZXZ":n.set(l*f,l*u,a*h,a*c);break;case"XZX":n.set(a*h,l*m,l*p,a*c);break;case"YXY":n.set(l*p,a*h,l*m,a*c);break;case"ZYZ":n.set(l*m,l*p,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Cr(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Qt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const Zp={DEG2RAD:Rs,RAD2DEG:zs,generateUUID:ts,clamp:Ze,euclideanModulo:Lc,mapLinear:Np,inverseLerp:Fp,lerp:Cs,damp:Op,pingpong:zp,smoothstep:Bp,smootherstep:kp,randInt:Hp,randFloat:Gp,randFloatSpread:Vp,seededRandom:Wp,degToRad:Xp,radToDeg:qp,isPowerOfTwo:Yp,ceilPowerOfTwo:$p,floorPowerOfTwo:jp,setQuaternionFromProperEuler:Kp,normalize:Qt,denormalize:Cr};class je{constructor(e=0,t=0){je.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ze(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Ze(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Xs{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let l=i[r+0],c=i[r+1],h=i[r+2],f=i[r+3];const u=s[o+0],p=s[o+1],m=s[o+2],_=s[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f;return}if(a===1){e[t+0]=u,e[t+1]=p,e[t+2]=m,e[t+3]=_;return}if(f!==_||l!==u||c!==p||h!==m){let g=1-a;const d=l*u+c*p+h*m+f*_,x=d>=0?1:-1,E=1-d*d;if(E>Number.EPSILON){const w=Math.sqrt(E),A=Math.atan2(w,d*x);g=Math.sin(g*A)/w,a=Math.sin(a*A)/w}const v=a*x;if(l=l*g+u*v,c=c*g+p*v,h=h*g+m*v,f=f*g+_*v,g===1-a){const w=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=w,c*=w,h*=w,f*=w}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,r,s,o){const a=i[r],l=i[r+1],c=i[r+2],h=i[r+3],f=s[o],u=s[o+1],p=s[o+2],m=s[o+3];return e[t]=a*m+h*f+l*p-c*u,e[t+1]=l*m+h*u+c*f-a*p,e[t+2]=c*m+h*p+a*u-l*f,e[t+3]=h*m-a*f-l*u-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(r/2),f=a(s/2),u=l(i/2),p=l(r/2),m=l(s/2);switch(o){case"XYZ":this._x=u*h*f+c*p*m,this._y=c*p*f-u*h*m,this._z=c*h*m+u*p*f,this._w=c*h*f-u*p*m;break;case"YXZ":this._x=u*h*f+c*p*m,this._y=c*p*f-u*h*m,this._z=c*h*m-u*p*f,this._w=c*h*f+u*p*m;break;case"ZXY":this._x=u*h*f-c*p*m,this._y=c*p*f+u*h*m,this._z=c*h*m+u*p*f,this._w=c*h*f-u*p*m;break;case"ZYX":this._x=u*h*f-c*p*m,this._y=c*p*f+u*h*m,this._z=c*h*m-u*p*f,this._w=c*h*f+u*p*m;break;case"YZX":this._x=u*h*f+c*p*m,this._y=c*p*f+u*h*m,this._z=c*h*m-u*p*f,this._w=c*h*f-u*p*m;break;case"XZY":this._x=u*h*f-c*p*m,this._y=c*p*f-u*h*m,this._z=c*h*m+u*p*f,this._w=c*h*f+u*p*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],f=t[10],u=i+a+f;if(u>0){const p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-l)*p,this._y=(s-c)*p,this._z=(o-r)*p}else if(i>a&&i>f){const p=2*Math.sqrt(1+i-a-f);this._w=(h-l)/p,this._x=.25*p,this._y=(r+o)/p,this._z=(s+c)/p}else if(a>f){const p=2*Math.sqrt(1+a-i-f);this._w=(s-c)/p,this._x=(r+o)/p,this._y=.25*p,this._z=(l+h)/p}else{const p=2*Math.sqrt(1+f-i-a);this._w=(o-r)/p,this._x=(s+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ze(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+o*a+r*c-s*l,this._y=r*h+o*l+s*a-i*c,this._z=s*h+o*c+i*l-r*a,this._w=o*h-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,r=this._y,s=this._z,o=this._w;let a=o*e._w+i*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;const l=1-a*a;if(l<=Number.EPSILON){const p=1-t;return this._w=p*o+t*this._w,this._x=p*i+t*this._x,this._y=p*r+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),f=Math.sin((1-t)*h)/c,u=Math.sin(t*h)/c;return this._w=o*f+this._w*u,this._x=i*f+this._x*u,this._y=r*f+this._y*u,this._z=s*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class F{constructor(e=0,t=0,i=0){F.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(vu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(vu.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*i),h=2*(a*t-s*r),f=2*(s*i-o*t);return this.x=t+l*c+o*f-a*h,this.y=i+l*h+a*c-s*f,this.z=r+l*f+s*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ze(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return xa.copy(this).projectOnVector(e),this.sub(xa)}reflect(e){return this.sub(xa.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Ze(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const xa=new F,vu=new Xs;class Xe{constructor(e,t,i,r,s,o,a,l,c){Xe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c)}set(e,t,i,r,s,o,a,l,c){const h=this.elements;return h[0]=e,h[1]=r,h[2]=a,h[3]=t,h[4]=s,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],f=i[7],u=i[2],p=i[5],m=i[8],_=r[0],g=r[3],d=r[6],x=r[1],E=r[4],v=r[7],w=r[2],A=r[5],T=r[8];return s[0]=o*_+a*x+l*w,s[3]=o*g+a*E+l*A,s[6]=o*d+a*v+l*T,s[1]=c*_+h*x+f*w,s[4]=c*g+h*E+f*A,s[7]=c*d+h*v+f*T,s[2]=u*_+p*x+m*w,s[5]=u*g+p*E+m*A,s[8]=u*d+p*v+m*T,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-i*s*h+i*a*l+r*s*c-r*o*l}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],f=h*o-a*c,u=a*l-h*s,p=c*s-o*l,m=t*f+i*u+r*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/m;return e[0]=f*_,e[1]=(r*c-h*i)*_,e[2]=(a*i-r*o)*_,e[3]=u*_,e[4]=(h*t-r*l)*_,e[5]=(r*s-a*t)*_,e[6]=p*_,e[7]=(i*l-c*t)*_,e[8]=(o*t-i*s)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Ma.makeScale(e,t)),this}rotate(e){return this.premultiply(Ma.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ma.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Ma=new Xe;function df(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Ho(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Jp(){const n=Ho("canvas");return n.style.display="block",n}const xu={};function Bs(n){n in xu||(xu[n]=!0,console.warn(n))}function Qp(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}const Mu=new Xe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Su=new Xe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function em(){const n={enabled:!0,workingColorSpace:$r,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===dt&&(r.r=pi(r.r),r.g=pi(r.g),r.b=pi(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===dt&&(r.r=kr(r.r),r.g=kr(r.g),r.b=kr(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Ri?Bo:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Bs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Bs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[$r]:{primaries:e,whitePoint:i,transfer:Bo,toXYZ:Mu,fromXYZ:Su,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:an},outputColorSpaceConfig:{drawingBufferColorSpace:an}},[an]:{primaries:e,whitePoint:i,transfer:dt,toXYZ:Mu,fromXYZ:Su,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:an}}}),n}const it=em();function pi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function kr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let pr;class tm{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{pr===void 0&&(pr=Ho("canvas")),pr.width=e.width,pr.height=e.height;const r=pr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=pr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Ho("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=pi(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(pi(t[i]/255)*255):t[i]=pi(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let nm=0;class Uc{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:nm++}),this.uuid=ts(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Sa(r[o].image)):s.push(Sa(r[o]))}else s=Sa(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function Sa(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?tm.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let im=0;const ya=new F;class Zt extends es{constructor(e=Zt.DEFAULT_IMAGE,t=Zt.DEFAULT_MAPPING,i=sr,r=sr,s=Fn,o=or,a=On,l=Kn,c=Zt.DEFAULT_ANISOTROPY,h=Ri){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:im++}),this.uuid=ts(),this.name="",this.source=new Uc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new je(0,0),this.repeat=new je(1,1),this.center=new je(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ya).x}get height(){return this.source.getSize(ya).y}get depth(){return this.source.getSize(ya).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==rf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case bl:e.x=e.x-Math.floor(e.x);break;case sr:e.x=e.x<0?0:1;break;case Tl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case bl:e.y=e.y-Math.floor(e.y);break;case sr:e.y=e.y<0?0:1;break;case Tl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Zt.DEFAULT_IMAGE=null;Zt.DEFAULT_MAPPING=rf;Zt.DEFAULT_ANISOTROPY=1;class Rt{constructor(e=0,t=0,i=0,r=1){Rt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const l=e.elements,c=l[0],h=l[4],f=l[8],u=l[1],p=l[5],m=l[9],_=l[2],g=l[6],d=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-_)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+_)<.1&&Math.abs(m+g)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const E=(c+1)/2,v=(p+1)/2,w=(d+1)/2,A=(h+u)/4,T=(f+_)/4,R=(m+g)/4;return E>v&&E>w?E<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(E),r=A/i,s=T/i):v>w?v<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(v),i=A/r,s=R/r):w<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(w),i=T/s,r=R/s),this.set(i,r,s,t),this}let x=Math.sqrt((g-m)*(g-m)+(f-_)*(f-_)+(u-h)*(u-h));return Math.abs(x)<.001&&(x=1),this.x=(g-m)/x,this.y=(f-_)/x,this.z=(u-h)/x,this.w=Math.acos((c+p+d-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this.w=Ze(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this.w=Ze(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ze(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class rm extends es{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Fn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Rt(0,0,e,t),this.scissorTest=!1,this.viewport=new Rt(0,0,e,t);const r={width:e,height:t,depth:i.depth},s=new Zt(r);this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){const t={minFilter:Fn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new Uc(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class mi extends rm{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class pf extends Zt{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=vn,this.minFilter=vn,this.wrapR=sr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class sm extends Zt{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=vn,this.minFilter=vn,this.wrapR=sr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class wn{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Pn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Pn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Pn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Pn):Pn.fromBufferAttribute(s,o),Pn.applyMatrix4(e.matrixWorld),this.expandByPoint(Pn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Qs.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Qs.copy(i.boundingBox)),Qs.applyMatrix4(e.matrixWorld),this.union(Qs)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Pn),Pn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ls),eo.subVectors(this.max,ls),mr.subVectors(e.a,ls),gr.subVectors(e.b,ls),_r.subVectors(e.c,ls),_i.subVectors(gr,mr),vi.subVectors(_r,gr),ki.subVectors(mr,_r);let t=[0,-_i.z,_i.y,0,-vi.z,vi.y,0,-ki.z,ki.y,_i.z,0,-_i.x,vi.z,0,-vi.x,ki.z,0,-ki.x,-_i.y,_i.x,0,-vi.y,vi.x,0,-ki.y,ki.x,0];return!Ea(t,mr,gr,_r,eo)||(t=[1,0,0,0,1,0,0,0,1],!Ea(t,mr,gr,_r,eo))?!1:(to.crossVectors(_i,vi),t=[to.x,to.y,to.z],Ea(t,mr,gr,_r,eo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Pn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Pn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ei[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ei[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ei[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ei[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ei[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ei[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ei[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ei[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ei),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const ei=[new F,new F,new F,new F,new F,new F,new F,new F],Pn=new F,Qs=new wn,mr=new F,gr=new F,_r=new F,_i=new F,vi=new F,ki=new F,ls=new F,eo=new F,to=new F,Hi=new F;function Ea(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){Hi.fromArray(n,s);const a=r.x*Math.abs(Hi.x)+r.y*Math.abs(Hi.y)+r.z*Math.abs(Hi.z),l=e.dot(Hi),c=t.dot(Hi),h=i.dot(Hi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const om=new wn,cs=new F,ba=new F;class hr{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):om.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;cs.subVectors(e,this.center);const t=cs.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(cs,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ba.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(cs.copy(e.center).add(ba)),this.expandByPoint(cs.copy(e.center).sub(ba))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const ti=new F,Ta=new F,no=new F,xi=new F,wa=new F,io=new F,Aa=new F;class Nc{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ti)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=ti.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ti.copy(this.origin).addScaledVector(this.direction,t),ti.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Ta.copy(e).add(t).multiplyScalar(.5),no.copy(t).sub(e).normalize(),xi.copy(this.origin).sub(Ta);const s=e.distanceTo(t)*.5,o=-this.direction.dot(no),a=xi.dot(this.direction),l=-xi.dot(no),c=xi.lengthSq(),h=Math.abs(1-o*o);let f,u,p,m;if(h>0)if(f=o*l-a,u=o*a-l,m=s*h,f>=0)if(u>=-m)if(u<=m){const _=1/h;f*=_,u*=_,p=f*(f+o*u+2*a)+u*(o*f+u+2*l)+c}else u=s,f=Math.max(0,-(o*u+a)),p=-f*f+u*(u+2*l)+c;else u=-s,f=Math.max(0,-(o*u+a)),p=-f*f+u*(u+2*l)+c;else u<=-m?(f=Math.max(0,-(-o*s+a)),u=f>0?-s:Math.min(Math.max(-s,-l),s),p=-f*f+u*(u+2*l)+c):u<=m?(f=0,u=Math.min(Math.max(-s,-l),s),p=u*(u+2*l)+c):(f=Math.max(0,-(o*s+a)),u=f>0?s:Math.min(Math.max(-s,-l),s),p=-f*f+u*(u+2*l)+c);else u=o>0?-s:s,f=Math.max(0,-(o*u+a)),p=-f*f+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(Ta).addScaledVector(no,u),p}intersectSphere(e,t){ti.subVectors(e.center,this.origin);const i=ti.dot(this.direction),r=ti.dot(ti)-i*i,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,r=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,r=(e.min.x-u.x)*c),h>=0?(s=(e.min.y-u.y)*h,o=(e.max.y-u.y)*h):(s=(e.max.y-u.y)*h,o=(e.min.y-u.y)*h),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),f>=0?(a=(e.min.z-u.z)*f,l=(e.max.z-u.z)*f):(a=(e.max.z-u.z)*f,l=(e.min.z-u.z)*f),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,ti)!==null}intersectTriangle(e,t,i,r,s){wa.subVectors(t,e),io.subVectors(i,e),Aa.crossVectors(wa,io);let o=this.direction.dot(Aa),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;xi.subVectors(this.origin,e);const l=a*this.direction.dot(io.crossVectors(xi,io));if(l<0)return null;const c=a*this.direction.dot(wa.cross(xi));if(c<0||l+c>o)return null;const h=-a*xi.dot(Aa);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ht{constructor(e,t,i,r,s,o,a,l,c,h,f,u,p,m,_,g){ht.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c,h,f,u,p,m,_,g)}set(e,t,i,r,s,o,a,l,c,h,f,u,p,m,_,g){const d=this.elements;return d[0]=e,d[4]=t,d[8]=i,d[12]=r,d[1]=s,d[5]=o,d[9]=a,d[13]=l,d[2]=c,d[6]=h,d[10]=f,d[14]=u,d[3]=p,d[7]=m,d[11]=_,d[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ht().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,r=1/vr.setFromMatrixColumn(e,0).length(),s=1/vr.setFromMatrixColumn(e,1).length(),o=1/vr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){const u=o*h,p=o*f,m=a*h,_=a*f;t[0]=l*h,t[4]=-l*f,t[8]=c,t[1]=p+m*c,t[5]=u-_*c,t[9]=-a*l,t[2]=_-u*c,t[6]=m+p*c,t[10]=o*l}else if(e.order==="YXZ"){const u=l*h,p=l*f,m=c*h,_=c*f;t[0]=u+_*a,t[4]=m*a-p,t[8]=o*c,t[1]=o*f,t[5]=o*h,t[9]=-a,t[2]=p*a-m,t[6]=_+u*a,t[10]=o*l}else if(e.order==="ZXY"){const u=l*h,p=l*f,m=c*h,_=c*f;t[0]=u-_*a,t[4]=-o*f,t[8]=m+p*a,t[1]=p+m*a,t[5]=o*h,t[9]=_-u*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const u=o*h,p=o*f,m=a*h,_=a*f;t[0]=l*h,t[4]=m*c-p,t[8]=u*c+_,t[1]=l*f,t[5]=_*c+u,t[9]=p*c-m,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const u=o*l,p=o*c,m=a*l,_=a*c;t[0]=l*h,t[4]=_-u*f,t[8]=m*f+p,t[1]=f,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=p*f+m,t[10]=u-_*f}else if(e.order==="XZY"){const u=o*l,p=o*c,m=a*l,_=a*c;t[0]=l*h,t[4]=-f,t[8]=c*h,t[1]=u*f+_,t[5]=o*h,t[9]=p*f-m,t[2]=m*f-p,t[6]=a*h,t[10]=_*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(am,e,lm)}lookAt(e,t,i){const r=this.elements;return fn.subVectors(e,t),fn.lengthSq()===0&&(fn.z=1),fn.normalize(),Mi.crossVectors(i,fn),Mi.lengthSq()===0&&(Math.abs(i.z)===1?fn.x+=1e-4:fn.z+=1e-4,fn.normalize(),Mi.crossVectors(i,fn)),Mi.normalize(),ro.crossVectors(fn,Mi),r[0]=Mi.x,r[4]=ro.x,r[8]=fn.x,r[1]=Mi.y,r[5]=ro.y,r[9]=fn.y,r[2]=Mi.z,r[6]=ro.z,r[10]=fn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],f=i[5],u=i[9],p=i[13],m=i[2],_=i[6],g=i[10],d=i[14],x=i[3],E=i[7],v=i[11],w=i[15],A=r[0],T=r[4],R=r[8],M=r[12],S=r[1],P=r[5],L=r[9],k=r[13],V=r[2],X=r[6],$=r[10],J=r[14],W=r[3],le=r[7],he=r[11],ye=r[15];return s[0]=o*A+a*S+l*V+c*W,s[4]=o*T+a*P+l*X+c*le,s[8]=o*R+a*L+l*$+c*he,s[12]=o*M+a*k+l*J+c*ye,s[1]=h*A+f*S+u*V+p*W,s[5]=h*T+f*P+u*X+p*le,s[9]=h*R+f*L+u*$+p*he,s[13]=h*M+f*k+u*J+p*ye,s[2]=m*A+_*S+g*V+d*W,s[6]=m*T+_*P+g*X+d*le,s[10]=m*R+_*L+g*$+d*he,s[14]=m*M+_*k+g*J+d*ye,s[3]=x*A+E*S+v*V+w*W,s[7]=x*T+E*P+v*X+w*le,s[11]=x*R+E*L+v*$+w*he,s[15]=x*M+E*k+v*J+w*ye,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],f=e[6],u=e[10],p=e[14],m=e[3],_=e[7],g=e[11],d=e[15];return m*(+s*l*f-r*c*f-s*a*u+i*c*u+r*a*p-i*l*p)+_*(+t*l*p-t*c*u+s*o*u-r*o*p+r*c*h-s*l*h)+g*(+t*c*f-t*a*p-s*o*f+i*o*p+s*a*h-i*c*h)+d*(-r*a*h-t*l*f+t*a*u+r*o*f-i*o*u+i*l*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],f=e[9],u=e[10],p=e[11],m=e[12],_=e[13],g=e[14],d=e[15],x=f*g*c-_*u*c+_*l*p-a*g*p-f*l*d+a*u*d,E=m*u*c-h*g*c-m*l*p+o*g*p+h*l*d-o*u*d,v=h*_*c-m*f*c+m*a*p-o*_*p-h*a*d+o*f*d,w=m*f*l-h*_*l-m*a*u+o*_*u+h*a*g-o*f*g,A=t*x+i*E+r*v+s*w;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/A;return e[0]=x*T,e[1]=(_*u*s-f*g*s-_*r*p+i*g*p+f*r*d-i*u*d)*T,e[2]=(a*g*s-_*l*s+_*r*c-i*g*c-a*r*d+i*l*d)*T,e[3]=(f*l*s-a*u*s-f*r*c+i*u*c+a*r*p-i*l*p)*T,e[4]=E*T,e[5]=(h*g*s-m*u*s+m*r*p-t*g*p-h*r*d+t*u*d)*T,e[6]=(m*l*s-o*g*s-m*r*c+t*g*c+o*r*d-t*l*d)*T,e[7]=(o*u*s-h*l*s+h*r*c-t*u*c-o*r*p+t*l*p)*T,e[8]=v*T,e[9]=(m*f*s-h*_*s-m*i*p+t*_*p+h*i*d-t*f*d)*T,e[10]=(o*_*s-m*a*s+m*i*c-t*_*c-o*i*d+t*a*d)*T,e[11]=(h*a*s-o*f*s-h*i*c+t*f*c+o*i*p-t*a*p)*T,e[12]=w*T,e[13]=(h*_*r-m*f*r+m*i*u-t*_*u-h*i*g+t*f*g)*T,e[14]=(m*a*r-o*_*r-m*i*l+t*_*l+o*i*g-t*a*g)*T,e[15]=(o*f*r-h*a*r+h*i*l-t*f*l-o*i*u+t*a*u)*T,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,l=e.z,c=s*o,h=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,h*a+i,h*l-r*o,0,c*l-r*a,h*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,h=o+o,f=a+a,u=s*c,p=s*h,m=s*f,_=o*h,g=o*f,d=a*f,x=l*c,E=l*h,v=l*f,w=i.x,A=i.y,T=i.z;return r[0]=(1-(_+d))*w,r[1]=(p+v)*w,r[2]=(m-E)*w,r[3]=0,r[4]=(p-v)*A,r[5]=(1-(u+d))*A,r[6]=(g+x)*A,r[7]=0,r[8]=(m+E)*T,r[9]=(g-x)*T,r[10]=(1-(u+_))*T,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;let s=vr.set(r[0],r[1],r[2]).length();const o=vr.set(r[4],r[5],r[6]).length(),a=vr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],In.copy(this);const c=1/s,h=1/o,f=1/a;return In.elements[0]*=c,In.elements[1]*=c,In.elements[2]*=c,In.elements[4]*=h,In.elements[5]*=h,In.elements[6]*=h,In.elements[8]*=f,In.elements[9]*=f,In.elements[10]*=f,t.setFromRotationMatrix(In),i.x=s,i.y=o,i.z=a,this}makePerspective(e,t,i,r,s,o,a=Yn,l=!1){const c=this.elements,h=2*s/(t-e),f=2*s/(i-r),u=(t+e)/(t-e),p=(i+r)/(i-r);let m,_;if(l)m=s/(o-s),_=o*s/(o-s);else if(a===Yn)m=-(o+s)/(o-s),_=-2*o*s/(o-s);else if(a===ko)m=-o/(o-s),_=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=Yn,l=!1){const c=this.elements,h=2/(t-e),f=2/(i-r),u=-(t+e)/(t-e),p=-(i+r)/(i-r);let m,_;if(l)m=1/(o-s),_=o/(o-s);else if(a===Yn)m=-2/(o-s),_=-(o+s)/(o-s);else if(a===ko)m=-1/(o-s),_=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const vr=new F,In=new ht,am=new F(0,0,0),lm=new F(1,1,1),Mi=new F,ro=new F,fn=new F,yu=new ht,Eu=new Xs;class An{constructor(e=0,t=0,i=0,r=An.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],h=r[9],f=r[2],u=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(Ze(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ze(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ze(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Ze(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ze(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Ze(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return yu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(yu,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Eu.setFromEuler(this),this.setFromQuaternion(Eu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}An.DEFAULT_ORDER="XYZ";class Fc{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let cm=0;const bu=new F,xr=new Xs,ni=new ht,so=new F,us=new F,um=new F,hm=new Xs,Tu=new F(1,0,0),wu=new F(0,1,0),Au=new F(0,0,1),Ru={type:"added"},fm={type:"removed"},Mr={type:"childadded",child:null},Ra={type:"childremoved",child:null};class It extends es{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:cm++}),this.uuid=ts(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=It.DEFAULT_UP.clone();const e=new F,t=new An,i=new Xs,r=new F(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new ht},normalMatrix:{value:new Xe}}),this.matrix=new ht,this.matrixWorld=new ht,this.matrixAutoUpdate=It.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=It.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Fc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return xr.setFromAxisAngle(e,t),this.quaternion.multiply(xr),this}rotateOnWorldAxis(e,t){return xr.setFromAxisAngle(e,t),this.quaternion.premultiply(xr),this}rotateX(e){return this.rotateOnAxis(Tu,e)}rotateY(e){return this.rotateOnAxis(wu,e)}rotateZ(e){return this.rotateOnAxis(Au,e)}translateOnAxis(e,t){return bu.copy(e).applyQuaternion(this.quaternion),this.position.add(bu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Tu,e)}translateY(e){return this.translateOnAxis(wu,e)}translateZ(e){return this.translateOnAxis(Au,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ni.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?so.copy(e):so.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),us.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ni.lookAt(us,so,this.up):ni.lookAt(so,us,this.up),this.quaternion.setFromRotationMatrix(ni),r&&(ni.extractRotation(r.matrixWorld),xr.setFromRotationMatrix(ni),this.quaternion.premultiply(xr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ru),Mr.child=e,this.dispatchEvent(Mr),Mr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(fm),Ra.child=e,this.dispatchEvent(Ra),Ra.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ni.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ni.multiply(e.parent.matrixWorld)),e.applyMatrix4(ni),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ru),Mr.child=e,this.dispatchEvent(Mr),Mr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(us,e,um),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(us,hm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const f=l[c];s(e.shapes,f)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),f=o(e.shapes),u=o(e.skeletons),p=o(e.animations),m=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),u.length>0&&(i.skeletons=u),p.length>0&&(i.animations=p),m.length>0&&(i.nodes=m)}return i.object=r,i;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}}It.DEFAULT_UP=new F(0,1,0);It.DEFAULT_MATRIX_AUTO_UPDATE=!0;It.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Dn=new F,ii=new F,Ca=new F,ri=new F,Sr=new F,yr=new F,Cu=new F,Pa=new F,Ia=new F,Da=new F,La=new Rt,Ua=new Rt,Na=new Rt;class Un{constructor(e=new F,t=new F,i=new F){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Dn.subVectors(e,t),r.cross(Dn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Dn.subVectors(r,t),ii.subVectors(i,t),Ca.subVectors(e,t);const o=Dn.dot(Dn),a=Dn.dot(ii),l=Dn.dot(Ca),c=ii.dot(ii),h=ii.dot(Ca),f=o*c-a*a;if(f===0)return s.set(0,0,0),null;const u=1/f,p=(c*l-a*h)*u,m=(o*h-a*l)*u;return s.set(1-p-m,m,p)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,ri)===null?!1:ri.x>=0&&ri.y>=0&&ri.x+ri.y<=1}static getInterpolation(e,t,i,r,s,o,a,l){return this.getBarycoord(e,t,i,r,ri)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,ri.x),l.addScaledVector(o,ri.y),l.addScaledVector(a,ri.z),l)}static getInterpolatedAttribute(e,t,i,r,s,o){return La.setScalar(0),Ua.setScalar(0),Na.setScalar(0),La.fromBufferAttribute(e,t),Ua.fromBufferAttribute(e,i),Na.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(La,s.x),o.addScaledVector(Ua,s.y),o.addScaledVector(Na,s.z),o}static isFrontFacing(e,t,i,r){return Dn.subVectors(i,t),ii.subVectors(e,t),Dn.cross(ii).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Dn.subVectors(this.c,this.b),ii.subVectors(this.a,this.b),Dn.cross(ii).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Un.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Un.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return Un.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return Un.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Un.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let o,a;Sr.subVectors(r,i),yr.subVectors(s,i),Pa.subVectors(e,i);const l=Sr.dot(Pa),c=yr.dot(Pa);if(l<=0&&c<=0)return t.copy(i);Ia.subVectors(e,r);const h=Sr.dot(Ia),f=yr.dot(Ia);if(h>=0&&f<=h)return t.copy(r);const u=l*f-h*c;if(u<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(i).addScaledVector(Sr,o);Da.subVectors(e,s);const p=Sr.dot(Da),m=yr.dot(Da);if(m>=0&&p<=m)return t.copy(s);const _=p*c-l*m;if(_<=0&&c>=0&&m<=0)return a=c/(c-m),t.copy(i).addScaledVector(yr,a);const g=h*m-p*f;if(g<=0&&f-h>=0&&p-m>=0)return Cu.subVectors(s,r),a=(f-h)/(f-h+(p-m)),t.copy(r).addScaledVector(Cu,a);const d=1/(g+_+u);return o=_*d,a=u*d,t.copy(i).addScaledVector(Sr,o).addScaledVector(yr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const mf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Si={h:0,s:0,l:0},oo={h:0,s:0,l:0};function Fa(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class $e{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=an){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,it.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=it.workingColorSpace){return this.r=e,this.g=t,this.b=i,it.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=it.workingColorSpace){if(e=Lc(e,1),t=Ze(t,0,1),i=Ze(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=Fa(o,s,e+1/3),this.g=Fa(o,s,e),this.b=Fa(o,s,e-1/3)}return it.colorSpaceToWorking(this,r),this}setStyle(e,t=an){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=an){const i=mf[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=pi(e.r),this.g=pi(e.g),this.b=pi(e.b),this}copyLinearToSRGB(e){return this.r=kr(e.r),this.g=kr(e.g),this.b=kr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=an){return it.workingToColorSpace(Kt.copy(this),e),Math.round(Ze(Kt.r*255,0,255))*65536+Math.round(Ze(Kt.g*255,0,255))*256+Math.round(Ze(Kt.b*255,0,255))}getHexString(e=an){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=it.workingColorSpace){it.workingToColorSpace(Kt.copy(this),t);const i=Kt.r,r=Kt.g,s=Kt.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case i:l=(r-s)/f+(r<s?6:0);break;case r:l=(s-i)/f+2;break;case s:l=(i-r)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=it.workingColorSpace){return it.workingToColorSpace(Kt.copy(this),t),e.r=Kt.r,e.g=Kt.g,e.b=Kt.b,e}getStyle(e=an){it.workingToColorSpace(Kt.copy(this),e);const t=Kt.r,i=Kt.g,r=Kt.b;return e!==an?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Si),this.setHSL(Si.h+e,Si.s+t,Si.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Si),e.getHSL(oo);const i=Cs(Si.h,oo.h,t),r=Cs(Si.s,oo.s,t),s=Cs(Si.l,oo.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Kt=new $e;$e.NAMES=mf;let dm=0;class ns extends es{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:dm++}),this.uuid=ts(),this.name="",this.type="Material",this.blending=Br,this.side=Fi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=dl,this.blendDst=pl,this.blendEquation=ji,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $e(0,0,0),this.blendAlpha=0,this.depthFunc=Xr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=pu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=dr,this.stencilZFail=dr,this.stencilZPass=dr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Br&&(i.blending=this.blending),this.side!==Fi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==dl&&(i.blendSrc=this.blendSrc),this.blendDst!==pl&&(i.blendDst=this.blendDst),this.blendEquation!==ji&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Xr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==pu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==dr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==dr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==dr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(t){const s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class nn extends ns{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new $e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.combine=Tc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Dt=new F,ao=new je;let pm=0;class Tn{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:pm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=mu,this.updateRanges=[],this.gpuType=qn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)ao.fromBufferAttribute(this,t),ao.applyMatrix3(e),this.setXY(t,ao.x,ao.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Dt.fromBufferAttribute(this,t),Dt.applyMatrix3(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Dt.fromBufferAttribute(this,t),Dt.applyMatrix4(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Dt.fromBufferAttribute(this,t),Dt.applyNormalMatrix(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Dt.fromBufferAttribute(this,t),Dt.transformDirection(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Cr(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Qt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Cr(t,this.array)),t}setX(e,t){return this.normalized&&(t=Qt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Cr(t,this.array)),t}setY(e,t){return this.normalized&&(t=Qt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Cr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Qt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Cr(t,this.array)),t}setW(e,t){return this.normalized&&(t=Qt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Qt(t,this.array),i=Qt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=Qt(t,this.array),i=Qt(i,this.array),r=Qt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=Qt(t,this.array),i=Qt(i,this.array),r=Qt(r,this.array),s=Qt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==mu&&(e.usage=this.usage),e}}class gf extends Tn{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class _f extends Tn{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class Mt extends Tn{constructor(e,t,i){super(new Float32Array(e),t,i)}}let mm=0;const Sn=new ht,Oa=new It,Er=new F,dn=new wn,hs=new wn,Ht=new F;class rn extends es{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:mm++}),this.uuid=ts(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(df(e)?_f:gf)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Xe().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Sn.makeRotationFromQuaternion(e),this.applyMatrix4(Sn),this}rotateX(e){return Sn.makeRotationX(e),this.applyMatrix4(Sn),this}rotateY(e){return Sn.makeRotationY(e),this.applyMatrix4(Sn),this}rotateZ(e){return Sn.makeRotationZ(e),this.applyMatrix4(Sn),this}translate(e,t,i){return Sn.makeTranslation(e,t,i),this.applyMatrix4(Sn),this}scale(e,t,i){return Sn.makeScale(e,t,i),this.applyMatrix4(Sn),this}lookAt(e){return Oa.lookAt(e),Oa.updateMatrix(),this.applyMatrix4(Oa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Er).negate(),this.translate(Er.x,Er.y,Er.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Mt(i,3))}else{const i=Math.min(e.length,t.count);for(let r=0;r<i;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new wn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];dn.setFromBufferAttribute(s),this.morphTargetsRelative?(Ht.addVectors(this.boundingBox.min,dn.min),this.boundingBox.expandByPoint(Ht),Ht.addVectors(this.boundingBox.max,dn.max),this.boundingBox.expandByPoint(Ht)):(this.boundingBox.expandByPoint(dn.min),this.boundingBox.expandByPoint(dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new hr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){const i=this.boundingSphere.center;if(dn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const a=t[s];hs.setFromBufferAttribute(a),this.morphTargetsRelative?(Ht.addVectors(dn.min,hs.min),dn.expandByPoint(Ht),Ht.addVectors(dn.max,hs.max),dn.expandByPoint(Ht)):(dn.expandByPoint(hs.min),dn.expandByPoint(hs.max))}dn.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)Ht.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Ht));if(t)for(let s=0,o=t.length;s<o;s++){const a=t[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ht.fromBufferAttribute(a,c),l&&(Er.fromBufferAttribute(e,c),Ht.add(Er)),r=Math.max(r,i.distanceToSquared(Ht))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Tn(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let R=0;R<i.count;R++)a[R]=new F,l[R]=new F;const c=new F,h=new F,f=new F,u=new je,p=new je,m=new je,_=new F,g=new F;function d(R,M,S){c.fromBufferAttribute(i,R),h.fromBufferAttribute(i,M),f.fromBufferAttribute(i,S),u.fromBufferAttribute(s,R),p.fromBufferAttribute(s,M),m.fromBufferAttribute(s,S),h.sub(c),f.sub(c),p.sub(u),m.sub(u);const P=1/(p.x*m.y-m.x*p.y);isFinite(P)&&(_.copy(h).multiplyScalar(m.y).addScaledVector(f,-p.y).multiplyScalar(P),g.copy(f).multiplyScalar(p.x).addScaledVector(h,-m.x).multiplyScalar(P),a[R].add(_),a[M].add(_),a[S].add(_),l[R].add(g),l[M].add(g),l[S].add(g))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let R=0,M=x.length;R<M;++R){const S=x[R],P=S.start,L=S.count;for(let k=P,V=P+L;k<V;k+=3)d(e.getX(k+0),e.getX(k+1),e.getX(k+2))}const E=new F,v=new F,w=new F,A=new F;function T(R){w.fromBufferAttribute(r,R),A.copy(w);const M=a[R];E.copy(M),E.sub(w.multiplyScalar(w.dot(M))).normalize(),v.crossVectors(A,M);const P=v.dot(l[R])<0?-1:1;o.setXYZW(R,E.x,E.y,E.z,P)}for(let R=0,M=x.length;R<M;++R){const S=x[R],P=S.start,L=S.count;for(let k=P,V=P+L;k<V;k+=3)T(e.getX(k+0)),T(e.getX(k+1)),T(e.getX(k+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Tn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,p=i.count;u<p;u++)i.setXYZ(u,0,0,0);const r=new F,s=new F,o=new F,a=new F,l=new F,c=new F,h=new F,f=new F;if(e)for(let u=0,p=e.count;u<p;u+=3){const m=e.getX(u+0),_=e.getX(u+1),g=e.getX(u+2);r.fromBufferAttribute(t,m),s.fromBufferAttribute(t,_),o.fromBufferAttribute(t,g),h.subVectors(o,s),f.subVectors(r,s),h.cross(f),a.fromBufferAttribute(i,m),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,g),a.add(h),l.add(h),c.add(h),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,p=t.count;u<p;u+=3)r.fromBufferAttribute(t,u+0),s.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),h.subVectors(o,s),f.subVectors(r,s),h.cross(f),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Ht.fromBufferAttribute(e,t),Ht.normalize(),e.setXYZ(t,Ht.x,Ht.y,Ht.z)}toNonIndexed(){function e(a,l){const c=a.array,h=a.itemSize,f=a.normalized,u=new c.constructor(l.length*h);let p=0,m=0;for(let _=0,g=l.length;_<g;_++){a.isInterleavedBufferAttribute?p=l[_]*a.data.stride+a.offset:p=l[_]*h;for(let d=0;d<h;d++)u[m++]=c[p++]}return new Tn(u,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new rn,i=this.index.array,r=this.attributes;for(const a in r){const l=r[a],c=e(l,i);t.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let h=0,f=c.length;h<f;h++){const u=c[h],p=e(u,i);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){const p=c[f];h.push(p.toJSON(e.data))}h.length>0&&(r[l]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const c in r){const h=r[c];this.setAttribute(c,h.clone(t))}const s=e.morphAttributes;for(const c in s){const h=[],f=s[c];for(let u=0,p=f.length;u<p;u++)h.push(f[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,h=o.length;c<h;c++){const f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Pu=new ht,Gi=new Nc,lo=new hr,Iu=new F,co=new F,uo=new F,ho=new F,za=new F,fo=new F,Du=new F,po=new F;class Ut extends It{constructor(e=new rn,t=new nn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){fo.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const h=a[l],f=s[l];h!==0&&(za.fromBufferAttribute(f,e),o?fo.addScaledVector(za,h):fo.addScaledVector(za.sub(t),h))}t.add(fo)}return t}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),lo.copy(i.boundingSphere),lo.applyMatrix4(s),Gi.copy(e.ray).recast(e.near),!(lo.containsPoint(Gi.origin)===!1&&(Gi.intersectSphere(lo,Iu)===null||Gi.origin.distanceToSquared(Iu)>(e.far-e.near)**2))&&(Pu.copy(s).invert(),Gi.copy(e.ray).applyMatrix4(Pu),!(i.boundingBox!==null&&Gi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Gi)))}_computeIntersections(e,t,i){let r;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,f=s.attributes.normal,u=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,_=u.length;m<_;m++){const g=u[m],d=o[g.materialIndex],x=Math.max(g.start,p.start),E=Math.min(a.count,Math.min(g.start+g.count,p.start+p.count));for(let v=x,w=E;v<w;v+=3){const A=a.getX(v),T=a.getX(v+1),R=a.getX(v+2);r=mo(this,d,e,i,c,h,f,A,T,R),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{const m=Math.max(0,p.start),_=Math.min(a.count,p.start+p.count);for(let g=m,d=_;g<d;g+=3){const x=a.getX(g),E=a.getX(g+1),v=a.getX(g+2);r=mo(this,o,e,i,c,h,f,x,E,v),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,_=u.length;m<_;m++){const g=u[m],d=o[g.materialIndex],x=Math.max(g.start,p.start),E=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let v=x,w=E;v<w;v+=3){const A=v,T=v+1,R=v+2;r=mo(this,d,e,i,c,h,f,A,T,R),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{const m=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let g=m,d=_;g<d;g+=3){const x=g,E=g+1,v=g+2;r=mo(this,o,e,i,c,h,f,x,E,v),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}}}function gm(n,e,t,i,r,s,o,a){let l;if(e.side===cn?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===Fi,a),l===null)return null;po.copy(a),po.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(po);return c<t.near||c>t.far?null:{distance:c,point:po.clone(),object:n}}function mo(n,e,t,i,r,s,o,a,l,c){n.getVertexPosition(a,co),n.getVertexPosition(l,uo),n.getVertexPosition(c,ho);const h=gm(n,e,t,i,co,uo,ho,Du);if(h){const f=new F;Un.getBarycoord(Du,co,uo,ho,f),r&&(h.uv=Un.getInterpolatedAttribute(r,a,l,c,f,new je)),s&&(h.uv1=Un.getInterpolatedAttribute(s,a,l,c,f,new je)),o&&(h.normal=Un.getInterpolatedAttribute(o,a,l,c,f,new F),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const u={a,b:l,c,normal:new F,materialIndex:0};Un.getNormal(co,uo,ho,u.normal),h.face=u,h.barycoord=f}return h}class Zn extends rn{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],h=[],f=[];let u=0,p=0;m("z","y","x",-1,-1,i,t,e,o,s,0),m("z","y","x",1,-1,i,t,-e,o,s,1),m("x","z","y",1,1,e,i,t,r,o,2),m("x","z","y",1,-1,e,i,-t,r,o,3),m("x","y","z",1,-1,e,t,i,r,s,4),m("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new Mt(c,3)),this.setAttribute("normal",new Mt(h,3)),this.setAttribute("uv",new Mt(f,2));function m(_,g,d,x,E,v,w,A,T,R,M){const S=v/T,P=w/R,L=v/2,k=w/2,V=A/2,X=T+1,$=R+1;let J=0,W=0;const le=new F;for(let he=0;he<$;he++){const ye=he*P-k;for(let He=0;He<X;He++){const tt=He*S-L;le[_]=tt*x,le[g]=ye*E,le[d]=V,c.push(le.x,le.y,le.z),le[_]=0,le[g]=0,le[d]=A>0?1:-1,h.push(le.x,le.y,le.z),f.push(He/T),f.push(1-he/R),J+=1}}for(let he=0;he<R;he++)for(let ye=0;ye<T;ye++){const He=u+ye+X*he,tt=u+ye+X*(he+1),rt=u+(ye+1)+X*(he+1),Je=u+(ye+1)+X*he;l.push(He,tt,Je),l.push(tt,rt,Je),W+=6}a.addGroup(p,W,M),p+=W,u+=J}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Zn(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function jr(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function en(n){const e={};for(let t=0;t<n.length;t++){const i=jr(n[t]);for(const r in i)e[r]=i[r]}return e}function _m(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function vf(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:it.workingColorSpace}const vm={clone:jr,merge:en};var xm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Mm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class gi extends ns{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=xm,this.fragmentShader=Mm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=jr(e.uniforms),this.uniformsGroups=_m(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class xf extends It{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ht,this.projectionMatrix=new ht,this.projectionMatrixInverse=new ht,this.coordinateSystem=Yn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const yi=new F,Lu=new je,Uu=new je;class yn extends xf{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=zs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Rs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return zs*2*Math.atan(Math.tan(Rs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){yi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(yi.x,yi.y).multiplyScalar(-e/yi.z),yi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(yi.x,yi.y).multiplyScalar(-e/yi.z)}getViewSize(e,t){return this.getViewBounds(e,Lu,Uu),t.subVectors(Uu,Lu)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Rs*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const br=-90,Tr=1;class Sm extends It{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new yn(br,Tr,e,t);r.layers=this.layers,this.add(r);const s=new yn(br,Tr,e,t);s.layers=this.layers,this.add(s);const o=new yn(br,Tr,e,t);o.layers=this.layers,this.add(o);const a=new yn(br,Tr,e,t);a.layers=this.layers,this.add(a);const l=new yn(br,Tr,e,t);l.layers=this.layers,this.add(l);const c=new yn(br,Tr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,l]=t;for(const c of t)this.remove(c);if(e===Yn)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ko)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,c,h]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,o),e.setRenderTarget(i,2,r),e.render(t,a),e.setRenderTarget(i,3,r),e.render(t,l),e.setRenderTarget(i,4,r),e.render(t,c),i.texture.generateMipmaps=_,e.setRenderTarget(i,5,r),e.render(t,h),e.setRenderTarget(f,u,p),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}}class Mf extends Zt{constructor(e=[],t=qr,i,r,s,o,a,l,c,h){super(e,t,i,r,s,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class ym extends mi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Mf(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Zn(5,5,5),s=new gi({name:"CubemapFromEquirect",uniforms:jr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:cn,blending:Li});s.uniforms.tEquirect.value=t;const o=new Ut(r,s),a=t.minFilter;return t.minFilter===or&&(t.minFilter=Fn),new Sm(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}}class Ss extends It{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Em={type:"move"};class Ba{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ss,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ss,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ss,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const _ of e.hand.values()){const g=t.getJointPose(_,i),d=this._getHandJoint(c,_);g!==null&&(d.matrix.fromArray(g.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=g.radius),d.visible=g!==null}const h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),p=.02,m=.005;c.inputState.pinching&&u>p+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=p-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Em)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Ss;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}class Oc{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new $e(e),this.density=t}clone(){return new Oc(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class zc extends It{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new An,this.environmentIntensity=1,this.environmentRotation=new An,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Sf extends Zt{constructor(e=null,t=1,i=1,r,s,o,a,l,c=vn,h=vn,f,u){super(null,o,a,l,c,h,r,s,f,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Nu extends Tn{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const wr=new ht,Fu=new ht,go=[],Ou=new wn,bm=new ht,fs=new Ut,ds=new hr;class Jn extends Ut{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Nu(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,bm)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new wn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,wr),Ou.copy(e.boundingBox).applyMatrix4(wr),this.boundingBox.union(Ou)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new hr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,wr),ds.copy(e.boundingSphere).applyMatrix4(wr),this.boundingSphere.union(ds)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=e*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(e,t){const i=this.matrixWorld,r=this.count;if(fs.geometry=this.geometry,fs.material=this.material,fs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ds.copy(this.boundingSphere),ds.applyMatrix4(i),e.ray.intersectsSphere(ds)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,wr),Fu.multiplyMatrices(i,wr),fs.matrixWorld=Fu,fs.raycast(e,go);for(let o=0,a=go.length;o<a;o++){const l=go[o];l.instanceId=s,l.object=this,t.push(l)}go.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Nu(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Sf(new Float32Array(r*this.count),r,this.count,sa,qn));const s=this.morphTexture.source.data.data;let o=0;for(let c=0;c<i.length;c++)o+=i[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=r*e;s[l]=a,s.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const ka=new F,Tm=new F,wm=new Xe;class Ti{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=ka.subVectors(i,t).cross(Tm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(ka),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||wm.getNormalMatrix(e),r=this.coplanarPoint(ka).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Vi=new hr,Am=new je(.5,.5),_o=new F;class oa{constructor(e=new Ti,t=new Ti,i=new Ti,r=new Ti,s=new Ti,o=new Ti){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Yn,i=!1){const r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],c=s[3],h=s[4],f=s[5],u=s[6],p=s[7],m=s[8],_=s[9],g=s[10],d=s[11],x=s[12],E=s[13],v=s[14],w=s[15];if(r[0].setComponents(c-o,p-h,d-m,w-x).normalize(),r[1].setComponents(c+o,p+h,d+m,w+x).normalize(),r[2].setComponents(c+a,p+f,d+_,w+E).normalize(),r[3].setComponents(c-a,p-f,d-_,w-E).normalize(),i)r[4].setComponents(l,u,g,v).normalize(),r[5].setComponents(c-l,p-u,d-g,w-v).normalize();else if(r[4].setComponents(c-l,p-u,d-g,w-v).normalize(),t===Yn)r[5].setComponents(c+l,p+u,d+g,w+v).normalize();else if(t===ko)r[5].setComponents(l,u,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Vi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Vi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Vi)}intersectsSprite(e){Vi.center.set(0,0,0);const t=Am.distanceTo(e.center);return Vi.radius=.7071067811865476+t,Vi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Vi)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(_o.x=r.normal.x>0?e.max.x:e.min.x,_o.y=r.normal.y>0?e.max.y:e.min.y,_o.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(_o)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class aa extends Zt{constructor(e,t,i,r,s,o,a,l,c){super(e,t,i,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class la extends Zt{constructor(e,t,i=ur,r,s,o,a=vn,l=vn,c,h=Fs,f=1){if(h!==Fs&&h!==Os)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:e,height:t,depth:f};super(u,r,s,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Uc(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class yf extends Zt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class qs extends rn{constructor(e=1,t=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};const c=this;r=Math.floor(r),s=Math.floor(s);const h=[],f=[],u=[],p=[];let m=0;const _=[],g=i/2;let d=0;x(),o===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new Mt(f,3)),this.setAttribute("normal",new Mt(u,3)),this.setAttribute("uv",new Mt(p,2));function x(){const v=new F,w=new F;let A=0;const T=(t-e)/i;for(let R=0;R<=s;R++){const M=[],S=R/s,P=S*(t-e)+e;for(let L=0;L<=r;L++){const k=L/r,V=k*l+a,X=Math.sin(V),$=Math.cos(V);w.x=P*X,w.y=-S*i+g,w.z=P*$,f.push(w.x,w.y,w.z),v.set(X,T,$).normalize(),u.push(v.x,v.y,v.z),p.push(k,1-S),M.push(m++)}_.push(M)}for(let R=0;R<r;R++)for(let M=0;M<s;M++){const S=_[M][R],P=_[M+1][R],L=_[M+1][R+1],k=_[M][R+1];(e>0||M!==0)&&(h.push(S,P,k),A+=3),(t>0||M!==s-1)&&(h.push(P,L,k),A+=3)}c.addGroup(d,A,0),d+=A}function E(v){const w=m,A=new je,T=new F;let R=0;const M=v===!0?e:t,S=v===!0?1:-1;for(let L=1;L<=r;L++)f.push(0,g*S,0),u.push(0,S,0),p.push(.5,.5),m++;const P=m;for(let L=0;L<=r;L++){const V=L/r*l+a,X=Math.cos(V),$=Math.sin(V);T.x=M*$,T.y=g*S,T.z=M*X,f.push(T.x,T.y,T.z),u.push(0,S,0),A.x=X*.5+.5,A.y=$*.5*S+.5,p.push(A.x,A.y),m++}for(let L=0;L<r;L++){const k=w+L,V=P+L;v===!0?h.push(V,V+1,k):h.push(V+1,V,k),R+=3}c.addGroup(d,R,v===!0?1:2),d+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new qs(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ys extends rn{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};const s=[],o=[];a(r),c(i),h(),this.setAttribute("position",new Mt(s,3)),this.setAttribute("normal",new Mt(s.slice(),3)),this.setAttribute("uv",new Mt(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(x){const E=new F,v=new F,w=new F;for(let A=0;A<t.length;A+=3)p(t[A+0],E),p(t[A+1],v),p(t[A+2],w),l(E,v,w,x)}function l(x,E,v,w){const A=w+1,T=[];for(let R=0;R<=A;R++){T[R]=[];const M=x.clone().lerp(v,R/A),S=E.clone().lerp(v,R/A),P=A-R;for(let L=0;L<=P;L++)L===0&&R===A?T[R][L]=M:T[R][L]=M.clone().lerp(S,L/P)}for(let R=0;R<A;R++)for(let M=0;M<2*(A-R)-1;M++){const S=Math.floor(M/2);M%2===0?(u(T[R][S+1]),u(T[R+1][S]),u(T[R][S])):(u(T[R][S+1]),u(T[R+1][S+1]),u(T[R+1][S]))}}function c(x){const E=new F;for(let v=0;v<s.length;v+=3)E.x=s[v+0],E.y=s[v+1],E.z=s[v+2],E.normalize().multiplyScalar(x),s[v+0]=E.x,s[v+1]=E.y,s[v+2]=E.z}function h(){const x=new F;for(let E=0;E<s.length;E+=3){x.x=s[E+0],x.y=s[E+1],x.z=s[E+2];const v=g(x)/2/Math.PI+.5,w=d(x)/Math.PI+.5;o.push(v,1-w)}m(),f()}function f(){for(let x=0;x<o.length;x+=6){const E=o[x+0],v=o[x+2],w=o[x+4],A=Math.max(E,v,w),T=Math.min(E,v,w);A>.9&&T<.1&&(E<.2&&(o[x+0]+=1),v<.2&&(o[x+2]+=1),w<.2&&(o[x+4]+=1))}}function u(x){s.push(x.x,x.y,x.z)}function p(x,E){const v=x*3;E.x=e[v+0],E.y=e[v+1],E.z=e[v+2]}function m(){const x=new F,E=new F,v=new F,w=new F,A=new je,T=new je,R=new je;for(let M=0,S=0;M<s.length;M+=9,S+=6){x.set(s[M+0],s[M+1],s[M+2]),E.set(s[M+3],s[M+4],s[M+5]),v.set(s[M+6],s[M+7],s[M+8]),A.set(o[S+0],o[S+1]),T.set(o[S+2],o[S+3]),R.set(o[S+4],o[S+5]),w.copy(x).add(E).add(v).divideScalar(3);const P=g(w);_(A,S+0,x,P),_(T,S+2,E,P),_(R,S+4,v,P)}}function _(x,E,v,w){w<0&&x.x===1&&(o[E]=x.x-1),v.x===0&&v.z===0&&(o[E]=w/2/Math.PI+.5)}function g(x){return Math.atan2(x.z,-x.x)}function d(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ys(e.vertices,e.indices,e.radius,e.details)}}class Bc extends Ys{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,r=1/i,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-i,0,-r,i,0,r,-i,0,r,i,-r,-i,0,-r,i,0,r,-i,0,r,i,0,-i,0,-r,i,0,-r,-i,0,r,i,0,r],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Bc(e.radius,e.detail)}}class kc extends Ys{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new kc(e.radius,e.detail)}}class Hc extends Ys{constructor(e=1,t=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,r,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Hc(e.radius,e.detail)}}class Rn extends rn{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,o=t/2,a=Math.floor(i),l=Math.floor(r),c=a+1,h=l+1,f=e/a,u=t/l,p=[],m=[],_=[],g=[];for(let d=0;d<h;d++){const x=d*u-o;for(let E=0;E<c;E++){const v=E*f-s;m.push(v,-x,0),_.push(0,0,1),g.push(E/a),g.push(1-d/l)}}for(let d=0;d<l;d++)for(let x=0;x<a;x++){const E=x+c*d,v=x+c*(d+1),w=x+1+c*(d+1),A=x+1+c*d;p.push(E,v,A),p.push(v,w,A)}this.setIndex(p),this.setAttribute("position",new Mt(m,3)),this.setAttribute("normal",new Mt(_,3)),this.setAttribute("uv",new Mt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Rn(e.width,e.height,e.widthSegments,e.heightSegments)}}class $s extends rn{constructor(e=.5,t=1,i=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:o},i=Math.max(3,i),r=Math.max(1,r);const a=[],l=[],c=[],h=[];let f=e;const u=(t-e)/r,p=new F,m=new je;for(let _=0;_<=r;_++){for(let g=0;g<=i;g++){const d=s+g/i*o;p.x=f*Math.cos(d),p.y=f*Math.sin(d),l.push(p.x,p.y,p.z),c.push(0,0,1),m.x=(p.x/t+1)/2,m.y=(p.y/t+1)/2,h.push(m.x,m.y)}f+=u}for(let _=0;_<r;_++){const g=_*(i+1);for(let d=0;d<i;d++){const x=d+g,E=x,v=x+i+1,w=x+i+2,A=x+1;a.push(E,v,A),a.push(v,w,A)}}this.setIndex(a),this.setAttribute("position",new Mt(l,3)),this.setAttribute("normal",new Mt(c,3)),this.setAttribute("uv",new Mt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new $s(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class ca extends rn{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let c=0;const h=[],f=new F,u=new F,p=[],m=[],_=[],g=[];for(let d=0;d<=i;d++){const x=[],E=d/i;let v=0;d===0&&o===0?v=.5/t:d===i&&l===Math.PI&&(v=-.5/t);for(let w=0;w<=t;w++){const A=w/t;f.x=-e*Math.cos(r+A*s)*Math.sin(o+E*a),f.y=e*Math.cos(o+E*a),f.z=e*Math.sin(r+A*s)*Math.sin(o+E*a),m.push(f.x,f.y,f.z),u.copy(f).normalize(),_.push(u.x,u.y,u.z),g.push(A+v,1-E),x.push(c++)}h.push(x)}for(let d=0;d<i;d++)for(let x=0;x<t;x++){const E=h[d][x+1],v=h[d][x],w=h[d+1][x],A=h[d+1][x+1];(d!==0||o>0)&&p.push(E,v,A),(d!==i-1||l<Math.PI)&&p.push(v,w,A)}this.setIndex(p),this.setAttribute("position",new Mt(m,3)),this.setAttribute("normal",new Mt(_,3)),this.setAttribute("uv",new Mt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ca(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class ua extends rn{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s},i=Math.floor(i),r=Math.floor(r);const o=[],a=[],l=[],c=[],h=new F,f=new F,u=new F;for(let p=0;p<=i;p++)for(let m=0;m<=r;m++){const _=m/r*s,g=p/i*Math.PI*2;f.x=(e+t*Math.cos(g))*Math.cos(_),f.y=(e+t*Math.cos(g))*Math.sin(_),f.z=t*Math.sin(g),a.push(f.x,f.y,f.z),h.x=e*Math.cos(_),h.y=e*Math.sin(_),u.subVectors(f,h).normalize(),l.push(u.x,u.y,u.z),c.push(m/r),c.push(p/i)}for(let p=1;p<=i;p++)for(let m=1;m<=r;m++){const _=(r+1)*p+m-1,g=(r+1)*(p-1)+m-1,d=(r+1)*(p-1)+m,x=(r+1)*p+m;o.push(_,g,x),o.push(g,d,x)}this.setIndex(o),this.setAttribute("position",new Mt(a,3)),this.setAttribute("normal",new Mt(l,3)),this.setAttribute("uv",new Mt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ua(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Ef extends ns{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new $e(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Dc,this.normalScale=new je(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Gc extends ns{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new $e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Dc,this.normalScale=new je(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.combine=Tc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Rm extends ns{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=bp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Cm extends ns{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class bf extends It{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new $e(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Tf extends bf{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(It.DEFAULT_UP),this.updateMatrix(),this.groundColor=new $e(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Ha=new ht,zu=new F,Bu=new F;class Pm{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new je(512,512),this.mapType=Kn,this.map=null,this.mapPass=null,this.matrix=new ht,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new oa,this._frameExtents=new je(1,1),this._viewportCount=1,this._viewports=[new Rt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;zu.setFromMatrixPosition(e.matrixWorld),t.position.copy(zu),Bu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Bu),t.updateMatrixWorld(),Ha.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ha,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Ha)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class wf extends xf{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,o=i+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Im extends Pm{constructor(){super(new wf(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Dm extends bf{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(It.DEFAULT_UP),this.updateMatrix(),this.target=new It,this.shadow=new Im}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Lm extends yn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}const ku=new ht;class Um{constructor(e,t,i=0,r=1/0){this.ray=new Nc(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new Fc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return ku.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ku),this}intersectObject(e,t=!0,i=[]){return ec(e,this,i,t),i.sort(Hu),i}intersectObjects(e,t=!0,i=[]){for(let r=0,s=e.length;r<s;r++)ec(e[r],this,i,t);return i.sort(Hu),i}}function Hu(n,e){return n.distance-e.distance}function ec(n,e,t,i){let r=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(r=!1),r===!0&&i===!0){const s=n.children;for(let o=0,a=s.length;o<a;o++)ec(s[o],e,t,!0)}}function Gu(n,e,t,i){const r=Nm(i);switch(t){case cf:return n*e;case sa:return n*e/r.components*r.byteLength;case Cc:return n*e/r.components*r.byteLength;case hf:return n*e*2/r.components*r.byteLength;case Pc:return n*e*2/r.components*r.byteLength;case uf:return n*e*3/r.components*r.byteLength;case On:return n*e*4/r.components*r.byteLength;case Ic:return n*e*4/r.components*r.byteLength;case bo:case To:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case wo:case Ao:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Al:case Cl:return Math.max(n,16)*Math.max(e,8)/4;case wl:case Rl:return Math.max(n,8)*Math.max(e,8)/2;case Pl:case Il:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Dl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ll:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ul:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Nl:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Fl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Ol:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case zl:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Bl:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case kl:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Hl:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Gl:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Vl:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Wl:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Xl:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case ql:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Yl:case $l:case jl:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Kl:case Zl:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Jl:case Ql:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Nm(n){switch(n){case Kn:case sf:return{byteLength:1,components:1};case Us:case of:case Ws:return{byteLength:2,components:1};case Ac:case Rc:return{byteLength:2,components:4};case ur:case wc:case qn:return{byteLength:4,components:1};case af:case lf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:bc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=bc);function Af(){let n=null,e=!1,t=null,i=null;function r(s,o){t(s,o),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function Fm(n){const e=new WeakMap;function t(a,l){const c=a.array,h=a.usage,f=c.byteLength,u=n.createBuffer();n.bindBuffer(l,u),n.bufferData(l,c,h),a.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,l,c){const h=l.array,f=l.updateRanges;if(n.bindBuffer(c,a),f.length===0)n.bufferSubData(c,0,h);else{f.sort((p,m)=>p.start-m.start);let u=0;for(let p=1;p<f.length;p++){const m=f[u],_=f[p];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++u,f[u]=_)}f.length=u+1;for(let p=0,m=f.length;p<m;p++){const _=f[p];n.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var Om=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,zm=`#ifdef USE_ALPHAHASH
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
#endif`,Bm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,km=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Hm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Gm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Vm=`#ifdef USE_AOMAP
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
#endif`,Wm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Xm=`#ifdef USE_BATCHING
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
#endif`,qm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ym=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,$m=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,jm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Km=`#ifdef USE_IRIDESCENCE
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
#endif`,Zm=`#ifdef USE_BUMPMAP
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
#endif`,Jm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Qm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,e0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,t0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,n0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,i0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,r0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,s0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,o0=`#define PI 3.141592653589793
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
} // validated`,a0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,l0=`vec3 transformedNormal = objectNormal;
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
#endif`,c0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,u0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,h0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,f0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,d0="gl_FragColor = linearToOutputTexel( gl_FragColor );",p0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,m0=`#ifdef USE_ENVMAP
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
#endif`,g0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,_0=`#ifdef USE_ENVMAP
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
#endif`,v0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,x0=`#ifdef USE_ENVMAP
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
#endif`,M0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,S0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,y0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,E0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,b0=`#ifdef USE_GRADIENTMAP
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
}`,T0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,w0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,A0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,R0=`uniform bool receiveShadow;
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
#endif`,C0=`#ifdef USE_ENVMAP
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
#endif`,P0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,I0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,D0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,L0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,U0=`PhysicalMaterial material;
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
#endif`,N0=`struct PhysicalMaterial {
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
}`,F0=`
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
#endif`,O0=`#if defined( RE_IndirectDiffuse )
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
#endif`,z0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,B0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,k0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,H0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,G0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,V0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,W0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,X0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,q0=`#if defined( USE_POINTS_UV )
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
#endif`,Y0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,$0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,j0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,K0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Z0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,J0=`#ifdef USE_MORPHTARGETS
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
#endif`,Q0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,eg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,tg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ng=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ig=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,sg=`#ifdef USE_NORMALMAP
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
#endif`,og=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ag=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,lg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,cg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ug=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,hg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,fg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,dg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,pg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,mg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,gg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,_g=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,vg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,xg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Mg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Sg=`float getShadowMask() {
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
}`,yg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Eg=`#ifdef USE_SKINNING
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
#endif`,bg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Tg=`#ifdef USE_SKINNING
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
#endif`,wg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ag=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Rg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Cg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Pg=`#ifdef USE_TRANSMISSION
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
#endif`,Ig=`#ifdef USE_TRANSMISSION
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
#endif`,Dg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ug=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ng=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Fg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Og=`uniform sampler2D t2D;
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
}`,zg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,kg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gg=`#include <common>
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
}`,Vg=`#if DEPTH_PACKING == 3200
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
}`,Wg=`#define DISTANCE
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
}`,Xg=`#define DISTANCE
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
}`,qg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Yg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$g=`uniform float scale;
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
}`,jg=`uniform vec3 diffuse;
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
}`,Kg=`#include <common>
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
}`,Zg=`uniform vec3 diffuse;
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
}`,Jg=`#define LAMBERT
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
}`,Qg=`#define LAMBERT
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
}`,e_=`#define MATCAP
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
}`,t_=`#define MATCAP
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
}`,n_=`#define NORMAL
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
}`,i_=`#define NORMAL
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
}`,r_=`#define PHONG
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
}`,s_=`#define PHONG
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
}`,o_=`#define STANDARD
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
}`,a_=`#define STANDARD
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
}`,l_=`#define TOON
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
}`,c_=`#define TOON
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
}`,u_=`uniform float size;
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
}`,h_=`uniform vec3 diffuse;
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
}`,f_=`#include <common>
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
}`,d_=`uniform vec3 color;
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
}`,p_=`uniform float rotation;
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
}`,m_=`uniform vec3 diffuse;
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
}`,Ye={alphahash_fragment:Om,alphahash_pars_fragment:zm,alphamap_fragment:Bm,alphamap_pars_fragment:km,alphatest_fragment:Hm,alphatest_pars_fragment:Gm,aomap_fragment:Vm,aomap_pars_fragment:Wm,batching_pars_vertex:Xm,batching_vertex:qm,begin_vertex:Ym,beginnormal_vertex:$m,bsdfs:jm,iridescence_fragment:Km,bumpmap_pars_fragment:Zm,clipping_planes_fragment:Jm,clipping_planes_pars_fragment:Qm,clipping_planes_pars_vertex:e0,clipping_planes_vertex:t0,color_fragment:n0,color_pars_fragment:i0,color_pars_vertex:r0,color_vertex:s0,common:o0,cube_uv_reflection_fragment:a0,defaultnormal_vertex:l0,displacementmap_pars_vertex:c0,displacementmap_vertex:u0,emissivemap_fragment:h0,emissivemap_pars_fragment:f0,colorspace_fragment:d0,colorspace_pars_fragment:p0,envmap_fragment:m0,envmap_common_pars_fragment:g0,envmap_pars_fragment:_0,envmap_pars_vertex:v0,envmap_physical_pars_fragment:C0,envmap_vertex:x0,fog_vertex:M0,fog_pars_vertex:S0,fog_fragment:y0,fog_pars_fragment:E0,gradientmap_pars_fragment:b0,lightmap_pars_fragment:T0,lights_lambert_fragment:w0,lights_lambert_pars_fragment:A0,lights_pars_begin:R0,lights_toon_fragment:P0,lights_toon_pars_fragment:I0,lights_phong_fragment:D0,lights_phong_pars_fragment:L0,lights_physical_fragment:U0,lights_physical_pars_fragment:N0,lights_fragment_begin:F0,lights_fragment_maps:O0,lights_fragment_end:z0,logdepthbuf_fragment:B0,logdepthbuf_pars_fragment:k0,logdepthbuf_pars_vertex:H0,logdepthbuf_vertex:G0,map_fragment:V0,map_pars_fragment:W0,map_particle_fragment:X0,map_particle_pars_fragment:q0,metalnessmap_fragment:Y0,metalnessmap_pars_fragment:$0,morphinstance_vertex:j0,morphcolor_vertex:K0,morphnormal_vertex:Z0,morphtarget_pars_vertex:J0,morphtarget_vertex:Q0,normal_fragment_begin:eg,normal_fragment_maps:tg,normal_pars_fragment:ng,normal_pars_vertex:ig,normal_vertex:rg,normalmap_pars_fragment:sg,clearcoat_normal_fragment_begin:og,clearcoat_normal_fragment_maps:ag,clearcoat_pars_fragment:lg,iridescence_pars_fragment:cg,opaque_fragment:ug,packing:hg,premultiplied_alpha_fragment:fg,project_vertex:dg,dithering_fragment:pg,dithering_pars_fragment:mg,roughnessmap_fragment:gg,roughnessmap_pars_fragment:_g,shadowmap_pars_fragment:vg,shadowmap_pars_vertex:xg,shadowmap_vertex:Mg,shadowmask_pars_fragment:Sg,skinbase_vertex:yg,skinning_pars_vertex:Eg,skinning_vertex:bg,skinnormal_vertex:Tg,specularmap_fragment:wg,specularmap_pars_fragment:Ag,tonemapping_fragment:Rg,tonemapping_pars_fragment:Cg,transmission_fragment:Pg,transmission_pars_fragment:Ig,uv_pars_fragment:Dg,uv_pars_vertex:Lg,uv_vertex:Ug,worldpos_vertex:Ng,background_vert:Fg,background_frag:Og,backgroundCube_vert:zg,backgroundCube_frag:Bg,cube_vert:kg,cube_frag:Hg,depth_vert:Gg,depth_frag:Vg,distanceRGBA_vert:Wg,distanceRGBA_frag:Xg,equirect_vert:qg,equirect_frag:Yg,linedashed_vert:$g,linedashed_frag:jg,meshbasic_vert:Kg,meshbasic_frag:Zg,meshlambert_vert:Jg,meshlambert_frag:Qg,meshmatcap_vert:e_,meshmatcap_frag:t_,meshnormal_vert:n_,meshnormal_frag:i_,meshphong_vert:r_,meshphong_frag:s_,meshphysical_vert:o_,meshphysical_frag:a_,meshtoon_vert:l_,meshtoon_frag:c_,points_vert:u_,points_frag:h_,shadow_vert:f_,shadow_frag:d_,sprite_vert:p_,sprite_frag:m_},fe={common:{diffuse:{value:new $e(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xe}},envmap:{envMap:{value:null},envMapRotation:{value:new Xe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xe},normalScale:{value:new je(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $e(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new $e(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0},uvTransform:{value:new Xe}},sprite:{diffuse:{value:new $e(16777215)},opacity:{value:1},center:{value:new je(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}}},Gn={basic:{uniforms:en([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.fog]),vertexShader:Ye.meshbasic_vert,fragmentShader:Ye.meshbasic_frag},lambert:{uniforms:en([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new $e(0)}}]),vertexShader:Ye.meshlambert_vert,fragmentShader:Ye.meshlambert_frag},phong:{uniforms:en([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new $e(0)},specular:{value:new $e(1118481)},shininess:{value:30}}]),vertexShader:Ye.meshphong_vert,fragmentShader:Ye.meshphong_frag},standard:{uniforms:en([fe.common,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.roughnessmap,fe.metalnessmap,fe.fog,fe.lights,{emissive:{value:new $e(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag},toon:{uniforms:en([fe.common,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.gradientmap,fe.fog,fe.lights,{emissive:{value:new $e(0)}}]),vertexShader:Ye.meshtoon_vert,fragmentShader:Ye.meshtoon_frag},matcap:{uniforms:en([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,{matcap:{value:null}}]),vertexShader:Ye.meshmatcap_vert,fragmentShader:Ye.meshmatcap_frag},points:{uniforms:en([fe.points,fe.fog]),vertexShader:Ye.points_vert,fragmentShader:Ye.points_frag},dashed:{uniforms:en([fe.common,fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ye.linedashed_vert,fragmentShader:Ye.linedashed_frag},depth:{uniforms:en([fe.common,fe.displacementmap]),vertexShader:Ye.depth_vert,fragmentShader:Ye.depth_frag},normal:{uniforms:en([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,{opacity:{value:1}}]),vertexShader:Ye.meshnormal_vert,fragmentShader:Ye.meshnormal_frag},sprite:{uniforms:en([fe.sprite,fe.fog]),vertexShader:Ye.sprite_vert,fragmentShader:Ye.sprite_frag},background:{uniforms:{uvTransform:{value:new Xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ye.background_vert,fragmentShader:Ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xe}},vertexShader:Ye.backgroundCube_vert,fragmentShader:Ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ye.cube_vert,fragmentShader:Ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ye.equirect_vert,fragmentShader:Ye.equirect_frag},distanceRGBA:{uniforms:en([fe.common,fe.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ye.distanceRGBA_vert,fragmentShader:Ye.distanceRGBA_frag},shadow:{uniforms:en([fe.lights,fe.fog,{color:{value:new $e(0)},opacity:{value:1}}]),vertexShader:Ye.shadow_vert,fragmentShader:Ye.shadow_frag}};Gn.physical={uniforms:en([Gn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xe},clearcoatNormalScale:{value:new je(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xe},sheen:{value:0},sheenColor:{value:new $e(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xe},transmissionSamplerSize:{value:new je},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xe},attenuationDistance:{value:0},attenuationColor:{value:new $e(0)},specularColor:{value:new $e(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xe},anisotropyVector:{value:new je},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xe}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag};const vo={r:0,b:0,g:0},Wi=new An,g_=new ht;function __(n,e,t,i,r,s,o){const a=new $e(0);let l=s===!0?0:1,c,h,f=null,u=0,p=null;function m(E){let v=E.isScene===!0?E.background:null;return v&&v.isTexture&&(v=(E.backgroundBlurriness>0?t:e).get(v)),v}function _(E){let v=!1;const w=m(E);w===null?d(a,l):w&&w.isColor&&(d(w,1),v=!0);const A=n.xr.getEnvironmentBlendMode();A==="additive"?i.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(E,v){const w=m(v);w&&(w.isCubeTexture||w.mapping===ra)?(h===void 0&&(h=new Ut(new Zn(1,1,1),new gi({name:"BackgroundCubeMaterial",uniforms:jr(Gn.backgroundCube.uniforms),vertexShader:Gn.backgroundCube.vertexShader,fragmentShader:Gn.backgroundCube.fragmentShader,side:cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,T,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),Wi.copy(v.backgroundRotation),Wi.x*=-1,Wi.y*=-1,Wi.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Wi.y*=-1,Wi.z*=-1),h.material.uniforms.envMap.value=w,h.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(g_.makeRotationFromEuler(Wi)),h.material.toneMapped=it.getTransfer(w.colorSpace)!==dt,(f!==w||u!==w.version||p!==n.toneMapping)&&(h.material.needsUpdate=!0,f=w,u=w.version,p=n.toneMapping),h.layers.enableAll(),E.unshift(h,h.geometry,h.material,0,0,null)):w&&w.isTexture&&(c===void 0&&(c=new Ut(new Rn(2,2),new gi({name:"BackgroundMaterial",uniforms:jr(Gn.background.uniforms),vertexShader:Gn.background.vertexShader,fragmentShader:Gn.background.fragmentShader,side:Fi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=w,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=it.getTransfer(w.colorSpace)!==dt,w.matrixAutoUpdate===!0&&w.updateMatrix(),c.material.uniforms.uvTransform.value.copy(w.matrix),(f!==w||u!==w.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,f=w,u=w.version,p=n.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null))}function d(E,v){E.getRGB(vo,vf(n)),i.buffers.color.setClear(vo.r,vo.g,vo.b,v,o)}function x(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(E,v=1){a.set(E),l=v,d(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(E){l=E,d(a,l)},render:_,addToRenderList:g,dispose:x}}function v_(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=u(null);let s=r,o=!1;function a(S,P,L,k,V){let X=!1;const $=f(k,L,P);s!==$&&(s=$,c(s.object)),X=p(S,k,L,V),X&&m(S,k,L,V),V!==null&&e.update(V,n.ELEMENT_ARRAY_BUFFER),(X||o)&&(o=!1,v(S,P,L,k),V!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function l(){return n.createVertexArray()}function c(S){return n.bindVertexArray(S)}function h(S){return n.deleteVertexArray(S)}function f(S,P,L){const k=L.wireframe===!0;let V=i[S.id];V===void 0&&(V={},i[S.id]=V);let X=V[P.id];X===void 0&&(X={},V[P.id]=X);let $=X[k];return $===void 0&&($=u(l()),X[k]=$),$}function u(S){const P=[],L=[],k=[];for(let V=0;V<t;V++)P[V]=0,L[V]=0,k[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:L,attributeDivisors:k,object:S,attributes:{},index:null}}function p(S,P,L,k){const V=s.attributes,X=P.attributes;let $=0;const J=L.getAttributes();for(const W in J)if(J[W].location>=0){const he=V[W];let ye=X[W];if(ye===void 0&&(W==="instanceMatrix"&&S.instanceMatrix&&(ye=S.instanceMatrix),W==="instanceColor"&&S.instanceColor&&(ye=S.instanceColor)),he===void 0||he.attribute!==ye||ye&&he.data!==ye.data)return!0;$++}return s.attributesNum!==$||s.index!==k}function m(S,P,L,k){const V={},X=P.attributes;let $=0;const J=L.getAttributes();for(const W in J)if(J[W].location>=0){let he=X[W];he===void 0&&(W==="instanceMatrix"&&S.instanceMatrix&&(he=S.instanceMatrix),W==="instanceColor"&&S.instanceColor&&(he=S.instanceColor));const ye={};ye.attribute=he,he&&he.data&&(ye.data=he.data),V[W]=ye,$++}s.attributes=V,s.attributesNum=$,s.index=k}function _(){const S=s.newAttributes;for(let P=0,L=S.length;P<L;P++)S[P]=0}function g(S){d(S,0)}function d(S,P){const L=s.newAttributes,k=s.enabledAttributes,V=s.attributeDivisors;L[S]=1,k[S]===0&&(n.enableVertexAttribArray(S),k[S]=1),V[S]!==P&&(n.vertexAttribDivisor(S,P),V[S]=P)}function x(){const S=s.newAttributes,P=s.enabledAttributes;for(let L=0,k=P.length;L<k;L++)P[L]!==S[L]&&(n.disableVertexAttribArray(L),P[L]=0)}function E(S,P,L,k,V,X,$){$===!0?n.vertexAttribIPointer(S,P,L,V,X):n.vertexAttribPointer(S,P,L,k,V,X)}function v(S,P,L,k){_();const V=k.attributes,X=L.getAttributes(),$=P.defaultAttributeValues;for(const J in X){const W=X[J];if(W.location>=0){let le=V[J];if(le===void 0&&(J==="instanceMatrix"&&S.instanceMatrix&&(le=S.instanceMatrix),J==="instanceColor"&&S.instanceColor&&(le=S.instanceColor)),le!==void 0){const he=le.normalized,ye=le.itemSize,He=e.get(le);if(He===void 0)continue;const tt=He.buffer,rt=He.type,Je=He.bytesPerElement,Z=rt===n.INT||rt===n.UNSIGNED_INT||le.gpuType===wc;if(le.isInterleavedBufferAttribute){const te=le.data,Me=te.stride,Be=le.offset;if(te.isInstancedInterleavedBuffer){for(let Ie=0;Ie<W.locationSize;Ie++)d(W.location+Ie,te.meshPerAttribute);S.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let Ie=0;Ie<W.locationSize;Ie++)g(W.location+Ie);n.bindBuffer(n.ARRAY_BUFFER,tt);for(let Ie=0;Ie<W.locationSize;Ie++)E(W.location+Ie,ye/W.locationSize,rt,he,Me*Je,(Be+ye/W.locationSize*Ie)*Je,Z)}else{if(le.isInstancedBufferAttribute){for(let te=0;te<W.locationSize;te++)d(W.location+te,le.meshPerAttribute);S.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let te=0;te<W.locationSize;te++)g(W.location+te);n.bindBuffer(n.ARRAY_BUFFER,tt);for(let te=0;te<W.locationSize;te++)E(W.location+te,ye/W.locationSize,rt,he,ye*Je,ye/W.locationSize*te*Je,Z)}}else if($!==void 0){const he=$[J];if(he!==void 0)switch(he.length){case 2:n.vertexAttrib2fv(W.location,he);break;case 3:n.vertexAttrib3fv(W.location,he);break;case 4:n.vertexAttrib4fv(W.location,he);break;default:n.vertexAttrib1fv(W.location,he)}}}}x()}function w(){R();for(const S in i){const P=i[S];for(const L in P){const k=P[L];for(const V in k)h(k[V].object),delete k[V];delete P[L]}delete i[S]}}function A(S){if(i[S.id]===void 0)return;const P=i[S.id];for(const L in P){const k=P[L];for(const V in k)h(k[V].object),delete k[V];delete P[L]}delete i[S.id]}function T(S){for(const P in i){const L=i[P];if(L[S.id]===void 0)continue;const k=L[S.id];for(const V in k)h(k[V].object),delete k[V];delete L[S.id]}}function R(){M(),o=!0,s!==r&&(s=r,c(s.object))}function M(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:R,resetDefaultState:M,dispose:w,releaseStatesOfGeometry:A,releaseStatesOfProgram:T,initAttributes:_,enableAttribute:g,disableUnusedAttributes:x}}function x_(n,e,t){let i;function r(c){i=c}function s(c,h){n.drawArrays(i,c,h),t.update(h,i,1)}function o(c,h,f){f!==0&&(n.drawArraysInstanced(i,c,h,f),t.update(h,i,f))}function a(c,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,f);let p=0;for(let m=0;m<f;m++)p+=h[m];t.update(p,i,1)}function l(c,h,f,u){if(f===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<c.length;m++)o(c[m],h[m],u[m]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,h,0,u,0,f);let m=0;for(let _=0;_<f;_++)m+=h[_]*u[_];t.update(m,i,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function M_(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const T=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(T){return!(T!==On&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){const R=T===Ws&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==Kn&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==qn&&!R)}function l(T){if(T==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const f=t.logarithmicDepthBuffer===!0,u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),x=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),E=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=m>0,A=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:g,maxAttributes:d,maxVertexUniforms:x,maxVaryings:E,maxFragmentUniforms:v,vertexTextures:w,maxSamples:A}}function S_(n){const e=this;let t=null,i=0,r=!1,s=!1;const o=new Ti,a=new Xe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){const p=f.length!==0||u||i!==0||r;return r=u,i=f.length,p},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,u){t=h(f,u,0)},this.setState=function(f,u,p){const m=f.clippingPlanes,_=f.clipIntersection,g=f.clipShadows,d=n.get(f);if(!r||m===null||m.length===0||s&&!g)s?h(null):c();else{const x=s?0:i,E=x*4;let v=d.clippingState||null;l.value=v,v=h(m,u,E,p);for(let w=0;w!==E;++w)v[w]=t[w];d.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(f,u,p,m){const _=f!==null?f.length:0;let g=null;if(_!==0){if(g=l.value,m!==!0||g===null){const d=p+_*4,x=u.matrixWorldInverse;a.getNormalMatrix(x),(g===null||g.length<d)&&(g=new Float32Array(d));for(let E=0,v=p;E!==_;++E,v+=4)o.copy(f[E]).applyMatrix4(x,a),o.normal.toArray(g,v),g[v+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,g}}function y_(n){let e=new WeakMap;function t(o,a){return a===yl?o.mapping=qr:a===El&&(o.mapping=Yr),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===yl||a===El)if(e.has(o)){const l=e.get(o).texture;return t(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new ym(l.height);return c.fromEquirectangularTexture(n,o),e.set(o,c),o.addEventListener("dispose",r),t(c.texture,o.mapping)}else return null}}return o}function r(o){const a=o.target;a.removeEventListener("dispose",r);const l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}const Ur=4,Vu=[.125,.215,.35,.446,.526,.582],Ki=20,Ga=new wf,Wu=new $e;let Va=null,Wa=0,Xa=0,qa=!1;const Yi=(1+Math.sqrt(5))/2,Ar=1/Yi,Xu=[new F(-Yi,Ar,0),new F(Yi,Ar,0),new F(-Ar,0,Yi),new F(Ar,0,Yi),new F(0,Yi,-Ar),new F(0,Yi,Ar),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)],E_=new F;class qu{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100,s={}){const{size:o=256,position:a=E_}=s;Va=this._renderer.getRenderTarget(),Wa=this._renderer.getActiveCubeFace(),Xa=this._renderer.getActiveMipmapLevel(),qa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,r,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ju(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$u(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Va,Wa,Xa),this._renderer.xr.enabled=qa,e.scissorTest=!1,xo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===qr||e.mapping===Yr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Va=this._renderer.getRenderTarget(),Wa=this._renderer.getActiveCubeFace(),Xa=this._renderer.getActiveMipmapLevel(),qa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Fn,minFilter:Fn,generateMipmaps:!1,type:Ws,format:On,colorSpace:$r,depthBuffer:!1},r=Yu(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Yu(e,t,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=b_(s)),this._blurMaterial=T_(s,e,t)}return r}_compileMaterial(e){const t=new Ut(this._lodPlanes[0],e);this._renderer.compile(t,Ga)}_sceneToCubeUV(e,t,i,r,s){const l=new yn(90,1,t,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,u=f.autoClear,p=f.toneMapping;f.getClearColor(Wu),f.toneMapping=Ui,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(r),f.clearDepth(),f.setRenderTarget(null));const _=new nn({name:"PMREM.Background",side:cn,depthWrite:!1,depthTest:!1}),g=new Ut(new Zn,_);let d=!1;const x=e.background;x?x.isColor&&(_.color.copy(x),e.background=null,d=!0):(_.color.copy(Wu),d=!0);for(let E=0;E<6;E++){const v=E%3;v===0?(l.up.set(0,c[E],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+h[E],s.y,s.z)):v===1?(l.up.set(0,0,c[E]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+h[E],s.z)):(l.up.set(0,c[E],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+h[E]));const w=this._cubeSize;xo(r,v*w,E>2?w:0,w,w),f.setRenderTarget(r),d&&f.render(g,l),f.render(e,l)}g.geometry.dispose(),g.material.dispose(),f.toneMapping=p,f.autoClear=u,e.background=x}_textureToCubeUV(e,t){const i=this._renderer,r=e.mapping===qr||e.mapping===Yr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=ju()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=$u());const s=r?this._cubemapMaterial:this._equirectMaterial,o=new Ut(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;const l=this._cubeSize;xo(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,Ga)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Xu[(r-s-1)%Xu.length];this._blur(e,s-1,s,o,a)}t.autoClear=i}_blur(e,t,i,r,s){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,r,"latitudinal",s),this._halfBlur(o,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,f=new Ut(this._lodPlanes[r],c),u=c.uniforms,p=this._sizeLods[i]-1,m=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*Ki-1),_=s/m,g=isFinite(s)?1+Math.floor(h*_):Ki;g>Ki&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Ki}`);const d=[];let x=0;for(let T=0;T<Ki;++T){const R=T/_,M=Math.exp(-R*R/2);d.push(M),T===0?x+=M:T<g&&(x+=2*M)}for(let T=0;T<d.length;T++)d[T]=d[T]/x;u.envMap.value=e.texture,u.samples.value=g,u.weights.value=d,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);const{_lodMax:E}=this;u.dTheta.value=m,u.mipInt.value=E-i;const v=this._sizeLods[r],w=3*v*(r>E-Ur?r-E+Ur:0),A=4*(this._cubeSize-v);xo(t,w,A,3*v,2*v),l.setRenderTarget(t),l.render(f,Ga)}}function b_(n){const e=[],t=[],i=[];let r=n;const s=n-Ur+1+Vu.length;for(let o=0;o<s;o++){const a=Math.pow(2,r);t.push(a);let l=1/a;o>n-Ur?l=Vu[o-n+Ur-1]:o===0&&(l=0),i.push(l);const c=1/(a-2),h=-c,f=1+c,u=[h,h,f,h,f,f,h,h,f,f,h,f],p=6,m=6,_=3,g=2,d=1,x=new Float32Array(_*m*p),E=new Float32Array(g*m*p),v=new Float32Array(d*m*p);for(let A=0;A<p;A++){const T=A%3*2/3-1,R=A>2?0:-1,M=[T,R,0,T+2/3,R,0,T+2/3,R+1,0,T,R,0,T+2/3,R+1,0,T,R+1,0];x.set(M,_*m*A),E.set(u,g*m*A);const S=[A,A,A,A,A,A];v.set(S,d*m*A)}const w=new rn;w.setAttribute("position",new Tn(x,_)),w.setAttribute("uv",new Tn(E,g)),w.setAttribute("faceIndex",new Tn(v,d)),e.push(w),r>Ur&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Yu(n,e,t){const i=new mi(n,e,t);return i.texture.mapping=ra,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function xo(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function T_(n,e,t){const i=new Float32Array(Ki),r=new F(0,1,0);return new gi({name:"SphericalGaussianBlur",defines:{n:Ki,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Vc(),fragmentShader:`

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
		`,blending:Li,depthTest:!1,depthWrite:!1})}function $u(){return new gi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Vc(),fragmentShader:`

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
		`,blending:Li,depthTest:!1,depthWrite:!1})}function ju(){return new gi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Vc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Li,depthTest:!1,depthWrite:!1})}function Vc(){return`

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
	`}function w_(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){const l=a.mapping,c=l===yl||l===El,h=l===qr||l===Yr;if(c||h){let f=e.get(a);const u=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return t===null&&(t=new qu(n)),f=c?t.fromEquirectangular(a,f):t.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),f.texture;if(f!==void 0)return f.texture;{const p=a.image;return c&&p&&p.height>0||h&&p&&r(p)?(t===null&&(t=new qu(n)),f=c?t.fromEquirectangular(a):t.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),a.addEventListener("dispose",s),f.texture):null}}}return a}function r(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function s(a){const l=a.target;l.removeEventListener("dispose",s);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function A_(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&Bs("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function R_(n,e,t,i){const r={},s=new WeakMap;function o(f){const u=f.target;u.index!==null&&e.remove(u.index);for(const m in u.attributes)e.remove(u.attributes[m]);u.removeEventListener("dispose",o),delete r[u.id];const p=s.get(u);p&&(e.remove(p),s.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function a(f,u){return r[u.id]===!0||(u.addEventListener("dispose",o),r[u.id]=!0,t.memory.geometries++),u}function l(f){const u=f.attributes;for(const p in u)e.update(u[p],n.ARRAY_BUFFER)}function c(f){const u=[],p=f.index,m=f.attributes.position;let _=0;if(p!==null){const x=p.array;_=p.version;for(let E=0,v=x.length;E<v;E+=3){const w=x[E+0],A=x[E+1],T=x[E+2];u.push(w,A,A,T,T,w)}}else if(m!==void 0){const x=m.array;_=m.version;for(let E=0,v=x.length/3-1;E<v;E+=3){const w=E+0,A=E+1,T=E+2;u.push(w,A,A,T,T,w)}}else return;const g=new(df(u)?_f:gf)(u,1);g.version=_;const d=s.get(f);d&&e.remove(d),s.set(f,g)}function h(f){const u=s.get(f);if(u){const p=f.index;p!==null&&u.version<p.version&&c(f)}else c(f);return s.get(f)}return{get:a,update:l,getWireframeAttribute:h}}function C_(n,e,t){let i;function r(u){i=u}let s,o;function a(u){s=u.type,o=u.bytesPerElement}function l(u,p){n.drawElements(i,p,s,u*o),t.update(p,i,1)}function c(u,p,m){m!==0&&(n.drawElementsInstanced(i,p,s,u*o,m),t.update(p,i,m))}function h(u,p,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,s,u,0,m);let g=0;for(let d=0;d<m;d++)g+=p[d];t.update(g,i,1)}function f(u,p,m,_){if(m===0)return;const g=e.get("WEBGL_multi_draw");if(g===null)for(let d=0;d<u.length;d++)c(u[d]/o,p[d],_[d]);else{g.multiDrawElementsInstancedWEBGL(i,p,0,s,u,0,_,0,m);let d=0;for(let x=0;x<m;x++)d+=p[x]*_[x];t.update(d,i,1)}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function P_(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function I_(n,e,t){const i=new WeakMap,r=new Rt;function s(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0;let u=i.get(a);if(u===void 0||u.count!==f){let S=function(){R.dispose(),i.delete(a),a.removeEventListener("dispose",S)};var p=S;u!==void 0&&u.texture.dispose();const m=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,d=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],E=a.morphAttributes.color||[];let v=0;m===!0&&(v=1),_===!0&&(v=2),g===!0&&(v=3);let w=a.attributes.position.count*v,A=1;w>e.maxTextureSize&&(A=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);const T=new Float32Array(w*A*4*f),R=new pf(T,w,A,f);R.type=qn,R.needsUpdate=!0;const M=v*4;for(let P=0;P<f;P++){const L=d[P],k=x[P],V=E[P],X=w*A*4*P;for(let $=0;$<L.count;$++){const J=$*M;m===!0&&(r.fromBufferAttribute(L,$),T[X+J+0]=r.x,T[X+J+1]=r.y,T[X+J+2]=r.z,T[X+J+3]=0),_===!0&&(r.fromBufferAttribute(k,$),T[X+J+4]=r.x,T[X+J+5]=r.y,T[X+J+6]=r.z,T[X+J+7]=0),g===!0&&(r.fromBufferAttribute(V,$),T[X+J+8]=r.x,T[X+J+9]=r.y,T[X+J+10]=r.z,T[X+J+11]=V.itemSize===4?r.w:1)}}u={count:f,texture:R,size:new je(w,A)},i.set(a,u),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let m=0;for(let g=0;g<c.length;g++)m+=c[g];const _=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(n,"morphTargetBaseInfluence",_),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:s}}function D_(n,e,t,i){let r=new WeakMap;function s(l){const c=i.render.frame,h=l.geometry,f=e.get(l,h);if(r.get(f)!==c&&(e.update(f),r.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){const u=l.skeleton;r.get(u)!==c&&(u.update(),r.set(u,c))}return f}function o(){r=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:o}}const Rf=new Zt,Ku=new la(1,1),Cf=new pf,Pf=new sm,If=new Mf,Zu=[],Ju=[],Qu=new Float32Array(16),eh=new Float32Array(9),th=new Float32Array(4);function is(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=Zu[r];if(s===void 0&&(s=new Float32Array(r),Zu[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function zt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Bt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function ha(n,e){let t=Ju[e];t===void 0&&(t=new Int32Array(e),Ju[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function L_(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function U_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;n.uniform2fv(this.addr,e),Bt(t,e)}}function N_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(zt(t,e))return;n.uniform3fv(this.addr,e),Bt(t,e)}}function F_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;n.uniform4fv(this.addr,e),Bt(t,e)}}function O_(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(zt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Bt(t,e)}else{if(zt(t,i))return;th.set(i),n.uniformMatrix2fv(this.addr,!1,th),Bt(t,i)}}function z_(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(zt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Bt(t,e)}else{if(zt(t,i))return;eh.set(i),n.uniformMatrix3fv(this.addr,!1,eh),Bt(t,i)}}function B_(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(zt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Bt(t,e)}else{if(zt(t,i))return;Qu.set(i),n.uniformMatrix4fv(this.addr,!1,Qu),Bt(t,i)}}function k_(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function H_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;n.uniform2iv(this.addr,e),Bt(t,e)}}function G_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(zt(t,e))return;n.uniform3iv(this.addr,e),Bt(t,e)}}function V_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;n.uniform4iv(this.addr,e),Bt(t,e)}}function W_(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function X_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;n.uniform2uiv(this.addr,e),Bt(t,e)}}function q_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(zt(t,e))return;n.uniform3uiv(this.addr,e),Bt(t,e)}}function Y_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;n.uniform4uiv(this.addr,e),Bt(t,e)}}function $_(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(Ku.compareFunction=ff,s=Ku):s=Rf,t.setTexture2D(e||s,r)}function j_(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Pf,r)}function K_(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||If,r)}function Z_(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||Cf,r)}function J_(n){switch(n){case 5126:return L_;case 35664:return U_;case 35665:return N_;case 35666:return F_;case 35674:return O_;case 35675:return z_;case 35676:return B_;case 5124:case 35670:return k_;case 35667:case 35671:return H_;case 35668:case 35672:return G_;case 35669:case 35673:return V_;case 5125:return W_;case 36294:return X_;case 36295:return q_;case 36296:return Y_;case 35678:case 36198:case 36298:case 36306:case 35682:return $_;case 35679:case 36299:case 36307:return j_;case 35680:case 36300:case 36308:case 36293:return K_;case 36289:case 36303:case 36311:case 36292:return Z_}}function Q_(n,e){n.uniform1fv(this.addr,e)}function ev(n,e){const t=is(e,this.size,2);n.uniform2fv(this.addr,t)}function tv(n,e){const t=is(e,this.size,3);n.uniform3fv(this.addr,t)}function nv(n,e){const t=is(e,this.size,4);n.uniform4fv(this.addr,t)}function iv(n,e){const t=is(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function rv(n,e){const t=is(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function sv(n,e){const t=is(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function ov(n,e){n.uniform1iv(this.addr,e)}function av(n,e){n.uniform2iv(this.addr,e)}function lv(n,e){n.uniform3iv(this.addr,e)}function cv(n,e){n.uniform4iv(this.addr,e)}function uv(n,e){n.uniform1uiv(this.addr,e)}function hv(n,e){n.uniform2uiv(this.addr,e)}function fv(n,e){n.uniform3uiv(this.addr,e)}function dv(n,e){n.uniform4uiv(this.addr,e)}function pv(n,e,t){const i=this.cache,r=e.length,s=ha(t,r);zt(i,s)||(n.uniform1iv(this.addr,s),Bt(i,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||Rf,s[o])}function mv(n,e,t){const i=this.cache,r=e.length,s=ha(t,r);zt(i,s)||(n.uniform1iv(this.addr,s),Bt(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||Pf,s[o])}function gv(n,e,t){const i=this.cache,r=e.length,s=ha(t,r);zt(i,s)||(n.uniform1iv(this.addr,s),Bt(i,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||If,s[o])}function _v(n,e,t){const i=this.cache,r=e.length,s=ha(t,r);zt(i,s)||(n.uniform1iv(this.addr,s),Bt(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||Cf,s[o])}function vv(n){switch(n){case 5126:return Q_;case 35664:return ev;case 35665:return tv;case 35666:return nv;case 35674:return iv;case 35675:return rv;case 35676:return sv;case 5124:case 35670:return ov;case 35667:case 35671:return av;case 35668:case 35672:return lv;case 35669:case 35673:return cv;case 5125:return uv;case 36294:return hv;case 36295:return fv;case 36296:return dv;case 35678:case 36198:case 36298:case 36306:case 35682:return pv;case 35679:case 36299:case 36307:return mv;case 35680:case 36300:case 36308:case 36293:return gv;case 36289:case 36303:case 36311:case 36292:return _v}}class xv{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=J_(t.type)}}class Mv{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=vv(t.type)}}class Sv{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,t[a.id],i)}}}const Ya=/(\w+)(\])?(\[|\.)?/g;function nh(n,e){n.seq.push(e),n.map[e.id]=e}function yv(n,e,t){const i=n.name,r=i.length;for(Ya.lastIndex=0;;){const s=Ya.exec(i),o=Ya.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){nh(t,c===void 0?new xv(a,n,e):new Mv(a,n,e));break}else{let f=t.map[a];f===void 0&&(f=new Sv(a),nh(t,f)),t=f}}}class Ro{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);yv(s,o,this)}}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){const a=t[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in t&&i.push(o)}return i}}function ih(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const Ev=37297;let bv=0;function Tv(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}const rh=new Xe;function wv(n){it._getMatrix(rh,it.workingColorSpace,n);const e=`mat3( ${rh.elements.map(t=>t.toFixed(4))} )`;switch(it.getTransfer(n)){case Bo:return[e,"LinearTransferOETF"];case dt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function sh(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+Tv(n.getShaderSource(e),a)}else return s}function Av(n,e){const t=wv(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Rv(n,e){let t;switch(e){case gp:t="Linear";break;case _p:t="Reinhard";break;case vp:t="Cineon";break;case xp:t="ACESFilmic";break;case Sp:t="AgX";break;case yp:t="Neutral";break;case Mp:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Mo=new F;function Cv(){it.getLuminanceCoefficients(Mo);const n=Mo.x.toFixed(4),e=Mo.y.toFixed(4),t=Mo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Pv(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ys).join(`
`)}function Iv(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Dv(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),o=s.name;let a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function ys(n){return n!==""}function oh(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function ah(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Lv=/^[ \t]*#include +<([\w\d./]+)>/gm;function tc(n){return n.replace(Lv,Nv)}const Uv=new Map;function Nv(n,e){let t=Ye[e];if(t===void 0){const i=Uv.get(e);if(i!==void 0)t=Ye[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return tc(t)}const Fv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function lh(n){return n.replace(Fv,Ov)}function Ov(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function ch(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function zv(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===ia?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===jd?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===si&&(e="SHADOWMAP_TYPE_VSM"),e}function Bv(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case qr:case Yr:e="ENVMAP_TYPE_CUBE";break;case ra:e="ENVMAP_TYPE_CUBE_UV";break}return e}function kv(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Yr&&(e="ENVMAP_MODE_REFRACTION"),e}function Hv(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Tc:e="ENVMAP_BLENDING_MULTIPLY";break;case pp:e="ENVMAP_BLENDING_MIX";break;case mp:e="ENVMAP_BLENDING_ADD";break}return e}function Gv(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Vv(n,e,t,i){const r=n.getContext(),s=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=zv(t),c=Bv(t),h=kv(t),f=Hv(t),u=Gv(t),p=Pv(t),m=Iv(s),_=r.createProgram();let g,d,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(ys).join(`
`),g.length>0&&(g+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(ys).join(`
`),d.length>0&&(d+=`
`)):(g=[ch(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ys).join(`
`),d=[ch(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ui?"#define TONE_MAPPING":"",t.toneMapping!==Ui?Ye.tonemapping_pars_fragment:"",t.toneMapping!==Ui?Rv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ye.colorspace_pars_fragment,Av("linearToOutputTexel",t.outputColorSpace),Cv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ys).join(`
`)),o=tc(o),o=oh(o,t),o=ah(o,t),a=tc(a),a=oh(a,t),a=ah(a,t),o=lh(o),a=lh(a),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,g=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,d=["#define varying in",t.glslVersion===gu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===gu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);const E=x+g+o,v=x+d+a,w=ih(r,r.VERTEX_SHADER,E),A=ih(r,r.FRAGMENT_SHADER,v);r.attachShader(_,w),r.attachShader(_,A),t.index0AttributeName!==void 0?r.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(_,0,"position"),r.linkProgram(_);function T(P){if(n.debug.checkShaderErrors){const L=r.getProgramInfoLog(_)||"",k=r.getShaderInfoLog(w)||"",V=r.getShaderInfoLog(A)||"",X=L.trim(),$=k.trim(),J=V.trim();let W=!0,le=!0;if(r.getProgramParameter(_,r.LINK_STATUS)===!1)if(W=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,_,w,A);else{const he=sh(r,w,"vertex"),ye=sh(r,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(_,r.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+X+`
`+he+`
`+ye)}else X!==""?console.warn("THREE.WebGLProgram: Program Info Log:",X):($===""||J==="")&&(le=!1);le&&(P.diagnostics={runnable:W,programLog:X,vertexShader:{log:$,prefix:g},fragmentShader:{log:J,prefix:d}})}r.deleteShader(w),r.deleteShader(A),R=new Ro(r,_),M=Dv(r,_)}let R;this.getUniforms=function(){return R===void 0&&T(this),R};let M;this.getAttributes=function(){return M===void 0&&T(this),M};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=r.getProgramParameter(_,Ev)),S},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=bv++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=w,this.fragmentShader=A,this}let Wv=0;class Xv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new qv(e),t.set(e,i)),i}}class qv{constructor(e){this.id=Wv++,this.code=e,this.usedTimes=0}}function Yv(n,e,t,i,r,s,o){const a=new Fc,l=new Xv,c=new Set,h=[],f=r.logarithmicDepthBuffer,u=r.vertexTextures;let p=r.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(M){return c.add(M),M===0?"uv":`uv${M}`}function g(M,S,P,L,k){const V=L.fog,X=k.geometry,$=M.isMeshStandardMaterial?L.environment:null,J=(M.isMeshStandardMaterial?t:e).get(M.envMap||$),W=J&&J.mapping===ra?J.image.height:null,le=m[M.type];M.precision!==null&&(p=r.getMaxPrecision(M.precision),p!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",p,"instead."));const he=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,ye=he!==void 0?he.length:0;let He=0;X.morphAttributes.position!==void 0&&(He=1),X.morphAttributes.normal!==void 0&&(He=2),X.morphAttributes.color!==void 0&&(He=3);let tt,rt,Je,Z;if(le){const lt=Gn[le];tt=lt.vertexShader,rt=lt.fragmentShader}else tt=M.vertexShader,rt=M.fragmentShader,l.update(M),Je=l.getVertexShaderID(M),Z=l.getFragmentShaderID(M);const te=n.getRenderTarget(),Me=n.state.buffers.depth.getReversed(),Be=k.isInstancedMesh===!0,Ie=k.isBatchedMesh===!0,Qe=!!M.map,$t=!!M.matcap,D=!!J,St=!!M.aoMap,Ve=!!M.lightMap,Oe=!!M.bumpMap,be=!!M.normalMap,yt=!!M.displacementMap,Te=!!M.emissiveMap,qe=!!M.metalnessMap,kt=!!M.roughnessMap,Pt=M.anisotropy>0,C=M.clearcoat>0,y=M.dispersion>0,H=M.iridescence>0,K=M.sheen>0,ne=M.transmission>0,j=Pt&&!!M.anisotropyMap,Ce=C&&!!M.clearcoatMap,ce=C&&!!M.clearcoatNormalMap,we=C&&!!M.clearcoatRoughnessMap,Ae=H&&!!M.iridescenceMap,oe=H&&!!M.iridescenceThicknessMap,ge=K&&!!M.sheenColorMap,Fe=K&&!!M.sheenRoughnessMap,Re=!!M.specularMap,de=!!M.specularColorMap,We=!!M.specularIntensityMap,U=ne&&!!M.transmissionMap,ae=ne&&!!M.thicknessMap,ue=!!M.gradientMap,xe=!!M.alphaMap,re=M.alphaTest>0,Q=!!M.alphaHash,Ee=!!M.extensions;let Ge=Ui;M.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(Ge=n.toneMapping);const vt={shaderID:le,shaderType:M.type,shaderName:M.name,vertexShader:tt,fragmentShader:rt,defines:M.defines,customVertexShaderID:Je,customFragmentShaderID:Z,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:p,batching:Ie,batchingColor:Ie&&k._colorsTexture!==null,instancing:Be,instancingColor:Be&&k.instanceColor!==null,instancingMorph:Be&&k.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:te===null?n.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:$r,alphaToCoverage:!!M.alphaToCoverage,map:Qe,matcap:$t,envMap:D,envMapMode:D&&J.mapping,envMapCubeUVHeight:W,aoMap:St,lightMap:Ve,bumpMap:Oe,normalMap:be,displacementMap:u&&yt,emissiveMap:Te,normalMapObjectSpace:be&&M.normalMapType===wp,normalMapTangentSpace:be&&M.normalMapType===Dc,metalnessMap:qe,roughnessMap:kt,anisotropy:Pt,anisotropyMap:j,clearcoat:C,clearcoatMap:Ce,clearcoatNormalMap:ce,clearcoatRoughnessMap:we,dispersion:y,iridescence:H,iridescenceMap:Ae,iridescenceThicknessMap:oe,sheen:K,sheenColorMap:ge,sheenRoughnessMap:Fe,specularMap:Re,specularColorMap:de,specularIntensityMap:We,transmission:ne,transmissionMap:U,thicknessMap:ae,gradientMap:ue,opaque:M.transparent===!1&&M.blending===Br&&M.alphaToCoverage===!1,alphaMap:xe,alphaTest:re,alphaHash:Q,combine:M.combine,mapUv:Qe&&_(M.map.channel),aoMapUv:St&&_(M.aoMap.channel),lightMapUv:Ve&&_(M.lightMap.channel),bumpMapUv:Oe&&_(M.bumpMap.channel),normalMapUv:be&&_(M.normalMap.channel),displacementMapUv:yt&&_(M.displacementMap.channel),emissiveMapUv:Te&&_(M.emissiveMap.channel),metalnessMapUv:qe&&_(M.metalnessMap.channel),roughnessMapUv:kt&&_(M.roughnessMap.channel),anisotropyMapUv:j&&_(M.anisotropyMap.channel),clearcoatMapUv:Ce&&_(M.clearcoatMap.channel),clearcoatNormalMapUv:ce&&_(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:we&&_(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Ae&&_(M.iridescenceMap.channel),iridescenceThicknessMapUv:oe&&_(M.iridescenceThicknessMap.channel),sheenColorMapUv:ge&&_(M.sheenColorMap.channel),sheenRoughnessMapUv:Fe&&_(M.sheenRoughnessMap.channel),specularMapUv:Re&&_(M.specularMap.channel),specularColorMapUv:de&&_(M.specularColorMap.channel),specularIntensityMapUv:We&&_(M.specularIntensityMap.channel),transmissionMapUv:U&&_(M.transmissionMap.channel),thicknessMapUv:ae&&_(M.thicknessMap.channel),alphaMapUv:xe&&_(M.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(be||Pt),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!X.attributes.uv&&(Qe||xe),fog:!!V,useFog:M.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Me,skinning:k.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:ye,morphTextureStride:He,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ge,decodeVideoTexture:Qe&&M.map.isVideoTexture===!0&&it.getTransfer(M.map.colorSpace)===dt,decodeVideoTextureEmissive:Te&&M.emissiveMap.isVideoTexture===!0&&it.getTransfer(M.emissiveMap.colorSpace)===dt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Wn,flipSided:M.side===cn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Ee&&M.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ee&&M.extensions.multiDraw===!0||Ie)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return vt.vertexUv1s=c.has(1),vt.vertexUv2s=c.has(2),vt.vertexUv3s=c.has(3),c.clear(),vt}function d(M){const S=[];if(M.shaderID?S.push(M.shaderID):(S.push(M.customVertexShaderID),S.push(M.customFragmentShaderID)),M.defines!==void 0)for(const P in M.defines)S.push(P),S.push(M.defines[P]);return M.isRawShaderMaterial===!1&&(x(S,M),E(S,M),S.push(n.outputColorSpace)),S.push(M.customProgramCacheKey),S.join()}function x(M,S){M.push(S.precision),M.push(S.outputColorSpace),M.push(S.envMapMode),M.push(S.envMapCubeUVHeight),M.push(S.mapUv),M.push(S.alphaMapUv),M.push(S.lightMapUv),M.push(S.aoMapUv),M.push(S.bumpMapUv),M.push(S.normalMapUv),M.push(S.displacementMapUv),M.push(S.emissiveMapUv),M.push(S.metalnessMapUv),M.push(S.roughnessMapUv),M.push(S.anisotropyMapUv),M.push(S.clearcoatMapUv),M.push(S.clearcoatNormalMapUv),M.push(S.clearcoatRoughnessMapUv),M.push(S.iridescenceMapUv),M.push(S.iridescenceThicknessMapUv),M.push(S.sheenColorMapUv),M.push(S.sheenRoughnessMapUv),M.push(S.specularMapUv),M.push(S.specularColorMapUv),M.push(S.specularIntensityMapUv),M.push(S.transmissionMapUv),M.push(S.thicknessMapUv),M.push(S.combine),M.push(S.fogExp2),M.push(S.sizeAttenuation),M.push(S.morphTargetsCount),M.push(S.morphAttributeCount),M.push(S.numDirLights),M.push(S.numPointLights),M.push(S.numSpotLights),M.push(S.numSpotLightMaps),M.push(S.numHemiLights),M.push(S.numRectAreaLights),M.push(S.numDirLightShadows),M.push(S.numPointLightShadows),M.push(S.numSpotLightShadows),M.push(S.numSpotLightShadowsWithMaps),M.push(S.numLightProbes),M.push(S.shadowMapType),M.push(S.toneMapping),M.push(S.numClippingPlanes),M.push(S.numClipIntersection),M.push(S.depthPacking)}function E(M,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),S.gradientMap&&a.enable(22),M.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),M.push(a.mask)}function v(M){const S=m[M.type];let P;if(S){const L=Gn[S];P=vm.clone(L.uniforms)}else P=M.uniforms;return P}function w(M,S){let P;for(let L=0,k=h.length;L<k;L++){const V=h[L];if(V.cacheKey===S){P=V,++P.usedTimes;break}}return P===void 0&&(P=new Vv(n,S,M,s),h.push(P)),P}function A(M){if(--M.usedTimes===0){const S=h.indexOf(M);h[S]=h[h.length-1],h.pop(),M.destroy()}}function T(M){l.remove(M)}function R(){l.dispose()}return{getParameters:g,getProgramCacheKey:d,getUniforms:v,acquireProgram:w,releaseProgram:A,releaseShaderCache:T,programs:h,dispose:R}}function $v(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,l){n.get(o)[a]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function jv(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function uh(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function hh(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(f,u,p,m,_,g){let d=n[e];return d===void 0?(d={id:f.id,object:f,geometry:u,material:p,groupOrder:m,renderOrder:f.renderOrder,z:_,group:g},n[e]=d):(d.id=f.id,d.object=f,d.geometry=u,d.material=p,d.groupOrder=m,d.renderOrder=f.renderOrder,d.z=_,d.group=g),e++,d}function a(f,u,p,m,_,g){const d=o(f,u,p,m,_,g);p.transmission>0?i.push(d):p.transparent===!0?r.push(d):t.push(d)}function l(f,u,p,m,_,g){const d=o(f,u,p,m,_,g);p.transmission>0?i.unshift(d):p.transparent===!0?r.unshift(d):t.unshift(d)}function c(f,u){t.length>1&&t.sort(f||jv),i.length>1&&i.sort(u||uh),r.length>1&&r.sort(u||uh)}function h(){for(let f=e,u=n.length;f<u;f++){const p=n[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:a,unshift:l,finish:h,sort:c}}function Kv(){let n=new WeakMap;function e(i,r){const s=n.get(i);let o;return s===void 0?(o=new hh,n.set(i,[o])):r>=s.length?(o=new hh,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function Zv(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new F,color:new $e};break;case"SpotLight":t={position:new F,direction:new F,color:new $e,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new $e,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new $e,groundColor:new $e};break;case"RectAreaLight":t={color:new $e,position:new F,halfWidth:new F,halfHeight:new F};break}return n[e.id]=t,t}}}function Jv(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new je};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new je};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new je,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let Qv=0;function ex(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function tx(n){const e=new Zv,t=Jv(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new F);const r=new F,s=new ht,o=new ht;function a(c){let h=0,f=0,u=0;for(let M=0;M<9;M++)i.probe[M].set(0,0,0);let p=0,m=0,_=0,g=0,d=0,x=0,E=0,v=0,w=0,A=0,T=0;c.sort(ex);for(let M=0,S=c.length;M<S;M++){const P=c[M],L=P.color,k=P.intensity,V=P.distance,X=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=L.r*k,f+=L.g*k,u+=L.b*k;else if(P.isLightProbe){for(let $=0;$<9;$++)i.probe[$].addScaledVector(P.sh.coefficients[$],k);T++}else if(P.isDirectionalLight){const $=e.get(P);if($.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const J=P.shadow,W=t.get(P);W.shadowIntensity=J.intensity,W.shadowBias=J.bias,W.shadowNormalBias=J.normalBias,W.shadowRadius=J.radius,W.shadowMapSize=J.mapSize,i.directionalShadow[p]=W,i.directionalShadowMap[p]=X,i.directionalShadowMatrix[p]=P.shadow.matrix,x++}i.directional[p]=$,p++}else if(P.isSpotLight){const $=e.get(P);$.position.setFromMatrixPosition(P.matrixWorld),$.color.copy(L).multiplyScalar(k),$.distance=V,$.coneCos=Math.cos(P.angle),$.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),$.decay=P.decay,i.spot[_]=$;const J=P.shadow;if(P.map&&(i.spotLightMap[w]=P.map,w++,J.updateMatrices(P),P.castShadow&&A++),i.spotLightMatrix[_]=J.matrix,P.castShadow){const W=t.get(P);W.shadowIntensity=J.intensity,W.shadowBias=J.bias,W.shadowNormalBias=J.normalBias,W.shadowRadius=J.radius,W.shadowMapSize=J.mapSize,i.spotShadow[_]=W,i.spotShadowMap[_]=X,v++}_++}else if(P.isRectAreaLight){const $=e.get(P);$.color.copy(L).multiplyScalar(k),$.halfWidth.set(P.width*.5,0,0),$.halfHeight.set(0,P.height*.5,0),i.rectArea[g]=$,g++}else if(P.isPointLight){const $=e.get(P);if($.color.copy(P.color).multiplyScalar(P.intensity),$.distance=P.distance,$.decay=P.decay,P.castShadow){const J=P.shadow,W=t.get(P);W.shadowIntensity=J.intensity,W.shadowBias=J.bias,W.shadowNormalBias=J.normalBias,W.shadowRadius=J.radius,W.shadowMapSize=J.mapSize,W.shadowCameraNear=J.camera.near,W.shadowCameraFar=J.camera.far,i.pointShadow[m]=W,i.pointShadowMap[m]=X,i.pointShadowMatrix[m]=P.shadow.matrix,E++}i.point[m]=$,m++}else if(P.isHemisphereLight){const $=e.get(P);$.skyColor.copy(P.color).multiplyScalar(k),$.groundColor.copy(P.groundColor).multiplyScalar(k),i.hemi[d]=$,d++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=fe.LTC_FLOAT_1,i.rectAreaLTC2=fe.LTC_FLOAT_2):(i.rectAreaLTC1=fe.LTC_HALF_1,i.rectAreaLTC2=fe.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=u;const R=i.hash;(R.directionalLength!==p||R.pointLength!==m||R.spotLength!==_||R.rectAreaLength!==g||R.hemiLength!==d||R.numDirectionalShadows!==x||R.numPointShadows!==E||R.numSpotShadows!==v||R.numSpotMaps!==w||R.numLightProbes!==T)&&(i.directional.length=p,i.spot.length=_,i.rectArea.length=g,i.point.length=m,i.hemi.length=d,i.directionalShadow.length=x,i.directionalShadowMap.length=x,i.pointShadow.length=E,i.pointShadowMap.length=E,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=x,i.pointShadowMatrix.length=E,i.spotLightMatrix.length=v+w-A,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=T,R.directionalLength=p,R.pointLength=m,R.spotLength=_,R.rectAreaLength=g,R.hemiLength=d,R.numDirectionalShadows=x,R.numPointShadows=E,R.numSpotShadows=v,R.numSpotMaps=w,R.numLightProbes=T,i.version=Qv++)}function l(c,h){let f=0,u=0,p=0,m=0,_=0;const g=h.matrixWorldInverse;for(let d=0,x=c.length;d<x;d++){const E=c[d];if(E.isDirectionalLight){const v=i.directional[f];v.direction.setFromMatrixPosition(E.matrixWorld),r.setFromMatrixPosition(E.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(g),f++}else if(E.isSpotLight){const v=i.spot[p];v.position.setFromMatrixPosition(E.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(E.matrixWorld),r.setFromMatrixPosition(E.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(g),p++}else if(E.isRectAreaLight){const v=i.rectArea[m];v.position.setFromMatrixPosition(E.matrixWorld),v.position.applyMatrix4(g),o.identity(),s.copy(E.matrixWorld),s.premultiply(g),o.extractRotation(s),v.halfWidth.set(E.width*.5,0,0),v.halfHeight.set(0,E.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),m++}else if(E.isPointLight){const v=i.point[u];v.position.setFromMatrixPosition(E.matrixWorld),v.position.applyMatrix4(g),u++}else if(E.isHemisphereLight){const v=i.hemi[_];v.direction.setFromMatrixPosition(E.matrixWorld),v.direction.transformDirection(g),_++}}}return{setup:a,setupView:l,state:i}}function fh(n){const e=new tx(n),t=[],i=[];function r(h){c.camera=h,t.length=0,i.length=0}function s(h){t.push(h)}function o(h){i.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}const c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function nx(n){let e=new WeakMap;function t(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new fh(n),e.set(r,[a])):s>=o.length?(a=new fh(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}const ix=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,rx=`uniform sampler2D shadow_pass;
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
}`;function sx(n,e,t){let i=new oa;const r=new je,s=new je,o=new Rt,a=new Rm({depthPacking:Tp}),l=new Cm,c={},h=t.maxTextureSize,f={[Fi]:cn,[cn]:Fi,[Wn]:Wn},u=new gi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new je},radius:{value:4}},vertexShader:ix,fragmentShader:rx}),p=u.clone();p.defines.HORIZONTAL_PASS=1;const m=new rn;m.setAttribute("position",new Tn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Ut(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ia;let d=this.type;this.render=function(A,T,R){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;const M=n.getRenderTarget(),S=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),L=n.state;L.setBlending(Li),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);const k=d!==si&&this.type===si,V=d===si&&this.type!==si;for(let X=0,$=A.length;X<$;X++){const J=A[X],W=J.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;r.copy(W.mapSize);const le=W.getFrameExtents();if(r.multiply(le),s.copy(W.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/le.x),r.x=s.x*le.x,W.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/le.y),r.y=s.y*le.y,W.mapSize.y=s.y)),W.map===null||k===!0||V===!0){const ye=this.type!==si?{minFilter:vn,magFilter:vn}:{};W.map!==null&&W.map.dispose(),W.map=new mi(r.x,r.y,ye),W.map.texture.name=J.name+".shadowMap",W.camera.updateProjectionMatrix()}n.setRenderTarget(W.map),n.clear();const he=W.getViewportCount();for(let ye=0;ye<he;ye++){const He=W.getViewport(ye);o.set(s.x*He.x,s.y*He.y,s.x*He.z,s.y*He.w),L.viewport(o),W.updateMatrices(J,ye),i=W.getFrustum(),v(T,R,W.camera,J,this.type)}W.isPointLightShadow!==!0&&this.type===si&&x(W,R),W.needsUpdate=!1}d=this.type,g.needsUpdate=!1,n.setRenderTarget(M,S,P)};function x(A,T){const R=e.update(_);u.defines.VSM_SAMPLES!==A.blurSamples&&(u.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new mi(r.x,r.y)),u.uniforms.shadow_pass.value=A.map.texture,u.uniforms.resolution.value=A.mapSize,u.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(T,null,R,u,_,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value=A.mapSize,p.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(T,null,R,p,_,null)}function E(A,T,R,M){let S=null;const P=R.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(P!==void 0)S=P;else if(S=R.isPointLight===!0?l:a,n.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){const L=S.uuid,k=T.uuid;let V=c[L];V===void 0&&(V={},c[L]=V);let X=V[k];X===void 0&&(X=S.clone(),V[k]=X,T.addEventListener("dispose",w)),S=X}if(S.visible=T.visible,S.wireframe=T.wireframe,M===si?S.side=T.shadowSide!==null?T.shadowSide:T.side:S.side=T.shadowSide!==null?T.shadowSide:f[T.side],S.alphaMap=T.alphaMap,S.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,S.map=T.map,S.clipShadows=T.clipShadows,S.clippingPlanes=T.clippingPlanes,S.clipIntersection=T.clipIntersection,S.displacementMap=T.displacementMap,S.displacementScale=T.displacementScale,S.displacementBias=T.displacementBias,S.wireframeLinewidth=T.wireframeLinewidth,S.linewidth=T.linewidth,R.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const L=n.properties.get(S);L.light=R}return S}function v(A,T,R,M,S){if(A.visible===!1)return;if(A.layers.test(T.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&S===si)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,A.matrixWorld);const k=e.update(A),V=A.material;if(Array.isArray(V)){const X=k.groups;for(let $=0,J=X.length;$<J;$++){const W=X[$],le=V[W.materialIndex];if(le&&le.visible){const he=E(A,le,M,S);A.onBeforeShadow(n,A,T,R,k,he,W),n.renderBufferDirect(R,null,k,he,A,W),A.onAfterShadow(n,A,T,R,k,he,W)}}}else if(V.visible){const X=E(A,V,M,S);A.onBeforeShadow(n,A,T,R,k,X,null),n.renderBufferDirect(R,null,k,X,A,null),A.onAfterShadow(n,A,T,R,k,X,null)}}const L=A.children;for(let k=0,V=L.length;k<V;k++)v(L[k],T,R,M,S)}function w(A){A.target.removeEventListener("dispose",w);for(const R in c){const M=c[R],S=A.target.uuid;S in M&&(M[S].dispose(),delete M[S])}}}const ox={[ml]:gl,[_l]:Ml,[vl]:Sl,[Xr]:xl,[gl]:ml,[Ml]:_l,[Sl]:vl,[xl]:Xr};function ax(n,e){function t(){let U=!1;const ae=new Rt;let ue=null;const xe=new Rt(0,0,0,0);return{setMask:function(re){ue!==re&&!U&&(n.colorMask(re,re,re,re),ue=re)},setLocked:function(re){U=re},setClear:function(re,Q,Ee,Ge,vt){vt===!0&&(re*=Ge,Q*=Ge,Ee*=Ge),ae.set(re,Q,Ee,Ge),xe.equals(ae)===!1&&(n.clearColor(re,Q,Ee,Ge),xe.copy(ae))},reset:function(){U=!1,ue=null,xe.set(-1,0,0,0)}}}function i(){let U=!1,ae=!1,ue=null,xe=null,re=null;return{setReversed:function(Q){if(ae!==Q){const Ee=e.get("EXT_clip_control");Q?Ee.clipControlEXT(Ee.LOWER_LEFT_EXT,Ee.ZERO_TO_ONE_EXT):Ee.clipControlEXT(Ee.LOWER_LEFT_EXT,Ee.NEGATIVE_ONE_TO_ONE_EXT),ae=Q;const Ge=re;re=null,this.setClear(Ge)}},getReversed:function(){return ae},setTest:function(Q){Q?te(n.DEPTH_TEST):Me(n.DEPTH_TEST)},setMask:function(Q){ue!==Q&&!U&&(n.depthMask(Q),ue=Q)},setFunc:function(Q){if(ae&&(Q=ox[Q]),xe!==Q){switch(Q){case ml:n.depthFunc(n.NEVER);break;case gl:n.depthFunc(n.ALWAYS);break;case _l:n.depthFunc(n.LESS);break;case Xr:n.depthFunc(n.LEQUAL);break;case vl:n.depthFunc(n.EQUAL);break;case xl:n.depthFunc(n.GEQUAL);break;case Ml:n.depthFunc(n.GREATER);break;case Sl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}xe=Q}},setLocked:function(Q){U=Q},setClear:function(Q){re!==Q&&(ae&&(Q=1-Q),n.clearDepth(Q),re=Q)},reset:function(){U=!1,ue=null,xe=null,re=null,ae=!1}}}function r(){let U=!1,ae=null,ue=null,xe=null,re=null,Q=null,Ee=null,Ge=null,vt=null;return{setTest:function(lt){U||(lt?te(n.STENCIL_TEST):Me(n.STENCIL_TEST))},setMask:function(lt){ae!==lt&&!U&&(n.stencilMask(lt),ae=lt)},setFunc:function(lt,Qn,Hn){(ue!==lt||xe!==Qn||re!==Hn)&&(n.stencilFunc(lt,Qn,Hn),ue=lt,xe=Qn,re=Hn)},setOp:function(lt,Qn,Hn){(Q!==lt||Ee!==Qn||Ge!==Hn)&&(n.stencilOp(lt,Qn,Hn),Q=lt,Ee=Qn,Ge=Hn)},setLocked:function(lt){U=lt},setClear:function(lt){vt!==lt&&(n.clearStencil(lt),vt=lt)},reset:function(){U=!1,ae=null,ue=null,xe=null,re=null,Q=null,Ee=null,Ge=null,vt=null}}}const s=new t,o=new i,a=new r,l=new WeakMap,c=new WeakMap;let h={},f={},u=new WeakMap,p=[],m=null,_=!1,g=null,d=null,x=null,E=null,v=null,w=null,A=null,T=new $e(0,0,0),R=0,M=!1,S=null,P=null,L=null,k=null,V=null;const X=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let $=!1,J=0;const W=n.getParameter(n.VERSION);W.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(W)[1]),$=J>=1):W.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),$=J>=2);let le=null,he={};const ye=n.getParameter(n.SCISSOR_BOX),He=n.getParameter(n.VIEWPORT),tt=new Rt().fromArray(ye),rt=new Rt().fromArray(He);function Je(U,ae,ue,xe){const re=new Uint8Array(4),Q=n.createTexture();n.bindTexture(U,Q),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ee=0;Ee<ue;Ee++)U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY?n.texImage3D(ae,0,n.RGBA,1,1,xe,0,n.RGBA,n.UNSIGNED_BYTE,re):n.texImage2D(ae+Ee,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,re);return Q}const Z={};Z[n.TEXTURE_2D]=Je(n.TEXTURE_2D,n.TEXTURE_2D,1),Z[n.TEXTURE_CUBE_MAP]=Je(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[n.TEXTURE_2D_ARRAY]=Je(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Z[n.TEXTURE_3D]=Je(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),te(n.DEPTH_TEST),o.setFunc(Xr),Oe(!1),be(uu),te(n.CULL_FACE),St(Li);function te(U){h[U]!==!0&&(n.enable(U),h[U]=!0)}function Me(U){h[U]!==!1&&(n.disable(U),h[U]=!1)}function Be(U,ae){return f[U]!==ae?(n.bindFramebuffer(U,ae),f[U]=ae,U===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=ae),U===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=ae),!0):!1}function Ie(U,ae){let ue=p,xe=!1;if(U){ue=u.get(ae),ue===void 0&&(ue=[],u.set(ae,ue));const re=U.textures;if(ue.length!==re.length||ue[0]!==n.COLOR_ATTACHMENT0){for(let Q=0,Ee=re.length;Q<Ee;Q++)ue[Q]=n.COLOR_ATTACHMENT0+Q;ue.length=re.length,xe=!0}}else ue[0]!==n.BACK&&(ue[0]=n.BACK,xe=!0);xe&&n.drawBuffers(ue)}function Qe(U){return m!==U?(n.useProgram(U),m=U,!0):!1}const $t={[ji]:n.FUNC_ADD,[Zd]:n.FUNC_SUBTRACT,[Jd]:n.FUNC_REVERSE_SUBTRACT};$t[Qd]=n.MIN,$t[ep]=n.MAX;const D={[tp]:n.ZERO,[np]:n.ONE,[ip]:n.SRC_COLOR,[dl]:n.SRC_ALPHA,[cp]:n.SRC_ALPHA_SATURATE,[ap]:n.DST_COLOR,[sp]:n.DST_ALPHA,[rp]:n.ONE_MINUS_SRC_COLOR,[pl]:n.ONE_MINUS_SRC_ALPHA,[lp]:n.ONE_MINUS_DST_COLOR,[op]:n.ONE_MINUS_DST_ALPHA,[up]:n.CONSTANT_COLOR,[hp]:n.ONE_MINUS_CONSTANT_COLOR,[fp]:n.CONSTANT_ALPHA,[dp]:n.ONE_MINUS_CONSTANT_ALPHA};function St(U,ae,ue,xe,re,Q,Ee,Ge,vt,lt){if(U===Li){_===!0&&(Me(n.BLEND),_=!1);return}if(_===!1&&(te(n.BLEND),_=!0),U!==Kd){if(U!==g||lt!==M){if((d!==ji||v!==ji)&&(n.blendEquation(n.FUNC_ADD),d=ji,v=ji),lt)switch(U){case Br:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case hu:n.blendFunc(n.ONE,n.ONE);break;case fu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case du:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Br:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case hu:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case fu:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case du:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}x=null,E=null,w=null,A=null,T.set(0,0,0),R=0,g=U,M=lt}return}re=re||ae,Q=Q||ue,Ee=Ee||xe,(ae!==d||re!==v)&&(n.blendEquationSeparate($t[ae],$t[re]),d=ae,v=re),(ue!==x||xe!==E||Q!==w||Ee!==A)&&(n.blendFuncSeparate(D[ue],D[xe],D[Q],D[Ee]),x=ue,E=xe,w=Q,A=Ee),(Ge.equals(T)===!1||vt!==R)&&(n.blendColor(Ge.r,Ge.g,Ge.b,vt),T.copy(Ge),R=vt),g=U,M=!1}function Ve(U,ae){U.side===Wn?Me(n.CULL_FACE):te(n.CULL_FACE);let ue=U.side===cn;ae&&(ue=!ue),Oe(ue),U.blending===Br&&U.transparent===!1?St(Li):St(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),s.setMask(U.colorWrite);const xe=U.stencilWrite;a.setTest(xe),xe&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Te(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?te(n.SAMPLE_ALPHA_TO_COVERAGE):Me(n.SAMPLE_ALPHA_TO_COVERAGE)}function Oe(U){S!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),S=U)}function be(U){U!==qd?(te(n.CULL_FACE),U!==P&&(U===uu?n.cullFace(n.BACK):U===Yd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Me(n.CULL_FACE),P=U}function yt(U){U!==L&&($&&n.lineWidth(U),L=U)}function Te(U,ae,ue){U?(te(n.POLYGON_OFFSET_FILL),(k!==ae||V!==ue)&&(n.polygonOffset(ae,ue),k=ae,V=ue)):Me(n.POLYGON_OFFSET_FILL)}function qe(U){U?te(n.SCISSOR_TEST):Me(n.SCISSOR_TEST)}function kt(U){U===void 0&&(U=n.TEXTURE0+X-1),le!==U&&(n.activeTexture(U),le=U)}function Pt(U,ae,ue){ue===void 0&&(le===null?ue=n.TEXTURE0+X-1:ue=le);let xe=he[ue];xe===void 0&&(xe={type:void 0,texture:void 0},he[ue]=xe),(xe.type!==U||xe.texture!==ae)&&(le!==ue&&(n.activeTexture(ue),le=ue),n.bindTexture(U,ae||Z[U]),xe.type=U,xe.texture=ae)}function C(){const U=he[le];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function y(){try{n.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function H(){try{n.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function K(){try{n.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ne(){try{n.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function j(){try{n.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ce(){try{n.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ce(){try{n.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function we(){try{n.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ae(){try{n.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function oe(){try{n.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ge(U){tt.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),tt.copy(U))}function Fe(U){rt.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),rt.copy(U))}function Re(U,ae){let ue=c.get(ae);ue===void 0&&(ue=new WeakMap,c.set(ae,ue));let xe=ue.get(U);xe===void 0&&(xe=n.getUniformBlockIndex(ae,U.name),ue.set(U,xe))}function de(U,ae){const xe=c.get(ae).get(U);l.get(ae)!==xe&&(n.uniformBlockBinding(ae,xe,U.__bindingPointIndex),l.set(ae,xe))}function We(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},le=null,he={},f={},u=new WeakMap,p=[],m=null,_=!1,g=null,d=null,x=null,E=null,v=null,w=null,A=null,T=new $e(0,0,0),R=0,M=!1,S=null,P=null,L=null,k=null,V=null,tt.set(0,0,n.canvas.width,n.canvas.height),rt.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:te,disable:Me,bindFramebuffer:Be,drawBuffers:Ie,useProgram:Qe,setBlending:St,setMaterial:Ve,setFlipSided:Oe,setCullFace:be,setLineWidth:yt,setPolygonOffset:Te,setScissorTest:qe,activeTexture:kt,bindTexture:Pt,unbindTexture:C,compressedTexImage2D:y,compressedTexImage3D:H,texImage2D:Ae,texImage3D:oe,updateUBOMapping:Re,uniformBlockBinding:de,texStorage2D:ce,texStorage3D:we,texSubImage2D:K,texSubImage3D:ne,compressedTexSubImage2D:j,compressedTexSubImage3D:Ce,scissor:ge,viewport:Fe,reset:We}}function lx(n,e,t,i,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new je,h=new WeakMap;let f;const u=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(C,y){return p?new OffscreenCanvas(C,y):Ho("canvas")}function _(C,y,H){let K=1;const ne=Pt(C);if((ne.width>H||ne.height>H)&&(K=H/Math.max(ne.width,ne.height)),K<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const j=Math.floor(K*ne.width),Ce=Math.floor(K*ne.height);f===void 0&&(f=m(j,Ce));const ce=y?m(j,Ce):f;return ce.width=j,ce.height=Ce,ce.getContext("2d").drawImage(C,0,0,j,Ce),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+j+"x"+Ce+")."),ce}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),C;return C}function g(C){return C.generateMipmaps}function d(C){n.generateMipmap(C)}function x(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function E(C,y,H,K,ne=!1){if(C!==null){if(n[C]!==void 0)return n[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let j=y;if(y===n.RED&&(H===n.FLOAT&&(j=n.R32F),H===n.HALF_FLOAT&&(j=n.R16F),H===n.UNSIGNED_BYTE&&(j=n.R8)),y===n.RED_INTEGER&&(H===n.UNSIGNED_BYTE&&(j=n.R8UI),H===n.UNSIGNED_SHORT&&(j=n.R16UI),H===n.UNSIGNED_INT&&(j=n.R32UI),H===n.BYTE&&(j=n.R8I),H===n.SHORT&&(j=n.R16I),H===n.INT&&(j=n.R32I)),y===n.RG&&(H===n.FLOAT&&(j=n.RG32F),H===n.HALF_FLOAT&&(j=n.RG16F),H===n.UNSIGNED_BYTE&&(j=n.RG8)),y===n.RG_INTEGER&&(H===n.UNSIGNED_BYTE&&(j=n.RG8UI),H===n.UNSIGNED_SHORT&&(j=n.RG16UI),H===n.UNSIGNED_INT&&(j=n.RG32UI),H===n.BYTE&&(j=n.RG8I),H===n.SHORT&&(j=n.RG16I),H===n.INT&&(j=n.RG32I)),y===n.RGB_INTEGER&&(H===n.UNSIGNED_BYTE&&(j=n.RGB8UI),H===n.UNSIGNED_SHORT&&(j=n.RGB16UI),H===n.UNSIGNED_INT&&(j=n.RGB32UI),H===n.BYTE&&(j=n.RGB8I),H===n.SHORT&&(j=n.RGB16I),H===n.INT&&(j=n.RGB32I)),y===n.RGBA_INTEGER&&(H===n.UNSIGNED_BYTE&&(j=n.RGBA8UI),H===n.UNSIGNED_SHORT&&(j=n.RGBA16UI),H===n.UNSIGNED_INT&&(j=n.RGBA32UI),H===n.BYTE&&(j=n.RGBA8I),H===n.SHORT&&(j=n.RGBA16I),H===n.INT&&(j=n.RGBA32I)),y===n.RGB&&(H===n.UNSIGNED_INT_5_9_9_9_REV&&(j=n.RGB9_E5),H===n.UNSIGNED_INT_10F_11F_11F_REV&&(j=n.R11F_G11F_B10F)),y===n.RGBA){const Ce=ne?Bo:it.getTransfer(K);H===n.FLOAT&&(j=n.RGBA32F),H===n.HALF_FLOAT&&(j=n.RGBA16F),H===n.UNSIGNED_BYTE&&(j=Ce===dt?n.SRGB8_ALPHA8:n.RGBA8),H===n.UNSIGNED_SHORT_4_4_4_4&&(j=n.RGBA4),H===n.UNSIGNED_SHORT_5_5_5_1&&(j=n.RGB5_A1)}return(j===n.R16F||j===n.R32F||j===n.RG16F||j===n.RG32F||j===n.RGBA16F||j===n.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function v(C,y){let H;return C?y===null||y===ur||y===Ns?H=n.DEPTH24_STENCIL8:y===qn?H=n.DEPTH32F_STENCIL8:y===Us&&(H=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===ur||y===Ns?H=n.DEPTH_COMPONENT24:y===qn?H=n.DEPTH_COMPONENT32F:y===Us&&(H=n.DEPTH_COMPONENT16),H}function w(C,y){return g(C)===!0||C.isFramebufferTexture&&C.minFilter!==vn&&C.minFilter!==Fn?Math.log2(Math.max(y.width,y.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?y.mipmaps.length:1}function A(C){const y=C.target;y.removeEventListener("dispose",A),R(y),y.isVideoTexture&&h.delete(y)}function T(C){const y=C.target;y.removeEventListener("dispose",T),S(y)}function R(C){const y=i.get(C);if(y.__webglInit===void 0)return;const H=C.source,K=u.get(H);if(K){const ne=K[y.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&M(C),Object.keys(K).length===0&&u.delete(H)}i.remove(C)}function M(C){const y=i.get(C);n.deleteTexture(y.__webglTexture);const H=C.source,K=u.get(H);delete K[y.__cacheKey],o.memory.textures--}function S(C){const y=i.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),i.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(y.__webglFramebuffer[K]))for(let ne=0;ne<y.__webglFramebuffer[K].length;ne++)n.deleteFramebuffer(y.__webglFramebuffer[K][ne]);else n.deleteFramebuffer(y.__webglFramebuffer[K]);y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer[K])}else{if(Array.isArray(y.__webglFramebuffer))for(let K=0;K<y.__webglFramebuffer.length;K++)n.deleteFramebuffer(y.__webglFramebuffer[K]);else n.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&n.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let K=0;K<y.__webglColorRenderbuffer.length;K++)y.__webglColorRenderbuffer[K]&&n.deleteRenderbuffer(y.__webglColorRenderbuffer[K]);y.__webglDepthRenderbuffer&&n.deleteRenderbuffer(y.__webglDepthRenderbuffer)}const H=C.textures;for(let K=0,ne=H.length;K<ne;K++){const j=i.get(H[K]);j.__webglTexture&&(n.deleteTexture(j.__webglTexture),o.memory.textures--),i.remove(H[K])}i.remove(C)}let P=0;function L(){P=0}function k(){const C=P;return C>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+r.maxTextures),P+=1,C}function V(C){const y=[];return y.push(C.wrapS),y.push(C.wrapT),y.push(C.wrapR||0),y.push(C.magFilter),y.push(C.minFilter),y.push(C.anisotropy),y.push(C.internalFormat),y.push(C.format),y.push(C.type),y.push(C.generateMipmaps),y.push(C.premultiplyAlpha),y.push(C.flipY),y.push(C.unpackAlignment),y.push(C.colorSpace),y.join()}function X(C,y){const H=i.get(C);if(C.isVideoTexture&&qe(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&H.__version!==C.version){const K=C.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(H,C,y);return}}else C.isExternalTexture&&(H.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,H.__webglTexture,n.TEXTURE0+y)}function $(C,y){const H=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&H.__version!==C.version){Z(H,C,y);return}t.bindTexture(n.TEXTURE_2D_ARRAY,H.__webglTexture,n.TEXTURE0+y)}function J(C,y){const H=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&H.__version!==C.version){Z(H,C,y);return}t.bindTexture(n.TEXTURE_3D,H.__webglTexture,n.TEXTURE0+y)}function W(C,y){const H=i.get(C);if(C.version>0&&H.__version!==C.version){te(H,C,y);return}t.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture,n.TEXTURE0+y)}const le={[bl]:n.REPEAT,[sr]:n.CLAMP_TO_EDGE,[Tl]:n.MIRRORED_REPEAT},he={[vn]:n.NEAREST,[Ep]:n.NEAREST_MIPMAP_NEAREST,[Js]:n.NEAREST_MIPMAP_LINEAR,[Fn]:n.LINEAR,[va]:n.LINEAR_MIPMAP_NEAREST,[or]:n.LINEAR_MIPMAP_LINEAR},ye={[Ap]:n.NEVER,[Lp]:n.ALWAYS,[Rp]:n.LESS,[ff]:n.LEQUAL,[Cp]:n.EQUAL,[Dp]:n.GEQUAL,[Pp]:n.GREATER,[Ip]:n.NOTEQUAL};function He(C,y){if(y.type===qn&&e.has("OES_texture_float_linear")===!1&&(y.magFilter===Fn||y.magFilter===va||y.magFilter===Js||y.magFilter===or||y.minFilter===Fn||y.minFilter===va||y.minFilter===Js||y.minFilter===or)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(C,n.TEXTURE_WRAP_S,le[y.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,le[y.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,le[y.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,he[y.magFilter]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,he[y.minFilter]),y.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,ye[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===vn||y.minFilter!==Js&&y.minFilter!==or||y.type===qn&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||i.get(y).__currentAnisotropy){const H=e.get("EXT_texture_filter_anisotropic");n.texParameterf(C,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,r.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy}}}function tt(C,y){let H=!1;C.__webglInit===void 0&&(C.__webglInit=!0,y.addEventListener("dispose",A));const K=y.source;let ne=u.get(K);ne===void 0&&(ne={},u.set(K,ne));const j=V(y);if(j!==C.__cacheKey){ne[j]===void 0&&(ne[j]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,H=!0),ne[j].usedTimes++;const Ce=ne[C.__cacheKey];Ce!==void 0&&(ne[C.__cacheKey].usedTimes--,Ce.usedTimes===0&&M(y)),C.__cacheKey=j,C.__webglTexture=ne[j].texture}return H}function rt(C,y,H){return Math.floor(Math.floor(C/H)/y)}function Je(C,y,H,K){const j=C.updateRanges;if(j.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,y.width,y.height,H,K,y.data);else{j.sort((oe,ge)=>oe.start-ge.start);let Ce=0;for(let oe=1;oe<j.length;oe++){const ge=j[Ce],Fe=j[oe],Re=ge.start+ge.count,de=rt(Fe.start,y.width,4),We=rt(ge.start,y.width,4);Fe.start<=Re+1&&de===We&&rt(Fe.start+Fe.count-1,y.width,4)===de?ge.count=Math.max(ge.count,Fe.start+Fe.count-ge.start):(++Ce,j[Ce]=Fe)}j.length=Ce+1;const ce=n.getParameter(n.UNPACK_ROW_LENGTH),we=n.getParameter(n.UNPACK_SKIP_PIXELS),Ae=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,y.width);for(let oe=0,ge=j.length;oe<ge;oe++){const Fe=j[oe],Re=Math.floor(Fe.start/4),de=Math.ceil(Fe.count/4),We=Re%y.width,U=Math.floor(Re/y.width),ae=de,ue=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,We),n.pixelStorei(n.UNPACK_SKIP_ROWS,U),t.texSubImage2D(n.TEXTURE_2D,0,We,U,ae,ue,H,K,y.data)}C.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,ce),n.pixelStorei(n.UNPACK_SKIP_PIXELS,we),n.pixelStorei(n.UNPACK_SKIP_ROWS,Ae)}}function Z(C,y,H){let K=n.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(K=n.TEXTURE_2D_ARRAY),y.isData3DTexture&&(K=n.TEXTURE_3D);const ne=tt(C,y),j=y.source;t.bindTexture(K,C.__webglTexture,n.TEXTURE0+H);const Ce=i.get(j);if(j.version!==Ce.__version||ne===!0){t.activeTexture(n.TEXTURE0+H);const ce=it.getPrimaries(it.workingColorSpace),we=y.colorSpace===Ri?null:it.getPrimaries(y.colorSpace),Ae=y.colorSpace===Ri||ce===we?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ae);let oe=_(y.image,!1,r.maxTextureSize);oe=kt(y,oe);const ge=s.convert(y.format,y.colorSpace),Fe=s.convert(y.type);let Re=E(y.internalFormat,ge,Fe,y.colorSpace,y.isVideoTexture);He(K,y);let de;const We=y.mipmaps,U=y.isVideoTexture!==!0,ae=Ce.__version===void 0||ne===!0,ue=j.dataReady,xe=w(y,oe);if(y.isDepthTexture)Re=v(y.format===Os,y.type),ae&&(U?t.texStorage2D(n.TEXTURE_2D,1,Re,oe.width,oe.height):t.texImage2D(n.TEXTURE_2D,0,Re,oe.width,oe.height,0,ge,Fe,null));else if(y.isDataTexture)if(We.length>0){U&&ae&&t.texStorage2D(n.TEXTURE_2D,xe,Re,We[0].width,We[0].height);for(let re=0,Q=We.length;re<Q;re++)de=We[re],U?ue&&t.texSubImage2D(n.TEXTURE_2D,re,0,0,de.width,de.height,ge,Fe,de.data):t.texImage2D(n.TEXTURE_2D,re,Re,de.width,de.height,0,ge,Fe,de.data);y.generateMipmaps=!1}else U?(ae&&t.texStorage2D(n.TEXTURE_2D,xe,Re,oe.width,oe.height),ue&&Je(y,oe,ge,Fe)):t.texImage2D(n.TEXTURE_2D,0,Re,oe.width,oe.height,0,ge,Fe,oe.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){U&&ae&&t.texStorage3D(n.TEXTURE_2D_ARRAY,xe,Re,We[0].width,We[0].height,oe.depth);for(let re=0,Q=We.length;re<Q;re++)if(de=We[re],y.format!==On)if(ge!==null)if(U){if(ue)if(y.layerUpdates.size>0){const Ee=Gu(de.width,de.height,y.format,y.type);for(const Ge of y.layerUpdates){const vt=de.data.subarray(Ge*Ee/de.data.BYTES_PER_ELEMENT,(Ge+1)*Ee/de.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,re,0,0,Ge,de.width,de.height,1,ge,vt)}y.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,re,0,0,0,de.width,de.height,oe.depth,ge,de.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,re,Re,de.width,de.height,oe.depth,0,de.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else U?ue&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,re,0,0,0,de.width,de.height,oe.depth,ge,Fe,de.data):t.texImage3D(n.TEXTURE_2D_ARRAY,re,Re,de.width,de.height,oe.depth,0,ge,Fe,de.data)}else{U&&ae&&t.texStorage2D(n.TEXTURE_2D,xe,Re,We[0].width,We[0].height);for(let re=0,Q=We.length;re<Q;re++)de=We[re],y.format!==On?ge!==null?U?ue&&t.compressedTexSubImage2D(n.TEXTURE_2D,re,0,0,de.width,de.height,ge,de.data):t.compressedTexImage2D(n.TEXTURE_2D,re,Re,de.width,de.height,0,de.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?ue&&t.texSubImage2D(n.TEXTURE_2D,re,0,0,de.width,de.height,ge,Fe,de.data):t.texImage2D(n.TEXTURE_2D,re,Re,de.width,de.height,0,ge,Fe,de.data)}else if(y.isDataArrayTexture)if(U){if(ae&&t.texStorage3D(n.TEXTURE_2D_ARRAY,xe,Re,oe.width,oe.height,oe.depth),ue)if(y.layerUpdates.size>0){const re=Gu(oe.width,oe.height,y.format,y.type);for(const Q of y.layerUpdates){const Ee=oe.data.subarray(Q*re/oe.data.BYTES_PER_ELEMENT,(Q+1)*re/oe.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Q,oe.width,oe.height,1,ge,Fe,Ee)}y.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,oe.width,oe.height,oe.depth,ge,Fe,oe.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Re,oe.width,oe.height,oe.depth,0,ge,Fe,oe.data);else if(y.isData3DTexture)U?(ae&&t.texStorage3D(n.TEXTURE_3D,xe,Re,oe.width,oe.height,oe.depth),ue&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,oe.width,oe.height,oe.depth,ge,Fe,oe.data)):t.texImage3D(n.TEXTURE_3D,0,Re,oe.width,oe.height,oe.depth,0,ge,Fe,oe.data);else if(y.isFramebufferTexture){if(ae)if(U)t.texStorage2D(n.TEXTURE_2D,xe,Re,oe.width,oe.height);else{let re=oe.width,Q=oe.height;for(let Ee=0;Ee<xe;Ee++)t.texImage2D(n.TEXTURE_2D,Ee,Re,re,Q,0,ge,Fe,null),re>>=1,Q>>=1}}else if(We.length>0){if(U&&ae){const re=Pt(We[0]);t.texStorage2D(n.TEXTURE_2D,xe,Re,re.width,re.height)}for(let re=0,Q=We.length;re<Q;re++)de=We[re],U?ue&&t.texSubImage2D(n.TEXTURE_2D,re,0,0,ge,Fe,de):t.texImage2D(n.TEXTURE_2D,re,Re,ge,Fe,de);y.generateMipmaps=!1}else if(U){if(ae){const re=Pt(oe);t.texStorage2D(n.TEXTURE_2D,xe,Re,re.width,re.height)}ue&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ge,Fe,oe)}else t.texImage2D(n.TEXTURE_2D,0,Re,ge,Fe,oe);g(y)&&d(K),Ce.__version=j.version,y.onUpdate&&y.onUpdate(y)}C.__version=y.version}function te(C,y,H){if(y.image.length!==6)return;const K=tt(C,y),ne=y.source;t.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+H);const j=i.get(ne);if(ne.version!==j.__version||K===!0){t.activeTexture(n.TEXTURE0+H);const Ce=it.getPrimaries(it.workingColorSpace),ce=y.colorSpace===Ri?null:it.getPrimaries(y.colorSpace),we=y.colorSpace===Ri||Ce===ce?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,we);const Ae=y.isCompressedTexture||y.image[0].isCompressedTexture,oe=y.image[0]&&y.image[0].isDataTexture,ge=[];for(let Q=0;Q<6;Q++)!Ae&&!oe?ge[Q]=_(y.image[Q],!0,r.maxCubemapSize):ge[Q]=oe?y.image[Q].image:y.image[Q],ge[Q]=kt(y,ge[Q]);const Fe=ge[0],Re=s.convert(y.format,y.colorSpace),de=s.convert(y.type),We=E(y.internalFormat,Re,de,y.colorSpace),U=y.isVideoTexture!==!0,ae=j.__version===void 0||K===!0,ue=ne.dataReady;let xe=w(y,Fe);He(n.TEXTURE_CUBE_MAP,y);let re;if(Ae){U&&ae&&t.texStorage2D(n.TEXTURE_CUBE_MAP,xe,We,Fe.width,Fe.height);for(let Q=0;Q<6;Q++){re=ge[Q].mipmaps;for(let Ee=0;Ee<re.length;Ee++){const Ge=re[Ee];y.format!==On?Re!==null?U?ue&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ee,0,0,Ge.width,Ge.height,Re,Ge.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ee,We,Ge.width,Ge.height,0,Ge.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ee,0,0,Ge.width,Ge.height,Re,de,Ge.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ee,We,Ge.width,Ge.height,0,Re,de,Ge.data)}}}else{if(re=y.mipmaps,U&&ae){re.length>0&&xe++;const Q=Pt(ge[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,xe,We,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(oe){U?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,ge[Q].width,ge[Q].height,Re,de,ge[Q].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,We,ge[Q].width,ge[Q].height,0,Re,de,ge[Q].data);for(let Ee=0;Ee<re.length;Ee++){const vt=re[Ee].image[Q].image;U?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ee+1,0,0,vt.width,vt.height,Re,de,vt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ee+1,We,vt.width,vt.height,0,Re,de,vt.data)}}else{U?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Re,de,ge[Q]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,We,Re,de,ge[Q]);for(let Ee=0;Ee<re.length;Ee++){const Ge=re[Ee];U?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ee+1,0,0,Re,de,Ge.image[Q]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ee+1,We,Re,de,Ge.image[Q])}}}g(y)&&d(n.TEXTURE_CUBE_MAP),j.__version=ne.version,y.onUpdate&&y.onUpdate(y)}C.__version=y.version}function Me(C,y,H,K,ne,j){const Ce=s.convert(H.format,H.colorSpace),ce=s.convert(H.type),we=E(H.internalFormat,Ce,ce,H.colorSpace),Ae=i.get(y),oe=i.get(H);if(oe.__renderTarget=y,!Ae.__hasExternalTextures){const ge=Math.max(1,y.width>>j),Fe=Math.max(1,y.height>>j);ne===n.TEXTURE_3D||ne===n.TEXTURE_2D_ARRAY?t.texImage3D(ne,j,we,ge,Fe,y.depth,0,Ce,ce,null):t.texImage2D(ne,j,we,ge,Fe,0,Ce,ce,null)}t.bindFramebuffer(n.FRAMEBUFFER,C),Te(y)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,K,ne,oe.__webglTexture,0,yt(y)):(ne===n.TEXTURE_2D||ne>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,K,ne,oe.__webglTexture,j),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Be(C,y,H){if(n.bindRenderbuffer(n.RENDERBUFFER,C),y.depthBuffer){const K=y.depthTexture,ne=K&&K.isDepthTexture?K.type:null,j=v(y.stencilBuffer,ne),Ce=y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ce=yt(y);Te(y)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ce,j,y.width,y.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,ce,j,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,j,y.width,y.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ce,n.RENDERBUFFER,C)}else{const K=y.textures;for(let ne=0;ne<K.length;ne++){const j=K[ne],Ce=s.convert(j.format,j.colorSpace),ce=s.convert(j.type),we=E(j.internalFormat,Ce,ce,j.colorSpace),Ae=yt(y);H&&Te(y)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ae,we,y.width,y.height):Te(y)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ae,we,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,we,y.width,y.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ie(C,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,C),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const K=i.get(y.depthTexture);K.__renderTarget=y,(!K.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),X(y.depthTexture,0);const ne=K.__webglTexture,j=yt(y);if(y.depthTexture.format===Fs)Te(y)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ne,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ne,0);else if(y.depthTexture.format===Os)Te(y)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ne,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ne,0);else throw new Error("Unknown depthTexture format")}function Qe(C){const y=i.get(C),H=C.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==C.depthTexture){const K=C.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),K){const ne=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,K.removeEventListener("dispose",ne)};K.addEventListener("dispose",ne),y.__depthDisposeCallback=ne}y.__boundDepthTexture=K}if(C.depthTexture&&!y.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");const K=C.texture.mipmaps;K&&K.length>0?Ie(y.__webglFramebuffer[0],C):Ie(y.__webglFramebuffer,C)}else if(H){y.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[K]),y.__webglDepthbuffer[K]===void 0)y.__webglDepthbuffer[K]=n.createRenderbuffer(),Be(y.__webglDepthbuffer[K],C,!1);else{const ne=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,j=y.__webglDepthbuffer[K];n.bindRenderbuffer(n.RENDERBUFFER,j),n.framebufferRenderbuffer(n.FRAMEBUFFER,ne,n.RENDERBUFFER,j)}}else{const K=C.texture.mipmaps;if(K&&K.length>0?t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=n.createRenderbuffer(),Be(y.__webglDepthbuffer,C,!1);else{const ne=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,j=y.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,j),n.framebufferRenderbuffer(n.FRAMEBUFFER,ne,n.RENDERBUFFER,j)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function $t(C,y,H){const K=i.get(C);y!==void 0&&Me(K.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),H!==void 0&&Qe(C)}function D(C){const y=C.texture,H=i.get(C),K=i.get(y);C.addEventListener("dispose",T);const ne=C.textures,j=C.isWebGLCubeRenderTarget===!0,Ce=ne.length>1;if(Ce||(K.__webglTexture===void 0&&(K.__webglTexture=n.createTexture()),K.__version=y.version,o.memory.textures++),j){H.__webglFramebuffer=[];for(let ce=0;ce<6;ce++)if(y.mipmaps&&y.mipmaps.length>0){H.__webglFramebuffer[ce]=[];for(let we=0;we<y.mipmaps.length;we++)H.__webglFramebuffer[ce][we]=n.createFramebuffer()}else H.__webglFramebuffer[ce]=n.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){H.__webglFramebuffer=[];for(let ce=0;ce<y.mipmaps.length;ce++)H.__webglFramebuffer[ce]=n.createFramebuffer()}else H.__webglFramebuffer=n.createFramebuffer();if(Ce)for(let ce=0,we=ne.length;ce<we;ce++){const Ae=i.get(ne[ce]);Ae.__webglTexture===void 0&&(Ae.__webglTexture=n.createTexture(),o.memory.textures++)}if(C.samples>0&&Te(C)===!1){H.__webglMultisampledFramebuffer=n.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let ce=0;ce<ne.length;ce++){const we=ne[ce];H.__webglColorRenderbuffer[ce]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,H.__webglColorRenderbuffer[ce]);const Ae=s.convert(we.format,we.colorSpace),oe=s.convert(we.type),ge=E(we.internalFormat,Ae,oe,we.colorSpace,C.isXRRenderTarget===!0),Fe=yt(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,Fe,ge,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ce,n.RENDERBUFFER,H.__webglColorRenderbuffer[ce])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(H.__webglDepthRenderbuffer=n.createRenderbuffer(),Be(H.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(j){t.bindTexture(n.TEXTURE_CUBE_MAP,K.__webglTexture),He(n.TEXTURE_CUBE_MAP,y);for(let ce=0;ce<6;ce++)if(y.mipmaps&&y.mipmaps.length>0)for(let we=0;we<y.mipmaps.length;we++)Me(H.__webglFramebuffer[ce][we],C,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,we);else Me(H.__webglFramebuffer[ce],C,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0);g(y)&&d(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ce){for(let ce=0,we=ne.length;ce<we;ce++){const Ae=ne[ce],oe=i.get(Ae);let ge=n.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ge=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ge,oe.__webglTexture),He(ge,Ae),Me(H.__webglFramebuffer,C,Ae,n.COLOR_ATTACHMENT0+ce,ge,0),g(Ae)&&d(ge)}t.unbindTexture()}else{let ce=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ce=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ce,K.__webglTexture),He(ce,y),y.mipmaps&&y.mipmaps.length>0)for(let we=0;we<y.mipmaps.length;we++)Me(H.__webglFramebuffer[we],C,y,n.COLOR_ATTACHMENT0,ce,we);else Me(H.__webglFramebuffer,C,y,n.COLOR_ATTACHMENT0,ce,0);g(y)&&d(ce),t.unbindTexture()}C.depthBuffer&&Qe(C)}function St(C){const y=C.textures;for(let H=0,K=y.length;H<K;H++){const ne=y[H];if(g(ne)){const j=x(C),Ce=i.get(ne).__webglTexture;t.bindTexture(j,Ce),d(j),t.unbindTexture()}}}const Ve=[],Oe=[];function be(C){if(C.samples>0){if(Te(C)===!1){const y=C.textures,H=C.width,K=C.height;let ne=n.COLOR_BUFFER_BIT;const j=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ce=i.get(C),ce=y.length>1;if(ce)for(let Ae=0;Ae<y.length;Ae++)t.bindFramebuffer(n.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ae,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ce.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ae,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer);const we=C.texture.mipmaps;we&&we.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let Ae=0;Ae<y.length;Ae++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(ne|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(ne|=n.STENCIL_BUFFER_BIT)),ce){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ce.__webglColorRenderbuffer[Ae]);const oe=i.get(y[Ae]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,oe,0)}n.blitFramebuffer(0,0,H,K,0,0,H,K,ne,n.NEAREST),l===!0&&(Ve.length=0,Oe.length=0,Ve.push(n.COLOR_ATTACHMENT0+Ae),C.depthBuffer&&C.resolveDepthBuffer===!1&&(Ve.push(j),Oe.push(j),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Oe)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ve))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ce)for(let Ae=0;Ae<y.length;Ae++){t.bindFramebuffer(n.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ae,n.RENDERBUFFER,Ce.__webglColorRenderbuffer[Ae]);const oe=i.get(y[Ae]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ce.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ae,n.TEXTURE_2D,oe,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){const y=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[y])}}}function yt(C){return Math.min(r.maxSamples,C.samples)}function Te(C){const y=i.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function qe(C){const y=o.render.frame;h.get(C)!==y&&(h.set(C,y),C.update())}function kt(C,y){const H=C.colorSpace,K=C.format,ne=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||H!==$r&&H!==Ri&&(it.getTransfer(H)===dt?(K!==On||ne!==Kn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),y}function Pt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=k,this.resetTextureUnits=L,this.setTexture2D=X,this.setTexture2DArray=$,this.setTexture3D=J,this.setTextureCube=W,this.rebindTextures=$t,this.setupRenderTarget=D,this.updateRenderTargetMipmap=St,this.updateMultisampleRenderTarget=be,this.setupDepthRenderbuffer=Qe,this.setupFrameBufferTexture=Me,this.useMultisampledRTT=Te}function cx(n,e){function t(i,r=Ri){let s;const o=it.getTransfer(r);if(i===Kn)return n.UNSIGNED_BYTE;if(i===Ac)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Rc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===af)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===lf)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===sf)return n.BYTE;if(i===of)return n.SHORT;if(i===Us)return n.UNSIGNED_SHORT;if(i===wc)return n.INT;if(i===ur)return n.UNSIGNED_INT;if(i===qn)return n.FLOAT;if(i===Ws)return n.HALF_FLOAT;if(i===cf)return n.ALPHA;if(i===uf)return n.RGB;if(i===On)return n.RGBA;if(i===Fs)return n.DEPTH_COMPONENT;if(i===Os)return n.DEPTH_STENCIL;if(i===sa)return n.RED;if(i===Cc)return n.RED_INTEGER;if(i===hf)return n.RG;if(i===Pc)return n.RG_INTEGER;if(i===Ic)return n.RGBA_INTEGER;if(i===bo||i===To||i===wo||i===Ao)if(o===dt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===bo)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===To)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===wo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ao)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===bo)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===To)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===wo)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ao)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===wl||i===Al||i===Rl||i===Cl)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===wl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Al)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Rl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Cl)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Pl||i===Il||i===Dl)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Pl||i===Il)return o===dt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Dl)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Ll||i===Ul||i===Nl||i===Fl||i===Ol||i===zl||i===Bl||i===kl||i===Hl||i===Gl||i===Vl||i===Wl||i===Xl||i===ql)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Ll)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ul)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Nl)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Fl)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ol)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===zl)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Bl)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===kl)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Hl)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Gl)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Vl)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Wl)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Xl)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ql)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Yl||i===$l||i===jl)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Yl)return o===dt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===$l)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===jl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Kl||i===Zl||i===Jl||i===Ql)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Kl)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Zl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Jl)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ql)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ns?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const ux=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,hx=`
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

}`;class fx{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new yf(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new gi({vertexShader:ux,fragmentShader:hx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ut(new Rn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class dx extends es{constructor(e,t){super();const i=this;let r=null,s=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,u=null,p=null,m=null;const _=typeof XRWebGLBinding<"u",g=new fx,d={},x=t.getContextAttributes();let E=null,v=null;const w=[],A=[],T=new je;let R=null;const M=new yn;M.viewport=new Rt;const S=new yn;S.viewport=new Rt;const P=[M,S],L=new Lm;let k=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let te=w[Z];return te===void 0&&(te=new Ba,w[Z]=te),te.getTargetRaySpace()},this.getControllerGrip=function(Z){let te=w[Z];return te===void 0&&(te=new Ba,w[Z]=te),te.getGripSpace()},this.getHand=function(Z){let te=w[Z];return te===void 0&&(te=new Ba,w[Z]=te),te.getHandSpace()};function X(Z){const te=A.indexOf(Z.inputSource);if(te===-1)return;const Me=w[te];Me!==void 0&&(Me.update(Z.inputSource,Z.frame,c||o),Me.dispatchEvent({type:Z.type,data:Z.inputSource}))}function $(){r.removeEventListener("select",X),r.removeEventListener("selectstart",X),r.removeEventListener("selectend",X),r.removeEventListener("squeeze",X),r.removeEventListener("squeezestart",X),r.removeEventListener("squeezeend",X),r.removeEventListener("end",$),r.removeEventListener("inputsourceschange",J);for(let Z=0;Z<w.length;Z++){const te=A[Z];te!==null&&(A[Z]=null,w[Z].disconnect(te))}k=null,V=null,g.reset();for(const Z in d)delete d[Z];e.setRenderTarget(E),p=null,u=null,f=null,r=null,v=null,Je.stop(),i.isPresenting=!1,e.setPixelRatio(R),e.setSize(T.width,T.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){s=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return f===null&&_&&(f=new XRWebGLBinding(r,t)),f},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(Z){if(r=Z,r!==null){if(E=e.getRenderTarget(),r.addEventListener("select",X),r.addEventListener("selectstart",X),r.addEventListener("selectend",X),r.addEventListener("squeeze",X),r.addEventListener("squeezestart",X),r.addEventListener("squeezeend",X),r.addEventListener("end",$),r.addEventListener("inputsourceschange",J),x.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(T),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Me=null,Be=null,Ie=null;x.depth&&(Ie=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Me=x.stencil?Os:Fs,Be=x.stencil?Ns:ur);const Qe={colorFormat:t.RGBA8,depthFormat:Ie,scaleFactor:s};f=this.getBinding(),u=f.createProjectionLayer(Qe),r.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),v=new mi(u.textureWidth,u.textureHeight,{format:On,type:Kn,depthTexture:new la(u.textureWidth,u.textureHeight,Be,void 0,void 0,void 0,void 0,void 0,void 0,Me),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{const Me={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,Me),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),v=new mi(p.framebufferWidth,p.framebufferHeight,{format:On,type:Kn,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),Je.setContext(r),Je.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function J(Z){for(let te=0;te<Z.removed.length;te++){const Me=Z.removed[te],Be=A.indexOf(Me);Be>=0&&(A[Be]=null,w[Be].disconnect(Me))}for(let te=0;te<Z.added.length;te++){const Me=Z.added[te];let Be=A.indexOf(Me);if(Be===-1){for(let Qe=0;Qe<w.length;Qe++)if(Qe>=A.length){A.push(Me),Be=Qe;break}else if(A[Qe]===null){A[Qe]=Me,Be=Qe;break}if(Be===-1)break}const Ie=w[Be];Ie&&Ie.connect(Me)}}const W=new F,le=new F;function he(Z,te,Me){W.setFromMatrixPosition(te.matrixWorld),le.setFromMatrixPosition(Me.matrixWorld);const Be=W.distanceTo(le),Ie=te.projectionMatrix.elements,Qe=Me.projectionMatrix.elements,$t=Ie[14]/(Ie[10]-1),D=Ie[14]/(Ie[10]+1),St=(Ie[9]+1)/Ie[5],Ve=(Ie[9]-1)/Ie[5],Oe=(Ie[8]-1)/Ie[0],be=(Qe[8]+1)/Qe[0],yt=$t*Oe,Te=$t*be,qe=Be/(-Oe+be),kt=qe*-Oe;if(te.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(kt),Z.translateZ(qe),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),Ie[10]===-1)Z.projectionMatrix.copy(te.projectionMatrix),Z.projectionMatrixInverse.copy(te.projectionMatrixInverse);else{const Pt=$t+qe,C=D+qe,y=yt-kt,H=Te+(Be-kt),K=St*D/C*Pt,ne=Ve*D/C*Pt;Z.projectionMatrix.makePerspective(y,H,K,ne,Pt,C),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function ye(Z,te){te===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(te.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(r===null)return;let te=Z.near,Me=Z.far;g.texture!==null&&(g.depthNear>0&&(te=g.depthNear),g.depthFar>0&&(Me=g.depthFar)),L.near=S.near=M.near=te,L.far=S.far=M.far=Me,(k!==L.near||V!==L.far)&&(r.updateRenderState({depthNear:L.near,depthFar:L.far}),k=L.near,V=L.far),L.layers.mask=Z.layers.mask|6,M.layers.mask=L.layers.mask&3,S.layers.mask=L.layers.mask&5;const Be=Z.parent,Ie=L.cameras;ye(L,Be);for(let Qe=0;Qe<Ie.length;Qe++)ye(Ie[Qe],Be);Ie.length===2?he(L,M,S):L.projectionMatrix.copy(M.projectionMatrix),He(Z,L,Be)};function He(Z,te,Me){Me===null?Z.matrix.copy(te.matrixWorld):(Z.matrix.copy(Me.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(te.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(te.projectionMatrix),Z.projectionMatrixInverse.copy(te.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=zs*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(Z){l=Z,u!==null&&(u.fixedFoveation=Z),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Z)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(L)},this.getCameraTexture=function(Z){return d[Z]};let tt=null;function rt(Z,te){if(h=te.getViewerPose(c||o),m=te,h!==null){const Me=h.views;p!==null&&(e.setRenderTargetFramebuffer(v,p.framebuffer),e.setRenderTarget(v));let Be=!1;Me.length!==L.cameras.length&&(L.cameras.length=0,Be=!0);for(let D=0;D<Me.length;D++){const St=Me[D];let Ve=null;if(p!==null)Ve=p.getViewport(St);else{const be=f.getViewSubImage(u,St);Ve=be.viewport,D===0&&(e.setRenderTargetTextures(v,be.colorTexture,be.depthStencilTexture),e.setRenderTarget(v))}let Oe=P[D];Oe===void 0&&(Oe=new yn,Oe.layers.enable(D),Oe.viewport=new Rt,P[D]=Oe),Oe.matrix.fromArray(St.transform.matrix),Oe.matrix.decompose(Oe.position,Oe.quaternion,Oe.scale),Oe.projectionMatrix.fromArray(St.projectionMatrix),Oe.projectionMatrixInverse.copy(Oe.projectionMatrix).invert(),Oe.viewport.set(Ve.x,Ve.y,Ve.width,Ve.height),D===0&&(L.matrix.copy(Oe.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Be===!0&&L.cameras.push(Oe)}const Ie=r.enabledFeatures;if(Ie&&Ie.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&_){f=i.getBinding();const D=f.getDepthInformation(Me[0]);D&&D.isValid&&D.texture&&g.init(D,r.renderState)}if(Ie&&Ie.includes("camera-access")&&_){e.state.unbindTexture(),f=i.getBinding();for(let D=0;D<Me.length;D++){const St=Me[D].camera;if(St){let Ve=d[St];Ve||(Ve=new yf,d[St]=Ve);const Oe=f.getCameraImage(St);Ve.sourceTexture=Oe}}}}for(let Me=0;Me<w.length;Me++){const Be=A[Me],Ie=w[Me];Be!==null&&Ie!==void 0&&Ie.update(Be,te,c||o)}tt&&tt(Z,te),te.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:te}),m=null}const Je=new Af;Je.setAnimationLoop(rt),this.setAnimationLoop=function(Z){tt=Z},this.dispose=function(){}}}const Xi=new An,px=new ht;function mx(n,e){function t(g,d){g.matrixAutoUpdate===!0&&g.updateMatrix(),d.value.copy(g.matrix)}function i(g,d){d.color.getRGB(g.fogColor.value,vf(n)),d.isFog?(g.fogNear.value=d.near,g.fogFar.value=d.far):d.isFogExp2&&(g.fogDensity.value=d.density)}function r(g,d,x,E,v){d.isMeshBasicMaterial||d.isMeshLambertMaterial?s(g,d):d.isMeshToonMaterial?(s(g,d),f(g,d)):d.isMeshPhongMaterial?(s(g,d),h(g,d)):d.isMeshStandardMaterial?(s(g,d),u(g,d),d.isMeshPhysicalMaterial&&p(g,d,v)):d.isMeshMatcapMaterial?(s(g,d),m(g,d)):d.isMeshDepthMaterial?s(g,d):d.isMeshDistanceMaterial?(s(g,d),_(g,d)):d.isMeshNormalMaterial?s(g,d):d.isLineBasicMaterial?(o(g,d),d.isLineDashedMaterial&&a(g,d)):d.isPointsMaterial?l(g,d,x,E):d.isSpriteMaterial?c(g,d):d.isShadowMaterial?(g.color.value.copy(d.color),g.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(g,d){g.opacity.value=d.opacity,d.color&&g.diffuse.value.copy(d.color),d.emissive&&g.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(g.map.value=d.map,t(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,t(d.alphaMap,g.alphaMapTransform)),d.bumpMap&&(g.bumpMap.value=d.bumpMap,t(d.bumpMap,g.bumpMapTransform),g.bumpScale.value=d.bumpScale,d.side===cn&&(g.bumpScale.value*=-1)),d.normalMap&&(g.normalMap.value=d.normalMap,t(d.normalMap,g.normalMapTransform),g.normalScale.value.copy(d.normalScale),d.side===cn&&g.normalScale.value.negate()),d.displacementMap&&(g.displacementMap.value=d.displacementMap,t(d.displacementMap,g.displacementMapTransform),g.displacementScale.value=d.displacementScale,g.displacementBias.value=d.displacementBias),d.emissiveMap&&(g.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,g.emissiveMapTransform)),d.specularMap&&(g.specularMap.value=d.specularMap,t(d.specularMap,g.specularMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest);const x=e.get(d),E=x.envMap,v=x.envMapRotation;E&&(g.envMap.value=E,Xi.copy(v),Xi.x*=-1,Xi.y*=-1,Xi.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(Xi.y*=-1,Xi.z*=-1),g.envMapRotation.value.setFromMatrix4(px.makeRotationFromEuler(Xi)),g.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=d.reflectivity,g.ior.value=d.ior,g.refractionRatio.value=d.refractionRatio),d.lightMap&&(g.lightMap.value=d.lightMap,g.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,g.lightMapTransform)),d.aoMap&&(g.aoMap.value=d.aoMap,g.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,g.aoMapTransform))}function o(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,d.map&&(g.map.value=d.map,t(d.map,g.mapTransform))}function a(g,d){g.dashSize.value=d.dashSize,g.totalSize.value=d.dashSize+d.gapSize,g.scale.value=d.scale}function l(g,d,x,E){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.size.value=d.size*x,g.scale.value=E*.5,d.map&&(g.map.value=d.map,t(d.map,g.uvTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,t(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function c(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.rotation.value=d.rotation,d.map&&(g.map.value=d.map,t(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,t(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function h(g,d){g.specular.value.copy(d.specular),g.shininess.value=Math.max(d.shininess,1e-4)}function f(g,d){d.gradientMap&&(g.gradientMap.value=d.gradientMap)}function u(g,d){g.metalness.value=d.metalness,d.metalnessMap&&(g.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,g.metalnessMapTransform)),g.roughness.value=d.roughness,d.roughnessMap&&(g.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,g.roughnessMapTransform)),d.envMap&&(g.envMapIntensity.value=d.envMapIntensity)}function p(g,d,x){g.ior.value=d.ior,d.sheen>0&&(g.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),g.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(g.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,g.sheenColorMapTransform)),d.sheenRoughnessMap&&(g.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,g.sheenRoughnessMapTransform))),d.clearcoat>0&&(g.clearcoat.value=d.clearcoat,g.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(g.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,g.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(g.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===cn&&g.clearcoatNormalScale.value.negate())),d.dispersion>0&&(g.dispersion.value=d.dispersion),d.iridescence>0&&(g.iridescence.value=d.iridescence,g.iridescenceIOR.value=d.iridescenceIOR,g.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(g.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,g.iridescenceMapTransform)),d.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),d.transmission>0&&(g.transmission.value=d.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),d.transmissionMap&&(g.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,g.transmissionMapTransform)),g.thickness.value=d.thickness,d.thicknessMap&&(g.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=d.attenuationDistance,g.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(g.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(g.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=d.specularIntensity,g.specularColor.value.copy(d.specularColor),d.specularColorMap&&(g.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,g.specularColorMapTransform)),d.specularIntensityMap&&(g.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,d){d.matcap&&(g.matcap.value=d.matcap)}function _(g,d){const x=e.get(d).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function gx(n,e,t,i){let r={},s={},o=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,E){const v=E.program;i.uniformBlockBinding(x,v)}function c(x,E){let v=r[x.id];v===void 0&&(m(x),v=h(x),r[x.id]=v,x.addEventListener("dispose",g));const w=E.program;i.updateUBOMapping(x,w);const A=e.render.frame;s[x.id]!==A&&(u(x),s[x.id]=A)}function h(x){const E=f();x.__bindingPointIndex=E;const v=n.createBuffer(),w=x.__size,A=x.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,w,A),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,E,v),v}function f(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(x){const E=r[x.id],v=x.uniforms,w=x.__cache;n.bindBuffer(n.UNIFORM_BUFFER,E);for(let A=0,T=v.length;A<T;A++){const R=Array.isArray(v[A])?v[A]:[v[A]];for(let M=0,S=R.length;M<S;M++){const P=R[M];if(p(P,A,M,w)===!0){const L=P.__offset,k=Array.isArray(P.value)?P.value:[P.value];let V=0;for(let X=0;X<k.length;X++){const $=k[X],J=_($);typeof $=="number"||typeof $=="boolean"?(P.__data[0]=$,n.bufferSubData(n.UNIFORM_BUFFER,L+V,P.__data)):$.isMatrix3?(P.__data[0]=$.elements[0],P.__data[1]=$.elements[1],P.__data[2]=$.elements[2],P.__data[3]=0,P.__data[4]=$.elements[3],P.__data[5]=$.elements[4],P.__data[6]=$.elements[5],P.__data[7]=0,P.__data[8]=$.elements[6],P.__data[9]=$.elements[7],P.__data[10]=$.elements[8],P.__data[11]=0):($.toArray(P.__data,V),V+=J.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,L,P.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(x,E,v,w){const A=x.value,T=E+"_"+v;if(w[T]===void 0)return typeof A=="number"||typeof A=="boolean"?w[T]=A:w[T]=A.clone(),!0;{const R=w[T];if(typeof A=="number"||typeof A=="boolean"){if(R!==A)return w[T]=A,!0}else if(R.equals(A)===!1)return R.copy(A),!0}return!1}function m(x){const E=x.uniforms;let v=0;const w=16;for(let T=0,R=E.length;T<R;T++){const M=Array.isArray(E[T])?E[T]:[E[T]];for(let S=0,P=M.length;S<P;S++){const L=M[S],k=Array.isArray(L.value)?L.value:[L.value];for(let V=0,X=k.length;V<X;V++){const $=k[V],J=_($),W=v%w,le=W%J.boundary,he=W+le;v+=le,he!==0&&w-he<J.storage&&(v+=w-he),L.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=v,v+=J.storage}}}const A=v%w;return A>0&&(v+=w-A),x.__size=v,x.__cache={},this}function _(x){const E={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(E.boundary=4,E.storage=4):x.isVector2?(E.boundary=8,E.storage=8):x.isVector3||x.isColor?(E.boundary=16,E.storage=12):x.isVector4?(E.boundary=16,E.storage=16):x.isMatrix3?(E.boundary=48,E.storage=48):x.isMatrix4?(E.boundary=64,E.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),E}function g(x){const E=x.target;E.removeEventListener("dispose",g);const v=o.indexOf(E.__bindingPointIndex);o.splice(v,1),n.deleteBuffer(r[E.id]),delete r[E.id],delete s[E.id]}function d(){for(const x in r)n.deleteBuffer(r[x]);o=[],r={},s={}}return{bind:l,update:c,dispose:d}}class _x{constructor(e={}){const{canvas:t=Jp(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;const m=new Uint32Array(4),_=new Int32Array(4);let g=null,d=null;const x=[],E=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ui,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const v=this;let w=!1;this._outputColorSpace=an;let A=0,T=0,R=null,M=-1,S=null;const P=new Rt,L=new Rt;let k=null;const V=new $e(0);let X=0,$=t.width,J=t.height,W=1,le=null,he=null;const ye=new Rt(0,0,$,J),He=new Rt(0,0,$,J);let tt=!1;const rt=new oa;let Je=!1,Z=!1;const te=new ht,Me=new F,Be=new Rt,Ie={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Qe=!1;function $t(){return R===null?W:1}let D=i;function St(b,O){return t.getContext(b,O)}try{const b={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${bc}`),t.addEventListener("webglcontextlost",ue,!1),t.addEventListener("webglcontextrestored",xe,!1),t.addEventListener("webglcontextcreationerror",re,!1),D===null){const O="webgl2";if(D=St(O,b),D===null)throw St(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let Ve,Oe,be,yt,Te,qe,kt,Pt,C,y,H,K,ne,j,Ce,ce,we,Ae,oe,ge,Fe,Re,de,We;function U(){Ve=new A_(D),Ve.init(),Re=new cx(D,Ve),Oe=new M_(D,Ve,e,Re),be=new ax(D,Ve),Oe.reversedDepthBuffer&&u&&be.buffers.depth.setReversed(!0),yt=new P_(D),Te=new $v,qe=new lx(D,Ve,be,Te,Oe,Re,yt),kt=new y_(v),Pt=new w_(v),C=new Fm(D),de=new v_(D,C),y=new R_(D,C,yt,de),H=new D_(D,y,C,yt),oe=new I_(D,Oe,qe),ce=new S_(Te),K=new Yv(v,kt,Pt,Ve,Oe,de,ce),ne=new mx(v,Te),j=new Kv,Ce=new nx(Ve),Ae=new __(v,kt,Pt,be,H,p,l),we=new sx(v,H,Oe),We=new gx(D,yt,Oe,be),ge=new x_(D,Ve,yt),Fe=new C_(D,Ve,yt),yt.programs=K.programs,v.capabilities=Oe,v.extensions=Ve,v.properties=Te,v.renderLists=j,v.shadowMap=we,v.state=be,v.info=yt}U();const ae=new dx(v,D);this.xr=ae,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const b=Ve.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=Ve.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(b){b!==void 0&&(W=b,this.setSize($,J,!1))},this.getSize=function(b){return b.set($,J)},this.setSize=function(b,O,q=!0){if(ae.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}$=b,J=O,t.width=Math.floor(b*W),t.height=Math.floor(O*W),q===!0&&(t.style.width=b+"px",t.style.height=O+"px"),this.setViewport(0,0,b,O)},this.getDrawingBufferSize=function(b){return b.set($*W,J*W).floor()},this.setDrawingBufferSize=function(b,O,q){$=b,J=O,W=q,t.width=Math.floor(b*q),t.height=Math.floor(O*q),this.setViewport(0,0,b,O)},this.getCurrentViewport=function(b){return b.copy(P)},this.getViewport=function(b){return b.copy(ye)},this.setViewport=function(b,O,q,Y){b.isVector4?ye.set(b.x,b.y,b.z,b.w):ye.set(b,O,q,Y),be.viewport(P.copy(ye).multiplyScalar(W).round())},this.getScissor=function(b){return b.copy(He)},this.setScissor=function(b,O,q,Y){b.isVector4?He.set(b.x,b.y,b.z,b.w):He.set(b,O,q,Y),be.scissor(L.copy(He).multiplyScalar(W).round())},this.getScissorTest=function(){return tt},this.setScissorTest=function(b){be.setScissorTest(tt=b)},this.setOpaqueSort=function(b){le=b},this.setTransparentSort=function(b){he=b},this.getClearColor=function(b){return b.copy(Ae.getClearColor())},this.setClearColor=function(){Ae.setClearColor(...arguments)},this.getClearAlpha=function(){return Ae.getClearAlpha()},this.setClearAlpha=function(){Ae.setClearAlpha(...arguments)},this.clear=function(b=!0,O=!0,q=!0){let Y=0;if(b){let B=!1;if(R!==null){const se=R.texture.format;B=se===Ic||se===Pc||se===Cc}if(B){const se=R.texture.type,pe=se===Kn||se===ur||se===Us||se===Ns||se===Ac||se===Rc,Se=Ae.getClearColor(),ve=Ae.getClearAlpha(),Ue=Se.r,ze=Se.g,De=Se.b;pe?(m[0]=Ue,m[1]=ze,m[2]=De,m[3]=ve,D.clearBufferuiv(D.COLOR,0,m)):(_[0]=Ue,_[1]=ze,_[2]=De,_[3]=ve,D.clearBufferiv(D.COLOR,0,_))}else Y|=D.COLOR_BUFFER_BIT}O&&(Y|=D.DEPTH_BUFFER_BIT),q&&(Y|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ue,!1),t.removeEventListener("webglcontextrestored",xe,!1),t.removeEventListener("webglcontextcreationerror",re,!1),Ae.dispose(),j.dispose(),Ce.dispose(),Te.dispose(),kt.dispose(),Pt.dispose(),H.dispose(),de.dispose(),We.dispose(),K.dispose(),ae.dispose(),ae.removeEventListener("sessionstart",Hn),ae.removeEventListener("sessionend",Zc),Oi.stop()};function ue(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function xe(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;const b=yt.autoReset,O=we.enabled,q=we.autoUpdate,Y=we.needsUpdate,B=we.type;U(),yt.autoReset=b,we.enabled=O,we.autoUpdate=q,we.needsUpdate=Y,we.type=B}function re(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Q(b){const O=b.target;O.removeEventListener("dispose",Q),Ee(O)}function Ee(b){Ge(b),Te.remove(b)}function Ge(b){const O=Te.get(b).programs;O!==void 0&&(O.forEach(function(q){K.releaseProgram(q)}),b.isShaderMaterial&&K.releaseShaderCache(b))}this.renderBufferDirect=function(b,O,q,Y,B,se){O===null&&(O=Ie);const pe=B.isMesh&&B.matrixWorld.determinant()<0,Se=rd(b,O,q,Y,B);be.setMaterial(Y,pe);let ve=q.index,Ue=1;if(Y.wireframe===!0){if(ve=y.getWireframeAttribute(q),ve===void 0)return;Ue=2}const ze=q.drawRange,De=q.attributes.position;let Ke=ze.start*Ue,ft=(ze.start+ze.count)*Ue;se!==null&&(Ke=Math.max(Ke,se.start*Ue),ft=Math.min(ft,(se.start+se.count)*Ue)),ve!==null?(Ke=Math.max(Ke,0),ft=Math.min(ft,ve.count)):De!=null&&(Ke=Math.max(Ke,0),ft=Math.min(ft,De.count));const wt=ft-Ke;if(wt<0||wt===1/0)return;de.setup(B,Y,Se,q,ve);let xt,gt=ge;if(ve!==null&&(xt=C.get(ve),gt=Fe,gt.setIndex(xt)),B.isMesh)Y.wireframe===!0?(be.setLineWidth(Y.wireframeLinewidth*$t()),gt.setMode(D.LINES)):gt.setMode(D.TRIANGLES);else if(B.isLine){let Le=Y.linewidth;Le===void 0&&(Le=1),be.setLineWidth(Le*$t()),B.isLineSegments?gt.setMode(D.LINES):B.isLineLoop?gt.setMode(D.LINE_LOOP):gt.setMode(D.LINE_STRIP)}else B.isPoints?gt.setMode(D.POINTS):B.isSprite&&gt.setMode(D.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)Bs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),gt.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(Ve.get("WEBGL_multi_draw"))gt.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{const Le=B._multiDrawStarts,Et=B._multiDrawCounts,nt=B._multiDrawCount,un=ve?C.get(ve).bytesPerElement:1,fr=Te.get(Y).currentProgram.getUniforms();for(let hn=0;hn<nt;hn++)fr.setValue(D,"_gl_DrawID",hn),gt.render(Le[hn]/un,Et[hn])}else if(B.isInstancedMesh)gt.renderInstances(Ke,wt,B.count);else if(q.isInstancedBufferGeometry){const Le=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Et=Math.min(q.instanceCount,Le);gt.renderInstances(Ke,wt,Et)}else gt.render(Ke,wt)};function vt(b,O,q){b.transparent===!0&&b.side===Wn&&b.forceSinglePass===!1?(b.side=cn,b.needsUpdate=!0,Zs(b,O,q),b.side=Fi,b.needsUpdate=!0,Zs(b,O,q),b.side=Wn):Zs(b,O,q)}this.compile=function(b,O,q=null){q===null&&(q=b),d=Ce.get(q),d.init(O),E.push(d),q.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(d.pushLight(B),B.castShadow&&d.pushShadow(B))}),b!==q&&b.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(d.pushLight(B),B.castShadow&&d.pushShadow(B))}),d.setupLights();const Y=new Set;return b.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;const se=B.material;if(se)if(Array.isArray(se))for(let pe=0;pe<se.length;pe++){const Se=se[pe];vt(Se,q,B),Y.add(Se)}else vt(se,q,B),Y.add(se)}),d=E.pop(),Y},this.compileAsync=function(b,O,q=null){const Y=this.compile(b,O,q);return new Promise(B=>{function se(){if(Y.forEach(function(pe){Te.get(pe).currentProgram.isReady()&&Y.delete(pe)}),Y.size===0){B(b);return}setTimeout(se,10)}Ve.get("KHR_parallel_shader_compile")!==null?se():setTimeout(se,10)})};let lt=null;function Qn(b){lt&&lt(b)}function Hn(){Oi.stop()}function Zc(){Oi.start()}const Oi=new Af;Oi.setAnimationLoop(Qn),typeof self<"u"&&Oi.setContext(self),this.setAnimationLoop=function(b){lt=b,ae.setAnimationLoop(b),b===null?Oi.stop():Oi.start()},ae.addEventListener("sessionstart",Hn),ae.addEventListener("sessionend",Zc),this.render=function(b,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),ae.enabled===!0&&ae.isPresenting===!0&&(ae.cameraAutoUpdate===!0&&ae.updateCamera(O),O=ae.getCamera()),b.isScene===!0&&b.onBeforeRender(v,b,O,R),d=Ce.get(b,E.length),d.init(O),E.push(d),te.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),rt.setFromProjectionMatrix(te,Yn,O.reversedDepth),Z=this.localClippingEnabled,Je=ce.init(this.clippingPlanes,Z),g=j.get(b,x.length),g.init(),x.push(g),ae.enabled===!0&&ae.isPresenting===!0){const se=v.xr.getDepthSensingMesh();se!==null&&ga(se,O,-1/0,v.sortObjects)}ga(b,O,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(le,he),Qe=ae.enabled===!1||ae.isPresenting===!1||ae.hasDepthSensing()===!1,Qe&&Ae.addToRenderList(g,b),this.info.render.frame++,Je===!0&&ce.beginShadows();const q=d.state.shadowsArray;we.render(q,b,O),Je===!0&&ce.endShadows(),this.info.autoReset===!0&&this.info.reset();const Y=g.opaque,B=g.transmissive;if(d.setupLights(),O.isArrayCamera){const se=O.cameras;if(B.length>0)for(let pe=0,Se=se.length;pe<Se;pe++){const ve=se[pe];Qc(Y,B,b,ve)}Qe&&Ae.render(b);for(let pe=0,Se=se.length;pe<Se;pe++){const ve=se[pe];Jc(g,b,ve,ve.viewport)}}else B.length>0&&Qc(Y,B,b,O),Qe&&Ae.render(b),Jc(g,b,O);R!==null&&T===0&&(qe.updateMultisampleRenderTarget(R),qe.updateRenderTargetMipmap(R)),b.isScene===!0&&b.onAfterRender(v,b,O),de.resetDefaultState(),M=-1,S=null,E.pop(),E.length>0?(d=E[E.length-1],Je===!0&&ce.setGlobalState(v.clippingPlanes,d.state.camera)):d=null,x.pop(),x.length>0?g=x[x.length-1]:g=null};function ga(b,O,q,Y){if(b.visible===!1)return;if(b.layers.test(O.layers)){if(b.isGroup)q=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(O);else if(b.isLight)d.pushLight(b),b.castShadow&&d.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||rt.intersectsSprite(b)){Y&&Be.setFromMatrixPosition(b.matrixWorld).applyMatrix4(te);const pe=H.update(b),Se=b.material;Se.visible&&g.push(b,pe,Se,q,Be.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||rt.intersectsObject(b))){const pe=H.update(b),Se=b.material;if(Y&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Be.copy(b.boundingSphere.center)):(pe.boundingSphere===null&&pe.computeBoundingSphere(),Be.copy(pe.boundingSphere.center)),Be.applyMatrix4(b.matrixWorld).applyMatrix4(te)),Array.isArray(Se)){const ve=pe.groups;for(let Ue=0,ze=ve.length;Ue<ze;Ue++){const De=ve[Ue],Ke=Se[De.materialIndex];Ke&&Ke.visible&&g.push(b,pe,Ke,q,Be.z,De)}}else Se.visible&&g.push(b,pe,Se,q,Be.z,null)}}const se=b.children;for(let pe=0,Se=se.length;pe<Se;pe++)ga(se[pe],O,q,Y)}function Jc(b,O,q,Y){const B=b.opaque,se=b.transmissive,pe=b.transparent;d.setupLightsView(q),Je===!0&&ce.setGlobalState(v.clippingPlanes,q),Y&&be.viewport(P.copy(Y)),B.length>0&&Ks(B,O,q),se.length>0&&Ks(se,O,q),pe.length>0&&Ks(pe,O,q),be.buffers.depth.setTest(!0),be.buffers.depth.setMask(!0),be.buffers.color.setMask(!0),be.setPolygonOffset(!1)}function Qc(b,O,q,Y){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[Y.id]===void 0&&(d.state.transmissionRenderTarget[Y.id]=new mi(1,1,{generateMipmaps:!0,type:Ve.has("EXT_color_buffer_half_float")||Ve.has("EXT_color_buffer_float")?Ws:Kn,minFilter:or,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:it.workingColorSpace}));const se=d.state.transmissionRenderTarget[Y.id],pe=Y.viewport||P;se.setSize(pe.z*v.transmissionResolutionScale,pe.w*v.transmissionResolutionScale);const Se=v.getRenderTarget(),ve=v.getActiveCubeFace(),Ue=v.getActiveMipmapLevel();v.setRenderTarget(se),v.getClearColor(V),X=v.getClearAlpha(),X<1&&v.setClearColor(16777215,.5),v.clear(),Qe&&Ae.render(q);const ze=v.toneMapping;v.toneMapping=Ui;const De=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),d.setupLightsView(Y),Je===!0&&ce.setGlobalState(v.clippingPlanes,Y),Ks(b,q,Y),qe.updateMultisampleRenderTarget(se),qe.updateRenderTargetMipmap(se),Ve.has("WEBGL_multisampled_render_to_texture")===!1){let Ke=!1;for(let ft=0,wt=O.length;ft<wt;ft++){const xt=O[ft],gt=xt.object,Le=xt.geometry,Et=xt.material,nt=xt.group;if(Et.side===Wn&&gt.layers.test(Y.layers)){const un=Et.side;Et.side=cn,Et.needsUpdate=!0,eu(gt,q,Y,Le,Et,nt),Et.side=un,Et.needsUpdate=!0,Ke=!0}}Ke===!0&&(qe.updateMultisampleRenderTarget(se),qe.updateRenderTargetMipmap(se))}v.setRenderTarget(Se,ve,Ue),v.setClearColor(V,X),De!==void 0&&(Y.viewport=De),v.toneMapping=ze}function Ks(b,O,q){const Y=O.isScene===!0?O.overrideMaterial:null;for(let B=0,se=b.length;B<se;B++){const pe=b[B],Se=pe.object,ve=pe.geometry,Ue=pe.group;let ze=pe.material;ze.allowOverride===!0&&Y!==null&&(ze=Y),Se.layers.test(q.layers)&&eu(Se,O,q,ve,ze,Ue)}}function eu(b,O,q,Y,B,se){b.onBeforeRender(v,O,q,Y,B,se),b.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),B.onBeforeRender(v,O,q,Y,b,se),B.transparent===!0&&B.side===Wn&&B.forceSinglePass===!1?(B.side=cn,B.needsUpdate=!0,v.renderBufferDirect(q,O,Y,B,b,se),B.side=Fi,B.needsUpdate=!0,v.renderBufferDirect(q,O,Y,B,b,se),B.side=Wn):v.renderBufferDirect(q,O,Y,B,b,se),b.onAfterRender(v,O,q,Y,B,se)}function Zs(b,O,q){O.isScene!==!0&&(O=Ie);const Y=Te.get(b),B=d.state.lights,se=d.state.shadowsArray,pe=B.state.version,Se=K.getParameters(b,B.state,se,O,q),ve=K.getProgramCacheKey(Se);let Ue=Y.programs;Y.environment=b.isMeshStandardMaterial?O.environment:null,Y.fog=O.fog,Y.envMap=(b.isMeshStandardMaterial?Pt:kt).get(b.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&b.envMap===null?O.environmentRotation:b.envMapRotation,Ue===void 0&&(b.addEventListener("dispose",Q),Ue=new Map,Y.programs=Ue);let ze=Ue.get(ve);if(ze!==void 0){if(Y.currentProgram===ze&&Y.lightsStateVersion===pe)return nu(b,Se),ze}else Se.uniforms=K.getUniforms(b),b.onBeforeCompile(Se,v),ze=K.acquireProgram(Se,ve),Ue.set(ve,ze),Y.uniforms=Se.uniforms;const De=Y.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(De.clippingPlanes=ce.uniform),nu(b,Se),Y.needsLights=od(b),Y.lightsStateVersion=pe,Y.needsLights&&(De.ambientLightColor.value=B.state.ambient,De.lightProbe.value=B.state.probe,De.directionalLights.value=B.state.directional,De.directionalLightShadows.value=B.state.directionalShadow,De.spotLights.value=B.state.spot,De.spotLightShadows.value=B.state.spotShadow,De.rectAreaLights.value=B.state.rectArea,De.ltc_1.value=B.state.rectAreaLTC1,De.ltc_2.value=B.state.rectAreaLTC2,De.pointLights.value=B.state.point,De.pointLightShadows.value=B.state.pointShadow,De.hemisphereLights.value=B.state.hemi,De.directionalShadowMap.value=B.state.directionalShadowMap,De.directionalShadowMatrix.value=B.state.directionalShadowMatrix,De.spotShadowMap.value=B.state.spotShadowMap,De.spotLightMatrix.value=B.state.spotLightMatrix,De.spotLightMap.value=B.state.spotLightMap,De.pointShadowMap.value=B.state.pointShadowMap,De.pointShadowMatrix.value=B.state.pointShadowMatrix),Y.currentProgram=ze,Y.uniformsList=null,ze}function tu(b){if(b.uniformsList===null){const O=b.currentProgram.getUniforms();b.uniformsList=Ro.seqWithValue(O.seq,b.uniforms)}return b.uniformsList}function nu(b,O){const q=Te.get(b);q.outputColorSpace=O.outputColorSpace,q.batching=O.batching,q.batchingColor=O.batchingColor,q.instancing=O.instancing,q.instancingColor=O.instancingColor,q.instancingMorph=O.instancingMorph,q.skinning=O.skinning,q.morphTargets=O.morphTargets,q.morphNormals=O.morphNormals,q.morphColors=O.morphColors,q.morphTargetsCount=O.morphTargetsCount,q.numClippingPlanes=O.numClippingPlanes,q.numIntersection=O.numClipIntersection,q.vertexAlphas=O.vertexAlphas,q.vertexTangents=O.vertexTangents,q.toneMapping=O.toneMapping}function rd(b,O,q,Y,B){O.isScene!==!0&&(O=Ie),qe.resetTextureUnits();const se=O.fog,pe=Y.isMeshStandardMaterial?O.environment:null,Se=R===null?v.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:$r,ve=(Y.isMeshStandardMaterial?Pt:kt).get(Y.envMap||pe),Ue=Y.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,ze=!!q.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),De=!!q.morphAttributes.position,Ke=!!q.morphAttributes.normal,ft=!!q.morphAttributes.color;let wt=Ui;Y.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(wt=v.toneMapping);const xt=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,gt=xt!==void 0?xt.length:0,Le=Te.get(Y),Et=d.state.lights;if(Je===!0&&(Z===!0||b!==S)){const Jt=b===S&&Y.id===M;ce.setState(Y,b,Jt)}let nt=!1;Y.version===Le.__version?(Le.needsLights&&Le.lightsStateVersion!==Et.state.version||Le.outputColorSpace!==Se||B.isBatchedMesh&&Le.batching===!1||!B.isBatchedMesh&&Le.batching===!0||B.isBatchedMesh&&Le.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&Le.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&Le.instancing===!1||!B.isInstancedMesh&&Le.instancing===!0||B.isSkinnedMesh&&Le.skinning===!1||!B.isSkinnedMesh&&Le.skinning===!0||B.isInstancedMesh&&Le.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Le.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Le.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Le.instancingMorph===!1&&B.morphTexture!==null||Le.envMap!==ve||Y.fog===!0&&Le.fog!==se||Le.numClippingPlanes!==void 0&&(Le.numClippingPlanes!==ce.numPlanes||Le.numIntersection!==ce.numIntersection)||Le.vertexAlphas!==Ue||Le.vertexTangents!==ze||Le.morphTargets!==De||Le.morphNormals!==Ke||Le.morphColors!==ft||Le.toneMapping!==wt||Le.morphTargetsCount!==gt)&&(nt=!0):(nt=!0,Le.__version=Y.version);let un=Le.currentProgram;nt===!0&&(un=Zs(Y,O,B));let fr=!1,hn=!1,ss=!1;const bt=un.getUniforms(),xn=Le.uniforms;if(be.useProgram(un.program)&&(fr=!0,hn=!0,ss=!0),Y.id!==M&&(M=Y.id,hn=!0),fr||S!==b){be.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),bt.setValue(D,"projectionMatrix",b.projectionMatrix),bt.setValue(D,"viewMatrix",b.matrixWorldInverse);const sn=bt.map.cameraPosition;sn!==void 0&&sn.setValue(D,Me.setFromMatrixPosition(b.matrixWorld)),Oe.logarithmicDepthBuffer&&bt.setValue(D,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&bt.setValue(D,"isOrthographic",b.isOrthographicCamera===!0),S!==b&&(S=b,hn=!0,ss=!0)}if(B.isSkinnedMesh){bt.setOptional(D,B,"bindMatrix"),bt.setOptional(D,B,"bindMatrixInverse");const Jt=B.skeleton;Jt&&(Jt.boneTexture===null&&Jt.computeBoneTexture(),bt.setValue(D,"boneTexture",Jt.boneTexture,qe))}B.isBatchedMesh&&(bt.setOptional(D,B,"batchingTexture"),bt.setValue(D,"batchingTexture",B._matricesTexture,qe),bt.setOptional(D,B,"batchingIdTexture"),bt.setValue(D,"batchingIdTexture",B._indirectTexture,qe),bt.setOptional(D,B,"batchingColorTexture"),B._colorsTexture!==null&&bt.setValue(D,"batchingColorTexture",B._colorsTexture,qe));const Mn=q.morphAttributes;if((Mn.position!==void 0||Mn.normal!==void 0||Mn.color!==void 0)&&oe.update(B,q,un),(hn||Le.receiveShadow!==B.receiveShadow)&&(Le.receiveShadow=B.receiveShadow,bt.setValue(D,"receiveShadow",B.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(xn.envMap.value=ve,xn.flipEnvMap.value=ve.isCubeTexture&&ve.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&O.environment!==null&&(xn.envMapIntensity.value=O.environmentIntensity),hn&&(bt.setValue(D,"toneMappingExposure",v.toneMappingExposure),Le.needsLights&&sd(xn,ss),se&&Y.fog===!0&&ne.refreshFogUniforms(xn,se),ne.refreshMaterialUniforms(xn,Y,W,J,d.state.transmissionRenderTarget[b.id]),Ro.upload(D,tu(Le),xn,qe)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(Ro.upload(D,tu(Le),xn,qe),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&bt.setValue(D,"center",B.center),bt.setValue(D,"modelViewMatrix",B.modelViewMatrix),bt.setValue(D,"normalMatrix",B.normalMatrix),bt.setValue(D,"modelMatrix",B.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){const Jt=Y.uniformsGroups;for(let sn=0,_a=Jt.length;sn<_a;sn++){const zi=Jt[sn];We.update(zi,un),We.bind(zi,un)}}return un}function sd(b,O){b.ambientLightColor.needsUpdate=O,b.lightProbe.needsUpdate=O,b.directionalLights.needsUpdate=O,b.directionalLightShadows.needsUpdate=O,b.pointLights.needsUpdate=O,b.pointLightShadows.needsUpdate=O,b.spotLights.needsUpdate=O,b.spotLightShadows.needsUpdate=O,b.rectAreaLights.needsUpdate=O,b.hemisphereLights.needsUpdate=O}function od(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(b,O,q){const Y=Te.get(b);Y.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),Te.get(b.texture).__webglTexture=O,Te.get(b.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:q,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,O){const q=Te.get(b);q.__webglFramebuffer=O,q.__useDefaultFramebuffer=O===void 0};const ad=D.createFramebuffer();this.setRenderTarget=function(b,O=0,q=0){R=b,A=O,T=q;let Y=!0,B=null,se=!1,pe=!1;if(b){const ve=Te.get(b);if(ve.__useDefaultFramebuffer!==void 0)be.bindFramebuffer(D.FRAMEBUFFER,null),Y=!1;else if(ve.__webglFramebuffer===void 0)qe.setupRenderTarget(b);else if(ve.__hasExternalTextures)qe.rebindTextures(b,Te.get(b.texture).__webglTexture,Te.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const De=b.depthTexture;if(ve.__boundDepthTexture!==De){if(De!==null&&Te.has(De)&&(b.width!==De.image.width||b.height!==De.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");qe.setupDepthRenderbuffer(b)}}const Ue=b.texture;(Ue.isData3DTexture||Ue.isDataArrayTexture||Ue.isCompressedArrayTexture)&&(pe=!0);const ze=Te.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(ze[O])?B=ze[O][q]:B=ze[O],se=!0):b.samples>0&&qe.useMultisampledRTT(b)===!1?B=Te.get(b).__webglMultisampledFramebuffer:Array.isArray(ze)?B=ze[q]:B=ze,P.copy(b.viewport),L.copy(b.scissor),k=b.scissorTest}else P.copy(ye).multiplyScalar(W).floor(),L.copy(He).multiplyScalar(W).floor(),k=tt;if(q!==0&&(B=ad),be.bindFramebuffer(D.FRAMEBUFFER,B)&&Y&&be.drawBuffers(b,B),be.viewport(P),be.scissor(L),be.setScissorTest(k),se){const ve=Te.get(b.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+O,ve.__webglTexture,q)}else if(pe){const ve=O;for(let Ue=0;Ue<b.textures.length;Ue++){const ze=Te.get(b.textures[Ue]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Ue,ze.__webglTexture,q,ve)}}else if(b!==null&&q!==0){const ve=Te.get(b.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,ve.__webglTexture,q)}M=-1},this.readRenderTargetPixels=function(b,O,q,Y,B,se,pe,Se=0){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ve=Te.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&pe!==void 0&&(ve=ve[pe]),ve){be.bindFramebuffer(D.FRAMEBUFFER,ve);try{const Ue=b.textures[Se],ze=Ue.format,De=Ue.type;if(!Oe.textureFormatReadable(ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Oe.textureTypeReadable(De)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=b.width-Y&&q>=0&&q<=b.height-B&&(b.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Se),D.readPixels(O,q,Y,B,Re.convert(ze),Re.convert(De),se))}finally{const Ue=R!==null?Te.get(R).__webglFramebuffer:null;be.bindFramebuffer(D.FRAMEBUFFER,Ue)}}},this.readRenderTargetPixelsAsync=async function(b,O,q,Y,B,se,pe,Se=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ve=Te.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&pe!==void 0&&(ve=ve[pe]),ve)if(O>=0&&O<=b.width-Y&&q>=0&&q<=b.height-B){be.bindFramebuffer(D.FRAMEBUFFER,ve);const Ue=b.textures[Se],ze=Ue.format,De=Ue.type;if(!Oe.textureFormatReadable(ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Oe.textureTypeReadable(De))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ke=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Ke),D.bufferData(D.PIXEL_PACK_BUFFER,se.byteLength,D.STREAM_READ),b.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Se),D.readPixels(O,q,Y,B,Re.convert(ze),Re.convert(De),0);const ft=R!==null?Te.get(R).__webglFramebuffer:null;be.bindFramebuffer(D.FRAMEBUFFER,ft);const wt=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Qp(D,wt,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Ke),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,se),D.deleteBuffer(Ke),D.deleteSync(wt),se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,O=null,q=0){const Y=Math.pow(2,-q),B=Math.floor(b.image.width*Y),se=Math.floor(b.image.height*Y),pe=O!==null?O.x:0,Se=O!==null?O.y:0;qe.setTexture2D(b,0),D.copyTexSubImage2D(D.TEXTURE_2D,q,0,0,pe,Se,B,se),be.unbindTexture()};const ld=D.createFramebuffer(),cd=D.createFramebuffer();this.copyTextureToTexture=function(b,O,q=null,Y=null,B=0,se=null){se===null&&(B!==0?(Bs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),se=B,B=0):se=0);let pe,Se,ve,Ue,ze,De,Ke,ft,wt;const xt=b.isCompressedTexture?b.mipmaps[se]:b.image;if(q!==null)pe=q.max.x-q.min.x,Se=q.max.y-q.min.y,ve=q.isBox3?q.max.z-q.min.z:1,Ue=q.min.x,ze=q.min.y,De=q.isBox3?q.min.z:0;else{const Mn=Math.pow(2,-B);pe=Math.floor(xt.width*Mn),Se=Math.floor(xt.height*Mn),b.isDataArrayTexture?ve=xt.depth:b.isData3DTexture?ve=Math.floor(xt.depth*Mn):ve=1,Ue=0,ze=0,De=0}Y!==null?(Ke=Y.x,ft=Y.y,wt=Y.z):(Ke=0,ft=0,wt=0);const gt=Re.convert(O.format),Le=Re.convert(O.type);let Et;O.isData3DTexture?(qe.setTexture3D(O,0),Et=D.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(qe.setTexture2DArray(O,0),Et=D.TEXTURE_2D_ARRAY):(qe.setTexture2D(O,0),Et=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,O.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,O.unpackAlignment);const nt=D.getParameter(D.UNPACK_ROW_LENGTH),un=D.getParameter(D.UNPACK_IMAGE_HEIGHT),fr=D.getParameter(D.UNPACK_SKIP_PIXELS),hn=D.getParameter(D.UNPACK_SKIP_ROWS),ss=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,xt.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,xt.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Ue),D.pixelStorei(D.UNPACK_SKIP_ROWS,ze),D.pixelStorei(D.UNPACK_SKIP_IMAGES,De);const bt=b.isDataArrayTexture||b.isData3DTexture,xn=O.isDataArrayTexture||O.isData3DTexture;if(b.isDepthTexture){const Mn=Te.get(b),Jt=Te.get(O),sn=Te.get(Mn.__renderTarget),_a=Te.get(Jt.__renderTarget);be.bindFramebuffer(D.READ_FRAMEBUFFER,sn.__webglFramebuffer),be.bindFramebuffer(D.DRAW_FRAMEBUFFER,_a.__webglFramebuffer);for(let zi=0;zi<ve;zi++)bt&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Te.get(b).__webglTexture,B,De+zi),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Te.get(O).__webglTexture,se,wt+zi)),D.blitFramebuffer(Ue,ze,pe,Se,Ke,ft,pe,Se,D.DEPTH_BUFFER_BIT,D.NEAREST);be.bindFramebuffer(D.READ_FRAMEBUFFER,null),be.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(B!==0||b.isRenderTargetTexture||Te.has(b)){const Mn=Te.get(b),Jt=Te.get(O);be.bindFramebuffer(D.READ_FRAMEBUFFER,ld),be.bindFramebuffer(D.DRAW_FRAMEBUFFER,cd);for(let sn=0;sn<ve;sn++)bt?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Mn.__webglTexture,B,De+sn):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Mn.__webglTexture,B),xn?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Jt.__webglTexture,se,wt+sn):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Jt.__webglTexture,se),B!==0?D.blitFramebuffer(Ue,ze,pe,Se,Ke,ft,pe,Se,D.COLOR_BUFFER_BIT,D.NEAREST):xn?D.copyTexSubImage3D(Et,se,Ke,ft,wt+sn,Ue,ze,pe,Se):D.copyTexSubImage2D(Et,se,Ke,ft,Ue,ze,pe,Se);be.bindFramebuffer(D.READ_FRAMEBUFFER,null),be.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else xn?b.isDataTexture||b.isData3DTexture?D.texSubImage3D(Et,se,Ke,ft,wt,pe,Se,ve,gt,Le,xt.data):O.isCompressedArrayTexture?D.compressedTexSubImage3D(Et,se,Ke,ft,wt,pe,Se,ve,gt,xt.data):D.texSubImage3D(Et,se,Ke,ft,wt,pe,Se,ve,gt,Le,xt):b.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,se,Ke,ft,pe,Se,gt,Le,xt.data):b.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,se,Ke,ft,xt.width,xt.height,gt,xt.data):D.texSubImage2D(D.TEXTURE_2D,se,Ke,ft,pe,Se,gt,Le,xt);D.pixelStorei(D.UNPACK_ROW_LENGTH,nt),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,un),D.pixelStorei(D.UNPACK_SKIP_PIXELS,fr),D.pixelStorei(D.UNPACK_SKIP_ROWS,hn),D.pixelStorei(D.UNPACK_SKIP_IMAGES,ss),se===0&&O.generateMipmaps&&D.generateMipmap(Et),be.unbindTexture()},this.initRenderTarget=function(b){Te.get(b).__webglFramebuffer===void 0&&qe.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?qe.setTextureCube(b,0):b.isData3DTexture?qe.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?qe.setTexture2DArray(b,0):qe.setTexture2D(b,0),be.unbindTexture()},this.resetState=function(){A=0,T=0,R=null,be.reset(),de.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Yn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=it._getDrawingBufferColorSpace(e),t.unpackColorSpace=it._getUnpackColorSpace()}}function vx(n,e,t){const i=n.clone(),r=e.clone().multiplyScalar(-Math.max(0,n.max.y+4)/e.y);return i.union(n.clone().translate(r)).expandByScalar(t)}function dh(n,e,t,i){const r=n.min,s=n.max,o=new F;let a=t,l=i,c=0,h=0;for(const f of[r.x,s.x])for(const u of[r.y,s.y])for(const p of[r.z,s.z]){if(o.set(f,u,p).applyMatrix4(e.matrixWorldInverse),o.z>=-e.near)return;o.applyMatrix4(e.projectionMatrix);const m=(o.x+1)*t/2,_=(o.y+1)*i/2;a=Math.min(a,Math.floor(m)-2),l=Math.min(l,Math.floor(_)-2),c=Math.max(c,Math.ceil(m)+2),h=Math.max(h,Math.ceil(_)+2)}return a=Math.max(0,a),l=Math.max(0,l),{x:a,y:l,w:Math.max(0,Math.min(t,c)-a),h:Math.max(0,Math.min(i,h)-l)}}const En=96,Xn=new Uint8Array(En*En),xx=Float64Array.from({length:En*En},(n,e)=>Ne(e%En-48,Math.floor(e/En)-48)),Mx=Array.from({length:192},(n,e)=>[Math.sin(e*Math.PI/96),Math.cos(e*Math.PI/96)]),Ci=new Uint8Array(En*En),ph=new Uint8Array(Ci.length);let $a=0;const mh=new WeakMap,gh=new Uint16Array(Ci.length),ja=new Uint8Array(Ci.length);function Sx(n,e){Ci.fill(0);for(const t of e)if(!(t.hp<=0||t.kind==="wall"||t.kind==="fence"))for(let i=Math.max(-48,Math.ceil(t.z-t.d/2));i<48&&i<t.z+t.d/2;i++)for(let r=Math.max(-48,Math.ceil(t.x-t.w/2));r<48&&r<t.x+t.w/2;r++)Jr(ie(r,i),t)&&(Ci[r+48+En*(i+48)]=1);Ci.some((t,i)=>t!==ph[i])&&($a++,ph.set(Ci));for(let t=0;t<Xn.length;t++)Xn[t]=Xn[t]>50?108:48;for(const t of n)for(let i of ee(t)){const r=zh(t.vehicle?.kind),s=i.port?.sign??0,o=mh.get(i);if(o&&o.x===i.x&&o.z===i.z&&o.sign===s&&o.range===r&&o.generation===$a){for(let c=0;c<o.cells.length;c++)Xn[o.cells[c]]=255;continue}let a=0;ja.fill(0);const l=Ne(i.x,i.z);for(const[c,h]of Mx)if(!(i.port&&(h*i.port.sign<=0||Math.abs(c)>=3*Math.abs(h))))for(let f=0;f<r;f++){let u=Math.round(i.x+f*c),p=Math.round(i.z+f*h);if(u<-48||u>=48||p<-48||p>=48)break;let m=u+48+En*(p+48);if(ja[m]||(ja[m]=1,gh[a++]=m,Xn[m]=255),Ci[m]&&(!i.port||f>1)||xx[m]>l+1.55)break}mh.set(i,{x:i.x,z:i.z,range:r,sign:s,generation:$a,cells:gh.slice(0,a)})}}const Nt=new zc,Ft=new yn(41,1,.3,230),ct=new _x({antialias:!1});document.body.append(ct.domElement);Nt.background=new $e(14145216);Nt.fog=new Oc(14998212,.006);const ln=new Dm(16769974,2.55);ln.position.set(-32,47,-18);ln.castShadow=!0;Object.assign(ln.shadow.camera,{left:-48,right:48,top:48,bottom:-48,far:140});ln.shadow.mapSize.set(2048,2048);ln.shadow.normalBias=.045;ct.shadowMap.enabled=!0;ct.shadowMap.autoUpdate=!1;ct.shadowMap.needsUpdate=!0;ct.shadowMap.type=ia;const yx=new Tf(15134463,10784881,1.66),kn=new zc;kn.background=Nt.background;kn.fog=Nt.fog;Nt.background=null;const Df=ln.clone();Df.castShadow=!1;Nt.add(Df,yx);kn.add(ln,new Tf(15134463,10784881,1.66));const Ct=new F(0,0,5);let $n=.27,Ot=46;function bn(n=0,e=1){$n+=n,Ot=Zp.clamp(Ot*e,10,80),Ct.clampScalar(-35,35),Ft.position.set(Math.sin($n)*.73,.69,Math.cos($n)*.73).multiplyScalar(Ot).add(Ct),Ft.lookAt(Ct),Ft.updateMatrixWorld()}let Wc=1;function Lf(n=1,e=1){Wc=e;const t=e<=1?$d:ia;if(ct.shadowMap.type!==t){ct.shadowMap.type=t;const r=new Set;kn.traverse(s=>{if(s instanceof Ut&&s.receiveShadow)for(const o of Array.isArray(s.material)?s.material:[s.material])r.add(o)});for(const s of r)s.needsUpdate=!0;Hs()}const i=[512,1024,1536,2048][e];ln.shadow.mapSize.x!==i&&(ln.shadow.map?.dispose(),ln.shadow.map=null,ln.shadow.mapSize.set(i,i),ct.shadowMap.needsUpdate=!0,Hr=""),ct.setPixelRatio(n),ct.setSize(innerWidth,innerHeight),Ft.aspect=innerWidth/innerHeight,Ft.updateProjectionMatrix(),bn()}const ps=new Um,Ex=new Ti(new F(0,1,0),0);function ui(n,e){ps.setFromCamera(new je(n/innerWidth*2-1,1-e/innerHeight*2),Ft);const t=ps.ray.intersectPlane(Ex,new F);for(let i=0;i<5;i++)ps.ray.at((Ne(t.x,t.z)-ps.ray.origin.y)/ps.ray.direction.y,t);return t}const Go=new mi(1,1);Go.depthTexture=new la(1,1);let Hr="",nc=0,Co="";const Uf=new mi(1,1);Uf.depthTexture=new la(1,1);const fa=new zc;fa.background=kn.background;fa.fog=kn.fog;const Vo=new Sf(Xn,En,En,sa);Vo.magFilter=Vo.minFilter=Fn;const Nf=new ht,ks=new Ut(new Rn(2,2),new gi({uniforms:{vision:{value:Vo},inverseVP:{value:Nf},img:{value:Go.texture},depth:{value:Go.depthTexture}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`uniform mat4 inverseVP;uniform sampler2D img,depth,vision;varying vec2 v;void main(){
gl_FragDepth=texture2D(depth,v).r;
vec4 world=inverseVP*vec4(v*2.-1.,gl_FragDepth*2.-1.,1.);
vec2 pos=world.xz/world.w;
float visibility=texture2D(vision,(pos+48.5)/96.).r;
if(max(abs(pos.x),abs(pos.y))>35.5)visibility*=.56;
gl_FragColor=texture2D(img,v);
gl_FragColor.rgb=mix(vec3(.009,.019,.026),gl_FragColor.rgb,visibility);
#include <colorspace_fragment>
}`}));ks.frustumCulled=!1;ks.renderOrder=-100;Nt.add(ks);let Zi;function Hs(n){if(n&&Hr&&!ct.shadowMap.needsUpdate){Zi=n,ct.shadowMap.needsUpdate=!0;return}Zi=void 0,Hr="",ct.shadowMap.needsUpdate=!0}function bx(){return performance.now()<nc||Co!==[Ct.x,Ct.z,$n,Ot].join()}function Tx(){let{width:n,height:e}=ct.domElement;const t=[Ct.x,Ct.z,$n,Ot].join(),i=performance.now();Co&&t!==Co&&(nc=i+220),Co=t;const r=i<nc;let s=[n,e,t,r].join();if(Hr!=s||Zi){const a=r?Uf:Go,l=r?Math.min(1,[360,440,580,720][Wc]/n):1;a.setSize(Math.round(n*l),Math.round(e*l));const c=!r&&kn.userData.cutaway?.();c&&(ct.shadowMap.needsUpdate=!0);const h=ln.shadow.map;if(Zi&&!r&&!c&&Hr===s&&h){const u=384/h.width,p=dh(Zi,ln.shadow.camera,h.width,h.height);p&&(h.scissor.set(p.x,p.y,p.w,p.h),h.scissorTest=!0);const m=dh(vx(Zi,ln.position,u),Ft,a.width,a.height);m&&(a.scissor.set(m.x,m.y,m.w,m.h),a.scissorTest=!0)}Zi=void 0;const f=ct.shadowMap.needsUpdate;r&&(ct.shadowMap.needsUpdate=!1),ct.setRenderTarget(a),ct.render(r?fa:kn,Ft),a.scissorTest=!1,h&&(h.scissorTest=!1),ct.setRenderTarget(null),r&&(ct.shadowMap.needsUpdate=f),ks.material.uniforms.img.value=a.texture,ks.material.uniforms.depth.value=a.depthTexture,Nf.multiplyMatrices(Ft.matrixWorld,Ft.projectionMatrixInverse),Hr=s}const o=ct.shadowMap.needsUpdate;ct.shadowMap.needsUpdate=!1,ct.render(Nt,Ft),ct.shadowMap.needsUpdate=o}const ai=document.createElementNS("http://www.w3.org/2000/svg","svg");ai.id="fireArc";ai.innerHTML='<path id="fan"/><path id="axis"/><path id="tip"/>';let _h="",vh=[],xh;function wx(n,e,t,i,r){ai.parentElement||document.getElementById("hud").prepend(ai);const s=n?.mg?ee(n):[],o=n&&Qr(n);if(!n||!o||s.length<2||n.boarding!=null||s.some(P=>P.route.length||P.walk>.2)){ai.style.display="none";return}ai.style.display="block",ai.classList.toggle("ready",vc(n));const a=[o.x,o.z,n.axis,o.port?.sign,t].join();(xh!==e||a!==_h)&&(xh=e,_h=a,vh=vd(o,n.axis,e));const l=P=>P.x.toFixed(1)+" "+P.z.toFixed(1),c=P=>new F(P.x,Ne(P.x,P.z)+.18,P.z).applyMatrix4(Ft.matrixWorldInverse),h=P=>{const L=P.clone().applyMatrix4(Ft.projectionMatrix);return{x:(L.x+1)*i/2,z:(1-L.y)*r/2}},f=c(o),u=vh.map(c),p=-Ft.near,m=(P,L)=>P.clone().lerp(L,(p-P.z)/(L.z-P.z)),_=[f,...u],g=[];let d=_[_.length-1];for(const P of _)P.z<=p!=d.z<=p&&g.push(m(d,P)),P.z<=p&&g.push(P),d=P;if(g.length<3){ai.style.display="none";return}const x=(P,L)=>{const k=ai.children[P];k.getAttribute("d")!==L&&k.setAttribute("d",L)};x(0,"M"+g.map(P=>l(h(P))).join("L")+"Z");const E=u[32];if(f.z>p&&E.z>p){x(1,""),x(2,"");return}const v=h(f.z>p?m(f,E):f),w=h(E.z>p?m(f,E):E),A=G(v,w);x(1,"M"+l(v)+"L"+l(w));const T=(w.x-v.x)/(A||1),R=(w.z-v.z)/(A||1),M=(P,L)=>l({x:v.x+T*P-R*L,z:v.z+R*P+T*L}),S=Math.min(A-3,58);x(2,A<22?"":"M"+M(S-11,6)+"L"+M(S,0)+"L"+M(S-11,-6))}function Ax(n,e){const{random:t,...i}=n;return{schema:1,state:i,view:e,at:Date.now()}}function Rx(n){if(n.schema!==1||!Array.isArray(n.state?.squads)||!n.state.blocks?.length||n.view.fog.length!==9216||n.state.winner!==-1)throw new Error("Несовместимое сохранение");const e=new Ec(n.state.blocks);Object.assign(e,n.state);for(const t of e.squads){t.axis??=t.men[t.gunner]?.angle??(t.team?0:Math.PI),t.morale??=1,t.regroupUntil??=0;const i=t.men[t.gunner];t.beltTime??=t.mg&&t.belt===24&&i?.reload>0?Math.max(0,i.cool):0,t.strength??=t.men.filter(r=>r.hp>0).length,t.byRush??=!1,t.bounding??=!1,t.leg??=0,t.wave??=0,t.stance??=0,t.entry??=1,t.inside??=!1;for(const r of t.men)r.covering??=!1,r.fireteam??=t.men.indexOf(r)%2,r.pose??=0,r.alert??=0,r.fatigue??=0}return e}let Cx;function Ff(){return Cx??=new Promise((n,e)=>{const t=indexedDB.open("pereprava",1);t.onupgradeneeded=()=>t.result.createObjectStore("matches"),t.onsuccess=()=>n(t.result),t.onerror=()=>e(t.error),t.onblocked=()=>e(new Error("Хранилище занято"))})}async function Px(n,e){const t=await Ff();await new Promise((i,r)=>{const s=t.transaction("matches","readwrite");s.oncomplete=()=>i(),s.onabort=()=>r(s.error),s.objectStore("matches").put(e,n)})}async function Ix(n){const e=await Ff();return new Promise((t,i)=>{const r=e.transaction("matches").objectStore("matches").get(n);r.onsuccess=()=>t(r.result),r.onerror=()=>i(r.error)})}const Mh=n=>document.getElementById(n);let Ka=0;function Of(n,e,t,i){return Px(t,Ax(n,{x:Ct.x,z:Ct.z,yaw:$n,zoom:Ot,selected:[...e],groups:i.map(r=>[...r]),fog:Xn.slice()}))}function zf(n,e,t,i){const r=++Ka,s=Mh("save");s&&(s.onclick=async()=>{try{await Of(n,e,"manual",t),Ka===r&&(s.textContent=I("Сохранено","Saved"),zf(n,e,t,i))}catch{s.textContent=I("Ошибка записи","Save failed")}});for(const o of["manual","auto"]){const a=Mh(o);Ix(o).then(l=>{!l||Ka!==r||(a.hidden=!1,a.textContent=(o==="auto"?I("Авто","Auto"):I("Загрузить","Load"))+" · "+(l.state.player?I("ГЕР","GER"):I("США","USA"))+" "+Math.floor(l.state.time)+I(" с"," s"),a.onclick=()=>{try{i(Rx(l),l.view)}catch{a.textContent=I("Ошибка чтения","Load failed")}})}).catch(()=>{s&&(s.textContent=I("Нет доступа","Unavailable"))})}}let Wo=[];const Xc=new Map;let ic=0,Es=0;function Dx(n,e){ic=n,Es=e,Wo=[],Xc.clear()}function Lx(n,e){Wo.push({...n,w:e*1.35,h:e})}function Bf(n,e,t){const i=t?23:14;if(!(n.x<0||n.x>ic||n.z<0||n.z>Es-45))for(let[r,s]of[[0,0],[0,-29],[0,29],[-48,0],[48,0],[-48,-29],[48,-29],[0,-58],[-90,0],[90,0],[0,58]]){const o=n.x+r,a=n.z+s;if(!(a<i+54||a>Es-74||o<e/2||o>ic-e/2)&&!(o<Math.min(153,Es*.22+18)+e/2&&a<Es*.22+48)&&!Wo.some(l=>Math.abs(l.x-o)<(l.w+e)/2+4&&Math.abs(l.z-a)<(l.h+i)/2+4))return Wo.push({x:o,z:a,w:e,h:i}),ie(o,a)}}function Ux(n,e,t){const i=Bf(ie(e.x,e.z-13),t?107:50,!0);return i&&Xc.set(n,i),i}function Nx(n,e){return Bf(n,Math.max(48,e.length*7+10),!1)}const Sh=.32;function kf(n,e){return Math.abs(e)>(Math.abs(n)<3.8?3.85:3.15)}function Fx(){let n=new Map,e=-1;return{reset(){n.clear(),e=-1},update(t,i,r){const s=new Map;(i<e||i-e>.5)&&n.clear(),e=i;for(const o of t){const a=o.men[0];if(!o.vehicle||!a?.hp)continue;const l=o.vehicle.kind,c=l==="scout",h=c?1:l==="carrier"?1.04:l==="light"?1.06:l==="heavy"?1.19*1.16:1.19,f=c?.32:l==="heavy"?.69:l==="carrier"||l==="light"?.46:.59;for(const u of[-1,1]){const p=o.id*2+(u===1?1:0),m=a.x+Math.cos(a.angle)*h*u,_=a.z-Math.sin(a.angle)*h*u,g=n.get(p),d={x:m,z:_,remaining:Sh};if(s.set(p,d),!g)continue;const x=m-g.x,E=_-g.z,v=Math.hypot(x,E);if(v>5)continue;let w=g.remaining;for(;w<=v;w+=Sh){const A=g.x+x*w/v,T=g.z+E*w/v;kf(A,T)&&r({x:A,z:T,width:f,tire:c,angle:Math.atan2(x,E)})}d.remaining=w-v}}n=s}}}function Ox(n){return{clouds:n?Math.min(10,Math.floor(80/n)):0,fragments:n?Math.min(9,Math.floor(96/n)):0}}let gn,Xo;const Pi={},yh=new WeakSet,Za=new WeakMap,Eh=new WeakMap,Ei=new Map;let Ja=0,Qa=0,bh=-1;function zx(){if(!gn){gn=new AudioContext,Xo=gn.createGain(),Xo.connect(gn.destination);for(let n of["rifle","impact","cannon","motor","reload","stride","crash","breeze","distant"])fetch("./"+n+".wav").then(e=>e.arrayBuffer()).then(e=>gn.decodeAudioData(e)).then(e=>Pi[n]=e).catch(console.warn)}gn.resume()}function rc(n,e){const t=gn.createBufferSource(),i=gn.createGain(),r=gn.createStereoPanner();return t.buffer=n,t.loop=e,i.gain.value=0,t.connect(i).connect(r).connect(Xo),t.start(),{source:t,pan:r,gain:i}}function Hf(n,e,t){const i=e.x-Ct.x,r=e.z-Ct.z,s=t/(1+Math.hypot(i,r,Ot*.25)*.075);n.gain.gain.setTargetAtTime(s,gn.currentTime,.012),n.pan.pan.value=Math.max(-1,Math.min(1,(i*Math.cos($n)-r*Math.sin($n))/Math.max(8,Ot*.43)))}function ms(n,e,t,i=10){if(!Pi[n]||Ja>=i)return;const r=rc(Pi[n],!1);Ja++,r.source.onended=()=>Ja--,Hf(r,e,t)}function Bx(n,e,t,i){if(!gn)return;Xo.gain.setTargetAtTime(i?0:1,gn.currentTime,.016),t<bh&&(Qa=0),bh=t;const r=new Set;if(!i){Pi.breeze&&(Ei.has(-1)||Ei.set(-1,rc(Pi.breeze,!0)),Ei.get(-1).gain.gain.setTargetAtTime(.33,gn.currentTime,.4),r.add(-1)),t>=Qa&&Pi.distant&&(ms("distant",{x:-20,z:0},.5,5),Qa=t+18+6*Math.sin(t));for(const s of n)if(!yh.has(s)){if(yh.add(s),s.age>.2)continue;const o=s.kind==="rocket"?"cannon":s.kind==="bounce"?"impact":s.kind??"rifle";ms(o,s.from,s.kind?.66:.32,s.kind?10:7),s.breakage&&ms("crash",s.from,.75)}for(const s of e)if(s.vehicle&&s.men[0].hp>0&&Pi.motor){const o=s.men[0];Ei.has(s.id)||Ei.set(s.id,rc(Pi.motor,!0));const a=Ei.get(s.id);r.add(s.id),a.source.playbackRate.value=.79+o.walk*.08,Hf(a,o,.08+o.walk*.025)}else if(!s.vehicle){for(const o of s.men)if(o.hp>0){const a=Math.floor(o.phase/Math.PI);o.walk>.15&&Za.has(o)&&Za.get(o)!==a&&ms("stride",o,.095,3),Za.set(o,a),o.reload>0&&o.reload>(Eh.get(o)??0)&&ms("reload",o,.35,6),Eh.set(o,o.reload)}}}for(const[s,o]of Ei)r.has(s)||(o.source.stop(),Ei.delete(s))}const wi=new Jn(new Zn,new nn({color:16768914}),64);wi.frustumCulled=!1;const da=new Ut(new $s(4.27,4.36,72),new nn({color:16766856,transparent:!0,opacity:.76}));da.rotation.x=-Math.PI/2;da.position.y=.21;Nt.add(wi,da);function kx(){const n=document.createElement("canvas");n.width=n.height=64;const e=n.getContext("2d");let t=e.createRadialGradient(32,32,1,32,32,31);return t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.48,"rgba(255,255,255,.62)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,64,64),new aa(n)}const qc=kx(),Nn=new Jn(new Rn(2.4,2.4),new nn({transparent:!0,map:qc,opacity:.87,depthWrite:!1}),100);Nn.frustumCulled=!1;Nt.add(Nn);const Hx=new $e;let sc=100;function Pr(n,e,t,i,r){Nn.count>=sc||(at.quaternion.copy(Ft.quaternion),at.position.set(n,e,t),at.scale.setScalar(i),at.updateMatrix(),Nn.setMatrixAt(Nn.count,at.matrix),Nn.setColorAt(Nn.count++,Hx.setHex(r)))}const Ji=new Jn(new Zn,new nn({color:5982517}),96);Ji.frustumCulled=!1;Nt.add(Ji);const Gx=[0,1].map(()=>{const n=new Ut(new $s(Or-.17,Or,48),new nn({color:16734262,transparent:!0,depthTest:!1,depthWrite:!1}));return n.rotation.x=-Math.PI/2,n.renderOrder=8,Nt.add(n),n}),at=new It;function Yc(n,e,t,i,r){Bx(n,i,r,e),Ji.count=0,Nn.count=0;const s=Math.max(0,n.length-32);let o=0;for(let c=s;c<n.length;c++){const h=n[c].kind;(h==="impact"||h==="bounce")&&o++}const{clouds:a,fragments:l}=Ox(o);sc=100-o*a,Xx(i,r),Gx.forEach((c,h)=>{const f=t.find(u=>u.team===h&&u.kind==="barrage");c.visible=!!f,f&&(c.material.opacity=.6+.3*Math.sin(r*8),c.position.set(f.from.x,Ne(f.from.x,f.from.z)+.1,f.from.z))});for(const c of t){if(c.kind==="barrage"){const p=c.duration-c.age;p<.55&&Pr(c.to.x,Ne(c.to.x,c.to.z)+p*30,c.to.z,.24,16766618);continue}const h=c.age/c.duration,f=c.from.x+(c.to.x-c.from.x)*h,u=c.from.z+(c.to.z-c.from.z)*h;Pr(f,Ne(f,u)+2-h+.7*Math.sin(Math.PI*h),u,.165,16768132)}for(const c of i)if(c.vehicle&&c.men[0].hp<60){const h=c.men[0];for(let f=0;f<9;f++){const u=(r*.45+f/9)%1;Pr(h.x+1.6*u,Ne(h.x,h.z)+1.6+u*4,h.z+.28*Math.sin(f),.25+u*.55,h.hp<=0&&u<.18?16748327:3552305)}}wi.count=0;for(let c=s;c<n.length;c++){const h=n[c];let f=h.from,u=h.to;if(h.kind==="impact"||h.kind==="bounce"){sc+=a;const _=h.age;for(let g=0;g<l;g++){const d=Math.floor(g*9/l),x=.18+(2+d*.47)*_-6*_*_;x<=0||(at.position.set(f.x+Math.cos(d*2.4)*_*3,Ne(f.x,f.z)+x,f.z+Math.sin(d*2.4)*_*3),at.rotation.set(d+_*8,d-_*4,_*9),at.scale.set(.12,.1,.27),at.updateMatrix(),Ji.count<96&&Ji.setMatrixAt(Ji.count++,at.matrix))}for(let g=0;g<a;g++){const d=a===10?g:g*2*Math.PI/a;Pr(f.x+Math.cos(d)*Math.min(.25,_)*7+_,Ne(f.x,f.z)+.3+_*(d+2)*.28,f.z+Math.sin(d)*Math.min(.25,_)*7,(.55+Math.sqrt(_)*1.7)*(1-_/1.2),h.age<.1?16758849:8680284)}continue}if(h.kind==="cannon"){const _=4/Math.max(1,Math.hypot(f.x-u.x,f.z-u.z));Pr(f.x+(u.x-f.x)*_,Ne(f.x,f.z)+2,f.z+(u.z-f.z)*_,.6-h.age*2,16760649);continue}let p=new F(f.x,Ne(f.x,f.z)+(h.muzzle??1.4),f.z),m=new F(u.x,Ne(u.x,u.z)+(h.chest??1),u.z);at.position.copy(p).lerp(m,.17+h.age*4),at.lookAt(m),at.scale.set(.042,.042,p.distanceTo(m)*.23),at.updateMatrix(),wi.setMatrixAt(wi.count++,at.matrix),at.position.copy(p).lerp(m,Math.min(1,1.3/Math.max(.01,p.distanceTo(m)))),at.scale.setScalar(.17),at.updateMatrix(),wi.setMatrixAt(wi.count++,at.matrix)}Ji.instanceMatrix.needsUpdate=!0,Nn.instanceMatrix.needsUpdate=!0,Nn.instanceColor&&(Nn.instanceColor.needsUpdate=!0),wi.instanceMatrix.needsUpdate=!0}const Qi=new Jn(new Rn(2.9,2.9),new nn({map:qc,color:1904904,transparent:!0,opacity:.72,depthWrite:!1}),96);Qi.frustumCulled=!1;Nt.add(Qi);let Th;function Vx(n){if(!(Qi.count===n.length&&Th===n.at(-1))){Th=n.at(-1),Qi.count=0;for(const{x:e,z:t}of n)at.rotation.set(-Math.PI/2+Math.atan((Ne(e,t-1)-Ne(e,t+1))*.5),Math.atan((Ne(e-1,t)-Ne(e+1,t))*.5),0),at.position.set(e,Ne(e,t)+.055,t),at.scale.set(1.15,.92,1),at.updateMatrix(),Qi.setMatrixAt(Qi.count++,at.matrix);Qi.instanceMatrix.needsUpdate=!0}}const er=new Jn(new Rn(1,1),new nn({map:qc,transparent:!0,color:1511689,opacity:.66,depthWrite:!1}),160);function Gf(n,e){const t=document.createElement("canvas");t.width=64,t.height=48;const i=t.getContext("2d"),r=(l,c,h,f,u)=>{i.fillStyle="rgba(255,255,255,"+u+")",i.fillRect(l,c,h,f)},s=i.createLinearGradient(0,0,64,0);for(const[l,c]of[[0,0],[.15,.42],[.85,.42],[1,0]])s.addColorStop(l,"rgba(255,255,255,"+c+")");if(i.fillStyle=s,i.fillRect(0,0,64,48),n){for(const l of[7,21,35,49])r(l,0,7,48,.58);for(let l=0;l<4;l++)r(4,12*l,56,4,.45)}else for(const l of[2,24]){r(5,l,54,14,.62),r(12,l+4,40,5,.88);for(const c of[0,56])r(c,l+5,8,13,.68)}const o=new Jn(new Rn(1,.34),new nn({map:new aa(t),color:3548953,transparent:!0,opacity:.48,depthWrite:!1}),e);o.count=0,o.name=n?"tire-marks":"tread-marks",o.frustumCulled=!1,o.renderOrder=-12,Nt.add(o);let a=0;return{clear(){a=o.count=0},stamp(l){o.setMatrixAt(a,qf(l.x,l.z,l.angle,l.width,1)),a=(a+1)%e,o.count=Math.min(o.count+1,e),o.instanceMatrix.needsUpdate=!0}}}const Vf=Gf(!1,640),Wf=Gf(!0,240),Xf=Fx();er.frustumCulled=!1;Nt.add(er);let Po=-1;function Wx(n,e){return Math.abs(n)<3.5&&Math.abs(e)<3.54?.17:Ne(n,e)+.055}function qf(n,e,t,i,r){const s=Math.atan((Ne(n,e-1)-Ne(n,e+1))*.5),o=Math.atan((Ne(n+1,e)-Ne(n-1,e))*.5);return at.position.set(n,Wx(n,e),e),at.rotation.set(s,0,o),at.rotateY(t),at.rotateX(-Math.PI/2),at.scale.set(i,r,1),at.updateMatrix(),at.matrix}function oc(){Xf.reset(),Vf.clear(),Wf.clear(),Po=-1}function Xx(n,e){(e<Po||Po<0)&&oc(),Po=e,Xf.update(n,e,t=>(t.tire?Wf:Vf).stamp(t)),er.count=0;for(const t of n)for(const i of t.men)if(!(i.hp<=0)){if(!t.vehicle){er.count<160&&er.setMatrixAt(er.count++,qf(i.x+.2,i.z+.11,i.angle,1.08,1.35));continue}if(!(i.walk<.08))for(let r=0;r<3;r++){const s=(e*1.4+r/3)%1,o=i.x-1.9*Math.sin(i.angle)*Math.sign(t.vehicle.speed)+.35*r,a=i.z-1.9*Math.cos(i.angle)*Math.sign(t.vehicle.speed);kf(o,a)&&Pr(o,Ne(o,a)+s*.8,a,.16*i.walk*(1-s),11639672)}}er.instanceMatrix.needsUpdate=!0}const pt=n=>document.getElementById(n);function qo(){return{heavy:I("Тяжёлый Tiger I","Tiger I heavy"),destroyer:I("ПТ-САУ M10","M10 tank destroyer"),carrier:I("БТР","Half-track"),scout:I("Бронеавтомобиль","Scout car"),light:I("Лёгкий танк","Light tank"),barrage:I("Артобстрел","Barrage"),mg:I("Пулемёт · 3","MG team · 3"),infantry:I("Стрелки","Rifles"),armor:I("Средний танк","Medium tank"),drill:I("Меткость +12%","Accuracy +12%"),replace:I("Пополнение +1","Reinforce +1"),repair:I("Ремонт","Repair"),rally:I("Снять подавление","Rally")}}const Yf=["infantry","mg","scout","light","carrier","armor","heavy","destroyer","barrage","replace","repair","drill","rally"],wh=[7983871,16482405,16241034,10066312],Ah=Array.from({length:7},(n,e)=>{const t=e>=5?5.95:4.4,i=new $s(t-.15,t,64);i.rotateX(-Math.PI/2);const r=new Ut(i,new nn({transparent:!0,opacity:.9,depthWrite:!1}));return r.visible=!1,Nt.add(r),r});let bi,ac=[],el;function qx(n,e){const t=n.supply,i=t.nodes[e];return i.contested||i.owner===-1?2:i.owner===n.player?mn(t,n.player,e)?0:3:1}function Yx(n){Ct.set(n.x,0,n.z),bn(),pt("hq").hidden=!0}function $f(n){pt("hud").insertAdjacentHTML("beforeend",`
<button id="openHQ"></button>
<div id="sites"></div>
<section hidden id="hq">
<div class="head"><strong>${I("Штаб","HQ")}</strong><b id="limit"></b><button id="closeHQ">${I("Закрыть","Close")}</button></div>
<div id="holdings"></div><div id="income"></div><div id="queue"></div>
<div id="orders"></div>
<p id="why">${I("Удерживайте склад и переправы. Серый сектор отрезан.","Hold the depot and crossings. Gray sectors are cut off.")}</p>
<nav id="jumps"></nav>
</section>`),pt("openHQ").onclick=()=>{pt("hq").hidden=!pt("hq").hidden},pt("closeHQ").onclick=()=>pt("hq").hidden=!0;for(const e of Yf){const t=document.createElement("button"),i=rr[e];t.id="buy-"+e,ci(t,qo()[e]+"<span>"+[i.men?i.men+I(" рез."," MP"):"",i.ammo?i.ammo+I(" боеп."," ammo"):"",i.fuel?i.fuel+I(" топл."," fuel"):"",i.time?i.time+I(" с"," s"):""].filter(Boolean).join(" · ")+"</span>"),t.onclick=()=>{const r=ac.length===1?bi.squads[ac[0]]:void 0;if(e==="barrage"){const o=yc(bi,bi.player,e);if(o){pt("why").textContent=o;return}pt("hq").hidden=!0,n();return}const s=on(bi,bi.player,e,r);pt("why").textContent=s||(e==="mg"?I("Заказ принят. Остановите двух или трёх бойцов на 1,6 с для огня очередями.","Ordered. Stop two or three crew for 1.6 s to fire bursts."):qo()[e]+(i.time?I(" — заказ принят"," ordered"):I(" — выполнено"," complete")))},pt("orders").append(t)}for(let e of[5,0,2,3,4,1]){let t=document.createElement("button");t.textContent=e===5?I("База","Base"):[I("Юг","South"),I("Сев.","North"),"W",I("Мост","Bridge"),"E"][e],t.id="go-"+e,t.onclick=()=>Yx(e===5?di[bi.player]:bi.supply.nodes[e]),pt("jumps").append(t)}}function $x(n,e,t,i){bi=n,ac=e;const r=n.supply;if(da.visible=!r&&!n.annihilation,pt("hud").classList.toggle("supply",!!r),pt("openHQ").hidden=pt("sites").hidden=!r,(i||!r||el!==n)&&(pt("hq").hidden=!0),el!==n&&(el=n,pt("buy-heavy").hidden=n.player!==1,pt("buy-destroyer").hidden=n.player!==0,pt("why").textContent=I("Удерживайте склад и переправы. Серый сектор отрезан.","Hold the depot and crossings. Gray sectors are cut off."),Ah.forEach((f,u)=>{if(f.visible=!!r,!r)return;const p=u>=5?di[u-5]:r.nodes[u];f.position.set(p.x,0,p.z);const m=f.geometry.attributes.position;for(let _=0;_<m.count;_++)m.setY(_,Ne(p.x+m.getX(_),p.z+m.getZ(_))+(u===3?.21:.12));m.needsUpdate=!0})),!r)return;const s=n.player,o=r.teams[s],a=Oo(r,s),l=Oo(r,1-s),c=o.queue;ci(pt("openHQ"),"<b>"+I("ШТАБ","HQ")+(c?" · "+Math.max(0,Math.ceil(c.due-n.time))+I(" с"," s"):"")+"</b><span>"+Math.floor(o.men)+I(" Р　"," M　")+Math.floor(o.ammo)+I(" Б　"," A　")+Math.floor(o.fuel)+I(" Т"," F")+"</span>"),ci(pt("score"),"<span>"+Math.ceil(n.score[s])+"</span><small>"+I("ФЛАГИ","FLAGS")+"　"+a.flags+" / "+l.flags+"</small><span>"+Math.ceil(n.score[1-s])+"</span>");let h="";for(const f of[0,1]){const u=n.shells.find(m=>m.kind==="barrage"&&m.team===f);if(!u)continue;const p=t(u.from,.6);h+='<b class="incoming" style="left:'+p.x+"px;top:"+p.z+'px">'+(f===s?I("Залп","Salvo"):I("Обстрел","Incoming"))+" · "+Math.ceil(u.duration-u.age)+I(" с"," s")+"</b>"}if(Ah.forEach((f,u)=>{const p=u>=5?di[u-5]:r.nodes[u],m=u>=5?u-5===s?0:1:qx(n,u);f.material.color.setHex(wh[m]);const _=t({x:p.x,z:p.z+(n.player?3.1:-3.1)},.3),g=r.nodes[u],d=g?Math.floor(Math.abs(g.progress)*100):0;let x=u>=5?I("База","Base"):Ad()[u];g?.contested?x+=I(" · бой"," · contested"):d>0&&d<100?x+=" "+d+"%":m===3&&(x+=" ×");const E=Nx(_,x);E&&(h+='<span style="left:'+E.x+"px;top:"+E.z+"px;color:#"+wh[m].toString(16)+'">'+x+"</span>")}),ci(pt("sites"),h),!pt("hq").hidden){pt("limit").textContent=I("Армия ","Army ")+Kh(n,s)+" / "+jh,pt("holdings").textContent=I("Резервы ","Manpower ")+Math.floor(o.men)+I("　 Боеприпасы ","　 Ammo ")+Math.floor(o.ammo)+I("　 Топливо ","　 Fuel ")+Math.floor(o.fuel),pt("income").textContent=I("В минуту　+","Per min　+")+Math.round(a.men*60)+I(" резервов　+"," MP　+")+Math.round(a.ammo*60)+I(" боепр.　+"," ammo　+")+Math.round(a.fuel*60)+I(" топлива"," fuel"),pt("queue").textContent=c?qo()[c.unit]+" · "+Math.max(0,Math.ceil(c.due-n.time))+I(" с"," s"):o.trained?I("Подготовка завершена","Training complete"):I("Производство свободно","Production available");for(const f of Yf){const u=yc(n,s,f,e.length===1?n.squads[e[0]]:void 0),p=pt("buy-"+f);p.classList.toggle("unavailable",!!u),p.title=u||qo()[f]}}}const lr=document.createElement("canvas");lr.width=lr.height=216;lr.id="mini";const ke=lr.getContext("2d");function jx(){document.getElementById("hud").append(lr),lr.onpointerdown=n=>{let e=lr.getBoundingClientRect();Ct.set(((n.clientX-e.left)/e.width-.5)*72,0,((n.clientY-e.top)/e.height-.5)*72),bn()}}function Kx(n,e,t,i,r=!1,s=[]){ke.setTransform(3,0,0,3,108,108),ke.fillStyle="#4b503e",ke.fillRect(-36,-36,72,72),ke.fillStyle="#365761",ke.fillRect(-36,-3,72,6),ke.fillStyle="#938468";for(let o of[-23,0,23])ke.fillRect(o-3,-3,6,6);for(let o of n)ke.fillStyle=o.hp<=0?"#514336":o.kind==="tree"?"#252d1c":"#a49479",ke.fillRect(o.x-o.w/2,o.z-o.d/2,o.w,o.d);for(let o=-36;o<36;o+=2)for(let a=-36;a<36;a+=2){let l=Xn[o+48+(a+48)*96];l!=255&&(ke.fillStyle=l<60?"#111821bb":"#11182170",ke.fillRect(o,a,2,2))}if(ke.lineWidth=.64,i){for(let o of[0,1]){const a=i.nodes[o];ke.strokeStyle=o===t?"#8dbddb98":"#e0937998",ke.beginPath(),ke.moveTo(di[o].x,di[o].z),ke.lineTo(a.x,a.z);for(const l of i.nodes.slice(2))ke.moveTo(a.x,a.z),ke.lineTo(l.x,l.z);ke.stroke()}i.nodes.forEach((o,a)=>{ke.strokeStyle=o.owner===-1||o.contested?"#ffdf93":o.owner===t?mn(i,t,a)?"#77dcff":"#888":"#ff7055",ke.beginPath(),ke.arc(o.x,o.z,4,0,7),ke.stroke()})}else r||(ke.strokeStyle="#ffdf93",ke.beginPath(),ke.arc(0,0,4,0,7),ke.stroke());for(let o of e){const a=me(o);ke.fillStyle=o.team==t?"#77dcff":"#ff7055",ke.beginPath(),ke.arc(a.x,a.z,2,0,7),ke.fill()}for(const o of[0,1]){const a=s.find(l=>l.kind==="barrage"&&l.team===o);a&&(ke.beginPath(),ke.arc(a.from.x,a.from.z,Or,0,Math.PI*2),ke.fillStyle=o===t?"#ffbb473f":"#ff462050",ke.strokeStyle=o===t?"#ffda82":"#ff5636",ke.lineWidth=1.1,ke.fill(),ke.stroke())}ke.lineWidth=.64,ke.strokeStyle="#ffffffa6",ke.beginPath();for(let[o,a]of[[0,0],[innerWidth,0],[innerWidth,innerHeight],[0,innerHeight]]){let l=ui(o,a);ke.lineTo(l.x,l.z)}ke.closePath(),ke.stroke()}function Zx(n){const e=new WeakMap;return t=>{const i=al(t);let r=e.get(t);return(!r||r.level!==i)&&(r={level:i,data:n(t)},e.set(t,r)),r.data}}const Jx=new Zn,Qx=new kc(.55),eM=new F(-32,47,-18).normalize(),tM=new nn({vertexColors:!0}),lc=new Ut(new rn,tM);function nM(n){const e=[],t=[],i=[],r=new F,s=new F,o=new $e,a=new ht,l=new An;function c(f,u,p,m,_,g,d,x=0,E=Jx){const v=e.length/3;a.makeRotationFromEuler(l.set(x,0,0)),o.setHex(d);const{position:w,normal:A}=E.attributes;for(let T=0;T<w.count;T++){r.fromBufferAttribute(w,T),r.set(r.x*m,r.y*_,r.z*g).applyMatrix4(a),e.push(r.x+f,r.y+u,r.z+p),s.fromBufferAttribute(A,T).applyMatrix4(a);const R=.64+.65*Math.max(0,s.dot(eM));t.push(o.r*R,o.g*R,o.b*R)}for(let T=0;T<(E.index?.count??w.count);T++)i.push(v+(E.index?.getX(T)??T))}for(const{x:f,z:u,w:p,d:m,kind:_,hp:g}of n){const d=Ne(f,u);if(g<=0){_!=="tree"&&c(f,d+.12,u,p,.36,m,7365201);continue}if(_==="house"){c(f,d+1.74,u,p,4.6,m,12298634);const x=(17123+(f+60)*541+(u+60)*173)*16807%2147483647/2147483647>.45?8669491:5001296;for(const E of[-1,1]){g>130&&c(f,d+4.96,u+E*1.57,p+.65,.22,4.05,x,E*.53);for(let v=-1;v<=1;v++)c(f+v*p*.32,d+2,u+E*m/2,1,2.7,.13,4801593)}}else if(_==="tree")c(f,d+2.6,u,.45,5.4,.45,5718832),c(f,d+6,u,5,7,5,5660724,0,Qx);else if(_==="wall"){const x=g>60?.94:.4;c(f,d+x/2-.12,u,p,x,m,9865843)}else c(f,d+.62,u,p,.64,.14,8941132)}c(0,.035,0,6.9,.13,7,7953732);for(const f of[-1,1])c(f*3.46,.78,0,.14,.16,7,5326136);const h=new rn;h.setAttribute("position",new Mt(e,3)),h.setAttribute("color",new Mt(t,3)),h.setIndex(i),lc.geometry.dispose(),lc.geometry=h}function iM(){let n=document.createElement("canvas");n.width=n.height=256;let e=n.getContext("2d"),t=431;const i=()=>(t=t*16807%2147483647)/2147483647;for(let s=0;s<100;s++){let o=i()*6.28,a=Math.sqrt(i())*102,l=128+a*Math.sin(o),c=128+a*Math.cos(o),h=110+85*i()+.38*(128-c);for(let f=0;f<65;f++){let u=i()*6.28,p=i()*23,m=Math.floor(h+i()*64-32);e.fillStyle="rgb("+m+","+m+","+m+")",e.beginPath(),e.ellipse(l+Math.cos(u)*p,c+Math.sin(u)*p,2+i()*4,1+i()*2,u,0,7),e.fill()}}const r=new aa(n);return r.colorSpace=an,new Gc({map:r,alphaTest:.43,side:Wn})}let Yo=23;const ot=()=>(Yo=Yo*16807%2147483647)/2147483647,$o=new Rn,rM=iM(),Nr=new Zn,Io=new Bc(.55),Ir=new qs(.38,.55,1,7),jf=new Ef({roughness:.94,flatShading:!0});function pa(){return{parts:new Map,groups:new Map([Nr,Ir,$o,Io].map(n=>[n,[]]))}}let jn=pa();const gs=new It,sM=Zx(n=>{jn=pa(),oM(n);const e=new wn,t=new wn;for(const[i,r]of jn.parts){i.boundingBox||i.computeBoundingBox();for(const s of r)e.union(t.copy(i.boundingBox).applyMatrix4(s.matrix))}return{...jn,bounds:e}}),tl=new Map,cc=new Hc(.55);function li(n,e,t,i,r,s,o,a,l=0,c=0,h=0){gs.position.set(t,i,r),gs.rotation.set(l,c,h),gs.scale.set(s,o,a),gs.updateMatrix(),jn.parts.has(n)||jn.parts.set(n,[]),jn.parts.get(n).push({matrix:gs.matrix.clone(),color:new $e(e)})}const st=li.bind(null,Nr),jo=new Ss;kn.add(jo);function oM({x:n,z:e,w:t,d:i,kind:r,hp:s}){const o=jn.parts,a=jn.groups,l=a.get(Nr);Yo=17123+(n+60)*541+(e+60)*173;let c=Ne(n,e);if(s<=0){if(r==="tree"&&li(Ir,4863266,n,c+.27,e,.55,.85,.54),r==="house")for(let h=0;h<16;h++)st(7759443,n+(ot()-.5)*t,c+.15,e+(ot()-.5)*i,1.4,.58,.42,ot(),ot()*3);for(let h=0;h<(r==="house"?85:16);h++)li(Io,7497814,n+(ot()-.5)*t,c+.15,e+(ot()-.5)*i,.7,.65*ot(),.65,ot(),ot());return}if(r==="fence"){for(let h=0;h<=t;h+=1.5)st(6377532,n-t/2+h,Ne(n-t/2+h,e)+.58,e,.13,1.25,.14);for(let h of[.36,.91])st(8941132,n,c+h,e,t,.15,.08)}else if(r=="house"){c=Uh({x:n,z:e,w:t,d:i})-.115,st(6116679,n,c-.49,e,t,1.17,i);for(let u=0;u<12;u++)st(u%3===0?8678736:9533785,n,c+.108,e-i/2+(u+.5)*i/12,t,.014,i/12-.025);for(const u of[-1,1]){for(const p of[-.32,0,.32])st(12101513,n+p*t,c+.4,e+u*i/2,1.08,.13,.33);st(5588021,n+u*(t/2-.2),c+.135,e,.47,.04,1.18)}for(const u of[-1,1])st(9733224,n+u*t/2,c+.17,e,.18,.38,i),st(9733224,n,c+.17,e+u*i/2,t,.38,.18);const h={start:o.get(Nr).length,end:0,cut:!1,bounds:new wn(new F(n-t/2-1.6,c-.5,e-i/2-1.6),new F(n+t/2+1.6,c+(s<=130?4.1:6),e+i/2+1.6))};l.push(h);const f=ot()>.45?8669491:5001296;st(ot()>.4?12891285:10061938,n,c+1.74,e,t,4.6,i);for(let u of[-1,1]){if(s>130){st(f,n,c+4.96,e+u*1.57,t+.65,.22,4.05,u*.53);for(let m=0;m<10;m++)st(3747113,n,c+5.99-m*.203,e+u*(.07+m*.345),t+.72,.042,.065)}for(let m=-1;m<=1;m++)for(let _=0;_<2;_++){const g=n+m*t*.32,d=c+1.03+1.93*_,x=e+u*(i/2+.05);st(2631977,g,d,x,.88,1.28,.12),st(11708043,g,d-.67,x,1.19,.11,.36),st(8550241,g,d,x,.07,1.32,.17);for(let E of[-1,1])st(4543046,g+E*.68,d,x,.35,1.31,.1)}let p=n+u*(t/2+.035);st(5060652,p,c+1.01,e,.12,2.19,1.22),st(7561806,p+u*.23,c+.04,e,.64,.3,1.69),st(6178102,p+u*.16,c+2.22,e,.49,.14,1.65);for(let m of[-1,1])st(3223335,p,c+2.98,e+m*1.5,.11,1.15,.87),st(12297866,p+u*.04,c+2.98,e+m*1.5,.13,1.15,.07),st(12297866,p+u*.04,c+2.98,e+m*1.5,.13,.07,.87),st(9668471,p+u*.04,c+2.37,e+m*1.5,.27,.1,1.1);if(s>130)for(let m=0;m<7;m++)st(11903876,n+u*(t/2-.1),c+4+m*.29,e,.2,.32,6-m*.86)}if(s<=130){st(4142123,n,c+4.06,e,t,.1,i),h.end=o.get(Nr).length;return}st(8611410,n+1.9,c+5.8,e-.55,.74,2,.78),st(4799281,n+1.9,c+6.82,e-.55,.88,.21,.88),h.end=o.get(Nr).length}else if(r=="wall"){let h=Math.ceil(Math.max(t,i));for(let f=0;f<h;f++)for(let u=0;u<(s<=60?2:4);u++){let p=f+.5-h/2+u%2*.18,m=n+(t>i?p:0),_=e+(i>t?p:0);st([9865843,7958369,10853255][Math.floor(ot()*3)],m,Ne(m,_)+u*.28-.025,_,t>i?.99:.64,.29,i>t?.99:.64,0,ot()*.08)}}else{let h=5+ot()*3;const f=[$o,Io,Ir].map(u=>{const p={start:o.get(u)?.length??0,end:0,cut:!1,bounds:new wn(new F(n-4.1,c+.4,e-4.1),new F(n+4.1,c+h+3.5,e+4.1))};return a.get(u).push(p),()=>{p.end=o.get(u).length}});li(Ir,5718832,n,c+h*.4,e,.56,h*.95,.56,.08);for(let u=0;u<42;u++){let p=u*2.4,m=Math.sqrt(ot())*2.35,_=ot()*2.6-m*.76,g=n+m*Math.sin(p),d=e+m*Math.cos(p);u<12&&li(Io,3620900,g,c+h+_,d,1.8,1.7,1.8,p,_),u<8&&li(Ir,5522482,n+m*.4*Math.sin(p),c+h-1.9,e+m*.4*Math.cos(p),.18,2.7,.18,.65,p),li($o,[8622913,7701564,9738322,7702321,8753475][u%5],g,c+h+_,d,3.2+ot(),3.7+ot(),1,-.6+ot()*.9,p)}for(const u of f)u();li(Ir,5718832,n,c+.2,e,.55,.6,.55)}}function aM(){for(let n=-7;n<=7;n++)st(7953732,0,.035,n*.48,6.9,.13,.465);for(let n of[-1,1]){st(5326136,3.46*n,.78,0,.14,.16,7);for(let e=-3;e<=3;e+=2)st(6639932,n*3.46,.1,e,.24,1.85,.24)}Yo=714;for(let n=0;n<2400;n++){let e=ot()*86-43,t=ot()*80-40;if(Math.abs(e)<3||Math.abs(t)<3)continue;let i=ot()*.32;li(cc,n%2?8551485:6645550,e,Ne(e,t),t,.12+ot()*.33,i,.24)}}let _s=[];function Ko(n){const e=n.map(sM),t=new wn;for(let a=0;a<Math.max(e.length,_s.length);a++)e[a]!==_s[a]&&(_s[a]&&t.union(_s[a].bounds),e[a]&&t.union(e[a].bounds));_s=e,nM(n);const{parts:i,groups:r}=pa();function s(a){for(const[l,c]of a.parts){i.has(l)||i.set(l,[]);const h=i.get(l);for(const f of a.groups.get(l))r.get(l).push({...f,start:f.start+h.length,end:f.end+h.length});h.push(...c)}}for(const a of e)s(a);for(const[a,l]of tl)l.visible=i.has(a);const o=[];kn.userData.cutaway=()=>{let a=!1;for(const l of o)l()&&(a=!0);return a};for(let[a,l]of i){const c=tl.get(a),h=c&&c.instanceMatrix.count>=l.length?c:new Jn(a,a===$o?rM:jf,Math.ceil(l.length*1.2));h!==c&&(c&&(jo.remove(c),c.dispose()),h.castShadow=!0,h.receiveShadow=!0,tl.set(a,h),jo.add(h)),h.count=l.length,l.forEach((u,p)=>{h.setMatrixAt(p,u.matrix),h.setColorAt(p,u.color)}),h.instanceMatrix.needsUpdate=!0,h.instanceColor.needsUpdate=!0,h.boundingSphere??=new hr(new F,90);const f=r.get(a);if(f?.length){const u=new Nc,p=new F,m=new ht().makeTranslation(0,-100,0);o.push(()=>{u.origin.copy(Ct),u.origin.y=Ne(Ct.x,Ct.z)+.9,u.direction.subVectors(Ft.position,u.origin).normalize();let _=!1;for(const g of f){const d=Ot<26&&(g.bounds.containsPoint(u.origin)||!!u.intersectBox(g.bounds,p)&&u.origin.distanceTo(p)<Ot);if(d!==g.cut){g.cut=d,_=!0;for(let x=g.start;x<g.end;x++)h.setMatrixAt(x,d?m:l[x].matrix)}}return _&&(h.instanceMatrix.needsUpdate=!0),_})}}return t.isEmpty()?void 0:t}function lM(n){let e=document.createElement("canvas");e.width=e.height=2048;let t=e.getContext("2d");t.fillStyle="#86834b",t.fillRect(0,0,2048,2048),t.translate(1024,1024),t.scale(16,16);for(let f=0;f<7e3;f++)t.fillStyle=f%2?"#32371512":"#c0ac6319",t.beginPath(),t.arc(ot()*128-64,ot()*128-64,ot()*2.3,0,7),t.fill();for(let f of[-1,1]){t.fillStyle="#ae884e",t.fillRect(12*f,20*f,30*f,19*f);for(let u=0;u<52;u++)t.fillStyle="#71583066",t.fillRect(f*(12+u*.57),20*f,.18,19*f)}for(let f=-10;f<=10;f++){t.lineWidth=f==0?4.9:.22,t.strokeStyle=f==0?"#bc9f72":Math.abs(f)==5?"#77543799":"#b09770aa",t.beginPath();for(let u=-65;u<=65;u++)t.lineTo(f*.24+1.32*Math.sin(u*.18)+ot()*.19,u);t.stroke();for(let u of[-1,1]){t.beginPath();for(let p=-50;p<50;p++)t.lineTo(p,u*(4.6+Math.sin(p*.21))+f*.168+ot()*.2);t.stroke()}}for(let f of n){let u=t.createRadialGradient(f.x,f.z,0,f.x,f.z,Math.max(f.w,f.d)*.6+1.8);u.addColorStop(0,"#1f2317bb"),u.addColorStop(1,"#34362200"),t.fillStyle=u,t.fillRect(f.x-8,f.z-8,16,16)}for(let f=0;f<95;f++)t.fillStyle=f%2?"#d3dec414":"#39565e25",t.fillRect(-64,ot()*5.7-2.85,128,.14);let i=t.getImageData(0,0,2048,2048),r=i.data;for(let f=0;f<r.length;f+=4){let u=Math.abs(Math.floor(f/8192)/16-64),p=Math.abs(f%8192/64-64),m=(ot()-.5)*42;if(u<2.72+ot()*.27&&Math.abs(p-23)>3)r[f]=68+m*.36,r[f+1]=97+m*.36,r[f+2]=95+m*.36;else for(let _=0;_<3;_++)r[f+_]+=m}t.putImageData(i,0,0);const s=new aa(e);s.colorSpace=an,s.anisotropy=4;const o=new Rn(128,128,160,160);o.rotateX(-Math.PI/2);let a=o.attributes.position;for(let f=0;f<a.count;f++)a.setY(f,Ne(a.getX(f),a.getZ(f)));o.computeVertexNormals();let l=new Ut(o,new Gc({map:s}));const c=new Rn(128,128,48,48);c.rotateX(-Math.PI/2);const h=c.attributes.position;for(let f=0;f<h.count;f++)h.setY(f,Ne(h.getX(f),h.getZ(f)));fa.add(lc,new Ut(c,new nn({map:s,color:15392713}))),l.receiveShadow=!0,kn.add(l),jn=pa(),aM();for(const[f,u]of jn.parts){const p=new Jn(f,jf,u.length);p.name=f===cc?"grass":"bridge",p.castShadow=f!==cc,p.receiveShadow=!0,u.forEach((m,_)=>{p.setMatrixAt(_,m.matrix),p.setColorAt(_,m.color)}),jo.add(p)}Ko(n)}function Kf(n,e){const t=Ne(n,e),i=Math.min(3.45-Math.abs(n),3.59-Math.abs(e));return t+Math.max(0,.1-t)*Math.min(1,Math.max(0,.5+i/.48))}function cM(n,e,t,i="armor",r=Kf){const s=i==="heavy",o=i==="scout",a=i==="light",l=i==="carrier",c=s?1.16:1,h=s?1.08:1,f=s?1.14:1,u=(o?1:l?1.04:a?1.06:1.19)*c,p=(o?1.4:a?1.6:l?1.9:2.16)*f,m=Math.sin(t),_=Math.cos(t),g=(L,k)=>r(n+L*_+k*m,e-L*m+k*_),d=[],x=[];let E=0,v=0,w=0;const A=p/3;for(let L=-3;L<=3;L++){const k=g(-u,L*A),V=g(u,L*A);d.push(k),x.push(V),E+=k+V,v+=V-k,w+=(k+V)*L}const T=E/14;v/=14*u,w/=56*A;const R=-Math.atan(w),M=Math.atan(v*Math.cos(R));for(const L of[-1,1]){const k=L<0?d:x;for(let V=0;V<7;V++){const X=k[V]-T-v*L*u-w*(V-3)*A;k[V]=Math.max(-.14,Math.min(.14,X/h))}}function S(L,k){const V=Math.max(0,Math.min(6,3+k*f/A)),X=Math.min(5,Math.floor(V)),$=L<0?d:x;return $[X]+($[X+1]-$[X])*(V-X)}function P(L,k){const V=(1+Math.cos(k.angle))/2;if(V<1e-6)return;const X=(S(L,k.z+.1)-S(L,k.z-.1))/.2;k.y+=V*S(L,k.z),k.angle-=Math.atan(X)*V}return{y:T,pitch:R,roll:M,offset:S,flex:P}}const Ln=6,cr=10,Zo=(Ln+1)*(cr+1);function Rh(n){const e=new rn,t=[],i=[];for(let r=0;r<n;r++)for(let s=0;s<=cr;s++)for(let o=0;o<=Ln;o++){const a=Math.min(o,Ln-o),l=Math.min(s,cr-s),c=Math.min(1,a/1.5,l/1.7);if(t.push(.012,.009,.006,c*.59),o<Ln&&s<cr){const h=r*Zo+s*(Ln+1)+o;i.push(h,h+Ln+1,h+1,h+1,h+Ln+1,h+Ln+2)}}return e.setAttribute("color",new Mt(t,4)),e.setAttribute("position",new Tn(new Float32Array(Zo*n*3),3).setUsage(Up)),e.setIndex(i),e}function uM(n){let e=8,t=0;const i=new Ut(Rh(e),new nn({transparent:!0,vertexColors:!0,depthWrite:!1,fog:!1}));return i.frustumCulled=!1,i.renderOrder=-10,i.name="vehicle-contact",n.add(i),{begin(){t=0},add(r){if(t===e){const p=i.geometry;i.geometry=Rh(e*=2),i.geometry.attributes.position.array.set(p.attributes.position.array),p.dispose()}const s=r.men[0],o=r.vehicle.kind,a=Math.sin(s.angle),l=Math.cos(s.angle),c=o==="heavy"?2.42:o==="scout"||o==="carrier"||o==="light"?1.76:2.08,h=o==="heavy"?3.8:o==="scout"||o==="light"?2.8:3.37,f=i.geometry.attributes.position;let u=t++*Zo;for(let p=0;p<=cr;p++)for(let m=0;m<=Ln;m++){const _=c*(2*m/Ln-1),g=h*(2*p/cr-1),d=s.x+_*l+g*a,x=s.z-_*a+g*l;f.setXYZ(u++,d,Kf(d,x)+.034,x)}},finish(){if(i.visible=t>0,i.geometry.setDrawRange(0,t*Ln*cr*6),!t)return;const r=i.geometry.getAttribute("position");r.clearUpdateRanges(),r.addUpdateRange(0,t*Zo*3),r.needsUpdate=!0}}}function hM(n,e,t,i,r){return(n-t*1.19*i*e)/r}const bs=2.16,oi=.47,Ts=2*bs,uc=Math.PI*oi,Do=2*(Ts+uc),Zf=50,Ch=Do/Zf;function fM(n){let e=(n%Do+Do)%Do;if(e<Ts)return{z:bs-e,y:.54-oi,angle:0};if(e-=Ts,e<uc){const i=e/oi;return{z:-bs-oi*Math.sin(i),y:.54-oi*Math.cos(i),angle:i}}if(e-=uc,e<Ts)return{z:e-bs,y:.54+oi,angle:Math.PI};const t=(e-Ts)/oi;return{z:bs+oi*Math.sin(t),y:.54+oi*Math.cos(t),angle:Math.PI+t}}const qi=n=>{const e=Math.max(0,Math.min(1,n));return e*e*(3-2*e)};function dM(n,e,t,i,r=n.reload*ll/2.6,s=!1){const o=Math.min(1,n.walk/2.6),a=n.port?0:(1-qi(e/(tr*.38)))*(1-qi(n.pose-1)),l=a*o*Math.sin(n.phase),c=s?0:a*.265+l*.045,h=s?1-qi((e-.4)/(zr-.4))+qi((e-zr)/(xc-zr)):1,f=.2+(t-.148*a+.014*l-.2)*h,u=(i-.055*a-.027*n.kick)*h,p=Math.sin(c),m=Math.cos(c),_=1-Math.max(0,Math.min(1,r/ll)),g=(T,R)=>qi((_-T)/(R-T)),d=(g(0,.15)-g(.81,1))*(1-a),x=(g(.18,.43)-g(.49,.74))*(1-a),E=(g(.04,.18)-g(.74,.9))*(1-a),v={x:-.05-.29*x,distance:.54-.235*x,up:-.09-.093*x,fresh:_>=.46||r<=0,lid:E};function w(T,R=0){return{y:f-T*p+R*m,z:u+T*m+R*p}}function A(T){const R=T>0,M=R?w(.26,-.105):w(.575+d*(v.distance-.575),-.063+d*(v.up+.063)),S={x:R?.11:.04+d*(v.x-.135-.04),...M},P=S.x-T*.2,L=S.y-t,k=S.z-i,V=Math.hypot(P,L,k),X=P/V,$=L/V,J=k/V,W=T*(.55+.5*qi(n.pose-1)),le=-1+.55*qi(n.pose-1),he=X*W+$*le,ye=W-he*X,He=le-he*$,tt=-he*J,rt=Math.sqrt(Math.max(0,.343**2-V**2/4))/Math.hypot(ye,He,tt),Je={x:T*.2+P/2+ye*rt,y:t+L/2+He*rt,z:i+k/2+tt*rt};return{hand:S,elbow:Je}}return{y:f,z:u,lower:c,point:w,arm:A,box:v}}function pM(n,e,t,i,r,s=0){const o=Math.min(1,Math.max(0,(t/tr-.38)/.62)),a=o*o*(3-2*o),l=i+.32*Math.sin(s)-.055*Math.cos(s),c=.083+e*(.045+.155*a),h=r-(.32*Math.cos(s)+.055*Math.sin(s))*(1-a)+.055*a,f=Math.sin(n.angle),u=Math.cos(n.angle),p=Ne(n.x+c*u+h*f,n.z-c*f+h*u)-Ne(n.x,n.z)-.05,m=l+a*(p+.02-l);return{x:c,y:m,z:h,opened:a}}const nl=uM(Nt),$c=[new Zn,new ca(.5,9,7),new qs(.46,.52,1,9),new ua(.54,.023,5,26)],mM=[$c[0],new ca(.5,6,4),new qs(.46,.52,1,5),new ua(.54,.023,3,16)],Jf=new oa,il=new hr,gM=new Gc,Qf=new Ef;let pn=!1;function rl(n,e,t){return il.center.set(n,Ne(n,e)+1,e),il.radius=t,Jf.intersectsSphere(il)}const Jo=$c.map((n,e)=>{let t=new Jn(n,e===3?new nn:Qf,2048);return t.castShadow=!1,t.frustumCulled=!1,Nt.add(t),t}),At=new It,vs=new It,ed=new ht,Ph=new $e;function z(n,e,t,i,r,s,o,a,l=0,c=0){vs.position.set(t,i,r),vs.scale.set(s,o,a),vs.rotation.set(l,0,c),vs.updateMatrix();let h=Jo[n];if(h.count===h.instanceMatrix.count){const f=new Jn(h.geometry,h.material,h.count*2);f.frustumCulled=!1,f.instanceMatrix.array.set(h.instanceMatrix.array),f.setColorAt(0,Ph),f.instanceColor.array.set(h.instanceColor.array),f.count=h.count,Nt.remove(h),h.dispose(),Nt.add(f),h=Jo[n]=f}h.setMatrixAt(h.count,ed.multiplyMatrices(At.matrix,vs.matrix)),h.setColorAt(h.count++,Ph.setHex(e))}function Rr(n,e,t,i,r,s,o,a){const l=s-t,c=o-i,h=a-r;z(2,n,(t+s)/2,(i+o)/2,(r+a)/2,e,Math.hypot(l,c,h)+.05,e,Math.atan2(h,c),-Math.atan2(l,Math.hypot(c,h)))}function _M(n,e){Jf.setFromProjectionMatrix(ed.multiplyMatrices(Ft.projectionMatrix,Ft.matrixWorldInverse)),pn=Ot>54||bx()||Ot>30&&Wc<=1;const t=pn&&ct.domElement.height/(Ot*.748)<16;Jo.forEach((i,r)=>{i.count=0,i.geometry=(pn?mM:$c)[r],r!==3&&(i.material=pn?gM:Qf)}),nl.begin();for(const i of n)i.vehicle&&rl(i.men[0].x,i.men[0].z,5)&&(nl.add(i),vM(i,e.includes(i.id)));nl.finish();for(const i of n){const r=i.retrieval;if(!(!r||i.gunner<0||i.setup>=zr||!rl(r.x,r.z,1.65))){At.position.set(r.x,Ne(r.x,r.z)+.25,r.z),At.rotation.set(0,r.angle,0),At.updateMatrix(),z(0,3684658,.083,0,.43,.081,.104,.87),z(0,2698797,.083,0,.45,.15,.17,.48),z(0,6579007,-.05,-.09,.54,.18,.21,.26),z(2,2631202,.083,.022,.94,.055,.48,.055,Math.PI/2);for(const s of[-1,1])Rr(2501414,.035,.083+s*.032,0,.8,.083+s*.2,-.22,.855)}}for(let i of n)for(let r of ee(i)){if(i.vehicle||!rl(r.x,r.z,1.65))continue;At.rotation.set(0,0,0,"XYZ"),At.position.set(r.x,(r.port?.floor??Ne(r.x,r.z))+.05,r.z),At.rotation.x=r.hit>0?-.13:0,At.rotation.y=r.angle,At.updateMatrix();let s=i.team?5527894:8418375,o=i.team?3949380:4868657,a=3024159;const l=Math.min(1,r.pose),c=Math.max(0,r.pose-1),h=Math.sin(r.phase)*Math.min(1,r.walk/2.6),f=i.retrieval&&r===i.men[i.gunner]&&i.setup<zr,u=!f&&i.mg&&i.strength>=2&&r===i.men[i.gunner],p=u&&!r.port&&c>.85&&i.setup>0,m=Math.sin(Math.PI*r.reload/2.6),_=.91-.37*l-.34*c+.045*Math.abs(h),g=-.14*l-.08*c,d=i.retrieval?.lifting&&r===i.men[i.gunner]?Math.max(0,1-Math.abs(i.setup-zr)/.4):0,x=.14+c*1.14+.17*Math.abs(h)+d*(1-c)*1.14,E=_+.5*Math.cos(x),v=g+.5*Math.sin(x),w=u||f&&i.retrieval?.lifting&&i.setup>.4?dM(r,i.setup,E,v,i.beltTime,!!i.retrieval&&i.setup<xc):void 0,A=w?.lower??(.5-.29*c)*m,T=w?0:.092*r.kick,R=w?.y??E,M=w?.z??v-T;e.includes(i.id)&&z(3,7988470,0,.035,0,1,1,1,Math.PI/2);for(const L of[-1,1]){const k=L*h,V=L===1,X=(.485-(V?.035:.36)*l)*(1-c)+.124*c,$=(.065+.19*k+(V?.24:-.08)*l)*(1-c)-.62*c,J=(.28*k+(V?.29:-.47)*l)*(1-c)-1.04*c,W=.095+.12*Math.max(0,Math.cos(r.phase)*L)*Math.min(1,r.walk/2.6),le=L*(.115+.09*c);Rr(o,.2,L*.1,_,g,le,X,$),Rr(o,.166,le,X,$,le,W,J),z(0,a,le,W,J+.04,.17,.165,.3,c*.38);const he=w?.arm(L),ye=V?.28:.61,He=he?.hand.x??.077,tt=he?.hand.z??v+ye*Math.cos(A)-T,rt=he?.hand.y??E-ye*Math.sin(A)-.055,Je=he?.elbow.x??L*.3,Z=he?.elbow.y??E-.245-A*.16+.065*c,te=he?.elbow.z??v+(V?.04:.31);Rr(s,.174,L*.2,E,v,Je,Z,te),Rr(s,.142,Je,Z,te,He,rt,tt),!t&&(z(1,11765347,He,rt,tt,.13,.14,.15),z(0,5919029,.17*L,_+.105,g+.165,.146,.18,.09,x))}z(2,s,0,(_+E)/2,(g+v)/2,.505,.62,.37,x),t||z(2,a,0,_+.058,g,.51,.09,.39,x),z(0,o,0,E-.15*Math.cos(x)+.214*Math.sin(x),v-.15*Math.sin(x)-.214*Math.cos(x),.385,.41,.225,x);const S=E+.197-.068*c,P=v+.062+.139*c;if(z(1,11897960,-.025,S,P,.275,.37,.29),z(1,o,-.025,S+.13,P-.025,.406,.279,.413),t||z(2,o,-.025,S+.083,P,.42,.05,.445),!(f&&i.retrieval?.lifting)){if(z(0,u?3684658:5256479,.083,R-.43*Math.sin(A),M+.43*Math.cos(A),.081,.104,.87,A),w){if(!t){const V=w.point(.26,-.09);z(0,3156e3,.083,V.y,V.z,.072,.16,.065,A-.16);const{y:X,z:$}=w.point(.8,-.025);z(0,2435362,.083,X,$,.128,.095,.087,A);for(const J of[-1,1]){const W=pM(r,J,p?i.setup:0,X,$,A);Rr(2501414,.035,.083+J*.032,X,$,W.x,W.y,W.z),W.opened>.5&&z(0,1514777,W.x,W.y,W.z,.076,.034,.1)}z(0,1777180,.083,w.point(.99,.09).y,w.point(.99,.09).z,.034,.097,.041,A)}z(0,2698797,.083,w.point(.45).y,w.point(.45).z,.15,.17,.48,A);const L=w.box,k=w.point(L.distance,L.up);if(z(0,L.fresh?6579007:4736817,L.x,k.y,k.z,.18,.21,.26,A),!t){const V=w.point(.66,.09),X=A+L.lid*1.12;z(0,4475202,.083,V.y+.135*Math.sin(X),V.z-.135*Math.cos(X),.155,.034,.27,X);const $=w.point(L.distance,L.up+.103);if(z(0,3685416,L.x,$.y,$.z,.19,.026,.27,A),L.fresh)for(let J=0;J<Math.min(4,i.belt);J++){const W=w.point(L.distance,L.up+.13+.013*J);z(0,11766595,L.x-.055+.038*J,W.y,W.z,.029,.03,.13,A)}}z(2,3684918,.083,w.point(.87,.022).y,w.point(.87,.022).z,.09,.54,.09,Math.PI/2+A)}z(2,2631202,.083,R+.022-.94*Math.sin(A),M+.94*Math.cos(A),.047,.48,.047,Math.PI/2+A)}}for(let i of Jo)if(i.count)for(const r of[i.instanceMatrix,i.instanceColor])r&&(r.clearUpdateRanges(),r.addUpdateRange(0,i.count*r.itemSize),r.needsUpdate=!0)}function vM(n,e){const t=n.men[0],i=n.vehicle,r=t.hp<=0,s=r?3156258:n.team?10061669:5594424,o=r?2235931:3422001,a=2105117,l=cM(t.x,t.z,t.angle,i.kind);At.scale.setScalar(1),At.position.set(t.x,l.y+(i.kind==="light"?.03:.008),t.z),At.rotation.set(l.pitch,t.angle,l.roll,"YXZ"),At.updateMatrix();function c(){At.rotateY(i.turret-t.angle),r&&(At.rotateX(.18),At.rotateZ(.16)),At.updateMatrix()}function h(m,_,g){const d=t.phase-m*t.angle;for(let x=0;x<g;x++){const E=_+x*.22+(-d%.22+.22)%.22;z(0,o,m,.1+l.offset(m,E),E,.48,.15,.13)}}if(e&&!r&&z(3,9100534,0,.09,0,5.7,5.7,1,Math.PI/2),i.kind==="carrier"){const m=n.team?.33:0;z(0,o,0,.62,0,1.73,.54,4.76),z(0,s,0,.92,-.6,2.1,.38,3.8),z(0,s,0,1.03,1.78,1.73,.64,1.48,-.1),z(0,o,0,1.02,2.53,1.55,.61,.09);for(let _=-4;_<=4;_++)z(0,s,_*.16,1.04,2.59,.07,.53,.06);z(0,s,0,1.51,.94,2,.75,.19,-.36),z(0,s,0,1.39,-2.46,2.02,.92,.16,.12),z(0,o,0,1.13,-.98,1.89,.1,2.75);for(const _ of[-1,1]){const g=_*1.04;z(0,s,g,1.42,-.75,.14,.95,3.55,0,_*m),z(0,o,_*.47,1.65,.99,.59,.13,.09,-.36),z(0,s,g,1.04,1.68,.56,.11,1.32),z(1,13547653,_*.79,1.31,2.31,.24,.21,.23),z(0,5654328,_*.68,1.24,-1.07,.42,.18,2.48),z(0,s,g*1.08,.96,-.84,.5,.1,3.07);for(const d of[.075,.78])z(0,a,g,d,-.85,.44,.14,2.78);pn||h(g,-2.18,13);for(const d of[-2,-1.41,-.82,-.23,.36,1.76]){const x=d>1?.97:.66,E=(d>1?.48:.42)+l.offset(_,d);z(2,a,g,E,d,x,.41,x,0,Math.PI/2),z(2,s,g+_*.22,E,d,x*.71,.05,x*.71,0,Math.PI/2),z(2,o,g+_*.26,E,d,.19,.07,.19,0,Math.PI/2),pn||z(0,o,g+_*.25,E+.16*Math.cos((t.phase-g*t.angle)*2/x),d+.16*Math.sin((t.phase-g*t.angle)*2/x),.04,.07,.07)}}if(!pn){for(const _ of[-1,1]){z(0,o,1.14*_,1.55,.65,.045,.36,.15),z(0,s,1.06*_,1.89,-.75,.11,.08,3.55),z(0,o,_*.93,.93,-2.47,.15,.22,.12),z(0,8535085,_*.93,.99,-2.54,.12,.08,.05);for(let g=0;g<3;g++){const d=-1.98+g*.47;z(0,6709833,_*1.14,1.34,d,.21,.53,.42),z(0,o,_*1.26,1.33,d,.025,.54,.055),z(0,o,_*1.26,1.33,d,.025,.048,.42)}for(let g=0;g<8;g++)z(1,9932145,1.14*_,1.73,.79-g*.42,.044,.044,.044);z(0,o,_*.86,1.04,2.52,.11,.07,.29),z(2,o,_*.55,1.43,1.81,.06,1.31,.06,Math.PI/2)}z(2,o,-.94,2.69,-2.01,.028,1.93,.028),z(0,5983287,0,1.44,-2.61,1.55,.37,.31);for(const _ of[-1,1])z(0,o,_*.51,1.44,-2.62,.08,.4,.34)}if(i.passenger!=null&&!r)for(let _=0;_<(i.riders??0);_++){const g=_%2?.63:-.63,d=-.31-.7*Math.floor(_/2);if(z(0,n.team?5527894:8418375,g,1.59,d,.43,.57,.45),z(1,11766377,g,1.9,d,.28,.31,.28),!pn){const x=Math.sign(g),E=n.team?5527894:8418375;for(const v of[-1,1])z(2,E,g-x*.14,1.61,d+v*.22,.15,.43,.15,0,-x*.49),z(2,4537904,g-x*.28,1.46,d+v*.11,.17,.42,.17,0,Math.PI/2);z(0,5849902,g-x*.22,1.82,d+.16,.065,.83,.09,-.22),z(2,o,g-x*.22,2.31,d+.05,.041,.32,.041,-.22),z(2,n.team?4014654:5461559,g,1.96,d,.43,.04,.43)}z(1,n.team?4014654:5461559,g,2.01,d,.42,.27,.42)}z(0,o,0,1.92,0,.09,.83,.09),c(),z(0,o,0,2.28,.08,.21,.19,.68),z(2,o,0,2.28,.93,.075,1.06,.075,Math.PI/2),n.team&&z(0,s,0,2.18,.35,.87,.49,.08,-.24);return}if(i.kind==="scout"||i.kind==="light"){const m=i.kind==="scout",_=m?1.39:1.55;z(0,o,0,.68,0,1.52,.62,3.8),z(0,s,0,_-.34,-.16,m?1.88:2.08,.67,3.58),z(0,s,0,_-.5,1.78,m?1.88:2.08,.86,.27,-.7),z(0,s,0,_-.37,-1.92,1.77,.62,.22,.38);for(const d of[-1,1]){const x=d*(m?1:1.06);if(z(0,s,x,1.01,0,.49,.11,4.14),!m){for(const v of[.04,.87])z(0,a,x,v,0,.46,.14,3.73);pn||h(x,-1.85,17)}const E=m?n.team?[-1.28,1.28]:[-1.51,-.47,1.38]:n.team?[-1.59,-.76,0,.76,1.59]:[-1.6,-.94,-.32,.32,.94,1.6];for(const v of E){const w=m?.94:n.team?.82:.68,A=(m?.47:w*.5+.075)+l.offset(d,v);if(z(2,a,x,A,v,w,.41,w,0,Math.PI/2),z(2,s,x+d*.217,A,v,w*.68,.055,w*.68,0,Math.PI/2),z(2,o,x+d*.257,A,v,.22,.08,.22,0,Math.PI/2),!pn)for(let T=0;T<4;T++){const R=2*(t.phase-x*t.angle)/w+T*Math.PI/2;z(0,o,x+d*.25,A+.21*Math.cos(R),v+.21*Math.sin(R),.04,.054,.054)}}z(1,14863509,d*.74,_-.14,1.64,.18,.18,.15),z(0,o,d*.47,_+.02,1.11,.44,.07,.29),z(0,s,d*.93,_-.16,-.74,.23,.47,.86)}for(let d=0;d<6;d++)z(0,o,0,_+.015,-1.05-d*.13,1.15,.048,.077);c(),z(2,o,0,_+.06,0,1.58,.14,1.58),z(m||!n.team?2:0,s,0,_+.43,0,1.47,.66,1.53),m?(z(2,a,0,_+.77,0,1.15,.045,1.18),z(1,s,.29,_+.84,-.15,.38,.32,.38),z(0,o,0,_+.94,.37,.11,.14,.95)):(z(2,o,.26,_+.79,-.26,.62,.11,.62),z(2,s,.26,_+.89,-.26,.58,.11,.58),z(0,s,0,_+.43,-.69,1.18,.54,.42)),z(2,o,-.56,_+1.24,-.39,.027,1.65,.027),z(0,o,0,_+.43,.75,.66,.42,.26);const g=n.team?1.29:1.67;z(2,s,0,_+.43,.78+g/2-i.recoil,.13,g,.13,Math.PI/2),z(2,o,0,_+.43,.78+g-i.recoil,.15,.22,.15,Math.PI/2);return}const f=i.kind==="heavy",u=i.kind==="destroyer";f&&(At.scale.set(1.16,1.08,1.14),At.updateMatrix()),z(0,o,0,.78,0,2,.85,4.8),z(0,s,0,1.23,-.12,2.56,.68,4.47),z(0,s,0,1.13,2.14,2.48,.94,.35,-.62);for(let m of[-1,1]){let _=m*1.19;const g=hM(t.phase,t.angle,m,At.scale.x,At.scale.z),d=!pn&&Ot<31;if(z(0,a,_,.94,0,.54,.15,4.5),!d)z(0,a,_,.08,0,.54,.15,4.5);else for(let E=0;E<6;E++){const v=-2.16+.72*E,w=l.offset(m,v),A=l.offset(m,v+.72);z(0,a,_,.08+(w+A)/2,v+.36,.54,.12,Math.hypot(.72,A-w)+.008,-Math.atan2(A-w,.72))}let x=n.team?8:6;for(let E=0;E<x;E++){const v=-1.69+3.38*E/(x-1),w=f?.79:n.team?.48:.64;f&&(_=m*(E%2?1.25:1.13));const A=g*2/w,T=w*.5+.112+l.offset(m,v);if(z(2,a,_,T,v,w,.5,w,0,Math.PI/2),d)for(const R of[-1,1])z(0,o,_+m*.292,T+R*w*.26*Math.cos(A),v+R*w*.26*Math.sin(A),.04,.066,.066,A);z(2,s,_+m*.26,T,v,w*.76,.05,w*.76,0,Math.PI/2),z(2,o,_+m*.29,T,v,.19,.06,.19,0,Math.PI/2)}_=m*1.19;for(let E of[-1,1]){const v=.54+.5*l.offset(m,E*2.16);z(2,a,_,v,2.16*E,.97,.53,.97,0,Math.PI/2),z(2,s,_+.26*m,v,2.16*E,.74,.07,.74,0,Math.PI/2)}if(_=m*1.19,d)for(let E=0;E<Zf;E++){const v=fM(E*Ch+g);l.flex(m,v);const w=i.tracks&&m===1&&E%10===0;z(0,w?6766375:E%3===0?4933952:o,_,v.y,v.z,.606,.108,Ch*.86,v.angle)}if(z(0,s,_,1.08,0,.66,.12,5.04),z(1,13942937,m*.93,1.43,2.18,.21,.21,.16),z(0,o,m*.97,1.64,-1.85,.42,.3,.59),f){z(2,o,.64*m,1.26,-2.46,.36,.95,.36),z(2,s,.64*m,1.76,-2.46,.41,.07,.41),z(0,s,m*1.49,1.06,0,.18,.32,4.52);for(let E=0;E<6;E++)z(0,o,m*1.59,1.06,-1.86+.74*E,.04,.25,.042)}else if(n.team)for(let E=0;E<4;E++)z(0,s,m*1.54,1,-1.58+E*1.03,.08,.95,1)}for(let m=0;m<8;m++)z(0,o,0,1.58,-1.19-m*.14,1.44,.045,.076);if(!pn&&Ot<31){const m=r?o:n.team?11903094:7502162;for(const _ of[-1,1]){z(2,o,_*.59,1.58,1.54,.64,.06,.65),z(2,s,_*.59,1.64,1.54,.59,.08,.61),z(0,m,_*.59,1.72,1.66,.25,.12,.15),z(0,a,_*.59,1.73,1.742,.18,.052,.025),z(0,o,_*.93,1.55,2.18,.34,.043,.24),z(0,o,_*1.36,1.16,-.54,.25,.08,1.5);for(const g of[-1.12,-.07])z(0,m,_*1.36,1.23,g,.29,.066,.087);if(f){z(2,o,_*.45,1.63,-1.7,.78,.1,.78),z(2,s,_*.45,1.69,-1.7,.32,.08,.32);for(let g=0;g<5;g++)z(0,m,_*.45,1.69,-1.94+g*.12,.58,.04,.039)}}if(!n.team){z(2,6774852,.03,1.76,-2.09,.39,1.51,.39,0,Math.PI/2);for(const _ of[-1,1])z(2,4209198,.45*_,1.76,-2.09,.43,.075,.43,0,Math.PI/2)}}if((i.engine||t.hp<70)&&z(1,1644826,-.62,1.63,-1.52,.84,.15,.8),c(),z(2,o,0,1.66,0,1.92,.23,1.92),u){z(2,a,0,1.79,0,1.84,.08,1.88),z(0,s,0,2.1,.88,1.9,.84,.22,-.26),z(0,o,0,2,1.08,.88,.71,.45,-.14);for(const m of[-1,1])z(0,s,m*.94,2.08,-.07,.16,.83,1.93,0,m*.27),z(0,s,m*.54,2.15,-1.08,.92,.69,.48),z(0,o,m*.55,2.5,-1.09,.8,.05,.39),r||(z(1,4474930,m*.48,2.11,-.18,.53,.6,.45),z(1,11305823,m*.48,2.43,-.15,.29,.33,.3),z(1,4343857,m*.48,2.57,-.15,.41,.28,.43));z(0,o,0,2.16,.35-i.recoil,.38,.41,1.26),z(2,o,-.65,2.77,-1,.06,.61,.06),z(0,o,-.65,3.05,-.7,.12,.14,1.28),z(0,s,-.78,3.04,-.99,.24,.23,.32)}else if(f){z(2,s,0,2.07,0,2.12,.95,2.19),z(0,s,0,2.05,-1.1,1.88,.72,.57),z(0,o,0,2.44,-1.1,1.9,.045,.55),z(2,o,.48,2.6,-.42,.77,.24,.77),z(2,s,.48,2.76,-.42,.81,.11,.81),z(2,s,-.42,2.58,.04,.59,.08,.59),z(0,s,0,2.04,.93,1.66,.81,.45);for(let m of[-1,1])for(let _=-1;_<=1;_++)z(0,o,m*1.04,2.13,_*.24,.14,.55,.18);z(2,o,0,2,1.21,.49,.45,.49,Math.PI/2),z(2,o,0,2,4.5-i.recoil,.31,.43,.31,Math.PI/2)}else z(n.team?0:2,s,0,2,-.02,1.92,.85,2.19),z(0,s,0,2.02,-1.04,1.5,.69,.55),z(2,o,.48,2.44,-.31,.76,.2,.76),z(2,s,.48,2.58,-.31,.8,.12,.8),z(2,o,-.45,2.44,-.15,.57,.08,.57),z(2,o,-.79,3.01,-.73,.026,1.8,.026),z(0,o,0,2.01,1.02,.97,.6,.32);if(!pn&&Ot<31){if(u)for(const m of[-1,1]){z(0,o,m*.79,2.29,-.47,.15,.19,.66);for(let _=0;_<4;_++)z(2,11571797,m*.79,2.4,-.68+_*.137,.085,.12,.085)}else{const m=f?2.82:2.64,_=f?-.42:-.31;z(0,o,.48,m,_,.24,.078,.073);for(let g=0;g<8;g++){const d=g*Math.PI/4;z(2,s,.48+.338*Math.cos(d),m-.146,_+.338*Math.sin(d),.092,.147,.092)}}z(2,i.gun?a:o,0,2,1.39-i.recoil,.29,.55,.29,Math.PI/2)}let p=f?3.72:u?3.68:n.team?3.24:2.76;z(2,s,0,2,1+p/2-i.recoil,.18,p,.18,Math.PI/2),z(2,o,0,2,1+p-i.recoil,.23,.24,.23,Math.PI/2),z(2,1447446,0,2,1.13+p-i.recoil,.14,.03,.14,Math.PI/2),At.scale.setScalar(1)}function xM(n,e,t){let i=new Map,r=!1,s=!1;const o=ct.domElement;o.onpointerdown=a=>{o.setPointerCapture(a.pointerId),i.set(a.pointerId,a),r=i.size>1,r&&t(),s=!r&&e(a.clientX,a.clientY)},o.onpointermove=a=>{let l=i.get(a.pointerId);if(!l)return;if(s){e(a.clientX,a.clientY),i.set(a.pointerId,a);return}const c=[...i.values()].find(h=>h!==l);if(c){let h=c.clientX,f=c.clientY,u=m=>Math.atan2(m.clientY-f,m.clientX-h),p=m=>Math.max(10,Math.hypot(m.clientY-f,m.clientX-h));bn(u(a)-u(l),p(l)/p(a))}else{if(!r&&Math.hypot(a.clientX-l.clientX,a.clientY-l.clientY)<7)return;r=!0,Ct.add(ui(l.clientX,l.clientY).sub(ui(a.clientX,a.clientY))),bn()}i.set(a.pointerId,a)},o.onpointerup=a=>{!r&&i.has(a.pointerId)&&(!s||e(a.clientX,a.clientY))&&n(a.clientX,a.clientY),s=!1,t(),i.delete(a.pointerId)},o.onpointercancel=a=>{s=!1,t(),i.delete(a.pointerId),r=!0},o.onwheel=a=>bn(0,Math.exp(a.deltaY*.001)),o.oncontextmenu=a=>a.preventDefault(),onresize=()=>Lf(),onkeydown=a=>{(a.key=="q"||a.key=="e")&&bn(a.key=="q"?-.15:.15)}}const Gs=new Xd;let ut=-1,qt=!1,Qo=!0,ma=!1,_t=Nh(),ea=0;lM(_t);let N=new Ec(_t,0,1,Math.random,!0),Pe=[0],Ni=fl(),et=!0,_n=!1,Fr=!1,Kr=4,Dr=!1;document.body.insertAdjacentHTML("beforeend",'<div id="hud"><div id="tags"></div><div id="score"></div><div id="fps"></div><button id="pause">II</button><div id="hint"></div><div id="squadsBar"></div><div id="cards"></div><button id="lessonTarget" hidden></button><div id="actions"><div id="maneuvers"><button id="turn" hidden></button><button id="bounds" hidden></button><button id="house" hidden></button><button id="stance" hidden></button><button id="bomb" hidden>По цели</button></div><button id="repair" hidden>Ремонт</button><button id="reverse" hidden>Назад</button><button id="group">Группа</button><button id="stop">Стоп</button><button id="back">Отход</button></div><section id="menu"></section></div>');const _e=n=>document.getElementById(n),hc=_e("menu");jx();$f(nd);const ws=n=>n.vehicle?Xt(n.team,n.vehicle.kind).name:n.mg?I("ПЛ","MG")+(n.id-4):n.id<4?[I("А","A"),I("Б","B")][n.id%2]:I("П","R")+(n.id-4);let ta=15;function jc(){Dr&&N.winner<0&&Of(N,Pe,"auto",Ni).catch(()=>{Gt=I("Автосохранение недоступно","Autosave unavailable"),Lt=N.time+3})}function rs(){na=void 0,mt=!1,ut=-1,qt=!1,Qo=!0;for(const[i,r]of[["bomb",I("По цели","Fire here")],["repair",I("Ремонт","Repair")],["reverse",I("Назад","Reverse")],["group",I("Группа","Group")],["stop",I("Стоп","Stop")],["back",I("Отход","Retreat")]])_e(i).textContent=r;et=!0,hc.hidden=!1,hc.innerHTML=`<small>${I("РУБЕЖ 1944 · НОРМАНДИЯ","RUBEZH 1944 · NORMANDY")}</small><h1>${N.winner<0?I("Переправа","Crossing"):N.winner===2?I("Ничья","Draw"):N.winner==N.player?I("Победа","Victory"):I("Поражение","Defeat")}</h1><p id="brief">${N.winner<0?I("Займите круг у моста. Удерживайте его 90 секунд или уничтожьте врага. Нажмите на стену, чтобы укрыться.","Hold the bridge for 90 seconds or eliminate the enemy. Tap a wall to take cover."):Math.floor(N.time)+I(" с боя · Выжило "," s · Survivors ")+N.squads.filter(i=>i.team===N.player&&!i.vehicle).flatMap(i=>i.men).filter(i=>i.hp>0).length+(N.supply?I(" бойцов · Захватов "," · Captures ")+N.supply.teams[N.player].captured:I(" из 10"," of 10"))}</p>${Vd(N)}
<div><select id="mode"><option>${I("Пехота и танки","Combined arms")}</option><option>${I("Только пехота","Infantry")}</option><option>${I("Снабжение","Supply lines")}</option><option>${I("Уничтожение","Annihilation")}</option><option>${I("Обучение","Training")}</option><option>${I("Прорыв","Breakthrough")}</option></select><select id="side"><option>${I("США","USA")}</option><option>${I("Германия","Germany")}</option></select><select id="level"><option>${I("Новичок","Rookie")}</option><option>${I("Тактик","Tactician")}</option><option>${I("Ветеран","Veteran")}</option></select></div>
<div><button id="language"></button><button id="mute">${Fr?I("Без звука","Muted"):I("Звук вкл.","Sound on")}</button><select id="quality"><option>${I("Низкое","Low")}</option><option>${I("Среднее","Medium")}</option><option>${I("Высокое","High")}</option><option>${I("Ультра","Ultra")}</option><option>${I("Авто","Auto")}</option></select></div>
<div>${Dr&&N.winner<0?'<button id="resume">'+I("Продолжить","Resume")+"</button>":""}<button class="gold" id="new">${Dr?I("Новый бой","New match"):I("Начать бой","Start battle")}</button></div>
<div id="saves">${Dr&&N.winner<0?'<button id="save">'+I("Сохранить","Save")+"</button>":""}<button hidden id="manual"></button><button hidden id="auto"></button></div>`,_e("language").textContent=Vr?"Русский":"English",_e("language").onclick=()=>{const i=["mode","side","level"],r=i.map(s=>_e(s).selectedIndex);Hh(!Vr);for(const s of["openHQ","sites","hq"])_e(s).remove();$f(nd),rs(),i.forEach((s,o)=>_e(s).selectedIndex=r[o]),_e("mode").dispatchEvent(new Event("change"))},zf(N,Pe,Ni,(i,r)=>{N=i,_t=N.blocks,ea=N.revision,Ko(_t),Hs(),oc(),_e("cards").replaceChildren(),tn=void 0,Xn.set(r.fog),Zr=-1,Is=0,Pe=r.selected,Ni=fl(r.groups),Dr=!0,_n=Yt=mt=!1,Lt=0,_e("group").className="",Ct.set(r.x,0,r.z),bn(r.yaw-$n,r.zoom/Ot),ta=N.time+15,sl()});for(let[i,r]of[["side",N.player],["mode",N.breakthrough?5:N.tutorial>=0?4:N.annihilation?3:N.supply?2:N.mechanized?0:1],["level",N.level],["quality",Kr]])_e(i).selectedIndex=r;const n=_e("mode"),e=_e("brief").textContent;function t(){N.winner<0&&(_e("brief").textContent=n.selectedIndex===5?I("Снабжение с M10 против Tiger I. США — бейте в борт с дистанции. Германия — держите лоб к противнику. Удерживайте переправы и склад.","Supply lines with M10 vs Tiger I. USA — flank at range. Germany — face the enemy. Hold crossings and your depot."):n.selectedIndex===4?I("Освойте стрельбу с колена и перебежки к стене. Когда будете готовы, отправьте отряд к мосту.","Practice kneeling and bounding to cover. When ready, send your squad to the bridge."):n.selectedIndex===3?I("Уничтожьте все вражеские подразделения. Противник будет искать ваши войска у переправ и на обоих берегах.","Eliminate every enemy unit. Patrols will search both banks and the crossings."):n.selectedIndex===2?I("Захватите переправы и удерживайте свой склад. Перевес по связанным флагам снимает очки противника. Заказывайте войска в штабе.","Hold your depot and capture crossings. More connected flags drain enemy points. Order units at HQ."):e)}n.onchange=t,t(),_e("mute").onclick=()=>{Fr=!Fr,_e("mute").textContent=Fr?I("Без звука","Muted"):I("Звук вкл.","Sound on")},_e("quality").onchange=()=>{Kr=_e("quality").selectedIndex,js()},_e("new").onclick=()=>{oc(),_t=Nh(),Lt=0,Ko(_t),Hs(),ea=0,N=new Ec(_t,_e("side").selectedIndex,_e("level").selectedIndex,Math.random,![1,4].includes(n.selectedIndex),n.selectedIndex===2,n.selectedIndex===5),N.annihilation=n.selectedIndex===3,N.tutorial=n.selectedIndex===4?0:-1,N.tutorial>=0&&(N.level=0),ta=15,_e("cards").replaceChildren(),tn=void 0,Xn.fill(0),Zr=-1,Is=0,Pe=[N.player*2],Ni=fl(),Dr=!0,_n=!1,Lt=0,Yt=mt=!1,_e("group").className="",Ct.set(0,0,N.player?-11:11),bn(.27+Math.PI*N.player-$n,46/Ot),sl()},_e("resume")&&(_e("resume").onclick=sl)}let Vs=innerWidth,ar=innerHeight;function js(){Vs=innerWidth,ar=innerHeight;const n=Kr===4?Gs.level:Kr;Lf(Wd(n,innerWidth,innerHeight,devicePixelRatio),n),Qo=!0,Gs.reset()}function sl(){ma||(Gs.reset(),Lo=0,Uo=performance.now(),Ps=performance.now(),Fr||zx(),hc.hidden=!0,et=!1)}function td(n){ut=-1,qt=!1,N.tutorial===0&&(N.tutorial=1,N.trainee=n.id),Yt=mt=!1,_n?Pe.includes(n.id)&&Pe.length>1?Pe=Pe.filter(e=>e!=n.id):Pe.includes(n.id)||Pe.push(n.id):Pe=[n.id]}const MM=new F;function fi(n,e=0){let t=MM.set(n.x,Ne(n.x,n.z)+e,n.z).project(Ft);return ie((t.x+1)*Vs/2,(1-t.y)*ar/2)}let hi=[],tn,Zr=-1,ol=0,Ih;function SM(){const n=N.side(N.player);N.time>=Zr&&(Sx(n,_t),Vo.needsUpdate=!0,Zr=N.time+.3),hi=[...n,...N.contacts(N.player)],Pe=[...new Set(Pe.map(h=>N.squads[h].carrier??h))].filter(h=>ee(N.squads[h]).length),!Pe.length&&n.length&&(Pe=[n[0].id],Yt=mt=!1);for(const[h,f]of EM.entries()){const u=nf(N,Ni[h]);if(f.hidden=!_n&&!u.length,f.hidden)continue;const p=(_n?u.length?"↻ ":"+ ":"")+(h+1);f.textContent!==p&&(f.textContent=p),f.title=(_n?I("Назначить группу ","Assign group "):I("Выбрать группу ","Recall group "))+(h+1),f.classList.toggle("active",u.length===Pe.length&&u.every(m=>Pe.includes(m)))}(N.time>=ol||Ih!==_t||N.time<ol-.1)&&(Kx(_t,hi,N.player,N.supply,N.annihilation,N.shells),ol=N.time+.1,Ih=_t),Dx(Vs,ar);for(const h of hi)if(h.vehicle){const f=me(h);Lx(fi(f,1.2),Math.min(160,ar*3.1/Ot))}ci(_e("tags"),hi.map(h=>{const f=Ux(h.id,fi(me(h),h.inside?6.5:h.vehicle?3.3:2.25),!!h.vehicle);return f?`<div class="tag ${h.team!=N.player?"enemy":Pe.includes(h.id)?"sel":""}" style="left:${f.x}px;top:${f.z+13}px">${ws(h)}　${h.vehicle?Math.ceil(h.men[0].hp)+"%":ee(h).length}</div>`:""}).join("")+(tn?'<div class="tag" style="left:'+fi(tn).x+"px;top:"+fi(tn).z+'px">⌖</div>':""));let e=[I("США","USA"),I("ГЕР","GER")];N.annihilation?ci(_e("score"),"<span>"+e[N.player]+"　"+n.length+"</span><small>"+I("ОТРЯДЫ","UNITS")+"</small><span>"+e[1-N.player]+"　"+N.side(1-N.player).length+"</span>"):N.supply||ci(_e("score"),`<span>${e[N.player]}　${Math.ceil(N.score[N.player])}</span><small>${I("МОСТ","BRIDGE")}　${N.zone==0?"◇":e[N.zone>0?0:1]+" "+Math.round(Math.abs(N.zone)*100)+"%"}</small><span>${Math.ceil(N.score[1-N.player])}　${e[1-N.player]}</span>`);const t=hi.filter(h=>h.team!==N.player).flatMap(ee);for(let h of n){let f="s"+h.id;if(!_e(f)){let g=document.createElement("button");g.id=f,_e("cards").append(g),g.onclick=()=>{if(!et){if(Pe.includes(h.id)&&!_n){let d=me(h);Ct.set(d.x,0,d.z),bn()}td(h)}}}let u=_e(f),p=h.vehicle?[]:ee(h).map(g=>Ls(g,(t.length?t.reduce((d,x)=>G(d,g)<=G(x,g)?d:x):void 0)??ie(g.x,g.z+(h.team?5:-5)),_t)),m=p.filter(Boolean).length,_=p.filter(g=>g>=.5).length;if(u.classList.toggle("active",Pe.includes(h.id)),h.vehicle){const g=h.vehicle;ci(u,ws(h)+(g.passenger!=null?" + "+ws(N.squads[g.passenger]):"")+" · "+(g.repair?I("Ремонт","Repair"):g.tracks?I("Ходовая","Tracks"):g.engine?I("Мотор","Engine"):g.gun?I("Башня","Turret"):Math.ceil(h.men[0].hp)+"%")+'<i style="background:linear-gradient(90deg,#91caa2 '+h.men[0].hp+'%,#454b47 0)"></i>');continue}ci(u,ws(h)+"　"+ee(h).length+"/"+h.men.length+"　"+(h.house!=null?h.inside?I("В доме","Inside"):I("К дому","Entering"):h.boarding!=null?I("Посадка","Boarding"):h.stress>.5?I("Подавлен","Pinned"):h.mg?ee(h).length<2?I("Один","Solo"):h.retrieval&&h.setup<xc?I("Подбор","Pickup"):h.beltTime>0?I("Лента ","Belt ")+Math.ceil(h.beltTime):vc(h)?I("Готов","Ready"):h.setup>0?I("Установка","Setup"):I("Перенос","Packed"):h.bounding?I("Рывок","Bound"):h.morale<.38?I("Дух низок","Shaken"):m?_?I("Тяж. ","Hard ")+_+(m>_?" + "+(m-_):""):I("Лёгк. ","Light ")+m:ee(h).some(g=>g.fatigue>.6)?I("Усталость","Tired"):I("Стрелки","Rifles"))+'<i style="background:linear-gradient(90deg,#91caa2 '+ee(h).reduce((g,d)=>g+d.hp,0)/h.men.length+'%,#454b47 0)"></i><small class="spirit">'+I("Дух ","Morale ")+Math.round(h.morale*100)+"%　"+I("Опыт ","XP ")+h.xp+(Fo(h)?" · "+["","I","II"][Fo(h)]:"")+"</small>")}for(let h of[..._e("cards").children])n.some(f=>"s"+f.id==h.id)||h.remove();const i=Pe.length===1?N.squads[Pe[0]]:void 0,r=_e("turn");r.classList.toggle("hull",!!i?.vehicle),r.hidden=!i?.vehicle&&(!i?.mg||ee(i).length<2||i.boarding!=null||i.house!=null&&!i.inside),(r.hidden||i?.id!==ut)&&(ut=-1),r.hidden||(r.textContent=ut>=0?I("Отмена","Cancel"):i?.vehicle?I("Корпус","Hull"):I("Сектор","Arc")),r.classList.toggle("active",ut>=0||i?.vehicle?.facing!=null),wx(r.hidden?void 0:i,_t,N.revision,Vs,ar);const s=_e("stance"),o=_e("house");o.hidden=!i||!!i.vehicle||i.boarding!=null||!i.inside&&i.house==null&&!Xh(N,i),!o.hidden&&i&&(o.textContent=i.inside?I("Выйти","Leave"):i.house!=null?I("Отмена","Cancel"):I("Занять дом","Garrison")),s.hidden=i?.house!=null||!i||!!i.vehicle||i.boarding!=null,!s.hidden&&i&&(s.textContent=[I("Поза · авто","Pose · auto"),I("С колена","Kneel"),I("Лёжа ","Prone ")+ee(i).filter(h=>h.pose>1.8).length+"/"+ee(i).length][i.stance],s.classList.toggle("active",i.stance>0));const a=_e("bounds");a.hidden=s.hidden||!i||ee(i).length<2,!a.hidden&&i&&(a.textContent=i.bounding?I("Вместе","Together"):i.byRush?I("Отменить","Cancel"):I("Перебежки","Bound"),a.classList.toggle("active",i.byRush||i.bounding));const l=i?.vehicle?.kind==="carrier"||i&&!i.vehicle&&n.some(h=>h.vehicle?.kind==="carrier"&&h.vehicle.passenger==null);_e("bomb").hidden=i?.house!=null||!i?.vehicle&&!l;const c=l?i?.vehicle?.passenger!=null?I("Высадить","Unload"):i?.boarding!=null?I("Отмена","Cancel"):I("Посадка","Board"):I("По цели","Fire here");_e("bomb").textContent!==c&&(_e("bomb").textContent=c),_e("bomb").classList.toggle("ride",!!l&&!i?.vehicle),_e("bomb").classList.toggle("active",mt||!!i?.vehicle?.aim),_e("repair").hidden=_e("reverse").hidden=!i?.vehicle,_e("repair").classList.toggle("active",!!i?.vehicle?.repair),_e("reverse").classList.toggle("active",Yt&&!!i?.vehicle),_e("hint").hidden=!!N.supply||et||N.time>5||ar<450||!!i?.vehicle,_e("hint").textContent=I("Касание — приказ　·　Сдвиг — камера　·　Два пальца — масштаб и поворот","Tap to order　·　Drag to pan　·　Pinch and twist to zoom and rotate")}let na,Yt=!1,mt=!1,Gt="",Lt=0;_e("turn").onclick=()=>{et||(qt=mt=Yt=!1,ut=ut<0?Pe[0]:-1,Lt=0)};function nd(){ut=-1,qt=!0,mt=Yt=!1}_e("bomb").onclick=()=>{ut=-1,qt=!1;const n=N.squads[Pe[0]];if(!(!n||et)){if(!n.vehicle||n.vehicle.kind==="carrier"){mt=Yt=!1;const e=N.side(N.player).sort((i,r)=>G(me(i),me(n))-G(me(r),me(n))),t=n.vehicle?n:e.find(i=>i.vehicle?.kind==="carrier"&&i.vehicle.passenger==null);if(!t)return;if(n.boarding!=null){n.boarding=void 0;for(const i of ee(n))i.route=[];Gt=I("Посадка отменена","Boarding cancelled")}else if(t.vehicle.passenger!=null){const i=t.vehicle.passenger;Gt=Sc(N,t),Gt||(Pe=[i],Gt=I("Отряд высажен","Squad deployed"))}else{const i=n.vehicle?e.find(r=>!r.vehicle&&r.boarding==null&&r.house==null):n;Gt=i?Yh(N,t,i)||I("К машине · ","Boarding · ")+ws(i):I("Нет свободного отряда","No available squad")}Lt=N.time+2.5;return}mt=!mt,Yt=!1}};_e("repair").onclick=()=>{ut=-1,qt=!1;const n=N.squads[Pe[0]];if(!(et||!n?.vehicle)){if(mt=!1,N.supply&&!n.vehicle.repair){const e=on(N,N.player,"repair",n);e&&(Gt=e,Lt=N.time+2);return}n.vehicle.facing=void 0,n.vehicle.aim=void 0,n.vehicle.repair=!n.vehicle.repair,n.men[0].route=[],Yt=mt=!1}};_e("reverse").onclick=()=>{ut=-1,qt=!1,mt=!1,Yt=!Yt};function yM(n,e){if(et)return;if(ut>=0){const r=N.squads[ut];if(ut=-1,r.vehicle){Fd(r,ui(n,e))?(tn=void 0,Gt=I("Разворот корпуса","Turning hull")):Gt=I("Укажите точку дальше от машины","Tap farther from the vehicle"),Lt=N.time+1.5;return}if(cl(r,ui(n,e))){zn(r);for(const s of ee(r))s.route=[];r.goal=me(r),r.target=-1,tn=void 0}else Gt=r.inside?I("Выберите направление перед окном","Choose a direction in front of the window"):I("Укажите точку дальше от расчёта","Tap farther from the crew"),Lt=N.time+2;return}if(qt){const r=ui(n,e);ut=-1,qt=!1,Gt=on(N,N.player,"barrage",void 0,ie(r.x,r.z))||I("Батарея открывает огонь","Battery firing"),Lt=N.time+2;return}if(mt&&Pe.length===1&&N.squads[Pe[0]].vehicle){const r=N.squads[Pe[0]];mt=!1,dd(r,ui(n,e),_t)?tn=r.vehicle.aim:(Gt=I("Цель вне допустимой дальности","Target outside firing range"),Lt=N.time+2);return}let t=hi.find(r=>{let s=Xc.get(r.id);return s&&Math.abs(s.x-n)<(r.vehicle?43:25)&&Math.abs(s.z-e)<17})??hi.find(r=>[fi(me(r),r.vehicle?3.6:2.6),...ee(r).map(s=>fi(s,1))].some(s=>G(ie(n,e),s)<22));if(t?.team===N.player){td(t);return}let i=ui(n,e);if(!(Math.max(Math.abs(i.x),Math.abs(i.z))>35)){if(!t&&Pe.length===1){const r=N.squads[Pe[0]],s=_t.find(o=>o.kind==="house"&&o.hp>0&&Jr(i,o));if(s&&!r.vehicle&&r.house==null){Gt=Mc(N,r,s)||I("К боковому входу","Moving to doorway"),tn=r.goal,Lt=N.time+2;return}}for(let[r,s]of Pe.entries()){let o=N.squads[s];if(t){if(o.vehicle&&(o.vehicle.repair=!1,o.vehicle.facing=void 0,o.vehicle.aim=void 0),zn(o),o.target=t.id,o.mg&&!t.vehicle&&ee(o).length>=2){const a=Qr(o),l=ee(t).find(c=>G(a,c)<_c.range&&Tt(a,c,_t));if(l&&cl(o,l)){ee(o).forEach(c=>c.route=[]),o.goal=me(o);continue}}G(me(o),me(t))<(o.vehicle?Xt(o.team,o.vehicle.kind).range-.5:t.vehicle?8:16)?ee(o).forEach(a=>a.route=[]):(Vt(o,me(t),_t),o.target=t.id)}else{if(N.tutorial<=1&&N.tutorial>=0){const a=N.player?-1:1;o.byRush&&G(i,ie(-6*a,6*a))<3.8?(N.tutorial=1,N.lesson=2,N.trainee=o.id):N.tutorial=2}Lt=0,tn=ie(i.x,i.z),Vt(o,ie(i.x+3*r,i.z),_t,o.byRush),o.vehicle&&(o.vehicle.reverse=Yt)}}Yt=mt=!1}}xM(yM,(n,e)=>{if(et||Pe.length!==1||!N.squads[Pe[0]]?.vehicle||!mt&&ut!==Pe[0])return!1;const t=ui(n,e);return na=ie(t.x,t.z),!0},()=>{na=void 0});_e("house").onclick=()=>{ut=-1;const n=N.squads[Pe[0]];if(et||!n||n.vehicle||Pe.length!==1)return;if(n.house!=null){Wr(n,_t);return}const e=Xh(N,n);e&&(Gt=Mc(N,n,e)||I("К боковому входу","Moving to doorway"),Lt=N.time+2,tn=n.goal)};_e("bounds").onclick=()=>{const n=N.squads[Pe[0]];if(!(et||!n||n.vehicle||Pe.length!==1)){if(ut=-1,qt=!1,n.bounding){zn(n);return}n.byRush=!n.byRush,n.byRush||(Lt=0),n.byRush&&N.tutorial<0&&(Gt=I("Укажите цель перебежек","Tap a destination"),Lt=N.time+2)}};_e("stance").onclick=()=>{ut=-1;const n=N.squads[Pe[0]];et||!n||n.vehicle||Pe.length!==1||(n.stance=(n.stance+1)%3)};function id(n,e){if(et||N.winner>=0)return;const t=nf(N,e?Pe:Ni[n]);if(t.length){if(e)Ni[n]=t,Gt=I("Группа ","Group ")+(n+1)+I(" сохранена"," saved"),Lt=N.time+2;else{if(t.length===Pe.length&&t.every(i=>Pe.includes(i))){const i=t.map(r=>me(N.squads[r]));Ct.set(i.reduce((r,s)=>r+s.x,0)/t.length,0,i.reduce((r,s)=>r+s.z,0)/t.length),bn()}Pe=t,Lt=0}ut=-1,qt=Yt=mt=_n=!1,_e("group").classList.remove("active")}}const EM=Ni.map((n,e)=>{const t=document.createElement("button");return t.id="squadKey"+(e+1),t.hidden=!0,t.onclick=()=>id(e,_n),_e("squadsBar").append(t),t});addEventListener("keydown",n=>{et||n.repeat||n.altKey||n.metaKey||n.shiftKey||!/^[123]$/.test(n.key)||(n.preventDefault(),id(Number(n.key)-1,n.ctrlKey))});_e("group").onclick=()=>{ut=-1,qt=!1,et||(_n=!_n,Yt=mt=!1,Gt=I("Выберите отряды и номер · ↻ заменить","Pick units and a number · ↻ replace"),Lt=_n?N.time+4:0,_e("group").classList.toggle("active",_n))};_e("stop").onclick=()=>{if(qt||mt||ut>=0){mt=!1,ut=-1,qt=!1;return}if(!et)for(let n of Pe){tn=void 0,N.squads[n].inside||Wr(N.squads[n],_t),N.squads[n].retrieval&&Bn(N.squads[n]),zn(N.squads[n]),N.squads[n].boarding=void 0,N.squads[n].target=-1,mt=Yt=!1;const e=N.squads[n].vehicle;e&&(e.facing=void 0,e.aim=void 0,e.repair=!1),ee(N.squads[n]).forEach(t=>t.route=[])}};_e("back").onclick=()=>{if(ut=-1,qt=!1,!et)for(let n of Pe)Vt(N.squads[n],ie(n%2*4,N.player?-25:25),_t)};_e("pause").onclick=()=>{et||rs()};function Kc(){et||(Yc([],!0,[],[],N.time),jc(),rs())}document.addEventListener("visibilitychange",()=>{document.hidden&&Kc()});document.addEventListener("freeze",Kc);window.addEventListener("pagehide",Kc);ct.domElement.addEventListener("webglcontextlost",n=>{n.preventDefault(),ma=!0,et||(jc(),rs()),Yc([],!0,[],[],N.time)});ct.domElement.addEventListener("webglcontextrestored",()=>{ma=!1,Hs(),Zr=-1,js()});onresize=js;js();rs();let Ps=performance.now(),Is=0,Lo=0,Uo=Ps;function bM(){const n=_e("lessonTarget");n.hidden=!0;const e=_e("hint");if(e.classList.toggle("practice",N.tutorial>=0),et||N.tutorial<0)return;e.hidden=!1;const t=N.squads[Pe[0]],i=N.player?-1:1;if(N.tutorial===1&&t){if(t.house!=null)e.textContent=I("Выйдите из дома, чтобы продолжить","Leave the house to continue");else if(Pe.length!==1||ee(t).length<2)e.textContent=I("Выберите один полный отряд","Select one full squad");else{const r=ie(-6*i,6*i);t.id!==N.trainee&&(N.trainee=t.id,N.lesson=0),N.lesson===0&&t.stance===1&&(N.lesson=1),N.lesson===2&&G(me(t),r)<2.7&&!t.bounding&&(N.lesson=3);const s=N.lesson===3?4:N.lesson===2?3:t.byRush?2:N.lesson?1:0;if(e.textContent=[I("2 / 6　Нажмите «Поза · авто», чтобы встать на колено","2 / 6　Tap Pose · auto to kneel"),I("3 / 6　Нажмите «Перебежки»","3 / 6　Tap Bound"),I("4 / 6　Нажмите метку «Стена»","4 / 6　Tap Wall"),I("4 / 6　Одна группа бежит, вторая прикрывает","4 / 6　One team moves, the other covers"),I("5 / 6　За стеной есть защита. Нажмите «Мост»","5 / 6　The wall protects you. Tap Bridge")][s],N.lesson===2&&!t.bounding&&G(me(t),r)>=2.7&&(N.lesson=1),s===2||s===4){const o=s===2?r:ie(0,0),a=fi(o,.6);n.hidden=!1,n.classList.toggle("wallTarget",s===2),n.textContent=s===2?I("Стена","Wall"):I("Мост","Bridge"),n.style.left=Math.max(50,Math.min(Vs-76,a.x+(s===2?84:0)))+"px",n.style.top=Math.max(119,Math.min(ar-184,a.z))+"px",n.onclick=()=>{et||(Vt(t,o,_t,s===2),tn=o,s===2?N.lesson=2:N.tutorial=2,Ct.set(o.x,0,o.z+4*i),bn())}}}return}e.textContent=N.tutorial===0?I("1 / 6　Выберите карточку стрелков","1 / 6　Tap a rifle squad card"):N.tutorial===2?I("6 / 6　Войдите в круг у моста","6 / 6　Enter the bridge circle"):I("Удерживайте мост. Подведите второй отряд.","Hold the bridge. Bring up your second squad.")}const $i=new URLSearchParams(location.search).has("profile"),fc=[];$i&&Object.assign(window,{frameCosts:fc});let Dh=!0;function dc(n){if(ma||et&&!Qo){requestAnimationFrame(dc);return}const e=$i?performance.now():0;for(Qo=!1,!et&&Kr===4&&Gs.sample(n-Ps)&&js(),et||(Is+=Math.max(0,Math.min(.5,(n-Ps)/1e3))),Ps=n;Is>=.05;)N.step(),Is-=.05;!et&&N.time>=ta&&(ta=N.time+15,jc()),N.winner>=0&&!et&&rs(),tn&&!Pe.some(h=>N.squads[h].vehicle?.aim||ee(N.squads[h]).some(f=>f.route.length))&&(tn=void 0);const t=$i?performance.now():0;let i=-1;N.revision!==ea&&(Hs(Ko(_t)),ea=N.revision,$i&&(i=performance.now()-t),Zr=-1),Vx(N.craters),SM(),$x(N,Pe,fi,et),bM();const r=pd(!et&&Pe.length===1&&(mt||ut===Pe[0])?N.squads[Pe[0]]:void 0,mt,na,_t,fi);_e("hint").classList.toggle("direction",ut>=0||mt),!et&&ut>=0?(_e("hint").hidden=!1,_e("hint").textContent=N.squads[ut].vehicle?I("Укажите направление лобовой брони","Tap to face frontal armour"):I("Коснитесь карты для поворота · 90° / 23 м","Tap terrain to face · 90° / 23 m")):!et&&(qt||mt||N.time<Lt)&&(_e("hint").hidden=!1,_e("hint").textContent=qt?I("Укажите видимую точку · Стоп для отмены","Tap visible ground · Stop to cancel"):mt?I("Ведите прицел · 3–","Drag to aim · 3–")+Xt(N.player,N.squads[Pe[0]]?.vehicle?.kind).range+I(" м"," m"):Gt),r&&(_e("hint").textContent=r);const s=$i?performance.now():0,o=N.side(N.player),a=N.squads.filter(h=>h.vehicle&&!ee(h).length&&(h.team===N.player||Di(h.men[0],o,_t))),l=a.length?[...hi,...a]:hi;_M(l,Pe),Yc(N.shots.filter(h=>Di(h.from,o,_t)),Fr||et,N.shells.filter(h=>h.kind==="barrage"||Di(h.from,o,_t)),l,N.time);const c=$i?performance.now():0;Tx(),Dh&&(Dh=!1,window.dispatchEvent(new Event("game-ready"))),$i&&!et&&fc.length<1e3&&fc.push([t-e,s-t,c-s,performance.now()-c,i,N.time,n]),Lo++,n-Uo>=1500&&(_e("fps").textContent=(Lo*1e3/(n-Uo)).toFixed(1)+" FPS"+(Kr===4?" · A"+(Gs.level+1):""),Lo=0,Uo=n),requestAnimationFrame(dc)}requestAnimationFrame(dc);(location.protocol==="https:"||location.hostname==="localhost")&&"serviceWorker"in navigator&&!document.querySelector('script[src*="@vite/client"]')&&navigator.serviceWorker.register("./sw.js").catch(n=>console.warn("Offline",n));
