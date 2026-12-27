(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();const J=(n,e)=>({x:n,z:e}),B=(n,e)=>Math.hypot(n.x-e.x,n.z-e.z);function Fe(n,e){return Math.min(1,Math.max(0,(Math.abs(e)-3)/7))*(.55*Math.sin(n*.19)*Math.sin(e*.22)+2*Math.exp(-((n+22)**2+(e-18)**2)/130))}function jh(n,e,t=0){return Math.abs(e)<2.7+t&&Math.abs(n)>3.4-t&&Math.abs(Math.abs(n)-23)>3-t}function Kh(n){let e=Fe(n.x,n.z);for(const t of[-1,0,1])for(const i of[-1,0,1])e=Math.max(e,Fe(n.x+t*n.w/2,n.z+i*n.d/2));return e+.12}function Zh(){let n=[];function e(t,i,r,s,o,a){n.push({kind:t,x:i,z:r,w:s,d:o,hp:a})}for(let t of[-1,1]){e("fence",14*t,20*t,8,.32,42),e("fence",-12*t,20*t,5,.32,42);for(let[i,r,s,o]of[[-12,9,7,6],[13,16,8,6],[-21,24,9,6],[28,9,6,6],[8,31,7,6]])e("house",i*t,r*t,s,o,300);for(let[i,r,s,o]of[[-6,6,6,.6],[7,10,6,.6],[-6,18,7,.6],[17,8,4,.6],[5,23,6,.6],[-18,13,5,.6],[17,24,.6,7]])e("wall",i*t,r*t,s,o,105);for(let[i,r]of[[-18,10],[12,9],[20,14],[-10,15],[-15,17],[27,20],[26,22],[-29,9],[7,19],[-27,17],[-26,18],[-28,17],[30,14],[-32,10]])e("tree",i*t,r*t,1,1,65)}return n}const yi=(n,e,t=0)=>Math.abs(n.x-e.x)<e.w/2+t&&Math.abs(n.z-e.z)<e.d/2+t;function Tt(n,e,t){const i=n.port,r=e.port,s=e.x-n.x,o=e.z-n.z;for(const f of t){if(f.hp<=0||f.kind==="wall"||f.kind==="fence"||i&&t[i.index]===f&&(e.z-n.z)*i.sign>0&&Math.abs(e.x-n.x)<3*Math.abs(e.z-n.z)||r&&t[r.index]===f&&(n.z-e.z)*r.sign>0&&Math.abs(n.x-e.x)<3*Math.abs(n.z-e.z))continue;const h=f.x-n.x,u=f.z-n.z,d=f.w/2,m=f.d/2;if(!s&&Math.abs(h)>=d||!o&&Math.abs(u)>=m)continue;const _=s?(h-Math.sign(s)*d)/s:0,g=s?(h+Math.sign(s)*d)/s:1,p=o?(u-Math.sign(o)*m)/o:0,x=o?(u+Math.sign(o)*m)/o:1;if(Math.max(0,_,p)<Math.min(1,g,x))return!1}if(Math.min(n.x,e.x)>-7||Math.max(n.z,e.z)<3)return!0;const a=Math.ceil(B(n,e)*2),c=Fe(n.x,n.z)+1.5,l=Fe(e.x,e.z)+1.5;for(let f=1;f<a;f++){const h=f/a;if(Fe(n.x+h*s,n.z+h*o)>c+(l-c)*h)return!1}return!0}const pu=new WeakMap,Nd=[];function yc(n,e,t){if(t>2||e.length<12)return e;let i=pu.get(e);if(!i||i.length!==e.length){const r=new Map;for(const s of e)for(let o=Math.floor((s.x-s.w/2-2)/6);o<=Math.floor((s.x+s.w/2+2)/6);o++)for(let a=Math.floor((s.z-s.d/2-2)/6);a<=Math.floor((s.z+s.d/2+2)/6);a++){const c=o+a*256;r.has(c)||r.set(c,[]),r.get(c).push(s)}i={cells:r,length:e.length},pu.set(e,i)}return i.cells.get(Math.floor(n.x/6)+Math.floor(n.z/6)*256)??Nd}function $t(n,e,t=.32){return Math.max(Math.abs(n.x),Math.abs(n.z))<=35&&!jh(n.x,n.z,t)&&!yc(n,e,t).some(i=>i.hp>0&&yi(n,i,t))}function Jh(n,e){return e.some(t=>B(t,n)<(t.clearance??.95))}function Os(n,e,t=[],i=.32){const r=Math.round(n.x),s=Math.round(n.z);for(let o=0;o<=10;o++){let a;for(let c=-o;c<=o;c++)for(let l=-o;l<=o;l++){if(Math.max(Math.abs(c),Math.abs(l))!==o)continue;const f=J(r+c,s+l);$t(f,e,i)&&!Jh(f,t)&&(!a||B(f,n)<B(a,n))&&(a=f)}if(a)return a}return n}function Bs(n,e,t,i=.32){const r=h=>h.z*100+h.x,s=Os(n,t,[],i);e=Os(e,t,[],i);const o=[{p:s,g:0,f:0}],a=new Map,c=new Map([[r(s),0]]);let l=s;for(;o.length;){let h=0;for(let m=1;m<o.length;m++)o[m].f<o[h].f&&(h=m);const{p:u,g:d}=o.splice(h,1)[0];if(!(d>c.get(r(u)))){if(B(u,e)<B(l,e)&&(l=u),B(l,e)<.72||i<1&&d>B(n,e)+22&&B(l,e)<6)break;for(let m=-1;m<=1;m++)for(let _=-1;_<=1;_++){const g=J(u.x+m,u.z+_),p=d+Math.hypot(m,_);(c.get(r(g))??1/0)<=p||!$t(g,t,i)||m*_&&(!$t(J(u.x,g.z),t,i)||!$t(J(g.x,u.z),t,i))||(a.set(r(g),u),c.set(r(g),p),o.push({p:g,g:p,f:p+B(g,e)}))}}}let f=[];for(;a.has(r(l));)f.unshift(l),l=a.get(r(l));return B(n,s)>.42&&f.unshift(s),f}const Ps=9,Qh=79,ko={min:.74,width:.55},Sc=[{range:17,delay:1.6,damage:29,mag:8},{range:17.6,delay:1.88,damage:35,mag:5}],Ss=[{name:"M4",speed:5.5,turn:1.02,slew:1.22,delay:4.2,armor:[74,42,34],penetration:82,damage:39,range:19.8},{name:"Pz IV",speed:4.9,turn:.92,slew:.96,delay:5.1,armor:[80,35,30],penetration:93,damage:45,range:20.2}],ef=n=>n===0?"destroyer":"heavy",Fd={armor:Ss,carrier:[{name:"M3",speed:7.6,turn:1.28,slew:1.9,delay:.48,armor:[15,9,7],penetration:0,damage:18,range:15},{name:"Sd 251",speed:7.2,turn:1.32,slew:2.1,delay:.38,armor:[18,12,8],penetration:0,damage:15,range:14.5}],scout:[{name:"M8",speed:8.6,turn:1.75,slew:1.85,delay:2.7,armor:[21,13,9],penetration:43,damage:19,range:16},{name:"Sd 222",speed:8.2,turn:1.84,slew:2.05,delay:1.95,armor:[26,12,8],penetration:34,damage:14,range:15}],light:[{name:"M5A1",speed:6.8,turn:1.4,slew:1.55,delay:3.1,armor:[49,29,25],penetration:56,damage:27,range:18},{name:"Luchs",speed:7.1,turn:1.46,slew:1.75,delay:2.1,armor:[35,22,18],penetration:39,damage:18,range:17}]};function jt(n,e="armor"){return e==="heavy"?{name:"Tiger I",speed:3.85,turn:.68,slew:.65,delay:5.9,armor:[108,76,68],penetration:118,damage:58,range:22}:e==="destroyer"?{name:"M10",speed:5.9,turn:1.04,slew:.46,delay:4.7,armor:[51,25,19],penetration:102,damage:51,range:25.5}:Fd[e][n]}const tf=n=>n==="scout"?40:30,Ut=n=>n==="heavy"?1.83:n==="destroyer"?1.59:n==="scout"?1.26:n==="light"?1.38:n==="carrier"?1.45:1.64,Es={heavy:11,destroyer:8,carrier:5,armor:8,light:6,scout:4,infantry:5,mg:4},nf={heavy:{splash:4.1,damage:86,blast:138},destroyer:{splash:2.55,damage:54,blast:74},carrier:{splash:0,damage:0,blast:0},armor:{splash:3.7,damage:76,blast:108},light:{splash:2.8,damage:57,blast:54},scout:{splash:2.1,damage:43,blast:28},barrage:{splash:4.7,damage:91,blast:145}},$n={delay:4,interval:.8,rounds:4,spread:3.6,cooldown:48,armorDamage:46,armorRadius:3,trackRadius:1.6},Hr=$n.spread+nf.barrage.splash,zd={scout:0,carrier:1,light:1,armor:2,heavy:2,destroyer:2},Od=1.2;function rf(n="armor",e){const t=zd[n];return e.kind==="fence"&&t>=1||e.kind==="tree"&&t>=2&&Math.max(e.w,e.d)<=Od}const mu=new WeakMap;function Ec(n,e="armor"){let t=mu.get(n);(!t||t.length!==n.length)&&(t={length:n.length,types:new Map},mu.set(n,t));let i=t.types.get(e);return i||(i=n.filter(r=>!rf(e,r)),t.types.set(e,i)),i}function qr(n,e,t,i,r){return Bs(n,e,Ec(t,i),r)}function ki(n){const e=n.vehicle;e&&(e.trafficDelay=0,e.recovery=void 0),e?.traffic&&(e.reverse=e.traffic.reverse,e.traffic=void 0)}function gu(n,e,t){return[...e,...t.filter(i=>i!==n&&i.team===n.team&&i.vehicle).map(i=>{const r=i.men[0],s=Ut(i.vehicle.kind);return{x:r.x,z:r.z,w:s*2,d:s*2,kind:"hull",hp:1}})]}function _u(n,e,t){ki(n),n.vehicle.recovery={...n.goal},n.men[0].route=t??qr(n.men[0],n.goal,e,n.vehicle.kind,Ut(n.vehicle.kind))}function Bd(n,e,t,i,r){const s=n.vehicle,o=n.men[0],a=Ut(s.kind),c=o.z>=0?1:-1,l=Math.ceil(a+Ut(e.vehicle.kind)+.7),f=r.filter(p=>p!==n&&p!==e&&p.team===n.team&&p.vehicle),h=[...t,...f.map(p=>({x:p.men[0].x,z:p.men[0].z,w:2*Ut(p.vehicle.kind),d:2*Ut(p.vehicle.kind),kind:"hull",hp:1}))],u=p=>f.some(x=>{const M=a+Ut(x.vehicle.kind)+.3;return B(p,x.men[0])<M||x.vehicle.traffic&&B(p,x.vehicle.traffic.bay)<M});let d,m=[],_=1/0;for(const p of[-1,1])for(const x of[5,7,9,11]){const M=J(i+p*l,c*x);if(u(M)||!$t(M,Ec(t,s.kind),a))continue;const v=qr(o,M,h,s.kind,a);if(B(v.at(-1)??o,M)>.5||v.some(A=>A.z*c<0))continue;const w=v.length+B(o,M);w<_&&(_=w,d=M,m=v)}if(!d)return!1;s.traffic={other:e.id,lane:i,goal:{...n.goal},bay:d,sign:c,reverse:s.reverse,phase:"back",elapsed:0},o.route=m;const g=m[0]??d;return s.reverse=(g.x-o.x)*Math.sin(o.angle)+(g.z-o.z)*Math.cos(o.angle)<0,!0}function kd(n,e,t,i){const r=n.vehicle,s=n.men[0],o=Ut(r.kind);r.trafficDelay=Math.max(0,(r.trafficDelay??0)-i),r.recovery&&!r.traffic&&(B(r.recovery,n.goal)>.1||B(s,n.goal)<.75?r.recovery=void 0:!s.route.length&&!r.repair&&r.trafficDelay<=0&&(s.route=qr(s,n.goal,gu(n,t,e),r.kind,o),r.trafficDelay=1));const a=r.traffic;if(a){const d=e.find(m=>m.id===a.other&&m.vehicle);if(a.elapsed+=i,a.retry=(a.retry??0)-i,B(n.goal,a.goal)>.1||!d||d.men[0].hp<=0||r.repair||a.elapsed>28)return _u(n,t),r.trafficDelay=2,!1;if(a.phase==="back"&&B(s,a.bay)<.4&&(a.phase="wait",s.route=[]),a.phase==="wait"){const m=d.men[0].z*a.sign>=a.bay.z*a.sign+Ut(d.vehicle.kind)-.1;if(a.retry<=0&&(m||!d.men[0].route.length)&&B(s,d.men[0])>o+Ut(d.vehicle.kind)+.3){a.retry=.35;const _=qr(s,n.goal,gu(n,t,e),r.kind,o),g=_.find(p=>Math.abs(p.z)<3);if(g&&Math.abs(g.x-a.lane)<3&&B(_.at(-1)??s,n.goal)<.75)return _u(n,t,_),!1}return!0}return!1}if(e.find(d=>d.men[0].hp>0&&d.vehicle?.traffic?.other===n.id&&d.vehicle.traffic.phase==="back"))return!0;if(!s.route.length||r.repair||r.trafficDelay>0||Math.abs(s.z)>7)return!1;const l=[-23,0,23].find(d=>Math.abs(s.x-d)<2);if(l==null)return!1;const f=e.find(d=>d!==n&&d.team===n.team&&d.vehicle&&!d.vehicle.traffic&&(d.vehicle.trafficDelay??0)<=0&&!d.vehicle.repair&&d.men[0].hp>0&&d.men[0].route.length&&Math.abs(d.men[0].x-l)<2&&d.men[0].z*s.z<0&&s.z*n.goal.z<0&&d.men[0].z*d.goal.z<0&&(n.goal.z-s.z)*(d.goal.z-d.men[0].z)<0&&B(s,d.men[0])<o+Ut(d.vehicle.kind)+3);if(!f)return!1;const h=n.id>f.id?n:f,u=h===n?f:n;return Bd(h,u,t,l,e)?n===u:(h.vehicle.trafficDelay=1,!1)}function Hd(n,e,t,i){const r=n.route.length>0&&!n.covering;n.fatigue=Math.min(1,Math.max(0,n.fatigue+i*(n.walk>2?e.bounding?.06:.037:r?-.009:-.077)));const s=e.mg&&e.men[e.gunner]===n&&e.strength>=2&&e.setup>0&&!e.bounding&&e.boarding==null;let o=0;if(e.inside)o=1;else if(r)o=e.stress>.27||e.stance!==0?.55:0;else if((s||e.stance||e.stress>.16||n.alert>0)&&(o=yc(n,t,1.25).some(l=>l.hp>0&&(l.kind==="wall"||l.kind==="fence")&&yi(n,l,1.25))?1:e.stance||(s||e.stress>.57?2:1),o===2)){const l=Math.sin(n.angle),f=Math.cos(n.angle);e.men.some(h=>h!==n&&h.hp>0&&Math.abs((h.x-n.x)*f-(h.z-n.z)*l)<.48&&Math.abs((h.x-n.x)*l+(h.z-n.z)*f)<1.85)&&(o=1);for(const h of[-1,-.5,.5])if(!$t(J(n.x+h*l,n.z+h*f),t,.22)){o=1;break}}n.alert=Math.max(0,n.alert-i);const a=i*(r?4:2.55+.28*Math.sin(n.phase));n.pose+=Math.max(-a,Math.min(a,o-n.pose))}function sf(n){return(n.walk?.8:1)*(1-.085*Math.min(n.pose,1)-.165*Math.max(0,n.pose-1))}function Gd(n){return 1.43-.37*Math.min(1,n)-.64*Math.max(0,n-1)}function Ao(n){return Gd(n.pose)+(n.port?n.port.floor-Fe(n.x,n.z):0)}function vu(n){return n.port?{...J(n.x,n.z),port:n.port}:J(n.x,n.z)}const bc={range:23,damage:15,mag:24,delay:1.75},or=1.6,dl=3.7;function ns(n){const e=n.men[n.gunner];return e?.hp>0?e:n.men.find(t=>t.hp>0)}function Tc(n){return n.setup>=or&&n.beltTime<=0&&n.men[n.gunner]?.hp>0}function Wn(n){if(n.retrieval){const e=n.men[n.gunner];e&&(e.route=[]),n.retrieval=void 0}n.setup=0,n.burst=0}function Vd(n,e){if(!n.mg||(n.beltTime=Math.max(0,n.beltTime-e),n.retrieval&&!n.retrieval.lifting))return;const t=n.men.filter(s=>s.hp>0),i=ns(n),r=i?n.men.indexOf(i):-1;if(r!==n.gunner&&(Wn(n),n.gunner=r),!i||t.length<2||n.carrier!=null||n.boarding!=null||n.bounding||t.some(s=>s.route.length||s.walk>.2)){Wn(n);return}if(n.setup<or){const s=i,o=n.axis-s.angle;s.angle+=Math.atan2(Math.sin(o),Math.cos(o))*Math.min(1,e/Math.max(e,or-n.setup))}return n.setup=Math.min(or,n.setup+e),n.setup>=or&&(n.retrieval=void 0),Tc(n)?i:void 0}const of=Math.PI/4;function af(n,e,t){const i=B(e,t);return i>0&&(t.x-e.x)*Math.sin(n)+(t.z-e.z)*Math.cos(n)>=i*Math.cos(of)-1e-9}function pl(n,e){const t=n.men.filter(a=>a.hp>0),i=ns(n);if(!i||!n.mg||t.length<2||n.carrier!=null||n.boarding!=null||!n.inside&&n.house!=null||B(i,e)<.25)return!1;const r=e.x-i.x,s=e.z-i.z;if(i.port&&(s*i.port.sign<=0||Math.abs(r)>=3*Math.abs(s)))return!1;const o=Math.atan2(r,s);return(n.retrieval||Math.cos(o-n.axis)<.999999)&&Wn(n),n.axis=o,!0}function Wd(n,e,t){const i=[];for(let r=-32;r<=32;r++){const s=e+r*of/32,o=Math.sin(s),a=Math.cos(s),c=f=>J(n.x+f*o,n.z+f*a);let l=bc.range;if(!Tt(n,c(l),t)){let f=0;for(let h=0;h<9;h++){const u=(f+l)/2;Tt(n,c(u),t)?f=u:l=u}l=f}i.push(c(l))}return i}const Gr=.62,wc=1.06;function Xd(n,e,t){if(!n.mg||n.retrieval||n.setup<=0||n.house!=null||n.boarding!=null||n.carrier!=null||n.bounding)return;const i=n.men[n.gunner];if(!i||i.hp>0||i.port)return;const r=n.men.filter(s=>s.hp>0);if(!(r.length<2||r.some(s=>s.route.length||s.walk>.2)))for(const s of r.sort((o,a)=>B(i,o)-B(i,a))){const o=B(i,s);if(o>3.5)break;const a=Math.max(1,Math.ceil(o/.15));let c=!0;for(let l=0;l<=a;l++){const f=J(s.x+(i.x-s.x)*l/a,s.z+(i.z-s.z)*l/a);if(!$t(f,e,.25)||t.some(h=>h.vehicle&&B(h.men[0],f)<1.85)){c=!1;break}}if(c){Wn(n),n.gunner=n.men.indexOf(s),n.retrieval={x:i.x,z:i.z,angle:i.angle,left:3,lifting:!1},s.route=[J(i.x,i.z)];return}}}function qd(n,e){const t=n.retrieval;if(!t)return;const i=n.men[n.gunner];if(t.lifting||(t.left-=e),!i||i.hp<=0||n.men.filter(r=>r.hp>0).length<2||n.house!=null||n.boarding!=null||t.left<=0){i&&(i.route=[]),Wn(n);return}if(B(i,t)>.16){(!i.route.length||t.lifting)&&Wn(n);return}i.route=[],i.walk=0,t.lifting||(i.angle=t.angle),t.lifting=!0}function Ho(n){return n.xp>=12?2:n.xp>=5?1:0}function Yd(n,e,t=!1){const i=n.men.filter(c=>c.hp>0).length,r=Math.max(0,n.strength-i);n.strength=i;const s=Ho(n),o=n.stress<.18&&!n.men.some(c=>c.hp>0&&c.alert>0),a=t?.085:o?n.inside?.05:.03:n.stress>.62?-.062:0;n.morale=Math.min(1,Math.max(0,n.morale-r*(.175-.025*s)+e*a)),n.stress=Math.max(0,n.stress-e*(t?.42:.095)*(1+.12*s)*(.72+.28*n.morale))}function $d(n){return(1+.045*Ho(n))*(.7+.3*n.morale)}function Vn(n){n.byRush=!1,n.bounding=!1,n.leg=0;for(const e of n.men)e.covering=!1}function jd(n,e){const t=n.men.filter(r=>r.hp>0),i=t.filter(r=>r.route.length);if(!n.bounding||n.house!=null||n.boarding!=null||t.length<2||!i.length){Vn(n);return}n.leg||(n.wave=0,t.forEach((r,s)=>r.fireteam=s%2)),(n.leg>=1.65||!i.some(r=>r.fireteam===n.wave))&&(n.wave=1-n.wave,n.leg=0),n.leg+=e;for(const r of t)r.covering=r.fireteam!==n.wave&&r.route.length>0,r.covering&&(r.walk=0,r.alert=Math.max(r.alert,.35),r.kick<=0&&r.cool<=0&&B(r,n.goal)>.1&&(r.angle=Math.atan2(n.goal.x-r.x,n.goal.z-r.z)))}function ar(n,e,t,i,r=!1){return{team:n,carrier:void 0,boarding:void 0,deadline:0,vehicle:void 0,id:i,goal:J(e,t),target:-1,stress:0,stance:0,house:void 0,inside:!1,entry:1,xp:0,morale:1,mg:r,axis:n?0:Math.PI,gunner:0,retrieval:void 0,setup:0,belt:24,beltTime:0,burst:0,strength:r?3:5,byRush:!1,bounding:!1,wave:0,leg:0,patrol:0,holdUntil:0,regroupUntil:0,fordAvoid:void 0,fordTask:void 0,nextHold:0,men:Array.from({length:r?3:5},(s,o)=>({x:e+(n?-1:1)*(o%3-1)*1.35,z:t+(n?-1:1)*(o>=3?1.32:0),hp:100,arrivedAt:-1,covering:!1,fireteam:o%2,port:void 0,alert:0,pose:0,fatigue:0,angle:n?0:Math.PI,phase:o*1.7,walk:0,route:[],detour:void 0,cool:o*.17,ammo:n?5:8,hit:0,reload:0,kick:0}))}}const te=n=>n.carrier!=null?[]:n.men.filter(e=>e.hp>0);function pe(n){let e=te(n);return e.length?e.reduce((t,i)=>J(t.x+i.x/e.length,t.z+i.z/e.length),J(0,0)):n.goal}function Yt(n,e,t,i=!1,r=[]){if(n.carrier==null){if(n.mg){Wn(n);const s=pe(n);B(s,e)>.25&&(n.axis=Math.atan2(e.x-s.x,e.z-s.z))}if($r(n,t,e),Vn(n),n.bounding=i&&!n.vehicle&&te(n).length>1,n.boarding=void 0,n.goal=e,n.target=-1,n.vehicle){ki(n),n.vehicle.aim=void 0,n.vehicle.facing=void 0,n.vehicle.reverse=n.vehicle.repair=!1,n.men[0].route=qr(n.men[0],e,t,n.vehicle.kind,Ut(n.vehicle.kind));return}for(const{m:s,dest:o}of lf(n,e,t,r))s.route=Bs(s,o,t)}}function lf(n,e,t,i=[]){const r=t.find(o=>o.hp>0&&o.kind=="wall"&&B(e,o)<3.8),s=pe(n);return te(n).map((o,a)=>{let c=J(e.x+(n.team?-1:1)*(a%3-1)*1.3,e.z+(n.team?-1:1)*Math.floor(a/3)*(n.stance===2?2.45:1.45));if(r){const l=a-(n.mg?1:2),f=r.w>r.d,h=(f?s.z-r.z:s.x-r.x)>0?1:-1;c=f?J(r.x+l,r.z+h):J(r.x+h,r.z+l);for(let u=0;u<6&&Jh(c,i);u++)c=f?J(c.x,c.z+h):J(c.x+h,c.z)}return c=Os(c,t,i),i.push(c),{m:o,dest:c}})}function Kd(n,e,t){const i=[];for(const o of n)o.vehicle&&te(o).length&&i.push(...hp(o,e,n,t));for(const o of n)o.bounding&&jd(o,t);const r=n.filter(o=>o.vehicle).map(o=>o.men[0]);let s=n.filter(o=>!o.vehicle).flatMap(te);for(let o of n)for(let a of te(o)){if(o.vehicle||(Hd(a,o,e,t),o.inside||a.covering))continue;if(a.route.length&&a.pose>1){a.walk=0;continue}for(const g of r)if(B(a,g)<1.72){let x=Math.atan2(a.x-g.x,a.z-g.z),M=J(a.x+Math.sin(x)*.24,a.z+Math.cos(x)*.24);$t(M,e,.22)&&Object.assign(a,M)}for(;a.route.length&&B(a,a.route[0])<(a.route.length>1?.34:.13);)a.route.shift();const c=a.route[0];if(c&&a.detour!==c&&r.some(g=>g.walk<.1&&B(g,c)<1.76)){const g=r.filter(x=>x.walk<.1).map(x=>({x:x.x,z:x.z,kind:"hull",hp:1,w:2.96,d:2.96})),p=Bs(a,a.route.at(-1),[...e,...g]);p.length&&(a.route=p),a.detour=a.route[0]}const l=a.route[0];if(a.walk=0,!l)continue;const f=B(a,l);let h=(l.x-a.x)/f,u=(l.z-a.z)/f;for(let g of s)if(g!==a){let p=B(a,g);p<.82&&p>.001&&(h+=(a.x-g.x)*(.82-p)*1.7/p,u+=(a.z-g.z)*(.82-p)*1.7/p)}const d=(h*(l.x-a.x)+u*(l.z-a.z))/f;d<.48&&(h+=(.48-d)*(l.x-a.x)/f+(l.z-a.z)*.35/f,u+=(.48-d)*(l.z-a.z)/f-(l.x-a.x)*.35/f);let m=(2.85+.14*Math.cos(a.phase))*(1-.72*o.stress)*(1-.21*a.fatigue)*(o.bounding?1.19:o.stance?.78:1),_=J(a.x+h*m*t,a.z+u*m*t);if((!$t(_,e,.24)||B(_,l)>=f)&&(_=J(a.x+(l.x-a.x)/f*Math.min(m*t,f),a.z+(l.z-a.z)/f*Math.min(m*t,f))),!$t(_,e,.21)){a.route=Bs(a,a.route.at(-1)??o.goal,e);continue}a.walk=B(a,_)/t,a.phase+=a.walk*t*4.1,a.angle=Math.atan2(h,u),Object.assign(a,_)}return i}let Yr=!1;try{Yr=localStorage.getItem("language")==="en"}catch{}function C(n,e){return Yr?e:n}function cf(n){Yr=n,document.documentElement.lang=n?"en":"ru",document.title=C("Рубеж 1944 · Переправа","Rubezh 1944 · Crossing");try{localStorage.setItem("language",n?"en":"ru")}catch{}}typeof document<"u"&&cf(Yr);function uf(n,e){const t=pe(e);return n.blocks.filter(i=>i.kind==="house"&&i.hp>0&&B(t,i)<17).sort((i,r)=>B(t,i)-B(t,r))[0]}function lr(n,e){return J(n.x+e*(n.w/2+1),n.z)}function Ac(n,e,t){const i=n.blocks.indexOf(t);if(i<0||t.kind!=="house"||t.hp<=0||e.vehicle||e.carrier!=null||e.house!=null||!te(e).length)return C("Вход недоступен","Cannot enter");if(n.squads.some(c=>c.house===i&&te(c).length&&c.team===e.team))return C("Дом занят","Occupied");const r=pe(e),s=[1,-1].filter(c=>$t(lr(t,c),n.blocks)).sort((c,l)=>B(r,lr(t,c))-B(r,lr(t,l)))[0];if(!s)return C("Вход закрыт","Door blocked");const o=lr(t,s),a=te(e).map(c=>Bs(c,o,n.blocks));return a.some((c,l)=>B(c.at(-1)??te(e)[l],o)>1.3)?C("Нет пути","No route"):(Vn(e),e.mg&&Wn(e),e.boarding=void 0,e.house=i,e.entry=s,e.goal=o,e.target=-1,e.deadline=n.time+30,te(e).forEach((c,l)=>c.route=a[l]),"")}function $r(n,e,t){if(n.house==null)return;n.mg&&Wn(n);const i=e[n.house],r=n.inside;n.house=void 0,n.inside=!1;const s=[];if(i&&t&&r){const o=t.x>i.x?1:-1;$t(lr(i,o),e)&&(n.entry=o)}for(const o of te(n))if(o.route=[],o.port=void 0,!(!r||!i))if(i.hp<=0)o.hp=Math.max(0,o.hp-36),o.hit=.4,n.stress=1,o.cool=Math.max(2,o.cool);else{const a=Os(lr(i,n.entry),e,s);s.push(a),Object.assign(o,a),o.cool=Math.max(1,o.cool)}n.goal=pe(n)}function xu(n){for(const e of n.squads){if(e.house==null)continue;const t=n.blocks[e.house],i=te(e);if(!t||t.hp<=0||!i.length){$r(e,n.blocks);continue}if(e.inside)continue;const r=i.every(s=>B(s,e.goal)<1.9);if(n.time>=e.deadline||r&&n.squads.some(s=>s.inside&&s.house===e.house&&te(s).length)){$r(e,n.blocks);continue}!r||e.stress>.75||(e.inside=!0,i.forEach((s,o)=>{const a=(o<3?1:-1)*(e.team?1:-1);s.port={index:e.house,sign:a,floor:Kh(t)},s.x=t.x+[0,-1,1,-1,1][o]*.32*t.w,s.z=t.z+a*(t.d/2-.18),s.walk=0,s.route=[],s.angle=a>0?0:Math.PI,e.mg&&o===0&&(e.axis=s.angle),s.pose=1,s.cool=Math.max(s.cool,1.1)}),e.goal=pe(e))}}function Zd(n,e,t,i){if(n.level!==2||e.vehicle||e.boarding!=null)return!1;if(e.house!=null)return n.blocks[e.house].hp>130&&n.time<e.holdUntil&&(!e.inside||t.some(o=>te(e).some(a=>te(o).some(c=>B(a,c)<17&&Tt(a,c,n.blocks)))))?!0:($r(e,n.blocks),e.nextHold=n.time+5,!1);if(!t.length||n.time<e.nextHold||e.stress>.6||te(e).length<3)return!1;const r=pe(e);if(B(i,r)<4.4)return!1;for(const[s,o]of n.blocks.entries()){if(o.kind!=="house"||o.hp<=130||B(o,i)>13||B(r,o)>8||![1,-1].some(l=>B(r,lr(o,l))<4.2))continue;const a=e.team?1:-1,c={x:o.x,z:o.z+a*(o.d/2-.18),port:{index:s,sign:a}};if(t.some(l=>!l.vehicle&&te(l).some(f=>B(c,f)<15&&Tt(c,f,n.blocks)))&&!Ac(n,e,o))return e.holdUntil=n.time+9,e.nextHold=n.time+16,!0}return!1}function hf(n,e,t){const i=Math.ceil(B(n,e)/.24);for(let r=1;r<i;r++){const s=r/i;if(!$t(J(n.x+(e.x-n.x)*s,n.z+(e.z-n.z)*s),t,.18))return!1}return!0}function ff(n,e,t){const i=e.vehicle;if(i?.kind!=="carrier"||e.team!==t.team||!te(e).length||t.house!=null||t.vehicle||!te(t).length||i.passenger!=null||i.repair)return C("Посадка недоступна","Cannot board");if(n.squads.some(s=>s!==t&&s.boarding===e.id))return C("Уже идёт посадка","Already boarding");if(t.stress>.75)return C("Отряд подавлен","Squad pinned");const r=e.men[0];return r.route=[],e.goal=J(r.x,r.z),i.reverse=!1,Yt(t,J(r.x,r.z),n.blocks),t.boarding=e.id,t.deadline=n.time+24,""}function Rc(n,e){const t=e.vehicle;if(t?.passenger==null)return C("Нет пассажиров","No passengers");const i=e.men[0],r=i.hp<=0,s=n.squads[t.passenger];if(!r&&(Math.abs(t.speed)>.1||i.route.length))return C("Сначала остановитесь","Stop first");const o=s.men.filter(l=>l.hp>0),a=[],c=n.squads.filter(l=>l!==e&&l!==s);for(let l=2.7;l<=6.5&&a.length<o.length;l+=.9)for(let f=0;f<20&&a.length<o.length;f++){const h=i.angle+Math.PI+(f%2?1:-1)*Math.ceil(f/2)*Math.PI/10,u=J(i.x+l*Math.sin(h),i.z+l*Math.cos(h));!$t(u,n.blocks,.32)||!hf(i,u,n.blocks)||a.some(d=>B(d,u)<.96)||c.some(d=>d.vehicle?B(d.men[0],u)<Ut(d.vehicle.kind)+.45:te(d).some(m=>B(m,u)<.88))||a.push(u)}return!r&&a.length<o.length?C("Нет места для высадки","No room to unload"):(delete t.passenger,delete t.riders,s.carrier=void 0,s.stress=r?1:Math.max(s.stress,.15),o.forEach((l,f)=>{r&&(l.hp=a[f]?Math.max(0,l.hp-45):0),a[f]&&Object.assign(l,a[f]),l.route=[],l.walk=0,l.cool=Math.max(l.cool,r?3:1)}),s.goal=pe(s),"")}function Mu(n){for(const e of n.squads){if(e.boarding!=null){const r=n.squads[e.boarding],s=r?.vehicle;if(!s||!te(r).length||!te(e).length||s.passenger!=null||s.repair||n.time>=e.deadline||r.men[0].route.length){e.boarding=void 0;for(const a of te(e))a.route=[];continue}const o=r.men[0];if(Math.abs(s.speed)>.1||e.stress>.75||!te(e).every(a=>B(a,o)<4.3&&hf(a,o,n.blocks)))continue;s.riders=te(e).length,s.passenger=e.id,e.carrier=r.id,e.boarding=void 0,e.target=-1}if(e.carrier==null)continue;const t=n.squads[e.carrier],i=t.men[0];for(const r of e.men)r.hp>0&&(r.x=i.x,r.z=i.z,r.route.length=0,r.walk=0);i.hp<=0&&Rc(n,t)}}function Jd(n,e){const t=n.contacts(e),i=e?-1:1,r=n.side(e),s=r.find(o=>o.vehicle);for(const[o,a]of r.entries()){const c=pe(a),l=u=>B(pe(u),c)-(u.vehicle&&a.vehicle?18:0)+(u.vehicle&&!a.vehicle?6:0),f=t.slice().sort((u,d)=>l(u)-l(d))[0],h=[J(0,i*2),J(0,-i*19),J(20,-i*23),J(23,0),J(20,i*24),J(0,i*28),J(-24,i*23),J(-23,0),J(-23,-i*22),J(-3,-i*30)];if(n.level>0&&Ss[e].penetration<Ss[1-e].penetration&&n.time<40&&a.vehicle&&c.z*i>-8&&(!f||B(c,pe(f))>Ss[e].range)){const u=J(23*i,i*(Math.abs(c.x)<19?6:-10));(B(a.goal,u)>1||!te(a)[0].route.length)&&Yt(a,u,n.blocks);continue}if(f){a.target=f.id;const u=pe(f),d=a.vehicle?Ss[e].range:f.vehicle?9:Sc[e].range,m=B(c,u),g=(!a.vehicle&&f.vehicle?te(a).slice(0,1):te(a)).some(p=>te(f).some(x=>B(p,x)<d&&Tt(p,x,n.blocks)));if(!a.vehicle&&n.level>0&&o===1&&m>16&&Math.abs(c.x)>12&&Math.sign(c.z)===i){const p=J(23*Math.sign(c.x),-i*12);B(a.goal,p)>2&&Yt(a,p,n.blocks);continue}if(n.level>0&&!a.vehicle&&o===0&&s&&n.time<23&&m>19&&(B(c,pe(s))>6||t.some(p=>p.vehicle&&p.men[0].hp>45))){for(const p of te(a))p.route=[];a.goal=c;continue}if(g&&m<d+1){for(const p of te(a))p.route=[];a.goal=c}else{const p=a.vehicle&&n.level>0&&n.time<80?J(u.x+(c.x-u.x)*.46,u.z+(c.z-u.z)*.46):u;(B(p,a.goal)>3||!te(a).some(x=>x.route.length))&&Yt(a,p,n.blocks),a.target=f.id}}else te(a).some(u=>u.route.length)||(a.patrol===0&&(a.patrol=o===1?e?3:7:0),Yt(a,h[a.patrol%h.length],n.blocks),a.patrol++)}}const Qd=()=>[C("Южный склад","South depot"),C("Северный склад","North depot"),C("Брод W","West ford"),C("Мост","Bridge"),C("Брод E","East ford")],gi=[J(0,30),J(0,-30)],df=4.4,pf=30,cr={heavy:{men:205,ammo:0,fuel:84,time:22},destroyer:{men:145,ammo:0,fuel:52,time:15},mg:{men:105,ammo:0,fuel:0,time:11},infantry:{men:115,ammo:0,fuel:0,time:10},carrier:{men:95,ammo:0,fuel:24,time:9},scout:{men:85,ammo:0,fuel:20,time:8},light:{men:120,ammo:0,fuel:35,time:13},barrage:{men:0,ammo:45,fuel:0,time:0},armor:{men:150,ammo:0,fuel:65,time:17},replace:{men:19,ammo:0,fuel:0,time:0},repair:{men:0,ammo:0,fuel:12,time:0},drill:{men:55,ammo:45,fuel:0,time:0},rally:{men:0,ammo:30,fuel:0,time:0}};function cs(n,e,t=-1){return{x:n,z:e,owner:t,progress:t===-1?0:t===0?1:-1,contested:!1}}function yu(){return{men:160,ammo:45,fuel:38,opening:void 0,trained:!1,rallyUntil:0,nextRally:0,nextBarrage:0,fireSeed:0,queue:null,produced:0,replaced:0,captured:0}}function ep(){return{nodes:[cs(0,15,0),cs(0,-15,1),cs(-23,0),cs(0,0),cs(23,0)],teams:[yu(),yu()]}}function _n(n,e,t){const i=n.nodes[e];if(i.owner!==e||i.contested)return!1;const r=n.nodes[t];return r.owner!==e||r.contested?!1:t===e||t>=2||n.nodes.slice(2).some(s=>s.owner===e&&!s.contested)}function Or(n,e,t){return B(t,gi[e])<=6||n.nodes.some((i,r)=>_n(n,e,r)&&B(i,t)<=df+1)}function Go(n,e){let t=1,i=.1,r=.08,s=0;return n.nodes.forEach((o,a)=>{_n(n,e,a)&&(a<2?(t+=1.1,i+=.22,r+=.2):(s++,t+=.4,i+=a===2?1.15:.28,r+=a===4?1.05:.19))}),{men:t,ammo:i,fuel:r,flags:s}}function mf(n,e){const t=n.supply?.teams[e].queue;return n.squads.filter(i=>i.team===e&&i.men.some(r=>r.hp>0)).reduce((i,r)=>i+(r.vehicle?Es[r.vehicle.kind??"armor"]:r.mg?Es.mg:Es.infantry),0)+(t?Es[t.unit]:0)}function Cc(n,e,t,i){if(!n.supply||n.winner>=0)return C("Бой завершён","Match over");const r=n.supply.teams[e],s=cr[t];if(t==="heavy"||t==="destroyer"||t==="carrier"||t==="armor"||t==="mg"||t==="infantry"||t==="scout"||t==="light"){if((t==="heavy"||t==="destroyer")&&t!==ef(e))return C("Другая армия","Wrong faction");if(r.queue)return C("Штаб занят","HQ busy");if(mf(n,e)+Es[t]>pf)return C("Лимит армии","Army limit");if(t!=="mg"&&t!=="infantry"&&n.side(e).filter(o=>o.vehicle).length>=2)return C("Максимум две машины","Two vehicles maximum")}if(t==="replace"||t==="repair"){if(!i||i.team!==e||!te(i).length)return C("Выберите подразделение","Select a unit");if(t==="replace"&&i.house!=null)return C("Покиньте дом","Leave building");if(t==="replace"&&(i.vehicle||te(i).length===i.men.length))return C("Нужен неполный отряд","Select a depleted squad");if(t==="repair"&&(!i.vehicle||i.men[0].hp>=100||i.vehicle.repair))return C("Ремонт не требуется","No repair needed");if(!Or(n.supply,e,pe(i)))return C("Нужна база или связанный сектор","Move to base or a connected sector")}return t==="barrage"&&(r.nextBarrage??0)>n.time?C("Орудия заняты","Battery busy")+" · "+Math.ceil(r.nextBarrage-n.time)+C(" с"," s"):t==="rally"&&r.nextRally>n.time?C("Связь восстанавливается","Rally cooling down"):t==="drill"&&r.trained?C("Подготовка завершена","Training complete"):r.men<s.men?C("Не хватает резервов","Insufficient manpower"):r.ammo<s.ammo?C("Не хватает боеприпасов","Insufficient ammo"):r.fuel<s.fuel?C("Не хватает топлива","Insufficient fuel"):""}function ln(n,e,t,i,r){const s=Cc(n,e,t,i);if(s)return s;const o=n.supply.teams[e],a=cr[t];if(t==="barrage"){if(!r||!Number.isFinite(r.x+r.z)||Math.max(Math.abs(r.x),Math.abs(r.z))>35||!_i(r,n.side(e),n.blocks))return C("Нужна видимая цель","Target must be visible");o.nextBarrage=n.time+$n.cooldown,o.fireSeed||(o.fireSeed=(n.seed+(e+1)*7879)%2147483646+1);const c=()=>(o.fireSeed=o.fireSeed*16807%2147483647)/2147483647;for(let l=0;l<$n.rounds;l++){const f=c()*2*Math.PI,h=l===0?0:Math.sqrt(c())*$n.spread;n.shells.push({kind:"barrage",team:e,from:J(r.x,r.z),to:J(r.x+Math.cos(f)*h,r.z+Math.sin(f)*h),age:0,duration:$n.delay+l*$n.interval})}}if(o.men-=a.men,o.ammo-=a.ammo,o.fuel-=a.fuel,(t==="heavy"||t==="destroyer"||t==="carrier"||t==="mg"||t==="infantry"||t==="armor"||t==="light"||t==="scout")&&(o.queue={unit:t,due:n.time+a.time}),t==="drill"&&(o.trained=!0),t==="rally"){o.nextRally=n.time+35,o.rallyUntil=n.time+9;for(const c of n.side(e))c.stress=0,c.morale=Math.min(1,c.morale+.35)}if(t==="replace"&&i){const c=i.men.findIndex(f=>f.hp<=0),l=Os(pe(i),n.blocks,n.squads.flatMap(te));i.mg&&i.men[i.gunner]?.hp<=0&&(Wn(i),i.gunner=i.men.indexOf(ns(i))),i.men[c]={...ar(e,l.x,l.z,i.id).men[c],...l,arrivedAt:n.time,cool:1.5},i.strength=te(i).length,i.morale=Math.min(1,i.morale+.08),o.replaced++}return t==="repair"&&i?.vehicle&&(ki(i),i.vehicle.facing=void 0,i.vehicle.aim=void 0,i.vehicle.repair=!0,i.men[0].route=[]),""}function tp(n,e){const t=n.supply.teams[e],i=t.queue;if(!i||n.time<i.due)return;const r=e?-1:1,s=n.squads.length;for(const o of[0,-5,4,-10,12,-14,16]){const a=J(o*r,30*r),c=i.unit!=="infantry"&&i.unit!=="mg"?_l(e,s,a.x,a.z,i.unit):ar(e,a.x,a.z,s,i.unit==="mg");if(c.men.every(l=>$t(l,n.blocks,c.vehicle?Ut(c.vehicle.kind):.32))&&!n.squads.some(l=>l.men.some(f=>(f.hp>0||l.vehicle)&&c.men.some(h=>B(h,f)<(c.vehicle?Ut(c.vehicle.kind)+.06:.45)+(l.vehicle?Ut(l.vehicle.kind)+.06:.45))))){n.squads.push(c),t.queue=null,t.produced++;return}}}function np(n,e){const t=n.supply,i=[0,1].map(o=>n.side(o).flatMap(te));for(const o of t.nodes){const[a,c]=i.map(f=>f.some(h=>B(o,h)<=df));if(o.contested=a&&c,a===c)continue;const l=a?0:1;o.progress=Math.max(-1,Math.min(1,o.progress+(a?1:-1)*e/5)),o.owner!==-1&&o.owner!==l&&(a?o.progress>=0:o.progress<=0)&&(o.owner=-1),Math.abs(o.progress)===1&&o.owner!==l&&(o.owner=l,t.teams[l].captured++)}const r=[Go(t,0),Go(t,1)];for(const o of[0,1]){const a=t.teams[o],c=r[o];a.men=Math.min(480,a.men+e*c.men),a.ammo=Math.min(180,a.ammo+e*c.ammo),a.fuel=Math.min(150,a.fuel+e*c.fuel),tp(n,o);for(const f of n.side(o))f.vehicle?.repair&&!Or(t,o,pe(f))&&(f.vehicle.repair=!1);const l=r[1-o].flags-c.flags;l>0&&(n.score[o]=Math.max(0,n.score[o]-e*l))}n.zone=t.nodes[3].progress;const s=[0,1].map(o=>n.score[o]<=0||!n.side(o).length&&!t.teams[o].queue);(s[0]||s[1])&&(n.winner=s[0]&&s[1]?2:s[0]?1:0)}function ip(n,e,t,i,r){const s=n.supply,o=e.team,a=o?-1:1;if(!n.level||!_n(s,o,o)||!e.vehicle&&!e.fordTask)return;const c=_=>_.fordTask&&_.fordTask.until>n.time&&_.house==null&&_.boarding==null&&te(_).length>=3&&s.nodes[_.fordTask.index].owner!==o,l=e.vehicle,f=l?t.filter(_=>c(_)&&!r.has(_.fordTask.index)).sort((_,g)=>B(pe(e),s.nodes[_.fordTask.index])-B(pe(e),s.nodes[g.fordTask.index]))[0]:c(e)?e:void 0;if(!f)return;const h=f.fordTask.index,u=s.nodes[h],d=Vo(n,u,i),m=f.fordTask.last;if(l){if(!["armor","heavy","destroyer"].includes(l.kind??"armor")||e.men[0].hp<45||B(pe(e),u)>25)return;if(r.add(h),d){const _=pe(d);return B(_,pe(e))<jt(o,l.kind).range-.4&&Tt(_,pe(e),n.blocks)?(e.men[0].route=[],e.goal=pe(e),{index:h,target:d.id}):{index:h,point:J(u.x,a*6),target:d.id}}return{index:h,point:J(u.x,a*(m?8:1.5))}}if(d){if(B(e.goal,u)<5&&!gl(n,e,i,u)){for(const _ of te(e))_.route=[];e.goal=pe(e)}return{index:h}}return m?{index:h}:e.stress>.55?{index:h}:{index:h,point:J(u.x,a*1.1)}}function gf(n,e){if(!n.supply||!n.breakthrough||!n.level||n.time>=14)return"bridge";const t=n.supply.teams[e];if(!t.opening){const i=(Math.imul(n.seed^(e?22883:10609),e?22695477:1664525)>>>0)/4294967296;t.opening=i<.34?"bridge":i<.67?"screen":"flank"}return t.opening}function rp(n,e){const t=e.team,i=n.supply;if(!i||e.id!==t*2||e.vehicle||e.house!=null||!_n(i,t,t)||e.stress>.45)return;const r=gf(n,t),s=t?-1:1;if(r==="screen"&&n.time<8){const o=n.blocks.find(a=>a.kind==="wall"&&a.x===-6*s&&a.z===6*s&&a.hp>60);if(o)return{point:o,index:3}}if(r==="flank"){const o=t?2:4,a=i.nodes[o];if(a.owner!==t&&!a.contested)return{point:a,index:o}}}function sp(n,e){const t=n.supply,i=t.teams[e],r=n.side(e),s=e?-1:1,o=n.contacts(e).map(u=>({...u,men:u.men.filter(d=>d.arrivedAt!==n.time)})).filter(u=>u.men.length);gf(n,e);const a=r.filter(u=>u.vehicle),c=r.filter(u=>!u.vehicle);if(n.level>0&&i.ammo>=45&&(i.nextBarrage??0)<=n.time){const u=o.flatMap(te),d=r.flatMap(te),m=u.filter(_=>_.walk<.35&&!d.some(g=>B(_,g)<Hr+.2)).map(_=>({m:_,count:u.filter(g=>B(_,g)<4&&g.walk<.35).length})).sort((_,g)=>g.count-_.count)[0];m&&m.count>=4&&ln(n,e,"barrage",void 0,m.m)}if(!i.queue&&n.level>0&&a.length===1&&c.length>=2&&i.produced===0){const u=(Math.imul(n.seed^e*9973,48271)>>>0)%3,d=o.some(_=>_.vehicle)?"light":["carrier","light","scout"][u],m=!_n(t,e,e)||a[0].men[0].hp<70?cr.repair.fuel:0;i.fuel-cr[d].fuel>=m?ln(n,e,d):i.fuel-cr.scout.fuel>=m&&ln(n,e,"scout")}if(!i.queue&&n.level&&a.length===1&&c.length>=2&&c.some(u=>B(pe(u),gi[e])<11)&&i.produced>0&&ln(n,e,"carrier"),!i.queue){const u=n.level>0&&!a.length&&c.length>=2,d=u&&i.fuel>48&&_n(t,e,4)&&c.length>=3;if(!(u&&(n.breakthrough||o.some(_=>_.vehicle))&&!ln(n,e,ef(e)))&&(!u||ln(n,e,"armor")&&!d)){const _=n.level>0&&c.length>=2&&!n.squads.some(g=>g.team===e&&g.mg&&g.men.some(p=>p.hp>0))&&o.some(g=>!g.vehicle);ln(n,e,_?"mg":"infantry")}}n.level&&r.some(u=>u.stress>.6||u.morale<.35)&&ln(n,e,"rally"),n.level&&c.length>=3&&i.ammo>60&&ln(n,e,"drill");const l=new Map;for(const u of a.filter(d=>d.vehicle?.kind==="carrier")){const d=pe(u);if(u.vehicle.passenger!=null){o.some(_=>B(d,pe(_))<13)||B(d,u.goal)<4||n.time>=u.holdUntil?(u.men[0].route=[],Rc(n,u)):u.men[0].route.length||Yt(u,u.goal,n.blocks);continue}const m=c.find(_=>B(pe(_),d)<11&&B(d,gi[e])<10&&_.boarding==null&&(!n.level||te(_).length>(_.mg?1:2)));m&&!c.some(_=>_.boarding===u.id)&&!ff(n,u,m)&&(u.goal=J(t.nodes[2].owner!==e?-23:23,s*5),u.holdUntil=n.time+32)}const f=new Set;for(const u of c){const d=u.fordTask;d&&_f(n,u,o),d&&(d.until<=n.time||t.nodes[d.index].owner===e||!_n(t,e,e)||u.boarding!=null||u.house!=null||te(u).length<3)&&(d.until<=n.time&&(u.fordAvoid={index:d.index,until:n.time+10}),u.fordTask=void 0)}let h=!1;for(const u of[...c,...a]){let d=function(T){u.vehicle?.traffic&&B(u.goal,T)<1.35||(B(u.goal,T)>1.35||!te(u).some(R=>R.route.length)&&B(m,T)>4.3)&&Yt(u,T,n.blocks,n.level===2&&!u.vehicle&&u.stress>.22&&u.morale>=.4&&te(u).length>=3&&B(m,T)>7&&o.length>0&&!n.shells.some(R=>R.kind==="barrage"&&R.age>0&&B(m,R.from)<Hr))};if(u.boarding!=null||u.vehicle?.passenger!=null||c.some(T=>T.boarding===u.id))continue;u.vehicle&&(u.vehicle.facing=void 0);const m=pe(u),_=o.slice().sort((T,R)=>B(m,pe(T))-B(m,pe(R)))[0],g=n.shells.find(T=>T.kind==="barrage"&&T.age>0&&B(m,T.from)<Hr);if(n.level&&g&&!u.vehicle?.repair){const T=Math.atan2(m.x-g.from.x,m.z-g.from.z);d(J(g.from.x+9*Math.sin(T),g.from.z+9*Math.cos(T)));continue}n.level&&Or(t,e,m)&&(!u.vehicle&&te(u).length<u.men.length&&ln(n,e,"replace",u),u.vehicle&&u.men[0].hp<64&&ln(n,e,"repair",u));const p=!u.vehicle&&te(u).length<=(u.mg?1:2);if(n.level&&r.length>1&&p&&u.house==null&&Or(t,e,m)){Vn(u);for(const T of te(u))T.route=[];u.goal=m;continue}if(u.vehicle?.repair||n.level&&u.stress>.65&&Or(t,e,m)&&te(u).length<3)continue;if(n.level&&r.length>1&&(u.vehicle?u.men[0].hp<32&&i.fuel>=cr.repair.fuel:p)&&!Or(t,e,m)){d(t.nodes[e].owner===e&&!t.nodes[e].contested?t.nodes[e]:gi[e]),u.vehicle&&(u.vehicle.reverse=!0);continue}if(u.retrieval)continue;if(u.mg&&n.level&&u.boarding==null&&u.house==null&&te(u).length>=2){const T=ns(u),R=o.find(y=>!y.vehicle&&te(y).some(S=>B(T,S)<22.5&&Tt(T,S,n.blocks)));if(R){for(const S of te(u))S.route=[];Vn(u),u.goal=m,u.target=R.id;const y=te(R).filter(S=>B(T,S)<22.5&&Tt(T,S,n.blocks));y.some(S=>af(u.axis,T,S))||pl(u,y[0]);continue}}if(n.level&&u.vehicle?.kind==="heavy"){const T=o.filter(R=>R.vehicle?.kind==="destroyer"&&Tt(m,pe(R),n.blocks)).sort((R,y)=>B(m,pe(R))-B(m,pe(y)))[0];if(T){const R=pe(T),y=B(m,R),S=jt(e,"heavy").range-5;y>S+.5?Yt(u,J(R.x+(m.x-R.x)*S/y,R.z+(m.z-R.z)*S/y),n.blocks):(u.men[0].route=[],u.goal=m),u.vehicle.facing=Math.atan2(R.x-m.x,R.z-m.z),u.target=T.id;continue}}if(u.vehicle?.kind==="destroyer"){const T=o.filter(R=>R.vehicle&&Tt(m,pe(R),n.blocks)).sort((R,y)=>B(m,pe(R))-B(m,pe(y)))[0];if(T){const R=pe(T),y=B(m,R);if(y>.1&&y<jt(e,"destroyer").range+2){const S=jt(e,"destroyer").range-.8;y<S-1.1?(d(J(m.x+(m.x-R.x)*(S-y)/y,m.z+(m.z-R.z)*(S-y)/y)),u.vehicle.reverse=!0):y<=S+.6?(u.men[0].route=[],u.goal=m):Yt(u,J(R.x+(m.x-R.x)*S/y,R.z+(m.z-R.z)*S/y),n.blocks),u.target=T.id;continue}}}if(u.id===4+e&&u.vehicle&&(h||n.breakthrough&&n.level&&n.time<8&&u.vehicle.kind==="heavy"&&i.opening==="bridge"&&_n(t,e,e)&&c.some(T=>T.house==null&&T.boarding==null&&!T.mg&&T.stress<=.45&&te(T).length>=3&&B(T.goal,t.nodes[3])<7))){d(J(-s*2,s*10));continue}if(n.time<u.regroupUntil&&_n(t,e,e))continue;const x=ip(n,u,c,o,f);if(x){x.point&&d(x.point),x.target!=null&&(u.target=x.target),l.set(x.index,(l.get(x.index)??0)+1);continue}if(n.level&&!u.vehicle&&!u.mg&&u.house==null&&_n(t,e,e)&&te(u).length>=3){const T=t.nodes.find((R,y)=>(y===2||y===4)&&R.owner===e&&B(R,m)<5.5&&Vo(n,R,o));if(T){const R=t.nodes.indexOf(T);l.set(R,(l.get(R)??0)+1);const y=Vo(n,T,o),S=te(u)[0];if(B(S,pe(y))<=Ps&&Tt(S,pe(y),n.blocks)){Vn(u);for(const I of te(u))I.route=[];u.goal=m,u.target=y.id}else d(J(T.x,s*2.7));continue}}const M=rp(n,u);if(M){if(M.index!==3&&gl(n,u,o,M.point))continue;M.index===3&&(h=!0),l.set(M.index,(l.get(M.index)??0)+1),(M.index===3||B(m,M.point)<7||!Su(n,u,o,M.point))&&d(M.point);continue}let v=-1/0,w=3;t.nodes.forEach((T,R)=>{let y=0;R===e?y=_n(t,e,R)?-30:100:R===1-e?y=n.level===2&&t.nodes.slice(2).filter(S=>S.owner===e).length>=2&&T.owner!==e?35:-50:(y=T.owner===e?4:T.owner===-1?32:40,u.vehicle?.kind==="scout"&&R!==3&&(y+=10),R===3&&(y+=n.level?5:14),n.level===2&&(u.vehicle?.kind==="armor"||u.vehicle?.kind==="heavy"||u.vehicle?.kind==="destroyer")&&R===3&&T.owner===-1&&c.some(S=>B(S.goal,T)<7)&&(y+=12),R===4&&!a.length&&(y+=6),n.level===2&&R!==3&&Math.sign(T.x)===Math.sign(m.x)&&Math.abs(m.x)>3&&(y+=5),n.level===2&&R===2&&i.ammo<25&&(y+=5),n.level===2&&T.owner===e&&o.some(S=>B(pe(S),T)<10)&&(y+=21),u.vehicle&&c.some(S=>B(S.goal,T)<7)&&!a.some(S=>S!==u&&B(S.goal,T)<8)&&(y+=n.level?20:0)),T.contested&&(y+=13),u.fordAvoid?.index===R&&u.fordAvoid.until>n.time&&(y-=100),y-=B(T,m)*.51,y-=(l.get(R)??0)*(n.level?24:11),n.level===2&&(y-=o.filter(S=>B(pe(S),T)<8).length*3),B(u.goal,T)<4.5&&(y+=7),y>v&&(v=y,w=R)}),l.set(w,(l.get(w)??0)+1);const A=t.nodes[w];(w===2||w===4)&&gl(n,u,o,A)||Zd(n,u,o,A)||Su(n,u,o,A)||(u.vehicle&&w>=2&&c.some(T=>B(T.goal,A)<7)&&A.owner!==1-e?d(J(A.x,s*6)):d(J(A.x+s*(l.get(w)-1)*1.5,A.z+s*1.1)),_&&(u.target=o.find(T=>T.vehicle&&u.vehicle)?.id??_.id))}}function ks(n,e,t){const i=n.port;if(i){const s=t[i.index];if(s?.hp>0&&(e.z-n.z)*i.sign>0)return s.hp>130?.76:.48}let r=B(n,e);if(!r)return 0;for(let s=.25;s<=Math.min(2,r);s+=.25){let o=J(n.x+s*(e.x-n.x)/r,n.z+s*(e.z-n.z)/r);for(let a of yc(o,t,.08))if(yi(o,a,.08)){if(a.hp<=0)return .3;if(a.kind==="fence")return .19;if(a.kind=="wall")return a.hp<=60?.39:.62}}return 0}function _i(n,e,t){return e.some(i=>te(i).some(r=>B(r,n)<tf(i.vehicle?.kind)&&Tt(r,n,t)))}class Pc{constructor(e,t=0,i=1,r=Math.random,s=!1,o=!1,a=!1){this.blocks=e,this.player=t,this.level=i,this.mechanized=s,this.breakthrough=a,this.random=r===Math.random?()=>(this.seed=this.seed*16807%2147483647)/2147483647:r,(o||a)&&(this.supply=ep(),this.score=[120,120],this.mechanized=!0),this.mechanized&&this.squads.push(_l(0,4,4,20,a?"destroyer":"armor"),_l(1,5,-4,-20,a?"heavy":"armor"))}blocks;player;level;mechanized;breakthrough;supply;annihilation=!1;armorCourse;tutorial=-1;lesson=0;trainee=-1;seed=Math.floor(Math.random()*2147483646)+1;random;revision=0;craters=[];time=0;zone=0;score=[90,90];winner=-1;shots=[];shells=[];next=0;squads=[ar(0,0,19,0),ar(0,-5,22,1),ar(1,0,-19,2),ar(1,5,-22,3)];side(e){return this.squads.filter(t=>t.team==e&&te(t).length)}contacts(e){const t=this.side(e);return this.side(1-e).map(i=>({...i,men:te(i).filter(r=>_i(r,t,this.blocks))})).filter(i=>i.men.length>0).map(i=>i.mg?{...i,retrieval:i.retrieval&&_i(i.retrieval,t,this.blocks)?i.retrieval:void 0,gunner:i.men.indexOf(this.squads[i.id].men[i.gunner])}:i)}seen(e,t){return te(e).some(i=>_i(i,this.side(t),this.blocks))}think(e){if(this.annihilation)return Jd(this,e);if(this.supply)return sp(this,e);let t=this.contacts(e),i=this.side(e),r=e?-1:1;for(let[s,o]of i.entries()){if(o.vehicle){mp(this,o);continue}let a=pe(o),c=t.slice().sort((f,h)=>B(pe(f),a)-B(pe(h),a))[0],l=J(0,r*1.6);this.level&&s>0&&(l=J(-6*r,6*r)),this.level&&s===0&&this.time<4&&(l=J(1*r,5*r)),s>0&&this.level&&c&&te(o).length<=2&&i.length>1&&this.time<36?l=J(0,r*18):this.level==2&&c&&s>0&&this.time<30&&ks(pe(c),a,this.blocks)>0?l=J(23*r,-r*5):s>0&&(this.zone*r<-.3||this.time>=36)&&(l=J(2*r,r*2)),(B(o.goal,l)>1.1||!te(o).some(f=>f.route.length)&&B(a,l)>3)&&Yt(o,l,this.blocks),c&&(o.target=c.id)}}step(e=.05){if(this.winner>=0)return;this.time+=e,this.shots=this.shots.filter(s=>(s.age+=e)<(s.kind==="impact"||s.kind==="bounce"?1.2:.18)),this.time>=this.next&&(this.tutorial<0||this.tutorial>=2)&&(this.think(1-this.player),this.next=this.time+[5,2.5,1.25][this.level]);for(const s of Kd(this.squads,this.blocks,e))this.revision++,this.shots.push({from:J(s.x,s.z),to:J(s.x,s.z),kind:"impact",age:0,hit:!1,breakage:!0});xu(this),Mu(this),this.shells=this.shells.filter(s=>(s.age+=e)<s.duration?!0:(pp(this,s),!1)),xu(this);const t=Math.round(this.time*20)%2;for(let s of[...this.side(t),...this.side(1-t)]){if(s.vehicle){te(s).length&&dp(this,s,e);continue}Yd(s,e,(this.supply?.teams[s.team].rallyUntil??0)>this.time),s.mg&&(Xd(s,this.blocks,this.squads),qd(s,e));const o=Vd(s,e),a=this.side(1-s.team).map(c=>({f:c,men:te(c)}));for(let c of te(s)){const l=c===o,f=l?bc:Sc[s.team];if(c.hit=Math.max(0,c.hit-e),c.reload=Math.max(0,c.reload-e),c.kick=Math.max(0,c.kick-e*5),(c.cool-=e)>0||s.mg&&c===s.men[s.gunner]&&s.strength>=2&&!l||c.walk>.2||c.route.length&&!c.covering)continue;let h=1/0,u,d;for(let{f:x,men:M}of a)for(let v of M){if(v.hp<=0||l&&!af(s.axis,c,v))continue;let w=B(c,v),A=w-(s.target==x.id?35:0);x.vehicle&&(s.mg||c!==te(s)[0]||w>Ps)||w<f.range&&A<h&&Tt(c,v,this.blocks)&&(h=A,u=v,d=x)}if(!u||!d){l&&(s.burst=0),c.cool=.2;continue}c.kick=1,c.alert=3.5;let m=u;if(c.angle=Math.atan2(m.x-c.x,m.z-c.z),d.vehicle){const x=Mf(d,c,Qh,29,this.random);this.shots.push({from:vu(c),to:J(m.x,m.z),kind:"rocket",muzzle:Ao(c),age:0,hit:x}),x&&(s.xp+=2),c.cool=6;continue}let _=ks(m,c,this.blocks),g=(this.supply?.teams[s.team].trained?1.12:1)*(.84-.021*B(c,m))*(1-.62*s.stress)*(1-_)*sf(m)*(1-.12*c.fatigue)*$d(s)*(l?.69:1),p=this.random()<g;if(m.alert=3.5,d.stress=Math.min(1,d.stress+(l?.108:.062)*(1-_)),p&&(m.hp-=f.damage*(1-_*.52),m.hit=.18,s.xp++),this.shots.push({from:vu(c),muzzle:Ao(c),chest:Ao(m)-.1,to:J(m.x+(p?0:this.random()*2-1),m.z),age:0,hit:p}),l){s.burst++,c.cool=.15,s.burst>=4&&(s.burst=0,c.cool=f.delay*(1+s.stress)),--s.belt<=0&&(s.belt=f.mag,s.burst=0,c.reload=2.6,s.beltTime=c.cool=dl);continue}c.cool=(f.delay+this.random()*.5)*(1+s.stress),--c.ammo<=0&&(c.reload=2.6,c.cool+=2.6,c.ammo=f.mag)}}if(Mu(this),vp(this),this.supply)return np(this,e);if(this.annihilation){const s=this.side(0).length,o=this.side(1).length;(!s||!o)&&(this.winner=s?0:o?1:2);return}this.tutorial===2&&this.side(this.player).some(s=>te(s).some(o=>Math.hypot(o.x,o.z)<4.4))&&(this.tutorial=3);let i=[0,1].map(s=>this.side(s).flatMap(te).filter(o=>Math.hypot(o.x,o.z)<4.4).length);(!i[0]||!i[1])&&(this.zone=Math.max(-1,Math.min(1,this.zone+Math.sign(i[0]-i[1])*e*.17)));for(let s of[0,1])this.zone==(s?1:-1)&&(this.score[s]=Math.max(0,this.score[s]-e));const r=[0,1].map(s=>!this.side(s).length||this.score[s]<=0);(r[0]||r[1])&&(this.winner=r[0]&&r[1]?2:r[0]?1:0)}}function Vo(n,e,t){return t.find(i=>i.vehicle&&B(pe(i),e)<jt(i.team,i.vehicle.kind).range&&Tt(pe(i),e,n.blocks))}function _f(n,e,t){const i=e.fordTask;if(!i||!n.supply)return;const r=Vo(n,n.supply.nodes[i.index],t);if(r){const o=pe(r);i.last={...J(o.x,o.z),id:r.id,until:n.time+9};return}const s=i.last;s&&(s.until<=n.time||t.some(o=>o.id===s.id)||_i(s,n.side(e.team),n.blocks))&&(i.last=void 0)}function ml(n){return n.hp<=0?0:n.kind==="house"&&n.hp<=130||n.kind==="wall"&&n.hp<=60?1:2}function op(n,e,t=108){for(const i of n.blocks){if(i.hp<=0)continue;const r=Math.hypot(Math.max(0,Math.abs(e.x-i.x)-i.w/2),Math.max(0,Math.abs(e.z-i.z)-i.d/2));if(r>3.3)continue;const s=ml(i);i.hp=Math.max(0,i.hp-t*(1-r/3.4)),s!==ml(i)&&n.revision++}!jh(e.x,e.z)&&Math.abs(e.z)>3.6&&!n.craters.some(i=>B(e,i)<1.45)&&(n.craters.push(J(e.x,e.z)),n.craters.length>96&&n.craters.shift())}function Ic(n,e,t){const i=Math.ceil(B(n,e)*6);for(let r=1;r<=i;r++){let s=r/i,o=J(n.x+s*(e.x-n.x),n.z+s*(e.z-n.z));if(t.some(a=>a.hp>0&&a.kind!=="fence"&&yi(o,a,.06))||Fe(o.x,o.z)>Fe(n.x,n.z)*(1-s)+Fe(e.x,e.z)*s+1.4)return o}return J(e.x,e.z)}function vf(n,e,t){const i=n.vehicle,r=n.men[0];if(!i||i.kind==="carrier"||!r.hp||Math.max(Math.abs(e.x),Math.abs(e.z))>35)return;const s=Ic(r,e,t),o=B(r,s);return{hit:s,distance:o,blocked:B(s,e)>.01,valid:o>=3&&o<=jt(n.team,i.kind).range}}function ap(n,e,t){const i=n.vehicle,r=n.men[0],s=vf(n,e,t);if(!i||!s?.valid)return!1;const{hit:o}=s;return ki(n),i.facing=void 0,i.aim=o,i.repair=i.reverse=!1,n.target=-1,r.route=[],!0}function lp(n,e,t,i){const r=pe(e);let s,o=1/0;for(const a of n.blocks){if(a.kind!=="wall"||a.hp<=0||B(r,a)>8||B(a,i)>12)continue;const c=a.w>a.d?J(a.x,a.z+Math.sign(r.z-a.z)):J(a.x+Math.sign(r.x-a.x),a.z);if(!$t(c,n.blocks)||!Tt(c,t,n.blocks)||B(c,t)>Sc[e.team].range-1||ks(c,t,n.blocks)<.35)continue;const l=B(r,c)+B(c,i)*.4;l<o&&(s=a,o=l)}return s}function Su(n,e,t,i){if(!n.level||!t.length||e.vehicle)return!1;const r=pe(e);let s,o=1/0;for(const l of t){const f=pe(l),h=B(r,f);if(h>(l.vehicle?8:15)||!te(e).some(d=>Tt(d,f,n.blocks)))continue;const u=h+(l.vehicle?-5:te(l).length);u<o&&(o=u,s=l)}if(!s)return!1;const a=pe(s);if(n.time<e.holdUntil)return e.target=s.id,!0;if(n.time<e.nextHold||B(r,i)<3.4)return!1;const c=s.vehicle?void 0:lp(n,e,a,i);if(c)Yt(e,c,n.blocks);else{if(s.vehicle&&B(a,r)>7)return!1;for(const l of te(e))l.route=[];e.goal=r}return e.target=s.id,e.holdUntil=n.time+(c?6:3),e.nextHold=e.holdUntil+4,!0}function cp(n,e,t){const i=Ic(e.men[0],t,n.blocks);return n.side(e.team).some(r=>r!==e&&!r.vehicle&&te(r).some(s=>B(s,i)<3.4))}function gl(n,e,t,i){if(!n.level||e.vehicle||e.mg||e.house!=null)return!1;const r=pe(e),s=e.team?-1:1;if(B(r,i)>13||r.z*s<-2)return!1;const o=te(e),a=o[0],c=t.filter(_=>{if(!_.vehicle)return!1;const g=_.men[0],p=jt(_.team,_.vehicle.kind).range;return B(g,i)<p&&Tt(g,i,n.blocks)||o.some(x=>B(x,g)<p&&Tt(x,g,n.blocks))});if(!c.length)return!1;const l=c.filter(_=>jt(_.team,_.vehicle.kind).armor[xf(_.men[0],a)]<Qh*(ko.min+ko.width)),f=l.find(_=>B(a,_.men[0])<=Ps&&Tt(a,_.men[0],n.blocks));if(f&&a.cool<=.5){Vn(e);for(const _ of o)_.route=[];return e.goal=r,e.target=f.id,!0}if(c.length===1&&l.length&&!f&&a.cool<=.5&&e.stress<.3&&B(a,l[0].men[0])<Ps+4&&B(i,l[0].men[0])<Ps-1)return!1;let h,u=-1/0;for(const _ of[23,28,18,12,32])for(const g of[14,18,22]){const p=J(Math.sign(i.x)*_,s*g);if(!$t(p,n.blocks,1.5))continue;const M=Math.min(...c.map(v=>{const w=v.men[0],A=B(w,p);return A+(Tt(w,p,n.blocks)?A>jt(v.team,v.vehicle.kind).range?12:0:30)}))-B(p,r)*1.1;M>u&&(h=p,u=M)}if(!h)return!1;Yt(e,h,n.blocks),e.regroupUntil=n.time+5;const d=i.x<0?2:4,m=n.supply?.nodes[e.team];return m?.owner===e.team&&!m.contested&&n.supply?.nodes[d].owner!==e.team&&o.length>=3&&e.fordTask?.index!==d&&(e.fordTask={index:d,until:n.time+22}),_f(n,e,t),!0}function _l(n,e,t,i,r="armor"){const s=ar(n,t,i,e);return s.men=[{...s.men[0],x:t,z:i}],s.vehicle={kind:r,speed:0,turret:s.men[0].angle,reverse:!1,engine:!1,gun:!1,tracks:!1,recoil:0,repair:!1,blocked:0},s}function Is(n){return Math.atan2(Math.sin(n),Math.cos(n))}function Ro(n,e,t){return n+Math.max(-t,Math.min(t,e-n))}function up(n,e){const t=n.vehicle,i=n.men[0];return!t||i.hp<=0||B(i,e)<.75?!1:(ki(n),i.route=[],n.goal=J(i.x,i.z),n.target=-1,t.aim=void 0,t.reverse=t.repair=!1,t.facing=Math.atan2(e.x-i.x,e.z-i.z),!0)}function hp(n,e,t,i){const r=n.vehicle,s=n.men[0],o=jt(n.team,r.kind);r.recoil=Math.max(0,r.recoil-i*1.6),s.hit=Math.max(0,s.hit-i),s.cool-=i,r.repair&&s.hit<=0&&Math.abs(r.speed)<.05&&(s.hp=Math.min(100,s.hp+i*4),s.hp>=100&&(r.tracks=r.engine=r.gun=r.repair=!1));const a=kd(n,t,e,i);for(;s.route.length&&B(s,s.route[0])<.19;)s.route.shift();let c=s.route[0],l=0;if(!c&&r.facing!=null&&!r.repair&&Math.abs(r.speed)<.05&&(s.angle=Ro(s.angle,s.angle+Is(r.facing-s.angle),o.turn*i*(r.tracks?.42:1))),r.facing!=null&&Math.abs(Is(r.facing-s.angle))<1e-6&&(r.facing=void 0),c&&!a){const _=Math.atan2(c.x-s.x,c.z-s.z)+(r.reverse?Math.PI:0),g=Is(_-s.angle);s.angle=Ro(s.angle,s.angle+g,o.turn*i*(r.tracks?.42:1));const p=o.speed*(r.engine?.43:1)*(r.tracks?.52:1)*(r.reverse?.53:1);Math.abs(g)<.35&&(l=Math.min(p,Math.sqrt(8*gp(s)))*(r.reverse?-1:1))}r.speed=Ro(r.speed,l,i*(Math.abs(l)>Math.abs(r.speed)?2.2:6));const f=r.speed*i,h=J(s.x+Math.sin(s.angle)*f,s.z+Math.cos(s.angle)*f),u=Ut(r.kind),d=t.find(_=>_!==n&&_.vehicle&&B(_.men[0],h)<u+Ut(_.vehicle.kind)+.12&&B(_.men[0],h)<B(_.men[0],s));if(s.walk=0,!$t(h,Ec(e,r.kind),u-.12)||d){if(r.speed=0,++r.blocked>=6){const _=d?[...e,{...J(d.men[0].x,d.men[0].z),w:3.5,d:3.5,kind:"hull",hp:1}]:e;d&&(r.recovery={...n.goal}),s.route=qr(s,r.traffic?.phase==="back"?r.traffic.bay:n.goal,_,r.kind,u),r.blocked=0}return[]}r.blocked=0;const m=[];if(Math.abs(f)>1e-4)for(const _ of e)_.hp>0&&rf(r.kind,_)&&yi(h,_,u-.12)&&(_.hp=0,m.push(_));return Object.assign(s,h),s.walk=Math.abs(r.speed),s.phase+=f,m}function xf(n,e){const t=Math.cos(Math.atan2(e.x-n.x,e.z-n.z)-n.angle);return t>.64?0:t<-.64?2:1}function Mf(n,e,t,i,r){const s=n.men[0],o=n.vehicle,a=jt(n.team,o.kind).armor[xf(s,e)];if(t*(ko.min+r()*ko.width)<a)return!1;s.hp=Math.max(0,s.hp-i),s.hit=.45,o.repair=!1;let c=r();return c<.14?o.engine=!0:c<.28?o.tracks=!0:c<.42&&(o.gun=!0),s.hp||(o.speed=0,s.route=[]),!0}const yf=n=>Math.max(.1,n/55);function fp(n,e,t=!1){const i=e.walk*(t?-1:1),r=Math.sin(e.angle)*i,s=Math.cos(e.angle)*i;let o=e;for(let a=0;a<3;a++){const c=yf(B(n,o));o=J(e.x+r*c,e.z+s*c)}return o}function dp(n,e,t){const i=e.vehicle,r=e.men[0],s=jt(e.team,i.kind);if(i.repair)return;let o,a,c=1/0,l;for(const d of n.side(1-e.team))for(const m of te(d)){if(i.kind==="carrier"&&d.vehicle)continue;const _=B(r,m),g=_-(d.vehicle?18:0)-(d.id===e.target?40:0);_<s.range&&g<c&&Tt(r,m,n.blocks)&&(c=g,l=m,o=m,a=d)}if(i.aim?l=i.aim:o&&i.kind!=="carrier"&&o.walk>.1&&(l=fp(r,o,(a?.vehicle?.speed??0)<0)),!l)return;const f=Is(Math.atan2(l.x-r.x,l.z-r.z)-i.turret);if(i.turret=Ro(i.turret,i.turret+f,s.slew*t*(i.gun?.36:1)),Math.abs(f)>.07||r.cool>0)return;if(i.kind==="carrier"&&a&&o){const d=ks(o,r,n.blocks),m=n.random()<(r.walk>.2?.24:.51)*(1-d)*sf(o);o.alert=3.5,a.stress=Math.min(1,a.stress+.14*(1-d)),m&&(o.hp-=s.damage,o.hit=.16),n.shots.push({from:J(r.x,r.z),to:J(o.x,o.z),muzzle:1.98,chest:Ao(o)-.1,age:0,hit:m}),r.cool=s.delay*(i.gun?1.7:1);return}const h=(.012+r.walk*.012)*B(r,l);let u=J(l.x+h*(n.random()*2-1),l.z+h*(n.random()*2-1));if(!(!i.aim&&cp(n,e,u))){if(i.aim){if(r.walk>.1)return;u=i.aim,i.aim=void 0}u=Ic(r,u,n.blocks),i.recoil=.37,r.cool=s.delay*(i.gun?1.7:1),n.shells.push({from:J(r.x,r.z),to:u,age:0,kind:i.kind,duration:yf(B(r,u)),team:e.team}),n.shots.push({from:J(r.x,r.z),to:u,hit:!1,age:0,kind:"cannon"})}}function pp(n,e){const{from:t,to:i,team:r}=e,s=e.kind==="barrage",o=nf[e.kind??"armor"],a=jt(r,e.kind==="barrage"?void 0:e.kind);let c=!1;for(let f of n.squads)for(let h of te(f)){const u=B(h,i);f.vehicle?s&&u<$n.armorRadius?(h.hp=Math.max(0,h.hp-Math.round($n.armorDamage*(1-u/$n.armorRadius))),h.hit=.45,f.vehicle.repair=!1,u<$n.trackRadius&&(f.vehicle.tracks=!0),h.hp||(h.route=[],f.vehicle.speed=0)):!s&&u<Ut(f.vehicle.kind)+.04&&(c=!Mf(f,t,a.penetration,a.damage,n.random)):u<o.splash&&Tt(i,h,n.blocks)&&(h.hp-=(1-u/o.splash)*o.damage,h.hit=.18,f.stress=Math.min(1,f.stress+.17))}const l=n.revision;op(n,i,o.blast),n.shots.push({breakage:n.revision!==l,from:i,to:t,kind:c?"bounce":"impact",age:0,hit:!c})}function mp(n,e){const t=e.vehicle,i=e.men[0],r=e.team?-1:1,s=n.side(1-e.team).filter(c=>n.seen(c,e.team)),o=n.level>0&&i.hp<35&&n.side(e.team).length>1,a=o?J(0,r*18):J(0,r*(n.side(e.team).length===1||n.time>42?1:7));if(o&&B(i,a)<3){t.repair=!0,i.route=[];return}B(e.goal,a)>1.2&&(Yt(e,a,n.blocks),t.reverse=o),e.target=s.find(c=>c.vehicle)?.id??-1}function gp(n){const[e,t]=n.route;let i=B(n,e);if(!t)return i;const r=t.x-e.x,s=t.z-e.z;for(let o=1;o<n.route.length;o++){const a=n.route[o-1],c=n.route[o];if(c.x-a.x!==r||c.z-a.z!==s)break;i+=B(a,c)}return i}function Ds(n,e){const t=n.player?-1:1,i=e==="hull"?J(-6,9):e==="reverse"?J(5,18):J(-2,11);return J(i.x*t,i.z*t)}function _p(n){const e=n.squads.find(i=>i.team===n.player&&i.vehicle),t=e.men[0];t.x=0,t.z=n.player?-14:14,e.goal=J(t.x,t.z),n.armorCourse={step:0,unit:e.id},n.tutorial=0,n.level=0}function Ea(n,e,t,i){const r=n.armorCourse,s=t==="hull"?1:t==="reverse"?3:5;r?.unit===e&&r.step===s&&B(i,Ds(n,t))<2&&r.step++}function vp(n){const e=n.armorCourse;if(!e||e.step===0||e.step===7)return;const t=n.squads[e.unit],i=t.vehicle,r=t.men[0];if(!(r.hp<=0)){if(e.step===2&&i.facing==null){const s=Ds(n,"hull");e.step=Math.abs(Is(Math.atan2(s.x-r.x,s.z-r.z)-r.angle))<.25&&Math.abs(i.speed)<.05?3:1}e.step===4&&(i.reverse?!r.route.length&&Math.abs(i.speed)<.05&&(e.step=B(r,Ds(n,"reverse"))<.8?5:3):e.step=3),e.step===6&&!i.aim&&(n.shells.some(s=>s.team===n.player&&B(s.from,r)<1&&B(s.to,Ds(n,"fire"))<2)?(e.step=7,n.tutorial=2):e.step=5)}}function xp(){const n=document.createElement("dialog");n.id="controlsGuide",n.setAttribute("aria-labelledby","guideTitle");const e=[[C("Камера и выбор","Camera and selection"),C("Касание карточки или бойца выбирает отряд. Повторное касание карточки переносит камеру. Ведите пальцем по земле, чтобы двигать камеру. Два пальца меняют масштаб и поворачивают карту.","Tap a card or soldier to select a squad. Tap its card again to focus the camera. Drag on the ground to pan. Use two fingers to zoom and rotate.")],[C("Движение и укрытия","Movement and cover"),C("Коснитесь земли для движения, стены для занятия укрытия, видимого врага для атаки. Удерживайте землю для предпросмотра позиций пехоты. Зелёный квадрат означает тяжёлое укрытие, жёлтый круг — лёгкое, белое кольцо — открытую позицию. Отпустите палец для приказа или добавьте второе касание для отмены.","Tap the ground to move, a wall to take cover or a visible enemy to attack. Hold the ground to preview infantry positions. Green squares mean hard cover, yellow circles mean light cover and white rings mark exposed positions. Release to issue the order or add a second touch to cancel.")],[C("Группы отрядов","Squad groups"),C("«Группа» включает добавление отрядов в выделение. Выберите состав и коснитесь номера от 1 до 3 для сохранения. В обычном режиме номер выбирает группу, повторное касание переносит камеру. Ctrl + 1–3 сохраняет состав, цифра выбирает группу.","Group enables adding squads to the selection. Pick the units, then tap 1–3 to save them. Outside group editing, tap a number to recall a group and tap again to focus its position. Ctrl + 1–3 assigns a group and a number recalls it.")],[C("Бронетехника","Vehicles"),C("«Корпус» задаёт направление лобовой брони. «По цели» открывает прицел с дальностью и препятствиями. Ведите его пальцем и отпустите для выстрела. «Назад» включает задний ход для следующего приказа. В состоянии «Уступает» машина пропускает союзника и продолжает исходный маршрут. Режим «Учебный танк» позволяет отработать команды по шагам.","Hull sets the direction of frontal armour. Fire here opens the sight with range and obstructions. Drag it and release to fire. Reverse applies to the next movement order. A Yielding vehicle lets an ally pass, then continues its original order. Tank training walks you through the commands.")],[C("Отмена и отход","Cancel and retreat"),C("«Стоп» закрывает прицел или отменяет выбор направления. В обычном режиме он останавливает выбранные отряды с учётом торможения техники. «Отход» отправляет их к своему берегу. Машину в разъезде можно остановить или перенаправить новым приказом.","Stop closes the sight or cancels choosing a direction. Otherwise it stops selected units, allowing for vehicle braking. Retreat sends them towards their own bank. A yielding vehicle can be stopped or given a new movement order.")],[C("Разведка и сохранения","Recon and saves"),C("Знак «?» отмечает последнюю известную позицию врага до 9 игровых секунд. Он не отслеживает скрытое перемещение. Пауза открывает сохранения. Для знакомства с пехотой выберите «Обучение» перед новым боем.","A ? marks the last known enemy position for up to 9 game seconds. It does not track hidden movement. Pause provides save slots. Choose Training before starting a new battle to learn infantry controls.")]];n.innerHTML='<header><h2 id="guideTitle">'+C("Управление","Controls")+'</h2><form method="dialog"><button autofocus>'+C("Закрыть","Close")+"</button></form></header><dl>"+e.map(([t,i])=>"<dt>"+t+"</dt><dd>"+i+"</dd>").join("")+"</dl>",n.addEventListener("close",()=>n.remove(),{once:!0}),document.body.append(n),n.showModal()}const Eu=new WeakMap;function Mp(n,e){const t=Eu.get(n),i=n.clientWidth,r=e.length!==t?.ids.length||e.some((u,d)=>u!==t?.ids[d]),s=r?(t?e.find(u=>!t.ids.includes(u)):void 0)??e[0]:t?Number(t.target.id.slice(1)):e[0],o=n.querySelector("#s"+s);if(!o)return;const a=document.activeElement,c=a instanceof HTMLElement&&n.contains(a),l=c&&!e.includes(Number(a.id.slice(1)));if(!r&&t?.width===i&&t.target===o&&!l)return;(r||l)&&c&&o.focus({preventScroll:!0}),Eu.set(n,{ids:[...e],width:i,target:o});const f=o.getBoundingClientRect(),h=n.getBoundingClientRect();f.left<h.left?n.scrollLeft+=f.left-h.left:f.right>h.right&&(n.scrollLeft+=f.right-h.right)}function Sf(n,e,t,i){const r=t.length?t.reduce((s,o)=>B(s,n)<=B(o,n)?s:o):J(n.x,n.z+(e?5:-5));return ks(n,r,i)}function Dc(n,e){const t=[];for(const i of e)if(!(i.team!==n[0]?.team||n.includes(i)||i.inside||i.carrier!=null))if(i.vehicle){const r=i.men[0],s=r.hp>0?r.route.at(-1)??r:r,o=Math.max(2,Ut(i.vehicle.kind)+.5);t.push({...J(s.x,s.z),clearance:o}),s!==r&&t.push({...J(r.x,r.z),clearance:o})}else for(const r of te(i)){const s=r.route.at(-1)??r;t.push({...J(s.x,s.z),clearance:s===r?.82:.95})}return t}function Ef(n,e,t,i,r=[]){const s=Array.isArray(n)?n:[n];if(!Lc(s)||Math.max(Math.abs(e.x),Math.abs(e.z))>35||t.some(a=>a.hp>0&&a.kind==="house"&&yi(e,a)))return;const o=Dc(s,r);return s.flatMap((a,c)=>lf(a,bf(a,e,c,t),t,o).map(({dest:l})=>({squad:a.id,dest:l,quality:Sf(l,a.team,i,t)})))}function Lc(n){return n.length>0&&n.every(e=>!e.vehicle&&e.house==null&&e.carrier==null&&e.boarding==null&&te(e).length>0)}function bf(n,e,t,i){if(t===0||i.some(c=>c.kind==="wall"&&c.hp>0&&B(c,e)<3.8))return e;const r=pe(n).z-e.z,s=Math.abs(r)>1?Math.sign(r):n.team?-1:1,o=Math.abs(e.z)<3?3:2,a=e.z+s*o*t;return Math.abs(a)<=35?J(e.x,a):J(e.x,e.z-s*o*t)}function bu(n,e,t,i=[]){const r=Dc(n,i);n.forEach((s,o)=>Yt(s,bf(s,e,o,t),t,s.byRush,r))}const Tf=9;function vl(n=[]){return new Map(n.map(e=>[e.id,{...e}]))}function yp(n,e,t,i,r){const s=new Set;for(const a of e){if(!a.men.length)continue;s.add(a.id);const c=pe(a),l=a.men.reduce((f,h)=>B(f,c)<=B(h,c)?f:h);n.set(a.id,{id:a.id,x:l.x,z:l.z,time:r,vehicle:!!a.vehicle,port:l.port&&{index:l.port.index,sign:l.port.sign}})}const o=[];for(const[a,c]of n)s.has(a)||(r<c.time||r-c.time>=Tf||_i(c,t,i)?n.delete(a):o.push(c));return o}const Di=document.createElementNS("http://www.w3.org/2000/svg","svg");Di.id="sight";Di.innerHTML='<path class="reach"/><path class="minimum"/><path class="front"/><path class="bearing"/><path class="ray"/><path class="blocked"/><path class="reticle"/>';const us=(n,e,t)=>J(n.x+e*Math.sin(t),n.z+e*Math.cos(t)),Ln=n=>n.x.toFixed(1)+" "+n.z.toFixed(1);function Vi(n,e){const t=Di.children[n];t.getAttribute("d")!==e&&t.setAttribute("d",e)}function Sp(n,e,t,i,r){if(!n?.vehicle){Di.style.display="none";return}Di.parentNode||document.getElementById("hud").prepend(Di),Di.style.display="block";const s=n.men[0],o=n.vehicle,a=jt(n.team,o.kind).range,c=g=>r(g,.22),l=c(s),f=(g,p=0,x=Math.PI,M=96)=>{let v="",w=!1;for(let A=0;A<=M;A++){const T=us(s,g,p+x*(2*A/M-1)),R=c(T);if(!Number.isFinite(R.x+R.z)||Math.abs(R.z)>innerHeight*4||Math.abs(R.x)>innerWidth*4||Math.max(Math.abs(T.x),Math.abs(T.z))>35){w=!1;continue}v+=(w?"L":"M")+Ln(R),w=!0}return v};Vi(0,e?f(a):""),Vi(1,e?f(3,0,Math.PI,36):"");const h=us(s,4,s.angle);Vi(2,f(3.35,s.angle,Math.acos(.64),24)+"M"+Ln(c(us(s,3.35,s.angle-.18)))+"L"+Ln(c(h))+"L"+Ln(c(us(s,3.35,s.angle+.18)))),Vi(3,e?"M"+Ln(l)+"L"+Ln(c(us(s,6,o.turret))):"");const u=t&&e?vf(n,t,i):void 0,d=!!t&&(e?!u?.valid:B(s,t)<.75);Di.dataset.state=d?"invalid":u?.blocked?"blocked":"clear";const m=t&&c(u?.hit??t);return Vi(4,m?"M"+Ln(l)+"L"+Ln(m):""),Vi(5,u?.blocked&&m&&t?"M"+Ln(m)+"L"+Ln(c(t)):""),Vi(6,m?"M"+Ln(m)+"m-11 0a11 11 0 1 0 22 0a11 11 0 1 0 -22 0m-6 0h10m14 0h10m-17 -17v10m0 14v10":""),t?e?u?(d?u.distance<3?C("Слишком близко","Too close"):C("Вне дальности","Out of range"):u.blocked?C("Преграда","Obstruction"):C("До цели","Target"))+" · "+u.distance.toFixed(1)+C(" м"," m"):C("За границей карты","Outside map"):d?C("Слишком близко","Too close"):C("Отпустите для разворота","Release to pivot"):void 0}function xl(n){return Array.from({length:3},(e,t)=>Array.isArray(n?.[t])?[...n[t]]:[])}function wf(n,e){const t=new Set;for(const i of e){if(!Number.isSafeInteger(i))continue;const r=n.squads[i];if(!r||r.team!==n.player||!r.men.some(o=>o.hp>0))continue;const s=n.squads[r.carrier??i];s?.team===n.player&&te(s).length&&t.add(s.id)}return[...t]}function Ep(n){if(n.winner<0)return"";const e=n.supply?.teams[1-n.player].opening,t=e==="flank"?C("Обход через брод","Ford flank"):e==="screen"?C("Прикрытие у стены","Wall cover"):C("Бросок к мосту","Bridge push"),i=(o,a)=>"<tr><th>"+o+"</th>"+a.map(c=>"<td>"+c+"</td>").join("")+"</tr>",r=[0,1].map(o=>(n.supply?.teams[o].replaced??0)+n.squads.filter(a=>a.team===o&&!a.vehicle).reduce((a,c)=>a+c.men.filter(l=>l.hp<=0).length,0)),s=[0,1].map(o=>n.squads.filter(a=>a.team===o&&!a.vehicle).reduce((a,c)=>a+c.men.filter(l=>l.hp>0).length,0));return'<section id="debrief"><table><thead><tr><th>'+C("Итоги боя","Battle report")+"</th><td>"+C("США","USA")+"</td><td>"+C("ГЕР","GER")+"</td></tr></thead><tbody>"+(n.annihilation?"":i(C("Очки","Points"),n.score.map(Math.ceil)))+(n.supply?i(C("Захваты","Captures"),n.supply.teams.map(o=>o.captured)):"")+i(C("Потери пехоты","Infantry lost"),r)+i(C("Бойцов осталось","Infantry remaining"),s)+(n.squads.some(o=>o.vehicle)?i(C("Потери техники","Vehicles lost"),[0,1].map(o=>n.squads.filter(a=>a.team===o&&a.vehicle&&a.men[0].hp<=0).length)):"")+"</tbody></table>"+(e?"<small>"+C("Первый приказ ИИ · ","AI opening · ")+t+"</small>":"")+"</section>"}function bp(n,e,t,i){return Math.min(Math.min(i,1.6)*[.58,.85,1,1.25][n],Math.sqrt([38e4,85e4,16e5,26e5][n]/(e*t)))}class Tp{level=1;samples=[];elapsed=0;headroom=0;reset(){this.samples.length=0,this.elapsed=this.headroom=0}sample(e){if(e<=0||e>500||(this.samples.push(e),this.elapsed+=e,this.elapsed<2200||this.samples.length<12))return!1;const t=this.samples.sort((s,o)=>s-o),i=t[Math.ceil(t.length*.9)-1],r=this.elapsed/t.length;return this.elapsed=this.samples.length=0,this.headroom=r<18&&i<22?this.headroom+1:0,this.level>0&&(r>36||i>54)?(this.level--,this.reset(),!0):this.level<3&&this.headroom>=4?(this.level++,this.reset(),!0):!1}}const Tu=new WeakMap;function On(n,e){Tu.get(n)!==e&&(Tu.set(n,e),n.innerHTML=e)}const Uc="180",wp=0,wu=1,Ap=2,Rp=0,la=1,Cp=2,hi=3,Bi=0,hn=1,jn=2,Fi=0,Vr=1,Au=2,Ru=3,Cu=4,Pp=5,Qi=100,Ip=101,Dp=102,Lp=103,Up=104,Np=200,Fp=201,zp=202,Op=203,Ml=204,yl=205,Bp=206,kp=207,Hp=208,Gp=209,Vp=210,Wp=211,Xp=212,qp=213,Yp=214,Sl=0,El=1,bl=2,jr=3,Tl=4,wl=5,Al=6,Rl=7,Nc=0,$p=1,jp=2,zi=0,Kp=1,Zp=2,Jp=3,Qp=4,em=5,tm=6,nm=7,Af=300,Kr=301,Zr=302,Cl=303,Pl=304,ca=306,Il=1e3,ur=1001,Dl=1002,Sn=1003,im=1004,ro=1005,Hn=1006,ba=1007,hr=1008,ni=1009,Rf=1010,Cf=1011,Hs=1012,Fc=1013,mr=1014,Jn=1015,Ks=1016,zc=1017,Oc=1018,Gs=1020,Pf=35902,If=35899,Df=1021,Lf=1022,Gn=1023,Vs=1026,Ws=1027,ua=1028,Bc=1029,Uf=1030,kc=1031,Hc=1033,Co=33776,Po=33777,Io=33778,Do=33779,Ll=35840,Ul=35841,Nl=35842,Fl=35843,zl=36196,Ol=37492,Bl=37496,kl=37808,Hl=37809,Gl=37810,Vl=37811,Wl=37812,Xl=37813,ql=37814,Yl=37815,$l=37816,jl=37817,Kl=37818,Zl=37819,Jl=37820,Ql=37821,ec=36492,tc=36494,nc=36495,ic=36283,rc=36284,sc=36285,oc=36286,rm=3200,sm=3201,Gc=0,om=1,Li="",cn="srgb",Jr="srgb-linear",Wo="linear",mt="srgb",vr=7680,Pu=519,am=512,lm=513,cm=514,Nf=515,um=516,hm=517,fm=518,dm=519,Iu=35044,pm=35048,Du="300 es",Qn=2e3,Xo=2001;class is{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const Zt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Lu=1234567;const Ls=Math.PI/180,Xs=180/Math.PI;function rs(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Zt[n&255]+Zt[n>>8&255]+Zt[n>>16&255]+Zt[n>>24&255]+"-"+Zt[e&255]+Zt[e>>8&255]+"-"+Zt[e>>16&15|64]+Zt[e>>24&255]+"-"+Zt[t&63|128]+Zt[t>>8&255]+"-"+Zt[t>>16&255]+Zt[t>>24&255]+Zt[i&255]+Zt[i>>8&255]+Zt[i>>16&255]+Zt[i>>24&255]).toLowerCase()}function Je(n,e,t){return Math.max(e,Math.min(t,n))}function Vc(n,e){return(n%e+e)%e}function mm(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function gm(n,e,t){return n!==e?(t-n)/(e-n):0}function Us(n,e,t){return(1-t)*n+t*e}function _m(n,e,t,i){return Us(n,e,1-Math.exp(-t*i))}function vm(n,e=1){return e-Math.abs(Vc(n,e*2)-e)}function xm(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Mm(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function ym(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Sm(n,e){return n+Math.random()*(e-n)}function Em(n){return n*(.5-Math.random())}function bm(n){n!==void 0&&(Lu=n);let e=Lu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Tm(n){return n*Ls}function wm(n){return n*Xs}function Am(n){return(n&n-1)===0&&n!==0}function Rm(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Cm(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Pm(n,e,t,i,r){const s=Math.cos,o=Math.sin,a=s(t/2),c=o(t/2),l=s((e+i)/2),f=o((e+i)/2),h=s((e-i)/2),u=o((e-i)/2),d=s((i-e)/2),m=o((i-e)/2);switch(r){case"XYX":n.set(a*f,c*h,c*u,a*l);break;case"YZY":n.set(c*u,a*f,c*h,a*l);break;case"ZXZ":n.set(c*h,c*u,a*f,a*l);break;case"XZX":n.set(a*f,c*m,c*d,a*l);break;case"YXY":n.set(c*d,a*f,c*m,a*l);break;case"ZYZ":n.set(c*m,c*d,a*f,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Ur(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function nn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const Im={DEG2RAD:Ls,RAD2DEG:Xs,generateUUID:rs,clamp:Je,euclideanModulo:Vc,mapLinear:mm,inverseLerp:gm,lerp:Us,damp:_m,pingpong:vm,smoothstep:xm,smootherstep:Mm,randInt:ym,randFloat:Sm,randFloatSpread:Em,seededRandom:bm,degToRad:Tm,radToDeg:wm,isPowerOfTwo:Am,ceilPowerOfTwo:Rm,floorPowerOfTwo:Cm,setQuaternionFromProperEuler:Pm,normalize:nn,denormalize:Ur};class Ke{constructor(e=0,t=0){Ke.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Je(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Zs{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let c=i[r+0],l=i[r+1],f=i[r+2],h=i[r+3];const u=s[o+0],d=s[o+1],m=s[o+2],_=s[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=f,e[t+3]=h;return}if(a===1){e[t+0]=u,e[t+1]=d,e[t+2]=m,e[t+3]=_;return}if(h!==_||c!==u||l!==d||f!==m){let g=1-a;const p=c*u+l*d+f*m+h*_,x=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){const w=Math.sqrt(M),A=Math.atan2(w,p*x);g=Math.sin(g*A)/w,a=Math.sin(a*A)/w}const v=a*x;if(c=c*g+u*v,l=l*g+d*v,f=f*g+m*v,h=h*g+_*v,g===1-a){const w=1/Math.sqrt(c*c+l*l+f*f+h*h);c*=w,l*=w,f*=w,h*=w}}e[t]=c,e[t+1]=l,e[t+2]=f,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,r,s,o){const a=i[r],c=i[r+1],l=i[r+2],f=i[r+3],h=s[o],u=s[o+1],d=s[o+2],m=s[o+3];return e[t]=a*m+f*h+c*d-l*u,e[t+1]=c*m+f*u+l*h-a*d,e[t+2]=l*m+f*d+a*u-c*h,e[t+3]=f*m-a*h-c*u-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(i/2),f=a(r/2),h=a(s/2),u=c(i/2),d=c(r/2),m=c(s/2);switch(o){case"XYZ":this._x=u*f*h+l*d*m,this._y=l*d*h-u*f*m,this._z=l*f*m+u*d*h,this._w=l*f*h-u*d*m;break;case"YXZ":this._x=u*f*h+l*d*m,this._y=l*d*h-u*f*m,this._z=l*f*m-u*d*h,this._w=l*f*h+u*d*m;break;case"ZXY":this._x=u*f*h-l*d*m,this._y=l*d*h+u*f*m,this._z=l*f*m+u*d*h,this._w=l*f*h-u*d*m;break;case"ZYX":this._x=u*f*h-l*d*m,this._y=l*d*h+u*f*m,this._z=l*f*m-u*d*h,this._w=l*f*h+u*d*m;break;case"YZX":this._x=u*f*h+l*d*m,this._y=l*d*h+u*f*m,this._z=l*f*m-u*d*h,this._w=l*f*h-u*d*m;break;case"XZY":this._x=u*f*h-l*d*m,this._y=l*d*h-u*f*m,this._z=l*f*m+u*d*h,this._w=l*f*h+u*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],c=t[9],l=t[2],f=t[6],h=t[10],u=i+a+h;if(u>0){const d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(f-c)*d,this._y=(s-l)*d,this._z=(o-r)*d}else if(i>a&&i>h){const d=2*Math.sqrt(1+i-a-h);this._w=(f-c)/d,this._x=.25*d,this._y=(r+o)/d,this._z=(s+l)/d}else if(a>h){const d=2*Math.sqrt(1+a-i-h);this._w=(s-l)/d,this._x=(r+o)/d,this._y=.25*d,this._z=(c+f)/d}else{const d=2*Math.sqrt(1+h-i-a);this._w=(o-r)/d,this._x=(s+l)/d,this._y=(c+f)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Je(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,c=t._y,l=t._z,f=t._w;return this._x=i*f+o*a+r*l-s*c,this._y=r*f+o*c+s*a-i*l,this._z=s*f+o*l+i*c-r*a,this._w=o*f-i*a-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,r=this._y,s=this._z,o=this._w;let a=o*e._w+i*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;const c=1-a*a;if(c<=Number.EPSILON){const d=1-t;return this._w=d*o+t*this._w,this._x=d*i+t*this._x,this._y=d*r+t*this._y,this._z=d*s+t*this._z,this.normalize(),this}const l=Math.sqrt(c),f=Math.atan2(l,a),h=Math.sin((1-t)*f)/l,u=Math.sin(t*f)/l;return this._w=o*h+this._w*u,this._x=i*h+this._x*u,this._y=r*h+this._y*u,this._z=s*h+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class F{constructor(e=0,t=0,i=0){F.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Uu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Uu.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*r-a*i),f=2*(a*t-s*r),h=2*(s*i-o*t);return this.x=t+c*l+o*h-a*f,this.y=i+c*f+a*l-s*h,this.z=r+c*h+s*f-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this.z=Je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this.z=Je(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,c=t.z;return this.x=r*c-s*a,this.y=s*o-i*c,this.z=i*a-r*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Ta.copy(this).projectOnVector(e),this.sub(Ta)}reflect(e){return this.sub(Ta.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Je(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ta=new F,Uu=new Zs;class Xe{constructor(e,t,i,r,s,o,a,c,l){Xe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,c,l)}set(e,t,i,r,s,o,a,c,l){const f=this.elements;return f[0]=e,f[1]=r,f[2]=a,f[3]=t,f[4]=s,f[5]=c,f[6]=i,f[7]=o,f[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],f=i[4],h=i[7],u=i[2],d=i[5],m=i[8],_=r[0],g=r[3],p=r[6],x=r[1],M=r[4],v=r[7],w=r[2],A=r[5],T=r[8];return s[0]=o*_+a*x+c*w,s[3]=o*g+a*M+c*A,s[6]=o*p+a*v+c*T,s[1]=l*_+f*x+h*w,s[4]=l*g+f*M+h*A,s[7]=l*p+f*v+h*T,s[2]=u*_+d*x+m*w,s[5]=u*g+d*M+m*A,s[8]=u*p+d*v+m*T,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],f=e[8];return t*o*f-t*a*l-i*s*f+i*a*c+r*s*l-r*o*c}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],f=e[8],h=f*o-a*l,u=a*c-f*s,d=l*s-o*c,m=t*h+i*u+r*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/m;return e[0]=h*_,e[1]=(r*l-f*i)*_,e[2]=(a*i-r*o)*_,e[3]=u*_,e[4]=(f*t-r*c)*_,e[5]=(r*s-a*t)*_,e[6]=d*_,e[7]=(i*c-l*t)*_,e[8]=(o*t-i*s)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){const c=Math.cos(s),l=Math.sin(s);return this.set(i*c,i*l,-i*(c*o+l*a)+o+e,-r*l,r*c,-r*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(wa.makeScale(e,t)),this}rotate(e){return this.premultiply(wa.makeRotation(-e)),this}translate(e,t){return this.premultiply(wa.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const wa=new Xe;function Ff(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function qo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Dm(){const n=qo("canvas");return n.style.display="block",n}const Nu={};function qs(n){n in Nu||(Nu[n]=!0,console.warn(n))}function Lm(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}const Fu=new Xe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),zu=new Xe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Um(){const n={enabled:!0,workingColorSpace:Jr,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===mt&&(r.r=vi(r.r),r.g=vi(r.g),r.b=vi(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===mt&&(r.r=Wr(r.r),r.g=Wr(r.g),r.b=Wr(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Li?Wo:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return qs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return qs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Jr]:{primaries:e,whitePoint:i,transfer:Wo,toXYZ:Fu,fromXYZ:zu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:cn},outputColorSpaceConfig:{drawingBufferColorSpace:cn}},[cn]:{primaries:e,whitePoint:i,transfer:mt,toXYZ:Fu,fromXYZ:zu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:cn}}}),n}const ot=Um();function vi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Wr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let xr;class Nm{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{xr===void 0&&(xr=qo("canvas")),xr.width=e.width,xr.height=e.height;const r=xr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=xr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=qo("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=vi(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(vi(t[i]/255)*255):t[i]=vi(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Fm=0;class Wc{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Fm++}),this.uuid=rs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Aa(r[o].image)):s.push(Aa(r[o]))}else s=Aa(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function Aa(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Nm.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let zm=0;const Ra=new F;class en extends is{constructor(e=en.DEFAULT_IMAGE,t=en.DEFAULT_MAPPING,i=ur,r=ur,s=Hn,o=hr,a=Gn,c=ni,l=en.DEFAULT_ANISOTROPY,f=Li){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:zm++}),this.uuid=rs(),this.name="",this.source=new Wc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Ke(0,0),this.repeat=new Ke(1,1),this.center=new Ke(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Ra).x}get height(){return this.source.getSize(Ra).y}get depth(){return this.source.getSize(Ra).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Af)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Il:e.x=e.x-Math.floor(e.x);break;case ur:e.x=e.x<0?0:1;break;case Dl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Il:e.y=e.y-Math.floor(e.y);break;case ur:e.y=e.y<0?0:1;break;case Dl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}en.DEFAULT_IMAGE=null;en.DEFAULT_MAPPING=Af;en.DEFAULT_ANISOTROPY=1;class Ct{constructor(e=0,t=0,i=0,r=1){Ct.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const c=e.elements,l=c[0],f=c[4],h=c[8],u=c[1],d=c[5],m=c[9],_=c[2],g=c[6],p=c[10];if(Math.abs(f-u)<.01&&Math.abs(h-_)<.01&&Math.abs(m-g)<.01){if(Math.abs(f+u)<.1&&Math.abs(h+_)<.1&&Math.abs(m+g)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const M=(l+1)/2,v=(d+1)/2,w=(p+1)/2,A=(f+u)/4,T=(h+_)/4,R=(m+g)/4;return M>v&&M>w?M<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(M),r=A/i,s=T/i):v>w?v<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(v),i=A/r,s=R/r):w<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(w),i=T/s,r=R/s),this.set(i,r,s,t),this}let x=Math.sqrt((g-m)*(g-m)+(h-_)*(h-_)+(u-f)*(u-f));return Math.abs(x)<.001&&(x=1),this.x=(g-m)/x,this.y=(h-_)/x,this.z=(u-f)/x,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this.z=Je(this.z,e.z,t.z),this.w=Je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this.z=Je(this.z,e,t),this.w=Je(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Om extends is{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Hn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Ct(0,0,e,t),this.scissorTest=!1,this.viewport=new Ct(0,0,e,t);const r={width:e,height:t,depth:i.depth},s=new en(r);this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){const t={minFilter:Hn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new Wc(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class xi extends Om{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class zf extends en{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=ur,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Bm extends en{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=ur,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Pn{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Un.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Un.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Un.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Un):Un.fromBufferAttribute(s,o),Un.applyMatrix4(e.matrixWorld),this.expandByPoint(Un);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),so.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),so.copy(i.boundingBox)),so.applyMatrix4(e.matrixWorld),this.union(so)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Un),Un.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(hs),oo.subVectors(this.max,hs),Mr.subVectors(e.a,hs),yr.subVectors(e.b,hs),Sr.subVectors(e.c,hs),Si.subVectors(yr,Mr),Ei.subVectors(Sr,yr),Wi.subVectors(Mr,Sr);let t=[0,-Si.z,Si.y,0,-Ei.z,Ei.y,0,-Wi.z,Wi.y,Si.z,0,-Si.x,Ei.z,0,-Ei.x,Wi.z,0,-Wi.x,-Si.y,Si.x,0,-Ei.y,Ei.x,0,-Wi.y,Wi.x,0];return!Ca(t,Mr,yr,Sr,oo)||(t=[1,0,0,0,1,0,0,0,1],!Ca(t,Mr,yr,Sr,oo))?!1:(ao.crossVectors(Si,Ei),t=[ao.x,ao.y,ao.z],Ca(t,Mr,yr,Sr,oo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Un).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Un).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(oi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),oi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),oi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),oi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),oi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),oi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),oi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),oi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(oi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const oi=[new F,new F,new F,new F,new F,new F,new F,new F],Un=new F,so=new Pn,Mr=new F,yr=new F,Sr=new F,Si=new F,Ei=new F,Wi=new F,hs=new F,oo=new F,ao=new F,Xi=new F;function Ca(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){Xi.fromArray(n,s);const a=r.x*Math.abs(Xi.x)+r.y*Math.abs(Xi.y)+r.z*Math.abs(Xi.z),c=e.dot(Xi),l=t.dot(Xi),f=i.dot(Xi);if(Math.max(-Math.max(c,l,f),Math.min(c,l,f))>a)return!1}return!0}const km=new Pn,fs=new F,Pa=new F;class gr{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):km.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;fs.subVectors(e,this.center);const t=fs.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(fs,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Pa.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(fs.copy(e.center).add(Pa)),this.expandByPoint(fs.copy(e.center).sub(Pa))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const ai=new F,Ia=new F,lo=new F,bi=new F,Da=new F,co=new F,La=new F;class Xc{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ai)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=ai.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ai.copy(this.origin).addScaledVector(this.direction,t),ai.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Ia.copy(e).add(t).multiplyScalar(.5),lo.copy(t).sub(e).normalize(),bi.copy(this.origin).sub(Ia);const s=e.distanceTo(t)*.5,o=-this.direction.dot(lo),a=bi.dot(this.direction),c=-bi.dot(lo),l=bi.lengthSq(),f=Math.abs(1-o*o);let h,u,d,m;if(f>0)if(h=o*c-a,u=o*a-c,m=s*f,h>=0)if(u>=-m)if(u<=m){const _=1/f;h*=_,u*=_,d=h*(h+o*u+2*a)+u*(o*h+u+2*c)+l}else u=s,h=Math.max(0,-(o*u+a)),d=-h*h+u*(u+2*c)+l;else u=-s,h=Math.max(0,-(o*u+a)),d=-h*h+u*(u+2*c)+l;else u<=-m?(h=Math.max(0,-(-o*s+a)),u=h>0?-s:Math.min(Math.max(-s,-c),s),d=-h*h+u*(u+2*c)+l):u<=m?(h=0,u=Math.min(Math.max(-s,-c),s),d=u*(u+2*c)+l):(h=Math.max(0,-(o*s+a)),u=h>0?s:Math.min(Math.max(-s,-c),s),d=-h*h+u*(u+2*c)+l);else u=o>0?-s:s,h=Math.max(0,-(o*u+a)),d=-h*h+u*(u+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(Ia).addScaledVector(lo,u),d}intersectSphere(e,t){ai.subVectors(e.center,this.origin);const i=ai.dot(this.direction),r=ai.dot(ai)-i*i,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,c;const l=1/this.direction.x,f=1/this.direction.y,h=1/this.direction.z,u=this.origin;return l>=0?(i=(e.min.x-u.x)*l,r=(e.max.x-u.x)*l):(i=(e.max.x-u.x)*l,r=(e.min.x-u.x)*l),f>=0?(s=(e.min.y-u.y)*f,o=(e.max.y-u.y)*f):(s=(e.max.y-u.y)*f,o=(e.min.y-u.y)*f),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),h>=0?(a=(e.min.z-u.z)*h,c=(e.max.z-u.z)*h):(a=(e.max.z-u.z)*h,c=(e.min.z-u.z)*h),i>c||a>r)||((a>i||i!==i)&&(i=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,ai)!==null}intersectTriangle(e,t,i,r,s){Da.subVectors(t,e),co.subVectors(i,e),La.crossVectors(Da,co);let o=this.direction.dot(La),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;bi.subVectors(this.origin,e);const c=a*this.direction.dot(co.crossVectors(bi,co));if(c<0)return null;const l=a*this.direction.dot(Da.cross(bi));if(l<0||c+l>o)return null;const f=-a*bi.dot(La);return f<0?null:this.at(f/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class dt{constructor(e,t,i,r,s,o,a,c,l,f,h,u,d,m,_,g){dt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,c,l,f,h,u,d,m,_,g)}set(e,t,i,r,s,o,a,c,l,f,h,u,d,m,_,g){const p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=r,p[1]=s,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=f,p[10]=h,p[14]=u,p[3]=d,p[7]=m,p[11]=_,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new dt().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,r=1/Er.setFromMatrixColumn(e,0).length(),s=1/Er.setFromMatrixColumn(e,1).length(),o=1/Er.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(r),l=Math.sin(r),f=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){const u=o*f,d=o*h,m=a*f,_=a*h;t[0]=c*f,t[4]=-c*h,t[8]=l,t[1]=d+m*l,t[5]=u-_*l,t[9]=-a*c,t[2]=_-u*l,t[6]=m+d*l,t[10]=o*c}else if(e.order==="YXZ"){const u=c*f,d=c*h,m=l*f,_=l*h;t[0]=u+_*a,t[4]=m*a-d,t[8]=o*l,t[1]=o*h,t[5]=o*f,t[9]=-a,t[2]=d*a-m,t[6]=_+u*a,t[10]=o*c}else if(e.order==="ZXY"){const u=c*f,d=c*h,m=l*f,_=l*h;t[0]=u-_*a,t[4]=-o*h,t[8]=m+d*a,t[1]=d+m*a,t[5]=o*f,t[9]=_-u*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){const u=o*f,d=o*h,m=a*f,_=a*h;t[0]=c*f,t[4]=m*l-d,t[8]=u*l+_,t[1]=c*h,t[5]=_*l+u,t[9]=d*l-m,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){const u=o*c,d=o*l,m=a*c,_=a*l;t[0]=c*f,t[4]=_-u*h,t[8]=m*h+d,t[1]=h,t[5]=o*f,t[9]=-a*f,t[2]=-l*f,t[6]=d*h+m,t[10]=u-_*h}else if(e.order==="XZY"){const u=o*c,d=o*l,m=a*c,_=a*l;t[0]=c*f,t[4]=-h,t[8]=l*f,t[1]=u*h+_,t[5]=o*f,t[9]=d*h-m,t[2]=m*h-d,t[6]=a*f,t[10]=_*h+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Hm,e,Gm)}lookAt(e,t,i){const r=this.elements;return pn.subVectors(e,t),pn.lengthSq()===0&&(pn.z=1),pn.normalize(),Ti.crossVectors(i,pn),Ti.lengthSq()===0&&(Math.abs(i.z)===1?pn.x+=1e-4:pn.z+=1e-4,pn.normalize(),Ti.crossVectors(i,pn)),Ti.normalize(),uo.crossVectors(pn,Ti),r[0]=Ti.x,r[4]=uo.x,r[8]=pn.x,r[1]=Ti.y,r[5]=uo.y,r[9]=pn.y,r[2]=Ti.z,r[6]=uo.z,r[10]=pn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],f=i[1],h=i[5],u=i[9],d=i[13],m=i[2],_=i[6],g=i[10],p=i[14],x=i[3],M=i[7],v=i[11],w=i[15],A=r[0],T=r[4],R=r[8],y=r[12],S=r[1],I=r[5],L=r[9],H=r[13],V=r[2],X=r[6],$=r[10],Q=r[14],W=r[3],le=r[7],he=r[11],Ee=r[15];return s[0]=o*A+a*S+c*V+l*W,s[4]=o*T+a*I+c*X+l*le,s[8]=o*R+a*L+c*$+l*he,s[12]=o*y+a*H+c*Q+l*Ee,s[1]=f*A+h*S+u*V+d*W,s[5]=f*T+h*I+u*X+d*le,s[9]=f*R+h*L+u*$+d*he,s[13]=f*y+h*H+u*Q+d*Ee,s[2]=m*A+_*S+g*V+p*W,s[6]=m*T+_*I+g*X+p*le,s[10]=m*R+_*L+g*$+p*he,s[14]=m*y+_*H+g*Q+p*Ee,s[3]=x*A+M*S+v*V+w*W,s[7]=x*T+M*I+v*X+w*le,s[11]=x*R+M*L+v*$+w*he,s[15]=x*y+M*H+v*Q+w*Ee,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],c=e[9],l=e[13],f=e[2],h=e[6],u=e[10],d=e[14],m=e[3],_=e[7],g=e[11],p=e[15];return m*(+s*c*h-r*l*h-s*a*u+i*l*u+r*a*d-i*c*d)+_*(+t*c*d-t*l*u+s*o*u-r*o*d+r*l*f-s*c*f)+g*(+t*l*h-t*a*d-s*o*h+i*o*d+s*a*f-i*l*f)+p*(-r*a*f-t*c*h+t*a*u+r*o*h-i*o*u+i*c*f)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],f=e[8],h=e[9],u=e[10],d=e[11],m=e[12],_=e[13],g=e[14],p=e[15],x=h*g*l-_*u*l+_*c*d-a*g*d-h*c*p+a*u*p,M=m*u*l-f*g*l-m*c*d+o*g*d+f*c*p-o*u*p,v=f*_*l-m*h*l+m*a*d-o*_*d-f*a*p+o*h*p,w=m*h*c-f*_*c-m*a*u+o*_*u+f*a*g-o*h*g,A=t*x+i*M+r*v+s*w;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/A;return e[0]=x*T,e[1]=(_*u*s-h*g*s-_*r*d+i*g*d+h*r*p-i*u*p)*T,e[2]=(a*g*s-_*c*s+_*r*l-i*g*l-a*r*p+i*c*p)*T,e[3]=(h*c*s-a*u*s-h*r*l+i*u*l+a*r*d-i*c*d)*T,e[4]=M*T,e[5]=(f*g*s-m*u*s+m*r*d-t*g*d-f*r*p+t*u*p)*T,e[6]=(m*c*s-o*g*s-m*r*l+t*g*l+o*r*p-t*c*p)*T,e[7]=(o*u*s-f*c*s+f*r*l-t*u*l-o*r*d+t*c*d)*T,e[8]=v*T,e[9]=(m*h*s-f*_*s-m*i*d+t*_*d+f*i*p-t*h*p)*T,e[10]=(o*_*s-m*a*s+m*i*l-t*_*l-o*i*p+t*a*p)*T,e[11]=(f*a*s-o*h*s-f*i*l+t*h*l+o*i*d-t*a*d)*T,e[12]=w*T,e[13]=(f*_*r-m*h*r+m*i*u-t*_*u-f*i*g+t*h*g)*T,e[14]=(m*a*r-o*_*r-m*i*c+t*_*c+o*i*g-t*a*g)*T,e[15]=(o*h*r-f*a*r+f*i*c-t*h*c-o*i*u+t*a*u)*T,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,c=e.z,l=s*o,f=s*a;return this.set(l*o+i,l*a-r*c,l*c+r*a,0,l*a+r*c,f*a+i,f*c-r*o,0,l*c-r*a,f*c+r*o,s*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,o=t._y,a=t._z,c=t._w,l=s+s,f=o+o,h=a+a,u=s*l,d=s*f,m=s*h,_=o*f,g=o*h,p=a*h,x=c*l,M=c*f,v=c*h,w=i.x,A=i.y,T=i.z;return r[0]=(1-(_+p))*w,r[1]=(d+v)*w,r[2]=(m-M)*w,r[3]=0,r[4]=(d-v)*A,r[5]=(1-(u+p))*A,r[6]=(g+x)*A,r[7]=0,r[8]=(m+M)*T,r[9]=(g-x)*T,r[10]=(1-(u+_))*T,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;let s=Er.set(r[0],r[1],r[2]).length();const o=Er.set(r[4],r[5],r[6]).length(),a=Er.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Nn.copy(this);const l=1/s,f=1/o,h=1/a;return Nn.elements[0]*=l,Nn.elements[1]*=l,Nn.elements[2]*=l,Nn.elements[4]*=f,Nn.elements[5]*=f,Nn.elements[6]*=f,Nn.elements[8]*=h,Nn.elements[9]*=h,Nn.elements[10]*=h,t.setFromRotationMatrix(Nn),i.x=s,i.y=o,i.z=a,this}makePerspective(e,t,i,r,s,o,a=Qn,c=!1){const l=this.elements,f=2*s/(t-e),h=2*s/(i-r),u=(t+e)/(t-e),d=(i+r)/(i-r);let m,_;if(c)m=s/(o-s),_=o*s/(o-s);else if(a===Qn)m=-(o+s)/(o-s),_=-2*o*s/(o-s);else if(a===Xo)m=-o/(o-s),_=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=f,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=Qn,c=!1){const l=this.elements,f=2/(t-e),h=2/(i-r),u=-(t+e)/(t-e),d=-(i+r)/(i-r);let m,_;if(c)m=1/(o-s),_=o/(o-s);else if(a===Qn)m=-2/(o-s),_=-(o+s)/(o-s);else if(a===Xo)m=-1/(o-s),_=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=f,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=h,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=m,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const Er=new F,Nn=new dt,Hm=new F(0,0,0),Gm=new F(1,1,1),Ti=new F,uo=new F,pn=new F,Ou=new dt,Bu=new Zs;class In{constructor(e=0,t=0,i=0,r=In.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],f=r[9],h=r[2],u=r[6],d=r[10];switch(t){case"XYZ":this._y=Math.asin(Je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Je(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(Je(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Je(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Je(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,l),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-f,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Ou.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ou,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Bu.setFromEuler(this),this.setFromQuaternion(Bu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}In.DEFAULT_ORDER="XYZ";class qc{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Vm=0;const ku=new F,br=new Zs,li=new dt,ho=new F,ds=new F,Wm=new F,Xm=new Zs,Hu=new F(1,0,0),Gu=new F(0,1,0),Vu=new F(0,0,1),Wu={type:"added"},qm={type:"removed"},Tr={type:"childadded",child:null},Ua={type:"childremoved",child:null};class Dt extends is{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Vm++}),this.uuid=rs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Dt.DEFAULT_UP.clone();const e=new F,t=new In,i=new Zs,r=new F(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new dt},normalMatrix:{value:new Xe}}),this.matrix=new dt,this.matrixWorld=new dt,this.matrixAutoUpdate=Dt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Dt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new qc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return br.setFromAxisAngle(e,t),this.quaternion.multiply(br),this}rotateOnWorldAxis(e,t){return br.setFromAxisAngle(e,t),this.quaternion.premultiply(br),this}rotateX(e){return this.rotateOnAxis(Hu,e)}rotateY(e){return this.rotateOnAxis(Gu,e)}rotateZ(e){return this.rotateOnAxis(Vu,e)}translateOnAxis(e,t){return ku.copy(e).applyQuaternion(this.quaternion),this.position.add(ku.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Hu,e)}translateY(e){return this.translateOnAxis(Gu,e)}translateZ(e){return this.translateOnAxis(Vu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(li.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?ho.copy(e):ho.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),ds.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?li.lookAt(ds,ho,this.up):li.lookAt(ho,ds,this.up),this.quaternion.setFromRotationMatrix(li),r&&(li.extractRotation(r.matrixWorld),br.setFromRotationMatrix(li),this.quaternion.premultiply(br.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Wu),Tr.child=e,this.dispatchEvent(Tr),Tr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(qm),Ua.child=e,this.dispatchEvent(Ua),Ua.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),li.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),li.multiply(e.parent.matrixWorld)),e.applyMatrix4(li),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Wu),Tr.child=e,this.dispatchEvent(Tr),Tr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ds,e,Wm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ds,Xm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,f=c.length;l<f;l++){const h=c[l];s(e.shapes,h)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(e.materials,this.material[c]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];r.animations.push(s(e.animations,c))}}if(t){const a=o(e.geometries),c=o(e.materials),l=o(e.textures),f=o(e.images),h=o(e.shapes),u=o(e.skeletons),d=o(e.animations),m=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),f.length>0&&(i.images=f),h.length>0&&(i.shapes=h),u.length>0&&(i.skeletons=u),d.length>0&&(i.animations=d),m.length>0&&(i.nodes=m)}return i.object=r,i;function o(a){const c=[];for(const l in a){const f=a[l];delete f.metadata,c.push(f)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}}Dt.DEFAULT_UP=new F(0,1,0);Dt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Dt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Fn=new F,ci=new F,Na=new F,ui=new F,wr=new F,Ar=new F,Xu=new F,Fa=new F,za=new F,Oa=new F,Ba=new Ct,ka=new Ct,Ha=new Ct;class Bn{constructor(e=new F,t=new F,i=new F){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Fn.subVectors(e,t),r.cross(Fn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Fn.subVectors(r,t),ci.subVectors(i,t),Na.subVectors(e,t);const o=Fn.dot(Fn),a=Fn.dot(ci),c=Fn.dot(Na),l=ci.dot(ci),f=ci.dot(Na),h=o*l-a*a;if(h===0)return s.set(0,0,0),null;const u=1/h,d=(l*c-a*f)*u,m=(o*f-a*c)*u;return s.set(1-d-m,m,d)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,ui)===null?!1:ui.x>=0&&ui.y>=0&&ui.x+ui.y<=1}static getInterpolation(e,t,i,r,s,o,a,c){return this.getBarycoord(e,t,i,r,ui)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,ui.x),c.addScaledVector(o,ui.y),c.addScaledVector(a,ui.z),c)}static getInterpolatedAttribute(e,t,i,r,s,o){return Ba.setScalar(0),ka.setScalar(0),Ha.setScalar(0),Ba.fromBufferAttribute(e,t),ka.fromBufferAttribute(e,i),Ha.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Ba,s.x),o.addScaledVector(ka,s.y),o.addScaledVector(Ha,s.z),o}static isFrontFacing(e,t,i,r){return Fn.subVectors(i,t),ci.subVectors(e,t),Fn.cross(ci).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Fn.subVectors(this.c,this.b),ci.subVectors(this.a,this.b),Fn.cross(ci).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Bn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Bn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return Bn.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return Bn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Bn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let o,a;wr.subVectors(r,i),Ar.subVectors(s,i),Fa.subVectors(e,i);const c=wr.dot(Fa),l=Ar.dot(Fa);if(c<=0&&l<=0)return t.copy(i);za.subVectors(e,r);const f=wr.dot(za),h=Ar.dot(za);if(f>=0&&h<=f)return t.copy(r);const u=c*h-f*l;if(u<=0&&c>=0&&f<=0)return o=c/(c-f),t.copy(i).addScaledVector(wr,o);Oa.subVectors(e,s);const d=wr.dot(Oa),m=Ar.dot(Oa);if(m>=0&&d<=m)return t.copy(s);const _=d*l-c*m;if(_<=0&&l>=0&&m<=0)return a=l/(l-m),t.copy(i).addScaledVector(Ar,a);const g=f*m-d*h;if(g<=0&&h-f>=0&&d-m>=0)return Xu.subVectors(s,r),a=(h-f)/(h-f+(d-m)),t.copy(r).addScaledVector(Xu,a);const p=1/(g+_+u);return o=_*p,a=u*p,t.copy(i).addScaledVector(wr,o).addScaledVector(Ar,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Of={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},wi={h:0,s:0,l:0},fo={h:0,s:0,l:0};function Ga(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class $e{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=cn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ot.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=ot.workingColorSpace){return this.r=e,this.g=t,this.b=i,ot.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=ot.workingColorSpace){if(e=Vc(e,1),t=Je(t,0,1),i=Je(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=Ga(o,s,e+1/3),this.g=Ga(o,s,e),this.b=Ga(o,s,e-1/3)}return ot.colorSpaceToWorking(this,r),this}setStyle(e,t=cn){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=cn){const i=Of[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=vi(e.r),this.g=vi(e.g),this.b=vi(e.b),this}copyLinearToSRGB(e){return this.r=Wr(e.r),this.g=Wr(e.g),this.b=Wr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=cn){return ot.workingToColorSpace(Jt.copy(this),e),Math.round(Je(Jt.r*255,0,255))*65536+Math.round(Je(Jt.g*255,0,255))*256+Math.round(Je(Jt.b*255,0,255))}getHexString(e=cn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ot.workingColorSpace){ot.workingToColorSpace(Jt.copy(this),t);const i=Jt.r,r=Jt.g,s=Jt.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let c,l;const f=(a+o)/2;if(a===o)c=0,l=0;else{const h=o-a;switch(l=f<=.5?h/(o+a):h/(2-o-a),o){case i:c=(r-s)/h+(r<s?6:0);break;case r:c=(s-i)/h+2;break;case s:c=(i-r)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=f,e}getRGB(e,t=ot.workingColorSpace){return ot.workingToColorSpace(Jt.copy(this),t),e.r=Jt.r,e.g=Jt.g,e.b=Jt.b,e}getStyle(e=cn){ot.workingToColorSpace(Jt.copy(this),e);const t=Jt.r,i=Jt.g,r=Jt.b;return e!==cn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(wi),this.setHSL(wi.h+e,wi.s+t,wi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(wi),e.getHSL(fo);const i=Us(wi.h,fo.h,t),r=Us(wi.s,fo.s,t),s=Us(wi.l,fo.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Jt=new $e;$e.NAMES=Of;let Ym=0;class ss extends is{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ym++}),this.uuid=rs(),this.name="",this.type="Material",this.blending=Vr,this.side=Bi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ml,this.blendDst=yl,this.blendEquation=Qi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $e(0,0,0),this.blendAlpha=0,this.depthFunc=jr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Pu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=vr,this.stencilZFail=vr,this.stencilZPass=vr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Vr&&(i.blending=this.blending),this.side!==Bi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Ml&&(i.blendSrc=this.blendSrc),this.blendDst!==yl&&(i.blendDst=this.blendDst),this.blendEquation!==Qi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==jr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Pu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==vr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==vr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==vr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const c=s[a];delete c.metadata,o.push(c)}return o}if(t){const s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class sn extends ss{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new $e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.combine=Nc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Lt=new F,po=new Ke;let $m=0;class Cn{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:$m++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Iu,this.updateRanges=[],this.gpuType=Jn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)po.fromBufferAttribute(this,t),po.applyMatrix3(e),this.setXY(t,po.x,po.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Lt.fromBufferAttribute(this,t),Lt.applyMatrix3(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Lt.fromBufferAttribute(this,t),Lt.applyMatrix4(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Lt.fromBufferAttribute(this,t),Lt.applyNormalMatrix(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Lt.fromBufferAttribute(this,t),Lt.transformDirection(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Ur(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=nn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ur(t,this.array)),t}setX(e,t){return this.normalized&&(t=nn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ur(t,this.array)),t}setY(e,t){return this.normalized&&(t=nn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ur(t,this.array)),t}setZ(e,t){return this.normalized&&(t=nn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ur(t,this.array)),t}setW(e,t){return this.normalized&&(t=nn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=nn(t,this.array),i=nn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=nn(t,this.array),i=nn(i,this.array),r=nn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=nn(t,this.array),i=nn(i,this.array),r=nn(r,this.array),s=nn(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Iu&&(e.usage=this.usage),e}}class Bf extends Cn{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class kf extends Cn{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class Mt extends Cn{constructor(e,t,i){super(new Float32Array(e),t,i)}}let jm=0;const Tn=new dt,Va=new Dt,Rr=new F,mn=new Pn,ps=new Pn,Wt=new F;class on extends is{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:jm++}),this.uuid=rs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ff(e)?kf:Bf)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Xe().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Tn.makeRotationFromQuaternion(e),this.applyMatrix4(Tn),this}rotateX(e){return Tn.makeRotationX(e),this.applyMatrix4(Tn),this}rotateY(e){return Tn.makeRotationY(e),this.applyMatrix4(Tn),this}rotateZ(e){return Tn.makeRotationZ(e),this.applyMatrix4(Tn),this}translate(e,t,i){return Tn.makeTranslation(e,t,i),this.applyMatrix4(Tn),this}scale(e,t,i){return Tn.makeScale(e,t,i),this.applyMatrix4(Tn),this}lookAt(e){return Va.lookAt(e),Va.updateMatrix(),this.applyMatrix4(Va.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Rr).negate(),this.translate(Rr.x,Rr.y,Rr.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Mt(i,3))}else{const i=Math.min(e.length,t.count);for(let r=0;r<i;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Pn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];mn.setFromBufferAttribute(s),this.morphTargetsRelative?(Wt.addVectors(this.boundingBox.min,mn.min),this.boundingBox.expandByPoint(Wt),Wt.addVectors(this.boundingBox.max,mn.max),this.boundingBox.expandByPoint(Wt)):(this.boundingBox.expandByPoint(mn.min),this.boundingBox.expandByPoint(mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new gr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){const i=this.boundingSphere.center;if(mn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const a=t[s];ps.setFromBufferAttribute(a),this.morphTargetsRelative?(Wt.addVectors(mn.min,ps.min),mn.expandByPoint(Wt),Wt.addVectors(mn.max,ps.max),mn.expandByPoint(Wt)):(mn.expandByPoint(ps.min),mn.expandByPoint(ps.max))}mn.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)Wt.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Wt));if(t)for(let s=0,o=t.length;s<o;s++){const a=t[s],c=this.morphTargetsRelative;for(let l=0,f=a.count;l<f;l++)Wt.fromBufferAttribute(a,l),c&&(Rr.fromBufferAttribute(e,l),Wt.add(Rr)),r=Math.max(r,i.distanceToSquared(Wt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Cn(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let R=0;R<i.count;R++)a[R]=new F,c[R]=new F;const l=new F,f=new F,h=new F,u=new Ke,d=new Ke,m=new Ke,_=new F,g=new F;function p(R,y,S){l.fromBufferAttribute(i,R),f.fromBufferAttribute(i,y),h.fromBufferAttribute(i,S),u.fromBufferAttribute(s,R),d.fromBufferAttribute(s,y),m.fromBufferAttribute(s,S),f.sub(l),h.sub(l),d.sub(u),m.sub(u);const I=1/(d.x*m.y-m.x*d.y);isFinite(I)&&(_.copy(f).multiplyScalar(m.y).addScaledVector(h,-d.y).multiplyScalar(I),g.copy(h).multiplyScalar(d.x).addScaledVector(f,-m.x).multiplyScalar(I),a[R].add(_),a[y].add(_),a[S].add(_),c[R].add(g),c[y].add(g),c[S].add(g))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let R=0,y=x.length;R<y;++R){const S=x[R],I=S.start,L=S.count;for(let H=I,V=I+L;H<V;H+=3)p(e.getX(H+0),e.getX(H+1),e.getX(H+2))}const M=new F,v=new F,w=new F,A=new F;function T(R){w.fromBufferAttribute(r,R),A.copy(w);const y=a[R];M.copy(y),M.sub(w.multiplyScalar(w.dot(y))).normalize(),v.crossVectors(A,y);const I=v.dot(c[R])<0?-1:1;o.setXYZW(R,M.x,M.y,M.z,I)}for(let R=0,y=x.length;R<y;++R){const S=x[R],I=S.start,L=S.count;for(let H=I,V=I+L;H<V;H+=3)T(e.getX(H+0)),T(e.getX(H+1)),T(e.getX(H+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Cn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,d=i.count;u<d;u++)i.setXYZ(u,0,0,0);const r=new F,s=new F,o=new F,a=new F,c=new F,l=new F,f=new F,h=new F;if(e)for(let u=0,d=e.count;u<d;u+=3){const m=e.getX(u+0),_=e.getX(u+1),g=e.getX(u+2);r.fromBufferAttribute(t,m),s.fromBufferAttribute(t,_),o.fromBufferAttribute(t,g),f.subVectors(o,s),h.subVectors(r,s),f.cross(h),a.fromBufferAttribute(i,m),c.fromBufferAttribute(i,_),l.fromBufferAttribute(i,g),a.add(f),c.add(f),l.add(f),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(_,c.x,c.y,c.z),i.setXYZ(g,l.x,l.y,l.z)}else for(let u=0,d=t.count;u<d;u+=3)r.fromBufferAttribute(t,u+0),s.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),f.subVectors(o,s),h.subVectors(r,s),f.cross(h),i.setXYZ(u+0,f.x,f.y,f.z),i.setXYZ(u+1,f.x,f.y,f.z),i.setXYZ(u+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Wt.fromBufferAttribute(e,t),Wt.normalize(),e.setXYZ(t,Wt.x,Wt.y,Wt.z)}toNonIndexed(){function e(a,c){const l=a.array,f=a.itemSize,h=a.normalized,u=new l.constructor(c.length*f);let d=0,m=0;for(let _=0,g=c.length;_<g;_++){a.isInterleavedBufferAttribute?d=c[_]*a.data.stride+a.offset:d=c[_]*f;for(let p=0;p<f;p++)u[m++]=l[d++]}return new Cn(u,f,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new on,i=this.index.array,r=this.attributes;for(const a in r){const c=r[a],l=e(c,i);t.setAttribute(a,l)}const s=this.morphAttributes;for(const a in s){const c=[],l=s[a];for(let f=0,h=l.length;f<h;f++){const u=l[f],d=e(u,i);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const c in i){const l=i[c];e.data.attributes[c]=l.toJSON(e.data)}const r={};let s=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],f=[];for(let h=0,u=l.length;h<u;h++){const d=l[h];f.push(d.toJSON(e.data))}f.length>0&&(r[c]=f,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const l in r){const f=r[l];this.setAttribute(l,f.clone(t))}const s=e.morphAttributes;for(const l in s){const f=[],h=s[l];for(let u=0,d=h.length;u<d;u++)f.push(h[u].clone(t));this.morphAttributes[l]=f}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let l=0,f=o.length;l<f;l++){const h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const qu=new dt,qi=new Xc,mo=new gr,Yu=new F,go=new F,_o=new F,vo=new F,Wa=new F,xo=new F,$u=new F,Mo=new F;class Nt extends Dt{constructor(e=new on,t=new sn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){xo.set(0,0,0);for(let c=0,l=s.length;c<l;c++){const f=a[c],h=s[c];f!==0&&(Wa.fromBufferAttribute(h,e),o?xo.addScaledVector(Wa,f):xo.addScaledVector(Wa.sub(t),f))}t.add(xo)}return t}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),mo.copy(i.boundingSphere),mo.applyMatrix4(s),qi.copy(e.ray).recast(e.near),!(mo.containsPoint(qi.origin)===!1&&(qi.intersectSphere(mo,Yu)===null||qi.origin.distanceToSquared(Yu)>(e.far-e.near)**2))&&(qu.copy(s).invert(),qi.copy(e.ray).applyMatrix4(qu),!(i.boundingBox!==null&&qi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,qi)))}_computeIntersections(e,t,i){let r;const s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,f=s.attributes.uv1,h=s.attributes.normal,u=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,_=u.length;m<_;m++){const g=u[m],p=o[g.materialIndex],x=Math.max(g.start,d.start),M=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let v=x,w=M;v<w;v+=3){const A=a.getX(v),T=a.getX(v+1),R=a.getX(v+2);r=yo(this,p,e,i,l,f,h,A,T,R),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{const m=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let g=m,p=_;g<p;g+=3){const x=a.getX(g),M=a.getX(g+1),v=a.getX(g+2);r=yo(this,o,e,i,l,f,h,x,M,v),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,_=u.length;m<_;m++){const g=u[m],p=o[g.materialIndex],x=Math.max(g.start,d.start),M=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let v=x,w=M;v<w;v+=3){const A=v,T=v+1,R=v+2;r=yo(this,p,e,i,l,f,h,A,T,R),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{const m=Math.max(0,d.start),_=Math.min(c.count,d.start+d.count);for(let g=m,p=_;g<p;g+=3){const x=g,M=g+1,v=g+2;r=yo(this,o,e,i,l,f,h,x,M,v),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}}}function Km(n,e,t,i,r,s,o,a){let c;if(e.side===hn?c=i.intersectTriangle(o,s,r,!0,a):c=i.intersectTriangle(r,s,o,e.side===Bi,a),c===null)return null;Mo.copy(a),Mo.applyMatrix4(n.matrixWorld);const l=t.ray.origin.distanceTo(Mo);return l<t.near||l>t.far?null:{distance:l,point:Mo.clone(),object:n}}function yo(n,e,t,i,r,s,o,a,c,l){n.getVertexPosition(a,go),n.getVertexPosition(c,_o),n.getVertexPosition(l,vo);const f=Km(n,e,t,i,go,_o,vo,$u);if(f){const h=new F;Bn.getBarycoord($u,go,_o,vo,h),r&&(f.uv=Bn.getInterpolatedAttribute(r,a,c,l,h,new Ke)),s&&(f.uv1=Bn.getInterpolatedAttribute(s,a,c,l,h,new Ke)),o&&(f.normal=Bn.getInterpolatedAttribute(o,a,c,l,h,new F),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));const u={a,b:c,c:l,normal:new F,materialIndex:0};Bn.getNormal(go,_o,vo,u.normal),f.face=u,f.barycoord=h}return f}class ii extends on{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const c=[],l=[],f=[],h=[];let u=0,d=0;m("z","y","x",-1,-1,i,t,e,o,s,0),m("z","y","x",1,-1,i,t,-e,o,s,1),m("x","z","y",1,1,e,i,t,r,o,2),m("x","z","y",1,-1,e,i,-t,r,o,3),m("x","y","z",1,-1,e,t,i,r,s,4),m("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(c),this.setAttribute("position",new Mt(l,3)),this.setAttribute("normal",new Mt(f,3)),this.setAttribute("uv",new Mt(h,2));function m(_,g,p,x,M,v,w,A,T,R,y){const S=v/T,I=w/R,L=v/2,H=w/2,V=A/2,X=T+1,$=R+1;let Q=0,W=0;const le=new F;for(let he=0;he<$;he++){const Ee=he*I-H;for(let He=0;He<X;He++){const it=He*S-L;le[_]=it*x,le[g]=Ee*M,le[p]=V,l.push(le.x,le.y,le.z),le[_]=0,le[g]=0,le[p]=A>0?1:-1,f.push(le.x,le.y,le.z),h.push(He/T),h.push(1-he/R),Q+=1}}for(let he=0;he<R;he++)for(let Ee=0;Ee<T;Ee++){const He=u+Ee+X*he,it=u+Ee+X*(he+1),at=u+(Ee+1)+X*(he+1),Qe=u+(Ee+1)+X*he;c.push(He,it,Qe),c.push(it,at,Qe),W+=6}a.addGroup(d,W,y),d+=W,u+=Q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ii(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Qr(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function rn(n){const e={};for(let t=0;t<n.length;t++){const i=Qr(n[t]);for(const r in i)e[r]=i[r]}return e}function Zm(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Hf(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ot.workingColorSpace}const Jm={clone:Qr,merge:rn};var Qm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,e0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Mi extends ss{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Qm,this.fragmentShader=e0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Qr(e.uniforms),this.uniformsGroups=Zm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class Gf extends Dt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new dt,this.projectionMatrix=new dt,this.projectionMatrixInverse=new dt,this.coordinateSystem=Qn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ai=new F,ju=new Ke,Ku=new Ke;class wn extends Gf{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Xs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Ls*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Xs*2*Math.atan(Math.tan(Ls*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ai.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ai.x,Ai.y).multiplyScalar(-e/Ai.z),Ai.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ai.x,Ai.y).multiplyScalar(-e/Ai.z)}getViewSize(e,t){return this.getViewBounds(e,ju,Ku),t.subVectors(Ku,ju)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Ls*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,t-=o.offsetY*i/l,r*=o.width/c,i*=o.height/l}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Cr=-90,Pr=1;class t0 extends Dt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new wn(Cr,Pr,e,t);r.layers=this.layers,this.add(r);const s=new wn(Cr,Pr,e,t);s.layers=this.layers,this.add(s);const o=new wn(Cr,Pr,e,t);o.layers=this.layers,this.add(o);const a=new wn(Cr,Pr,e,t);a.layers=this.layers,this.add(a);const c=new wn(Cr,Pr,e,t);c.layers=this.layers,this.add(c);const l=new wn(Cr,Pr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,c]=t;for(const l of t)this.remove(l);if(e===Qn)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Xo)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,c,l,f]=this.children,h=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,o),e.setRenderTarget(i,2,r),e.render(t,a),e.setRenderTarget(i,3,r),e.render(t,c),e.setRenderTarget(i,4,r),e.render(t,l),i.texture.generateMipmaps=_,e.setRenderTarget(i,5,r),e.render(t,f),e.setRenderTarget(h,u,d),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}}class Vf extends en{constructor(e=[],t=Kr,i,r,s,o,a,c,l,f){super(e,t,i,r,s,o,a,c,l,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class n0 extends xi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Vf(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new ii(5,5,5),s=new Mi({name:"CubemapFromEquirect",uniforms:Qr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:hn,blending:Fi});s.uniforms.tEquirect.value=t;const o=new Nt(r,s),a=t.minFilter;return t.minFilter===hr&&(t.minFilter=Hn),new t0(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}}class bs extends Dt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const i0={type:"move"};class Xa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new bs,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new bs,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new bs,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(const _ of e.hand.values()){const g=t.getJointPose(_,i),p=this._getHandJoint(l,_);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const f=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],u=f.position.distanceTo(h.position),d=.02,m=.005;l.inputState.pinching&&u>d+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=d-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(i0)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new bs;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}class Yc{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new $e(e),this.density=t}clone(){return new Yc(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class $c extends Dt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new In,this.environmentIntensity=1,this.environmentRotation=new In,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Wf extends en{constructor(e=null,t=1,i=1,r,s,o,a,c,l=Sn,f=Sn,h,u){super(null,o,a,c,l,f,r,s,h,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Zu extends Cn{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Ir=new dt,Ju=new dt,So=[],Qu=new Pn,r0=new dt,ms=new Nt,gs=new gr;class ri extends Nt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Zu(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,r0)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Pn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ir),Qu.copy(e.boundingBox).applyMatrix4(Ir),this.boundingBox.union(Qu)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new gr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ir),gs.copy(e.boundingSphere).applyMatrix4(Ir),this.boundingSphere.union(gs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=e*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(e,t){const i=this.matrixWorld,r=this.count;if(ms.geometry=this.geometry,ms.material=this.material,ms.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),gs.copy(this.boundingSphere),gs.applyMatrix4(i),e.ray.intersectsSphere(gs)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Ir),Ju.multiplyMatrices(i,Ir),ms.matrixWorld=Ju,ms.raycast(e,So);for(let o=0,a=So.length;o<a;o++){const c=So[o];c.instanceId=s,c.object=this,t.push(c)}So.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Zu(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Wf(new Float32Array(r*this.count),r,this.count,ua,Jn));const s=this.morphTexture.source.data.data;let o=0;for(let l=0;l<i.length;l++)o+=i[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=r*e;s[c]=a,s.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const qa=new F,s0=new F,o0=new Xe;class Pi{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=qa.subVectors(i,t).cross(s0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(qa),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||o0.getNormalMatrix(e),r=this.coplanarPoint(qa).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Yi=new gr,a0=new Ke(.5,.5),Eo=new F;class ha{constructor(e=new Pi,t=new Pi,i=new Pi,r=new Pi,s=new Pi,o=new Pi){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Qn,i=!1){const r=this.planes,s=e.elements,o=s[0],a=s[1],c=s[2],l=s[3],f=s[4],h=s[5],u=s[6],d=s[7],m=s[8],_=s[9],g=s[10],p=s[11],x=s[12],M=s[13],v=s[14],w=s[15];if(r[0].setComponents(l-o,d-f,p-m,w-x).normalize(),r[1].setComponents(l+o,d+f,p+m,w+x).normalize(),r[2].setComponents(l+a,d+h,p+_,w+M).normalize(),r[3].setComponents(l-a,d-h,p-_,w-M).normalize(),i)r[4].setComponents(c,u,g,v).normalize(),r[5].setComponents(l-c,d-u,p-g,w-v).normalize();else if(r[4].setComponents(l-c,d-u,p-g,w-v).normalize(),t===Qn)r[5].setComponents(l+c,d+u,p+g,w+v).normalize();else if(t===Xo)r[5].setComponents(c,u,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Yi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Yi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Yi)}intersectsSprite(e){Yi.center.set(0,0,0);const t=a0.distanceTo(e.center);return Yi.radius=.7071067811865476+t,Yi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Yi)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(Eo.x=r.normal.x>0?e.max.x:e.min.x,Eo.y=r.normal.y>0?e.max.y:e.min.y,Eo.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Eo)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class fa extends en{constructor(e,t,i,r,s,o,a,c,l){super(e,t,i,r,s,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class da extends en{constructor(e,t,i=mr,r,s,o,a=Sn,c=Sn,l,f=Vs,h=1){if(f!==Vs&&f!==Ws)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:e,height:t,depth:h};super(u,r,s,o,a,c,f,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Wc(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Xf extends en{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Js extends on{constructor(e=1,t=1,i=1,r=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};const l=this;r=Math.floor(r),s=Math.floor(s);const f=[],h=[],u=[],d=[];let m=0;const _=[],g=i/2;let p=0;x(),o===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(f),this.setAttribute("position",new Mt(h,3)),this.setAttribute("normal",new Mt(u,3)),this.setAttribute("uv",new Mt(d,2));function x(){const v=new F,w=new F;let A=0;const T=(t-e)/i;for(let R=0;R<=s;R++){const y=[],S=R/s,I=S*(t-e)+e;for(let L=0;L<=r;L++){const H=L/r,V=H*c+a,X=Math.sin(V),$=Math.cos(V);w.x=I*X,w.y=-S*i+g,w.z=I*$,h.push(w.x,w.y,w.z),v.set(X,T,$).normalize(),u.push(v.x,v.y,v.z),d.push(H,1-S),y.push(m++)}_.push(y)}for(let R=0;R<r;R++)for(let y=0;y<s;y++){const S=_[y][R],I=_[y+1][R],L=_[y+1][R+1],H=_[y][R+1];(e>0||y!==0)&&(f.push(S,I,H),A+=3),(t>0||y!==s-1)&&(f.push(I,L,H),A+=3)}l.addGroup(p,A,0),p+=A}function M(v){const w=m,A=new Ke,T=new F;let R=0;const y=v===!0?e:t,S=v===!0?1:-1;for(let L=1;L<=r;L++)h.push(0,g*S,0),u.push(0,S,0),d.push(.5,.5),m++;const I=m;for(let L=0;L<=r;L++){const V=L/r*c+a,X=Math.cos(V),$=Math.sin(V);T.x=y*$,T.y=g*S,T.z=y*X,h.push(T.x,T.y,T.z),u.push(0,S,0),A.x=X*.5+.5,A.y=$*.5*S+.5,d.push(A.x,A.y),m++}for(let L=0;L<r;L++){const H=w+L,V=I+L;v===!0?f.push(V,V+1,H):f.push(V+1,V,H),R+=3}l.addGroup(p,R,v===!0?1:2),p+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Js(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Qs extends on{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};const s=[],o=[];a(r),l(i),f(),this.setAttribute("position",new Mt(s,3)),this.setAttribute("normal",new Mt(s.slice(),3)),this.setAttribute("uv",new Mt(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(x){const M=new F,v=new F,w=new F;for(let A=0;A<t.length;A+=3)d(t[A+0],M),d(t[A+1],v),d(t[A+2],w),c(M,v,w,x)}function c(x,M,v,w){const A=w+1,T=[];for(let R=0;R<=A;R++){T[R]=[];const y=x.clone().lerp(v,R/A),S=M.clone().lerp(v,R/A),I=A-R;for(let L=0;L<=I;L++)L===0&&R===A?T[R][L]=y:T[R][L]=y.clone().lerp(S,L/I)}for(let R=0;R<A;R++)for(let y=0;y<2*(A-R)-1;y++){const S=Math.floor(y/2);y%2===0?(u(T[R][S+1]),u(T[R+1][S]),u(T[R][S])):(u(T[R][S+1]),u(T[R+1][S+1]),u(T[R+1][S]))}}function l(x){const M=new F;for(let v=0;v<s.length;v+=3)M.x=s[v+0],M.y=s[v+1],M.z=s[v+2],M.normalize().multiplyScalar(x),s[v+0]=M.x,s[v+1]=M.y,s[v+2]=M.z}function f(){const x=new F;for(let M=0;M<s.length;M+=3){x.x=s[M+0],x.y=s[M+1],x.z=s[M+2];const v=g(x)/2/Math.PI+.5,w=p(x)/Math.PI+.5;o.push(v,1-w)}m(),h()}function h(){for(let x=0;x<o.length;x+=6){const M=o[x+0],v=o[x+2],w=o[x+4],A=Math.max(M,v,w),T=Math.min(M,v,w);A>.9&&T<.1&&(M<.2&&(o[x+0]+=1),v<.2&&(o[x+2]+=1),w<.2&&(o[x+4]+=1))}}function u(x){s.push(x.x,x.y,x.z)}function d(x,M){const v=x*3;M.x=e[v+0],M.y=e[v+1],M.z=e[v+2]}function m(){const x=new F,M=new F,v=new F,w=new F,A=new Ke,T=new Ke,R=new Ke;for(let y=0,S=0;y<s.length;y+=9,S+=6){x.set(s[y+0],s[y+1],s[y+2]),M.set(s[y+3],s[y+4],s[y+5]),v.set(s[y+6],s[y+7],s[y+8]),A.set(o[S+0],o[S+1]),T.set(o[S+2],o[S+3]),R.set(o[S+4],o[S+5]),w.copy(x).add(M).add(v).divideScalar(3);const I=g(w);_(A,S+0,x,I),_(T,S+2,M,I),_(R,S+4,v,I)}}function _(x,M,v,w){w<0&&x.x===1&&(o[M]=x.x-1),v.x===0&&v.z===0&&(o[M]=w/2/Math.PI+.5)}function g(x){return Math.atan2(x.z,-x.x)}function p(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Qs(e.vertices,e.indices,e.radius,e.details)}}class jc extends Qs{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,r=1/i,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-i,0,-r,i,0,r,-i,0,r,i,-r,-i,0,-r,i,0,r,-i,0,r,i,0,-i,0,-r,i,0,-r,-i,0,r,i,0,r],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new jc(e.radius,e.detail)}}class Kc extends Qs{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Kc(e.radius,e.detail)}}class Zc extends Qs{constructor(e=1,t=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,r,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Zc(e.radius,e.detail)}}class Dn extends on{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,o=t/2,a=Math.floor(i),c=Math.floor(r),l=a+1,f=c+1,h=e/a,u=t/c,d=[],m=[],_=[],g=[];for(let p=0;p<f;p++){const x=p*u-o;for(let M=0;M<l;M++){const v=M*h-s;m.push(v,-x,0),_.push(0,0,1),g.push(M/a),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let x=0;x<a;x++){const M=x+l*p,v=x+l*(p+1),w=x+1+l*(p+1),A=x+1+l*p;d.push(M,v,A),d.push(v,w,A)}this.setIndex(d),this.setAttribute("position",new Mt(m,3)),this.setAttribute("normal",new Mt(_,3)),this.setAttribute("uv",new Mt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Dn(e.width,e.height,e.widthSegments,e.heightSegments)}}class eo extends on{constructor(e=.5,t=1,i=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:o},i=Math.max(3,i),r=Math.max(1,r);const a=[],c=[],l=[],f=[];let h=e;const u=(t-e)/r,d=new F,m=new Ke;for(let _=0;_<=r;_++){for(let g=0;g<=i;g++){const p=s+g/i*o;d.x=h*Math.cos(p),d.y=h*Math.sin(p),c.push(d.x,d.y,d.z),l.push(0,0,1),m.x=(d.x/t+1)/2,m.y=(d.y/t+1)/2,f.push(m.x,m.y)}h+=u}for(let _=0;_<r;_++){const g=_*(i+1);for(let p=0;p<i;p++){const x=p+g,M=x,v=x+i+1,w=x+i+2,A=x+1;a.push(M,v,A),a.push(v,w,A)}}this.setIndex(a),this.setAttribute("position",new Mt(c,3)),this.setAttribute("normal",new Mt(l,3)),this.setAttribute("uv",new Mt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new eo(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class pa extends on{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const c=Math.min(o+a,Math.PI);let l=0;const f=[],h=new F,u=new F,d=[],m=[],_=[],g=[];for(let p=0;p<=i;p++){const x=[],M=p/i;let v=0;p===0&&o===0?v=.5/t:p===i&&c===Math.PI&&(v=-.5/t);for(let w=0;w<=t;w++){const A=w/t;h.x=-e*Math.cos(r+A*s)*Math.sin(o+M*a),h.y=e*Math.cos(o+M*a),h.z=e*Math.sin(r+A*s)*Math.sin(o+M*a),m.push(h.x,h.y,h.z),u.copy(h).normalize(),_.push(u.x,u.y,u.z),g.push(A+v,1-M),x.push(l++)}f.push(x)}for(let p=0;p<i;p++)for(let x=0;x<t;x++){const M=f[p][x+1],v=f[p][x],w=f[p+1][x],A=f[p+1][x+1];(p!==0||o>0)&&d.push(M,v,A),(p!==i-1||c<Math.PI)&&d.push(v,w,A)}this.setIndex(d),this.setAttribute("position",new Mt(m,3)),this.setAttribute("normal",new Mt(_,3)),this.setAttribute("uv",new Mt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new pa(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class ma extends on{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s},i=Math.floor(i),r=Math.floor(r);const o=[],a=[],c=[],l=[],f=new F,h=new F,u=new F;for(let d=0;d<=i;d++)for(let m=0;m<=r;m++){const _=m/r*s,g=d/i*Math.PI*2;h.x=(e+t*Math.cos(g))*Math.cos(_),h.y=(e+t*Math.cos(g))*Math.sin(_),h.z=t*Math.sin(g),a.push(h.x,h.y,h.z),f.x=e*Math.cos(_),f.y=e*Math.sin(_),u.subVectors(h,f).normalize(),c.push(u.x,u.y,u.z),l.push(m/r),l.push(d/i)}for(let d=1;d<=i;d++)for(let m=1;m<=r;m++){const _=(r+1)*d+m-1,g=(r+1)*(d-1)+m-1,p=(r+1)*(d-1)+m,x=(r+1)*d+m;o.push(_,g,x),o.push(g,p,x)}this.setIndex(o),this.setAttribute("position",new Mt(a,3)),this.setAttribute("normal",new Mt(c,3)),this.setAttribute("uv",new Mt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ma(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class qf extends ss{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new $e(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Gc,this.normalScale=new Ke(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Jc extends ss{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new $e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Gc,this.normalScale=new Ke(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.combine=Nc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class l0 extends ss{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=rm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class c0 extends ss{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Yf extends Dt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new $e(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class $f extends Yf{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Dt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new $e(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Ya=new dt,eh=new F,th=new F;class u0{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ke(512,512),this.mapType=ni,this.map=null,this.mapPass=null,this.matrix=new dt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ha,this._frameExtents=new Ke(1,1),this._viewportCount=1,this._viewports=[new Ct(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;eh.setFromMatrixPosition(e.matrixWorld),t.position.copy(eh),th.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(th),t.updateMatrixWorld(),Ya.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ya,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Ya)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class jf extends Gf{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,o=i+e,a=r+t,c=r-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=f*this.view.offsetY,c=a-f*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class h0 extends u0{constructor(){super(new jf(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class f0 extends Yf{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Dt.DEFAULT_UP),this.updateMatrix(),this.target=new Dt,this.shadow=new h0}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class d0 extends wn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}const nh=new dt;class p0{constructor(e,t,i=0,r=1/0){this.ray=new Xc(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new qc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return nh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(nh),this}intersectObject(e,t=!0,i=[]){return ac(e,this,i,t),i.sort(ih),i}intersectObjects(e,t=!0,i=[]){for(let r=0,s=e.length;r<s;r++)ac(e[r],this,i,t);return i.sort(ih),i}}function ih(n,e){return n.distance-e.distance}function ac(n,e,t,i){let r=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(r=!1),r===!0&&i===!0){const s=n.children;for(let o=0,a=s.length;o<a;o++)ac(s[o],e,t,!0)}}function rh(n,e,t,i){const r=m0(i);switch(t){case Df:return n*e;case ua:return n*e/r.components*r.byteLength;case Bc:return n*e/r.components*r.byteLength;case Uf:return n*e*2/r.components*r.byteLength;case kc:return n*e*2/r.components*r.byteLength;case Lf:return n*e*3/r.components*r.byteLength;case Gn:return n*e*4/r.components*r.byteLength;case Hc:return n*e*4/r.components*r.byteLength;case Co:case Po:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Io:case Do:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ul:case Fl:return Math.max(n,16)*Math.max(e,8)/4;case Ll:case Nl:return Math.max(n,8)*Math.max(e,8)/2;case zl:case Ol:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Bl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case kl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Hl:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Gl:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Vl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Wl:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Xl:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case ql:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Yl:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case $l:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case jl:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Kl:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Zl:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Jl:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Ql:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case ec:case tc:case nc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case ic:case rc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case sc:case oc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function m0(n){switch(n){case ni:case Rf:return{byteLength:1,components:1};case Hs:case Cf:case Ks:return{byteLength:2,components:1};case zc:case Oc:return{byteLength:2,components:4};case mr:case Fc:case Jn:return{byteLength:4,components:1};case Pf:case If:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Uc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Uc);function Kf(){let n=null,e=!1,t=null,i=null;function r(s,o){t(s,o),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function g0(n){const e=new WeakMap;function t(a,c){const l=a.array,f=a.usage,h=l.byteLength,u=n.createBuffer();n.bindBuffer(c,u),n.bufferData(c,l,f),a.onUploadCallback();let d;if(l instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=n.SHORT;else if(l instanceof Uint32Array)d=n.UNSIGNED_INT;else if(l instanceof Int32Array)d=n.INT;else if(l instanceof Int8Array)d=n.BYTE;else if(l instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,c,l){const f=c.array,h=c.updateRanges;if(n.bindBuffer(l,a),h.length===0)n.bufferSubData(l,0,f);else{h.sort((d,m)=>d.start-m.start);let u=0;for(let d=1;d<h.length;d++){const m=h[u],_=h[d];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++u,h[u]=_)}h.length=u+1;for(let d=0,m=h.length;d<m;d++){const _=h[d];n.bufferSubData(l,_.start*f.BYTES_PER_ELEMENT,f,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=e.get(a);c&&(n.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const f=e.get(a);(!f||f.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:r,remove:s,update:o}}var _0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,v0=`#ifdef USE_ALPHAHASH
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
#endif`,x0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,M0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,y0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,S0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,E0=`#ifdef USE_AOMAP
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
#endif`,b0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,T0=`#ifdef USE_BATCHING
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
#endif`,w0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,A0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,R0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,C0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,P0=`#ifdef USE_IRIDESCENCE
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
#endif`,I0=`#ifdef USE_BUMPMAP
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
#endif`,D0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,L0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,U0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,N0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,F0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,z0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,O0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,B0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,k0=`#define PI 3.141592653589793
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
} // validated`,H0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,G0=`vec3 transformedNormal = objectNormal;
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
#endif`,V0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,W0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,X0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,q0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Y0="gl_FragColor = linearToOutputTexel( gl_FragColor );",$0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,j0=`#ifdef USE_ENVMAP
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
#endif`,K0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Z0=`#ifdef USE_ENVMAP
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
#endif`,J0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Q0=`#ifdef USE_ENVMAP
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
#endif`,eg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,tg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ng=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ig=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,rg=`#ifdef USE_GRADIENTMAP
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
}`,sg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,og=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ag=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lg=`uniform bool receiveShadow;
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
#endif`,cg=`#ifdef USE_ENVMAP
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
#endif`,ug=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,hg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,fg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,dg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,pg=`PhysicalMaterial material;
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
#endif`,mg=`struct PhysicalMaterial {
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
}`,gg=`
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
#endif`,_g=`#if defined( RE_IndirectDiffuse )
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
#endif`,vg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,xg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Mg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,yg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Eg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,bg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Tg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,wg=`#if defined( USE_POINTS_UV )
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
#endif`,Ag=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Rg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Cg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Pg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ig=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Dg=`#ifdef USE_MORPHTARGETS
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
#endif`,Lg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ug=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ng=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Fg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Og=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Bg=`#ifdef USE_NORMALMAP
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
#endif`,kg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Hg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Gg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Vg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Wg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Xg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,qg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Yg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,$g=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,jg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Kg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Zg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Jg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Qg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,e_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,t_=`float getShadowMask() {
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
}`,n_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,i_=`#ifdef USE_SKINNING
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
#endif`,r_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,s_=`#ifdef USE_SKINNING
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
#endif`,o_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,a_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,l_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,c_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,u_=`#ifdef USE_TRANSMISSION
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
#endif`,h_=`#ifdef USE_TRANSMISSION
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
#endif`,f_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,d_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,p_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,m_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const g_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,__=`uniform sampler2D t2D;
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
}`,v_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,x_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,M_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,y_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,S_=`#include <common>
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
}`,E_=`#if DEPTH_PACKING == 3200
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
}`,b_=`#define DISTANCE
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
}`,T_=`#define DISTANCE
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
}`,w_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,A_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,R_=`uniform float scale;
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
}`,C_=`uniform vec3 diffuse;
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
}`,P_=`#include <common>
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
}`,I_=`uniform vec3 diffuse;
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
}`,D_=`#define LAMBERT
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
}`,L_=`#define LAMBERT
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
}`,U_=`#define MATCAP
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
}`,N_=`#define MATCAP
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
}`,F_=`#define NORMAL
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
}`,z_=`#define NORMAL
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
}`,O_=`#define PHONG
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
}`,B_=`#define PHONG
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
}`,k_=`#define STANDARD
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
}`,H_=`#define STANDARD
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
}`,G_=`#define TOON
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
}`,V_=`#define TOON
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
}`,W_=`uniform float size;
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
}`,X_=`uniform vec3 diffuse;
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
}`,q_=`#include <common>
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
}`,Y_=`uniform vec3 color;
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
}`,$_=`uniform float rotation;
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
}`,j_=`uniform vec3 diffuse;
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
}`,Ye={alphahash_fragment:_0,alphahash_pars_fragment:v0,alphamap_fragment:x0,alphamap_pars_fragment:M0,alphatest_fragment:y0,alphatest_pars_fragment:S0,aomap_fragment:E0,aomap_pars_fragment:b0,batching_pars_vertex:T0,batching_vertex:w0,begin_vertex:A0,beginnormal_vertex:R0,bsdfs:C0,iridescence_fragment:P0,bumpmap_pars_fragment:I0,clipping_planes_fragment:D0,clipping_planes_pars_fragment:L0,clipping_planes_pars_vertex:U0,clipping_planes_vertex:N0,color_fragment:F0,color_pars_fragment:z0,color_pars_vertex:O0,color_vertex:B0,common:k0,cube_uv_reflection_fragment:H0,defaultnormal_vertex:G0,displacementmap_pars_vertex:V0,displacementmap_vertex:W0,emissivemap_fragment:X0,emissivemap_pars_fragment:q0,colorspace_fragment:Y0,colorspace_pars_fragment:$0,envmap_fragment:j0,envmap_common_pars_fragment:K0,envmap_pars_fragment:Z0,envmap_pars_vertex:J0,envmap_physical_pars_fragment:cg,envmap_vertex:Q0,fog_vertex:eg,fog_pars_vertex:tg,fog_fragment:ng,fog_pars_fragment:ig,gradientmap_pars_fragment:rg,lightmap_pars_fragment:sg,lights_lambert_fragment:og,lights_lambert_pars_fragment:ag,lights_pars_begin:lg,lights_toon_fragment:ug,lights_toon_pars_fragment:hg,lights_phong_fragment:fg,lights_phong_pars_fragment:dg,lights_physical_fragment:pg,lights_physical_pars_fragment:mg,lights_fragment_begin:gg,lights_fragment_maps:_g,lights_fragment_end:vg,logdepthbuf_fragment:xg,logdepthbuf_pars_fragment:Mg,logdepthbuf_pars_vertex:yg,logdepthbuf_vertex:Sg,map_fragment:Eg,map_pars_fragment:bg,map_particle_fragment:Tg,map_particle_pars_fragment:wg,metalnessmap_fragment:Ag,metalnessmap_pars_fragment:Rg,morphinstance_vertex:Cg,morphcolor_vertex:Pg,morphnormal_vertex:Ig,morphtarget_pars_vertex:Dg,morphtarget_vertex:Lg,normal_fragment_begin:Ug,normal_fragment_maps:Ng,normal_pars_fragment:Fg,normal_pars_vertex:zg,normal_vertex:Og,normalmap_pars_fragment:Bg,clearcoat_normal_fragment_begin:kg,clearcoat_normal_fragment_maps:Hg,clearcoat_pars_fragment:Gg,iridescence_pars_fragment:Vg,opaque_fragment:Wg,packing:Xg,premultiplied_alpha_fragment:qg,project_vertex:Yg,dithering_fragment:$g,dithering_pars_fragment:jg,roughnessmap_fragment:Kg,roughnessmap_pars_fragment:Zg,shadowmap_pars_fragment:Jg,shadowmap_pars_vertex:Qg,shadowmap_vertex:e_,shadowmask_pars_fragment:t_,skinbase_vertex:n_,skinning_pars_vertex:i_,skinning_vertex:r_,skinnormal_vertex:s_,specularmap_fragment:o_,specularmap_pars_fragment:a_,tonemapping_fragment:l_,tonemapping_pars_fragment:c_,transmission_fragment:u_,transmission_pars_fragment:h_,uv_pars_fragment:f_,uv_pars_vertex:d_,uv_vertex:p_,worldpos_vertex:m_,background_vert:g_,background_frag:__,backgroundCube_vert:v_,backgroundCube_frag:x_,cube_vert:M_,cube_frag:y_,depth_vert:S_,depth_frag:E_,distanceRGBA_vert:b_,distanceRGBA_frag:T_,equirect_vert:w_,equirect_frag:A_,linedashed_vert:R_,linedashed_frag:C_,meshbasic_vert:P_,meshbasic_frag:I_,meshlambert_vert:D_,meshlambert_frag:L_,meshmatcap_vert:U_,meshmatcap_frag:N_,meshnormal_vert:F_,meshnormal_frag:z_,meshphong_vert:O_,meshphong_frag:B_,meshphysical_vert:k_,meshphysical_frag:H_,meshtoon_vert:G_,meshtoon_frag:V_,points_vert:W_,points_frag:X_,shadow_vert:q_,shadow_frag:Y_,sprite_vert:$_,sprite_frag:j_},fe={common:{diffuse:{value:new $e(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xe}},envmap:{envMap:{value:null},envMapRotation:{value:new Xe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xe},normalScale:{value:new Ke(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $e(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new $e(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0},uvTransform:{value:new Xe}},sprite:{diffuse:{value:new $e(16777215)},opacity:{value:1},center:{value:new Ke(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}}},Yn={basic:{uniforms:rn([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.fog]),vertexShader:Ye.meshbasic_vert,fragmentShader:Ye.meshbasic_frag},lambert:{uniforms:rn([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new $e(0)}}]),vertexShader:Ye.meshlambert_vert,fragmentShader:Ye.meshlambert_frag},phong:{uniforms:rn([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new $e(0)},specular:{value:new $e(1118481)},shininess:{value:30}}]),vertexShader:Ye.meshphong_vert,fragmentShader:Ye.meshphong_frag},standard:{uniforms:rn([fe.common,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.roughnessmap,fe.metalnessmap,fe.fog,fe.lights,{emissive:{value:new $e(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag},toon:{uniforms:rn([fe.common,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.gradientmap,fe.fog,fe.lights,{emissive:{value:new $e(0)}}]),vertexShader:Ye.meshtoon_vert,fragmentShader:Ye.meshtoon_frag},matcap:{uniforms:rn([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,{matcap:{value:null}}]),vertexShader:Ye.meshmatcap_vert,fragmentShader:Ye.meshmatcap_frag},points:{uniforms:rn([fe.points,fe.fog]),vertexShader:Ye.points_vert,fragmentShader:Ye.points_frag},dashed:{uniforms:rn([fe.common,fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ye.linedashed_vert,fragmentShader:Ye.linedashed_frag},depth:{uniforms:rn([fe.common,fe.displacementmap]),vertexShader:Ye.depth_vert,fragmentShader:Ye.depth_frag},normal:{uniforms:rn([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,{opacity:{value:1}}]),vertexShader:Ye.meshnormal_vert,fragmentShader:Ye.meshnormal_frag},sprite:{uniforms:rn([fe.sprite,fe.fog]),vertexShader:Ye.sprite_vert,fragmentShader:Ye.sprite_frag},background:{uniforms:{uvTransform:{value:new Xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ye.background_vert,fragmentShader:Ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xe}},vertexShader:Ye.backgroundCube_vert,fragmentShader:Ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ye.cube_vert,fragmentShader:Ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ye.equirect_vert,fragmentShader:Ye.equirect_frag},distanceRGBA:{uniforms:rn([fe.common,fe.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ye.distanceRGBA_vert,fragmentShader:Ye.distanceRGBA_frag},shadow:{uniforms:rn([fe.lights,fe.fog,{color:{value:new $e(0)},opacity:{value:1}}]),vertexShader:Ye.shadow_vert,fragmentShader:Ye.shadow_frag}};Yn.physical={uniforms:rn([Yn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xe},clearcoatNormalScale:{value:new Ke(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xe},sheen:{value:0},sheenColor:{value:new $e(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xe},transmissionSamplerSize:{value:new Ke},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xe},attenuationDistance:{value:0},attenuationColor:{value:new $e(0)},specularColor:{value:new $e(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xe},anisotropyVector:{value:new Ke},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xe}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag};const bo={r:0,b:0,g:0},$i=new In,K_=new dt;function Z_(n,e,t,i,r,s,o){const a=new $e(0);let c=s===!0?0:1,l,f,h=null,u=0,d=null;function m(M){let v=M.isScene===!0?M.background:null;return v&&v.isTexture&&(v=(M.backgroundBlurriness>0?t:e).get(v)),v}function _(M){let v=!1;const w=m(M);w===null?p(a,c):w&&w.isColor&&(p(w,1),v=!0);const A=n.xr.getEnvironmentBlendMode();A==="additive"?i.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(M,v){const w=m(v);w&&(w.isCubeTexture||w.mapping===ca)?(f===void 0&&(f=new Nt(new ii(1,1,1),new Mi({name:"BackgroundCubeMaterial",uniforms:Qr(Yn.backgroundCube.uniforms),vertexShader:Yn.backgroundCube.vertexShader,fragmentShader:Yn.backgroundCube.fragmentShader,side:hn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(A,T,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(f)),$i.copy(v.backgroundRotation),$i.x*=-1,$i.y*=-1,$i.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&($i.y*=-1,$i.z*=-1),f.material.uniforms.envMap.value=w,f.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(K_.makeRotationFromEuler($i)),f.material.toneMapped=ot.getTransfer(w.colorSpace)!==mt,(h!==w||u!==w.version||d!==n.toneMapping)&&(f.material.needsUpdate=!0,h=w,u=w.version,d=n.toneMapping),f.layers.enableAll(),M.unshift(f,f.geometry,f.material,0,0,null)):w&&w.isTexture&&(l===void 0&&(l=new Nt(new Dn(2,2),new Mi({name:"BackgroundMaterial",uniforms:Qr(Yn.background.uniforms),vertexShader:Yn.background.vertexShader,fragmentShader:Yn.background.fragmentShader,side:Bi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=w,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=ot.getTransfer(w.colorSpace)!==mt,w.matrixAutoUpdate===!0&&w.updateMatrix(),l.material.uniforms.uvTransform.value.copy(w.matrix),(h!==w||u!==w.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,h=w,u=w.version,d=n.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function p(M,v){M.getRGB(bo,Hf(n)),i.buffers.color.setClear(bo.r,bo.g,bo.b,v,o)}function x(){f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,v=1){a.set(M),c=v,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(M){c=M,p(a,c)},render:_,addToRenderList:g,dispose:x}}function J_(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=u(null);let s=r,o=!1;function a(S,I,L,H,V){let X=!1;const $=h(H,L,I);s!==$&&(s=$,l(s.object)),X=d(S,H,L,V),X&&m(S,H,L,V),V!==null&&e.update(V,n.ELEMENT_ARRAY_BUFFER),(X||o)&&(o=!1,v(S,I,L,H),V!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function c(){return n.createVertexArray()}function l(S){return n.bindVertexArray(S)}function f(S){return n.deleteVertexArray(S)}function h(S,I,L){const H=L.wireframe===!0;let V=i[S.id];V===void 0&&(V={},i[S.id]=V);let X=V[I.id];X===void 0&&(X={},V[I.id]=X);let $=X[H];return $===void 0&&($=u(c()),X[H]=$),$}function u(S){const I=[],L=[],H=[];for(let V=0;V<t;V++)I[V]=0,L[V]=0,H[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:L,attributeDivisors:H,object:S,attributes:{},index:null}}function d(S,I,L,H){const V=s.attributes,X=I.attributes;let $=0;const Q=L.getAttributes();for(const W in Q)if(Q[W].location>=0){const he=V[W];let Ee=X[W];if(Ee===void 0&&(W==="instanceMatrix"&&S.instanceMatrix&&(Ee=S.instanceMatrix),W==="instanceColor"&&S.instanceColor&&(Ee=S.instanceColor)),he===void 0||he.attribute!==Ee||Ee&&he.data!==Ee.data)return!0;$++}return s.attributesNum!==$||s.index!==H}function m(S,I,L,H){const V={},X=I.attributes;let $=0;const Q=L.getAttributes();for(const W in Q)if(Q[W].location>=0){let he=X[W];he===void 0&&(W==="instanceMatrix"&&S.instanceMatrix&&(he=S.instanceMatrix),W==="instanceColor"&&S.instanceColor&&(he=S.instanceColor));const Ee={};Ee.attribute=he,he&&he.data&&(Ee.data=he.data),V[W]=Ee,$++}s.attributes=V,s.attributesNum=$,s.index=H}function _(){const S=s.newAttributes;for(let I=0,L=S.length;I<L;I++)S[I]=0}function g(S){p(S,0)}function p(S,I){const L=s.newAttributes,H=s.enabledAttributes,V=s.attributeDivisors;L[S]=1,H[S]===0&&(n.enableVertexAttribArray(S),H[S]=1),V[S]!==I&&(n.vertexAttribDivisor(S,I),V[S]=I)}function x(){const S=s.newAttributes,I=s.enabledAttributes;for(let L=0,H=I.length;L<H;L++)I[L]!==S[L]&&(n.disableVertexAttribArray(L),I[L]=0)}function M(S,I,L,H,V,X,$){$===!0?n.vertexAttribIPointer(S,I,L,V,X):n.vertexAttribPointer(S,I,L,H,V,X)}function v(S,I,L,H){_();const V=H.attributes,X=L.getAttributes(),$=I.defaultAttributeValues;for(const Q in X){const W=X[Q];if(W.location>=0){let le=V[Q];if(le===void 0&&(Q==="instanceMatrix"&&S.instanceMatrix&&(le=S.instanceMatrix),Q==="instanceColor"&&S.instanceColor&&(le=S.instanceColor)),le!==void 0){const he=le.normalized,Ee=le.itemSize,He=e.get(le);if(He===void 0)continue;const it=He.buffer,at=He.type,Qe=He.bytesPerElement,Z=at===n.INT||at===n.UNSIGNED_INT||le.gpuType===Fc;if(le.isInterleavedBufferAttribute){const ne=le.data,ye=ne.stride,ke=le.offset;if(ne.isInstancedInterleavedBuffer){for(let Ie=0;Ie<W.locationSize;Ie++)p(W.location+Ie,ne.meshPerAttribute);S.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let Ie=0;Ie<W.locationSize;Ie++)g(W.location+Ie);n.bindBuffer(n.ARRAY_BUFFER,it);for(let Ie=0;Ie<W.locationSize;Ie++)M(W.location+Ie,Ee/W.locationSize,at,he,ye*Qe,(ke+Ee/W.locationSize*Ie)*Qe,Z)}else{if(le.isInstancedBufferAttribute){for(let ne=0;ne<W.locationSize;ne++)p(W.location+ne,le.meshPerAttribute);S.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let ne=0;ne<W.locationSize;ne++)g(W.location+ne);n.bindBuffer(n.ARRAY_BUFFER,it);for(let ne=0;ne<W.locationSize;ne++)M(W.location+ne,Ee/W.locationSize,at,he,Ee*Qe,Ee/W.locationSize*ne*Qe,Z)}}else if($!==void 0){const he=$[Q];if(he!==void 0)switch(he.length){case 2:n.vertexAttrib2fv(W.location,he);break;case 3:n.vertexAttrib3fv(W.location,he);break;case 4:n.vertexAttrib4fv(W.location,he);break;default:n.vertexAttrib1fv(W.location,he)}}}}x()}function w(){R();for(const S in i){const I=i[S];for(const L in I){const H=I[L];for(const V in H)f(H[V].object),delete H[V];delete I[L]}delete i[S]}}function A(S){if(i[S.id]===void 0)return;const I=i[S.id];for(const L in I){const H=I[L];for(const V in H)f(H[V].object),delete H[V];delete I[L]}delete i[S.id]}function T(S){for(const I in i){const L=i[I];if(L[S.id]===void 0)continue;const H=L[S.id];for(const V in H)f(H[V].object),delete H[V];delete L[S.id]}}function R(){y(),o=!0,s!==r&&(s=r,l(s.object))}function y(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:R,resetDefaultState:y,dispose:w,releaseStatesOfGeometry:A,releaseStatesOfProgram:T,initAttributes:_,enableAttribute:g,disableUnusedAttributes:x}}function Q_(n,e,t){let i;function r(l){i=l}function s(l,f){n.drawArrays(i,l,f),t.update(f,i,1)}function o(l,f,h){h!==0&&(n.drawArraysInstanced(i,l,f,h),t.update(f,i,h))}function a(l,f,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,f,0,h);let d=0;for(let m=0;m<h;m++)d+=f[m];t.update(d,i,1)}function c(l,f,h,u){if(h===0)return;const d=e.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<l.length;m++)o(l[m],f[m],u[m]);else{d.multiDrawArraysInstancedWEBGL(i,l,0,f,0,u,0,h);let m=0;for(let _=0;_<h;_++)m+=f[_]*u[_];t.update(m,i,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function ev(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const T=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(T){return!(T!==Gn&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){const R=T===Ks&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==ni&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==Jn&&!R)}function c(T){if(T==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const f=c(l);f!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",f,"instead."),l=f);const h=t.logarithmicDepthBuffer===!0,u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),x=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=m>0,A=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:x,maxVaryings:M,maxFragmentUniforms:v,vertexTextures:w,maxSamples:A}}function tv(n){const e=this;let t=null,i=0,r=!1,s=!1;const o=new Pi,a=new Xe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){const d=h.length!==0||u||i!==0||r;return r=u,i=h.length,d},this.beginShadows=function(){s=!0,f(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,u){t=f(h,u,0)},this.setState=function(h,u,d){const m=h.clippingPlanes,_=h.clipIntersection,g=h.clipShadows,p=n.get(h);if(!r||m===null||m.length===0||s&&!g)s?f(null):l();else{const x=s?0:i,M=x*4;let v=p.clippingState||null;c.value=v,v=f(m,u,M,d);for(let w=0;w!==M;++w)v[w]=t[w];p.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function f(h,u,d,m){const _=h!==null?h.length:0;let g=null;if(_!==0){if(g=c.value,m!==!0||g===null){const p=d+_*4,x=u.matrixWorldInverse;a.getNormalMatrix(x),(g===null||g.length<p)&&(g=new Float32Array(p));for(let M=0,v=d;M!==_;++M,v+=4)o.copy(h[M]).applyMatrix4(x,a),o.normal.toArray(g,v),g[v+3]=o.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,g}}function nv(n){let e=new WeakMap;function t(o,a){return a===Cl?o.mapping=Kr:a===Pl&&(o.mapping=Zr),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===Cl||a===Pl)if(e.has(o)){const c=e.get(o).texture;return t(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new n0(c.height);return l.fromEquirectangularTexture(n,o),e.set(o,l),o.addEventListener("dispose",r),t(l.texture,o.mapping)}else return null}}return o}function r(o){const a=o.target;a.removeEventListener("dispose",r);const c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}const Br=4,sh=[.125,.215,.35,.446,.526,.582],er=20,$a=new jf,oh=new $e;let ja=null,Ka=0,Za=0,Ja=!1;const Zi=(1+Math.sqrt(5))/2,Dr=1/Zi,ah=[new F(-Zi,Dr,0),new F(Zi,Dr,0),new F(-Dr,0,Zi),new F(Dr,0,Zi),new F(0,Zi,-Dr),new F(0,Zi,Dr),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)],iv=new F;class lh{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100,s={}){const{size:o=256,position:a=iv}=s;ja=this._renderer.getRenderTarget(),Ka=this._renderer.getActiveCubeFace(),Za=this._renderer.getActiveMipmapLevel(),Ja=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,r,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=hh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=uh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ja,Ka,Za),this._renderer.xr.enabled=Ja,e.scissorTest=!1,To(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Kr||e.mapping===Zr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ja=this._renderer.getRenderTarget(),Ka=this._renderer.getActiveCubeFace(),Za=this._renderer.getActiveMipmapLevel(),Ja=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Hn,minFilter:Hn,generateMipmaps:!1,type:Ks,format:Gn,colorSpace:Jr,depthBuffer:!1},r=ch(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ch(e,t,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=rv(s)),this._blurMaterial=sv(s,e,t)}return r}_compileMaterial(e){const t=new Nt(this._lodPlanes[0],e);this._renderer.compile(t,$a)}_sceneToCubeUV(e,t,i,r,s){const c=new wn(90,1,t,i),l=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(oh),h.toneMapping=zi,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(r),h.clearDepth(),h.setRenderTarget(null));const _=new sn({name:"PMREM.Background",side:hn,depthWrite:!1,depthTest:!1}),g=new Nt(new ii,_);let p=!1;const x=e.background;x?x.isColor&&(_.color.copy(x),e.background=null,p=!0):(_.color.copy(oh),p=!0);for(let M=0;M<6;M++){const v=M%3;v===0?(c.up.set(0,l[M],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+f[M],s.y,s.z)):v===1?(c.up.set(0,0,l[M]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+f[M],s.z)):(c.up.set(0,l[M],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+f[M]));const w=this._cubeSize;To(r,v*w,M>2?w:0,w,w),h.setRenderTarget(r),p&&h.render(g,c),h.render(e,c)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,e.background=x}_textureToCubeUV(e,t){const i=this._renderer,r=e.mapping===Kr||e.mapping===Zr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=hh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=uh());const s=r?this._cubemapMaterial:this._equirectMaterial,o=new Nt(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;const c=this._cubeSize;To(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(o,$a)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=ah[(r-s-1)%ah.length];this._blur(e,s-1,s,o,a)}t.autoClear=i}_blur(e,t,i,r,s){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,r,"latitudinal",s),this._halfBlur(o,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const f=3,h=new Nt(this._lodPlanes[r],l),u=l.uniforms,d=this._sizeLods[i]-1,m=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*er-1),_=s/m,g=isFinite(s)?1+Math.floor(f*_):er;g>er&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${er}`);const p=[];let x=0;for(let T=0;T<er;++T){const R=T/_,y=Math.exp(-R*R/2);p.push(y),T===0?x+=y:T<g&&(x+=2*y)}for(let T=0;T<p.length;T++)p[T]=p[T]/x;u.envMap.value=e.texture,u.samples.value=g,u.weights.value=p,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);const{_lodMax:M}=this;u.dTheta.value=m,u.mipInt.value=M-i;const v=this._sizeLods[r],w=3*v*(r>M-Br?r-M+Br:0),A=4*(this._cubeSize-v);To(t,w,A,3*v,2*v),c.setRenderTarget(t),c.render(h,$a)}}function rv(n){const e=[],t=[],i=[];let r=n;const s=n-Br+1+sh.length;for(let o=0;o<s;o++){const a=Math.pow(2,r);t.push(a);let c=1/a;o>n-Br?c=sh[o-n+Br-1]:o===0&&(c=0),i.push(c);const l=1/(a-2),f=-l,h=1+l,u=[f,f,h,f,h,h,f,f,h,h,f,h],d=6,m=6,_=3,g=2,p=1,x=new Float32Array(_*m*d),M=new Float32Array(g*m*d),v=new Float32Array(p*m*d);for(let A=0;A<d;A++){const T=A%3*2/3-1,R=A>2?0:-1,y=[T,R,0,T+2/3,R,0,T+2/3,R+1,0,T,R,0,T+2/3,R+1,0,T,R+1,0];x.set(y,_*m*A),M.set(u,g*m*A);const S=[A,A,A,A,A,A];v.set(S,p*m*A)}const w=new on;w.setAttribute("position",new Cn(x,_)),w.setAttribute("uv",new Cn(M,g)),w.setAttribute("faceIndex",new Cn(v,p)),e.push(w),r>Br&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function ch(n,e,t){const i=new xi(n,e,t);return i.texture.mapping=ca,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function To(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function sv(n,e,t){const i=new Float32Array(er),r=new F(0,1,0);return new Mi({name:"SphericalGaussianBlur",defines:{n:er,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Qc(),fragmentShader:`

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
		`,blending:Fi,depthTest:!1,depthWrite:!1})}function uh(){return new Mi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Qc(),fragmentShader:`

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
		`,blending:Fi,depthTest:!1,depthWrite:!1})}function hh(){return new Mi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Qc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Fi,depthTest:!1,depthWrite:!1})}function Qc(){return`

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
	`}function ov(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){const c=a.mapping,l=c===Cl||c===Pl,f=c===Kr||c===Zr;if(l||f){let h=e.get(a);const u=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return t===null&&(t=new lh(n)),h=l?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{const d=a.image;return l&&d&&d.height>0||f&&d&&r(d)?(t===null&&(t=new lh(n)),h=l?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",s),h.texture):null}}}return a}function r(a){let c=0;const l=6;for(let f=0;f<l;f++)a[f]!==void 0&&c++;return c===l}function s(a){const c=a.target;c.removeEventListener("dispose",s);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function av(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&qs("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function lv(n,e,t,i){const r={},s=new WeakMap;function o(h){const u=h.target;u.index!==null&&e.remove(u.index);for(const m in u.attributes)e.remove(u.attributes[m]);u.removeEventListener("dispose",o),delete r[u.id];const d=s.get(u);d&&(e.remove(d),s.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function a(h,u){return r[u.id]===!0||(u.addEventListener("dispose",o),r[u.id]=!0,t.memory.geometries++),u}function c(h){const u=h.attributes;for(const d in u)e.update(u[d],n.ARRAY_BUFFER)}function l(h){const u=[],d=h.index,m=h.attributes.position;let _=0;if(d!==null){const x=d.array;_=d.version;for(let M=0,v=x.length;M<v;M+=3){const w=x[M+0],A=x[M+1],T=x[M+2];u.push(w,A,A,T,T,w)}}else if(m!==void 0){const x=m.array;_=m.version;for(let M=0,v=x.length/3-1;M<v;M+=3){const w=M+0,A=M+1,T=M+2;u.push(w,A,A,T,T,w)}}else return;const g=new(Ff(u)?kf:Bf)(u,1);g.version=_;const p=s.get(h);p&&e.remove(p),s.set(h,g)}function f(h){const u=s.get(h);if(u){const d=h.index;d!==null&&u.version<d.version&&l(h)}else l(h);return s.get(h)}return{get:a,update:c,getWireframeAttribute:f}}function cv(n,e,t){let i;function r(u){i=u}let s,o;function a(u){s=u.type,o=u.bytesPerElement}function c(u,d){n.drawElements(i,d,s,u*o),t.update(d,i,1)}function l(u,d,m){m!==0&&(n.drawElementsInstanced(i,d,s,u*o,m),t.update(d,i,m))}function f(u,d,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,s,u,0,m);let g=0;for(let p=0;p<m;p++)g+=d[p];t.update(g,i,1)}function h(u,d,m,_){if(m===0)return;const g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<u.length;p++)l(u[p]/o,d[p],_[p]);else{g.multiDrawElementsInstancedWEBGL(i,d,0,s,u,0,_,0,m);let p=0;for(let x=0;x<m;x++)p+=d[x]*_[x];t.update(p,i,1)}}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=f,this.renderMultiDrawInstances=h}function uv(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function hv(n,e,t){const i=new WeakMap,r=new Ct;function s(o,a,c){const l=o.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=f!==void 0?f.length:0;let u=i.get(a);if(u===void 0||u.count!==h){let S=function(){R.dispose(),i.delete(a),a.removeEventListener("dispose",S)};var d=S;u!==void 0&&u.texture.dispose();const m=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],M=a.morphAttributes.color||[];let v=0;m===!0&&(v=1),_===!0&&(v=2),g===!0&&(v=3);let w=a.attributes.position.count*v,A=1;w>e.maxTextureSize&&(A=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);const T=new Float32Array(w*A*4*h),R=new zf(T,w,A,h);R.type=Jn,R.needsUpdate=!0;const y=v*4;for(let I=0;I<h;I++){const L=p[I],H=x[I],V=M[I],X=w*A*4*I;for(let $=0;$<L.count;$++){const Q=$*y;m===!0&&(r.fromBufferAttribute(L,$),T[X+Q+0]=r.x,T[X+Q+1]=r.y,T[X+Q+2]=r.z,T[X+Q+3]=0),_===!0&&(r.fromBufferAttribute(H,$),T[X+Q+4]=r.x,T[X+Q+5]=r.y,T[X+Q+6]=r.z,T[X+Q+7]=0),g===!0&&(r.fromBufferAttribute(V,$),T[X+Q+8]=r.x,T[X+Q+9]=r.y,T[X+Q+10]=r.z,T[X+Q+11]=V.itemSize===4?r.w:1)}}u={count:h,texture:R,size:new Ke(w,A)},i.set(a,u),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let m=0;for(let g=0;g<l.length;g++)m+=l[g];const _=a.morphTargetsRelative?1:1-m;c.getUniforms().setValue(n,"morphTargetBaseInfluence",_),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:s}}function fv(n,e,t,i){let r=new WeakMap;function s(c){const l=i.render.frame,f=c.geometry,h=e.get(c,f);if(r.get(h)!==l&&(e.update(h),r.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){const u=c.skeleton;r.get(u)!==l&&(u.update(),r.set(u,l))}return h}function o(){r=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:s,dispose:o}}const Zf=new en,fh=new da(1,1),Jf=new zf,Qf=new Bm,ed=new Vf,dh=[],ph=[],mh=new Float32Array(16),gh=new Float32Array(9),_h=new Float32Array(4);function os(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=dh[r];if(s===void 0&&(s=new Float32Array(r),dh[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function Ht(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Gt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function ga(n,e){let t=ph[e];t===void 0&&(t=new Int32Array(e),ph[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function dv(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function pv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;n.uniform2fv(this.addr,e),Gt(t,e)}}function mv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ht(t,e))return;n.uniform3fv(this.addr,e),Gt(t,e)}}function gv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;n.uniform4fv(this.addr,e),Gt(t,e)}}function _v(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Ht(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Gt(t,e)}else{if(Ht(t,i))return;_h.set(i),n.uniformMatrix2fv(this.addr,!1,_h),Gt(t,i)}}function vv(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Ht(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Gt(t,e)}else{if(Ht(t,i))return;gh.set(i),n.uniformMatrix3fv(this.addr,!1,gh),Gt(t,i)}}function xv(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Ht(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Gt(t,e)}else{if(Ht(t,i))return;mh.set(i),n.uniformMatrix4fv(this.addr,!1,mh),Gt(t,i)}}function Mv(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function yv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;n.uniform2iv(this.addr,e),Gt(t,e)}}function Sv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ht(t,e))return;n.uniform3iv(this.addr,e),Gt(t,e)}}function Ev(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;n.uniform4iv(this.addr,e),Gt(t,e)}}function bv(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Tv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;n.uniform2uiv(this.addr,e),Gt(t,e)}}function wv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ht(t,e))return;n.uniform3uiv(this.addr,e),Gt(t,e)}}function Av(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;n.uniform4uiv(this.addr,e),Gt(t,e)}}function Rv(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(fh.compareFunction=Nf,s=fh):s=Zf,t.setTexture2D(e||s,r)}function Cv(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Qf,r)}function Pv(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||ed,r)}function Iv(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||Jf,r)}function Dv(n){switch(n){case 5126:return dv;case 35664:return pv;case 35665:return mv;case 35666:return gv;case 35674:return _v;case 35675:return vv;case 35676:return xv;case 5124:case 35670:return Mv;case 35667:case 35671:return yv;case 35668:case 35672:return Sv;case 35669:case 35673:return Ev;case 5125:return bv;case 36294:return Tv;case 36295:return wv;case 36296:return Av;case 35678:case 36198:case 36298:case 36306:case 35682:return Rv;case 35679:case 36299:case 36307:return Cv;case 35680:case 36300:case 36308:case 36293:return Pv;case 36289:case 36303:case 36311:case 36292:return Iv}}function Lv(n,e){n.uniform1fv(this.addr,e)}function Uv(n,e){const t=os(e,this.size,2);n.uniform2fv(this.addr,t)}function Nv(n,e){const t=os(e,this.size,3);n.uniform3fv(this.addr,t)}function Fv(n,e){const t=os(e,this.size,4);n.uniform4fv(this.addr,t)}function zv(n,e){const t=os(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Ov(n,e){const t=os(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Bv(n,e){const t=os(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function kv(n,e){n.uniform1iv(this.addr,e)}function Hv(n,e){n.uniform2iv(this.addr,e)}function Gv(n,e){n.uniform3iv(this.addr,e)}function Vv(n,e){n.uniform4iv(this.addr,e)}function Wv(n,e){n.uniform1uiv(this.addr,e)}function Xv(n,e){n.uniform2uiv(this.addr,e)}function qv(n,e){n.uniform3uiv(this.addr,e)}function Yv(n,e){n.uniform4uiv(this.addr,e)}function $v(n,e,t){const i=this.cache,r=e.length,s=ga(t,r);Ht(i,s)||(n.uniform1iv(this.addr,s),Gt(i,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||Zf,s[o])}function jv(n,e,t){const i=this.cache,r=e.length,s=ga(t,r);Ht(i,s)||(n.uniform1iv(this.addr,s),Gt(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||Qf,s[o])}function Kv(n,e,t){const i=this.cache,r=e.length,s=ga(t,r);Ht(i,s)||(n.uniform1iv(this.addr,s),Gt(i,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||ed,s[o])}function Zv(n,e,t){const i=this.cache,r=e.length,s=ga(t,r);Ht(i,s)||(n.uniform1iv(this.addr,s),Gt(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||Jf,s[o])}function Jv(n){switch(n){case 5126:return Lv;case 35664:return Uv;case 35665:return Nv;case 35666:return Fv;case 35674:return zv;case 35675:return Ov;case 35676:return Bv;case 5124:case 35670:return kv;case 35667:case 35671:return Hv;case 35668:case 35672:return Gv;case 35669:case 35673:return Vv;case 5125:return Wv;case 36294:return Xv;case 36295:return qv;case 36296:return Yv;case 35678:case 36198:case 36298:case 36306:case 35682:return $v;case 35679:case 36299:case 36307:return jv;case 35680:case 36300:case 36308:case 36293:return Kv;case 36289:case 36303:case 36311:case 36292:return Zv}}class Qv{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Dv(t.type)}}class ex{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Jv(t.type)}}class tx{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,t[a.id],i)}}}const Qa=/(\w+)(\])?(\[|\.)?/g;function vh(n,e){n.seq.push(e),n.map[e.id]=e}function nx(n,e,t){const i=n.name,r=i.length;for(Qa.lastIndex=0;;){const s=Qa.exec(i),o=Qa.lastIndex;let a=s[1];const c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===r){vh(t,l===void 0?new Qv(a,n,e):new ex(a,n,e));break}else{let h=t.map[a];h===void 0&&(h=new tx(a),vh(t,h)),t=h}}}class Lo{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);nx(s,o,this)}}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){const a=t[s],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in t&&i.push(o)}return i}}function xh(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const ix=37297;let rx=0;function sx(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}const Mh=new Xe;function ox(n){ot._getMatrix(Mh,ot.workingColorSpace,n);const e=`mat3( ${Mh.elements.map(t=>t.toFixed(4))} )`;switch(ot.getTransfer(n)){case Wo:return[e,"LinearTransferOETF"];case mt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function yh(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+sx(n.getShaderSource(e),a)}else return s}function ax(n,e){const t=ox(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function lx(n,e){let t;switch(e){case Kp:t="Linear";break;case Zp:t="Reinhard";break;case Jp:t="Cineon";break;case Qp:t="ACESFilmic";break;case tm:t="AgX";break;case nm:t="Neutral";break;case em:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const wo=new F;function cx(){ot.getLuminanceCoefficients(wo);const n=wo.x.toFixed(4),e=wo.y.toFixed(4),t=wo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ux(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ts).join(`
`)}function hx(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function fx(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),o=s.name;let a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Ts(n){return n!==""}function Sh(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Eh(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const dx=/^[ \t]*#include +<([\w\d./]+)>/gm;function lc(n){return n.replace(dx,mx)}const px=new Map;function mx(n,e){let t=Ye[e];if(t===void 0){const i=px.get(e);if(i!==void 0)t=Ye[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return lc(t)}const gx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function bh(n){return n.replace(gx,_x)}function _x(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Th(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function vx(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===la?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Cp?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===hi&&(e="SHADOWMAP_TYPE_VSM"),e}function xx(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Kr:case Zr:e="ENVMAP_TYPE_CUBE";break;case ca:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Mx(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Zr&&(e="ENVMAP_MODE_REFRACTION"),e}function yx(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Nc:e="ENVMAP_BLENDING_MULTIPLY";break;case $p:e="ENVMAP_BLENDING_MIX";break;case jp:e="ENVMAP_BLENDING_ADD";break}return e}function Sx(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Ex(n,e,t,i){const r=n.getContext(),s=t.defines;let o=t.vertexShader,a=t.fragmentShader;const c=vx(t),l=xx(t),f=Mx(t),h=yx(t),u=Sx(t),d=ux(t),m=hx(s),_=r.createProgram();let g,p,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Ts).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Ts).join(`
`),p.length>0&&(p+=`
`)):(g=[Th(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ts).join(`
`),p=[Th(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+f:"",t.envMap?"#define "+h:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==zi?"#define TONE_MAPPING":"",t.toneMapping!==zi?Ye.tonemapping_pars_fragment:"",t.toneMapping!==zi?lx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ye.colorspace_pars_fragment,ax("linearToOutputTexel",t.outputColorSpace),cx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ts).join(`
`)),o=lc(o),o=Sh(o,t),o=Eh(o,t),a=lc(a),a=Sh(a,t),a=Eh(a,t),o=bh(o),a=bh(a),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===Du?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Du?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const M=x+g+o,v=x+p+a,w=xh(r,r.VERTEX_SHADER,M),A=xh(r,r.FRAGMENT_SHADER,v);r.attachShader(_,w),r.attachShader(_,A),t.index0AttributeName!==void 0?r.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(_,0,"position"),r.linkProgram(_);function T(I){if(n.debug.checkShaderErrors){const L=r.getProgramInfoLog(_)||"",H=r.getShaderInfoLog(w)||"",V=r.getShaderInfoLog(A)||"",X=L.trim(),$=H.trim(),Q=V.trim();let W=!0,le=!0;if(r.getProgramParameter(_,r.LINK_STATUS)===!1)if(W=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,_,w,A);else{const he=yh(r,w,"vertex"),Ee=yh(r,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(_,r.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+X+`
`+he+`
`+Ee)}else X!==""?console.warn("THREE.WebGLProgram: Program Info Log:",X):($===""||Q==="")&&(le=!1);le&&(I.diagnostics={runnable:W,programLog:X,vertexShader:{log:$,prefix:g},fragmentShader:{log:Q,prefix:p}})}r.deleteShader(w),r.deleteShader(A),R=new Lo(r,_),y=fx(r,_)}let R;this.getUniforms=function(){return R===void 0&&T(this),R};let y;this.getAttributes=function(){return y===void 0&&T(this),y};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=r.getProgramParameter(_,ix)),S},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=rx++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=w,this.fragmentShader=A,this}let bx=0;class Tx{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new wx(e),t.set(e,i)),i}}class wx{constructor(e){this.id=bx++,this.code=e,this.usedTimes=0}}function Ax(n,e,t,i,r,s,o){const a=new qc,c=new Tx,l=new Set,f=[],h=r.logarithmicDepthBuffer,u=r.vertexTextures;let d=r.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(y){return l.add(y),y===0?"uv":`uv${y}`}function g(y,S,I,L,H){const V=L.fog,X=H.geometry,$=y.isMeshStandardMaterial?L.environment:null,Q=(y.isMeshStandardMaterial?t:e).get(y.envMap||$),W=Q&&Q.mapping===ca?Q.image.height:null,le=m[y.type];y.precision!==null&&(d=r.getMaxPrecision(y.precision),d!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",d,"instead."));const he=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Ee=he!==void 0?he.length:0;let He=0;X.morphAttributes.position!==void 0&&(He=1),X.morphAttributes.normal!==void 0&&(He=2),X.morphAttributes.color!==void 0&&(He=3);let it,at,Qe,Z;if(le){const ut=Yn[le];it=ut.vertexShader,at=ut.fragmentShader}else it=y.vertexShader,at=y.fragmentShader,c.update(y),Qe=c.getVertexShaderID(y),Z=c.getFragmentShaderID(y);const ne=n.getRenderTarget(),ye=n.state.buffers.depth.getReversed(),ke=H.isInstancedMesh===!0,Ie=H.isBatchedMesh===!0,et=!!y.map,Kt=!!y.matcap,D=!!Q,yt=!!y.aoMap,Ve=!!y.lightMap,Oe=!!y.bumpMap,Te=!!y.normalMap,St=!!y.displacementMap,we=!!y.emissiveMap,qe=!!y.metalnessMap,Vt=!!y.roughnessMap,It=y.anisotropy>0,P=y.clearcoat>0,E=y.dispersion>0,G=y.iridescence>0,K=y.sheen>0,ie=y.transmission>0,j=It&&!!y.anisotropyMap,Pe=P&&!!y.clearcoatMap,ce=P&&!!y.clearcoatNormalMap,Ae=P&&!!y.clearcoatRoughnessMap,Re=G&&!!y.iridescenceMap,oe=G&&!!y.iridescenceThicknessMap,_e=K&&!!y.sheenColorMap,ze=K&&!!y.sheenRoughnessMap,Ce=!!y.specularMap,me=!!y.specularColorMap,We=!!y.specularIntensityMap,N=ie&&!!y.transmissionMap,ae=ie&&!!y.thicknessMap,ue=!!y.gradientMap,Me=!!y.alphaMap,re=y.alphaTest>0,ee=!!y.alphaHash,be=!!y.extensions;let Ge=zi;y.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(Ge=n.toneMapping);const vt={shaderID:le,shaderType:y.type,shaderName:y.name,vertexShader:it,fragmentShader:at,defines:y.defines,customVertexShaderID:Qe,customFragmentShaderID:Z,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:d,batching:Ie,batchingColor:Ie&&H._colorsTexture!==null,instancing:ke,instancingColor:ke&&H.instanceColor!==null,instancingMorph:ke&&H.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:ne===null?n.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:Jr,alphaToCoverage:!!y.alphaToCoverage,map:et,matcap:Kt,envMap:D,envMapMode:D&&Q.mapping,envMapCubeUVHeight:W,aoMap:yt,lightMap:Ve,bumpMap:Oe,normalMap:Te,displacementMap:u&&St,emissiveMap:we,normalMapObjectSpace:Te&&y.normalMapType===om,normalMapTangentSpace:Te&&y.normalMapType===Gc,metalnessMap:qe,roughnessMap:Vt,anisotropy:It,anisotropyMap:j,clearcoat:P,clearcoatMap:Pe,clearcoatNormalMap:ce,clearcoatRoughnessMap:Ae,dispersion:E,iridescence:G,iridescenceMap:Re,iridescenceThicknessMap:oe,sheen:K,sheenColorMap:_e,sheenRoughnessMap:ze,specularMap:Ce,specularColorMap:me,specularIntensityMap:We,transmission:ie,transmissionMap:N,thicknessMap:ae,gradientMap:ue,opaque:y.transparent===!1&&y.blending===Vr&&y.alphaToCoverage===!1,alphaMap:Me,alphaTest:re,alphaHash:ee,combine:y.combine,mapUv:et&&_(y.map.channel),aoMapUv:yt&&_(y.aoMap.channel),lightMapUv:Ve&&_(y.lightMap.channel),bumpMapUv:Oe&&_(y.bumpMap.channel),normalMapUv:Te&&_(y.normalMap.channel),displacementMapUv:St&&_(y.displacementMap.channel),emissiveMapUv:we&&_(y.emissiveMap.channel),metalnessMapUv:qe&&_(y.metalnessMap.channel),roughnessMapUv:Vt&&_(y.roughnessMap.channel),anisotropyMapUv:j&&_(y.anisotropyMap.channel),clearcoatMapUv:Pe&&_(y.clearcoatMap.channel),clearcoatNormalMapUv:ce&&_(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ae&&_(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Re&&_(y.iridescenceMap.channel),iridescenceThicknessMapUv:oe&&_(y.iridescenceThicknessMap.channel),sheenColorMapUv:_e&&_(y.sheenColorMap.channel),sheenRoughnessMapUv:ze&&_(y.sheenRoughnessMap.channel),specularMapUv:Ce&&_(y.specularMap.channel),specularColorMapUv:me&&_(y.specularColorMap.channel),specularIntensityMapUv:We&&_(y.specularIntensityMap.channel),transmissionMapUv:N&&_(y.transmissionMap.channel),thicknessMapUv:ae&&_(y.thicknessMap.channel),alphaMapUv:Me&&_(y.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(Te||It),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!X.attributes.uv&&(et||Me),fog:!!V,useFog:y.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:y.flatShading===!0&&y.wireframe===!1,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ye,skinning:H.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:Ee,morphTextureStride:He,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&I.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ge,decodeVideoTexture:et&&y.map.isVideoTexture===!0&&ot.getTransfer(y.map.colorSpace)===mt,decodeVideoTextureEmissive:we&&y.emissiveMap.isVideoTexture===!0&&ot.getTransfer(y.emissiveMap.colorSpace)===mt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===jn,flipSided:y.side===hn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:be&&y.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(be&&y.extensions.multiDraw===!0||Ie)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return vt.vertexUv1s=l.has(1),vt.vertexUv2s=l.has(2),vt.vertexUv3s=l.has(3),l.clear(),vt}function p(y){const S=[];if(y.shaderID?S.push(y.shaderID):(S.push(y.customVertexShaderID),S.push(y.customFragmentShaderID)),y.defines!==void 0)for(const I in y.defines)S.push(I),S.push(y.defines[I]);return y.isRawShaderMaterial===!1&&(x(S,y),M(S,y),S.push(n.outputColorSpace)),S.push(y.customProgramCacheKey),S.join()}function x(y,S){y.push(S.precision),y.push(S.outputColorSpace),y.push(S.envMapMode),y.push(S.envMapCubeUVHeight),y.push(S.mapUv),y.push(S.alphaMapUv),y.push(S.lightMapUv),y.push(S.aoMapUv),y.push(S.bumpMapUv),y.push(S.normalMapUv),y.push(S.displacementMapUv),y.push(S.emissiveMapUv),y.push(S.metalnessMapUv),y.push(S.roughnessMapUv),y.push(S.anisotropyMapUv),y.push(S.clearcoatMapUv),y.push(S.clearcoatNormalMapUv),y.push(S.clearcoatRoughnessMapUv),y.push(S.iridescenceMapUv),y.push(S.iridescenceThicknessMapUv),y.push(S.sheenColorMapUv),y.push(S.sheenRoughnessMapUv),y.push(S.specularMapUv),y.push(S.specularColorMapUv),y.push(S.specularIntensityMapUv),y.push(S.transmissionMapUv),y.push(S.thicknessMapUv),y.push(S.combine),y.push(S.fogExp2),y.push(S.sizeAttenuation),y.push(S.morphTargetsCount),y.push(S.morphAttributeCount),y.push(S.numDirLights),y.push(S.numPointLights),y.push(S.numSpotLights),y.push(S.numSpotLightMaps),y.push(S.numHemiLights),y.push(S.numRectAreaLights),y.push(S.numDirLightShadows),y.push(S.numPointLightShadows),y.push(S.numSpotLightShadows),y.push(S.numSpotLightShadowsWithMaps),y.push(S.numLightProbes),y.push(S.shadowMapType),y.push(S.toneMapping),y.push(S.numClippingPlanes),y.push(S.numClipIntersection),y.push(S.depthPacking)}function M(y,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),S.gradientMap&&a.enable(22),y.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),y.push(a.mask)}function v(y){const S=m[y.type];let I;if(S){const L=Yn[S];I=Jm.clone(L.uniforms)}else I=y.uniforms;return I}function w(y,S){let I;for(let L=0,H=f.length;L<H;L++){const V=f[L];if(V.cacheKey===S){I=V,++I.usedTimes;break}}return I===void 0&&(I=new Ex(n,S,y,s),f.push(I)),I}function A(y){if(--y.usedTimes===0){const S=f.indexOf(y);f[S]=f[f.length-1],f.pop(),y.destroy()}}function T(y){c.remove(y)}function R(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:v,acquireProgram:w,releaseProgram:A,releaseShaderCache:T,programs:f,dispose:R}}function Rx(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,c){n.get(o)[a]=c}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function Cx(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function wh(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Ah(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(h,u,d,m,_,g){let p=n[e];return p===void 0?(p={id:h.id,object:h,geometry:u,material:d,groupOrder:m,renderOrder:h.renderOrder,z:_,group:g},n[e]=p):(p.id=h.id,p.object=h,p.geometry=u,p.material=d,p.groupOrder=m,p.renderOrder=h.renderOrder,p.z=_,p.group=g),e++,p}function a(h,u,d,m,_,g){const p=o(h,u,d,m,_,g);d.transmission>0?i.push(p):d.transparent===!0?r.push(p):t.push(p)}function c(h,u,d,m,_,g){const p=o(h,u,d,m,_,g);d.transmission>0?i.unshift(p):d.transparent===!0?r.unshift(p):t.unshift(p)}function l(h,u){t.length>1&&t.sort(h||Cx),i.length>1&&i.sort(u||wh),r.length>1&&r.sort(u||wh)}function f(){for(let h=e,u=n.length;h<u;h++){const d=n[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:a,unshift:c,finish:f,sort:l}}function Px(){let n=new WeakMap;function e(i,r){const s=n.get(i);let o;return s===void 0?(o=new Ah,n.set(i,[o])):r>=s.length?(o=new Ah,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function Ix(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new F,color:new $e};break;case"SpotLight":t={position:new F,direction:new F,color:new $e,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new $e,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new $e,groundColor:new $e};break;case"RectAreaLight":t={color:new $e,position:new F,halfWidth:new F,halfHeight:new F};break}return n[e.id]=t,t}}}function Dx(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ke};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ke};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ke,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let Lx=0;function Ux(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Nx(n){const e=new Ix,t=Dx(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new F);const r=new F,s=new dt,o=new dt;function a(l){let f=0,h=0,u=0;for(let y=0;y<9;y++)i.probe[y].set(0,0,0);let d=0,m=0,_=0,g=0,p=0,x=0,M=0,v=0,w=0,A=0,T=0;l.sort(Ux);for(let y=0,S=l.length;y<S;y++){const I=l[y],L=I.color,H=I.intensity,V=I.distance,X=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)f+=L.r*H,h+=L.g*H,u+=L.b*H;else if(I.isLightProbe){for(let $=0;$<9;$++)i.probe[$].addScaledVector(I.sh.coefficients[$],H);T++}else if(I.isDirectionalLight){const $=e.get(I);if($.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const Q=I.shadow,W=t.get(I);W.shadowIntensity=Q.intensity,W.shadowBias=Q.bias,W.shadowNormalBias=Q.normalBias,W.shadowRadius=Q.radius,W.shadowMapSize=Q.mapSize,i.directionalShadow[d]=W,i.directionalShadowMap[d]=X,i.directionalShadowMatrix[d]=I.shadow.matrix,x++}i.directional[d]=$,d++}else if(I.isSpotLight){const $=e.get(I);$.position.setFromMatrixPosition(I.matrixWorld),$.color.copy(L).multiplyScalar(H),$.distance=V,$.coneCos=Math.cos(I.angle),$.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),$.decay=I.decay,i.spot[_]=$;const Q=I.shadow;if(I.map&&(i.spotLightMap[w]=I.map,w++,Q.updateMatrices(I),I.castShadow&&A++),i.spotLightMatrix[_]=Q.matrix,I.castShadow){const W=t.get(I);W.shadowIntensity=Q.intensity,W.shadowBias=Q.bias,W.shadowNormalBias=Q.normalBias,W.shadowRadius=Q.radius,W.shadowMapSize=Q.mapSize,i.spotShadow[_]=W,i.spotShadowMap[_]=X,v++}_++}else if(I.isRectAreaLight){const $=e.get(I);$.color.copy(L).multiplyScalar(H),$.halfWidth.set(I.width*.5,0,0),$.halfHeight.set(0,I.height*.5,0),i.rectArea[g]=$,g++}else if(I.isPointLight){const $=e.get(I);if($.color.copy(I.color).multiplyScalar(I.intensity),$.distance=I.distance,$.decay=I.decay,I.castShadow){const Q=I.shadow,W=t.get(I);W.shadowIntensity=Q.intensity,W.shadowBias=Q.bias,W.shadowNormalBias=Q.normalBias,W.shadowRadius=Q.radius,W.shadowMapSize=Q.mapSize,W.shadowCameraNear=Q.camera.near,W.shadowCameraFar=Q.camera.far,i.pointShadow[m]=W,i.pointShadowMap[m]=X,i.pointShadowMatrix[m]=I.shadow.matrix,M++}i.point[m]=$,m++}else if(I.isHemisphereLight){const $=e.get(I);$.skyColor.copy(I.color).multiplyScalar(H),$.groundColor.copy(I.groundColor).multiplyScalar(H),i.hemi[p]=$,p++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=fe.LTC_FLOAT_1,i.rectAreaLTC2=fe.LTC_FLOAT_2):(i.rectAreaLTC1=fe.LTC_HALF_1,i.rectAreaLTC2=fe.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=h,i.ambient[2]=u;const R=i.hash;(R.directionalLength!==d||R.pointLength!==m||R.spotLength!==_||R.rectAreaLength!==g||R.hemiLength!==p||R.numDirectionalShadows!==x||R.numPointShadows!==M||R.numSpotShadows!==v||R.numSpotMaps!==w||R.numLightProbes!==T)&&(i.directional.length=d,i.spot.length=_,i.rectArea.length=g,i.point.length=m,i.hemi.length=p,i.directionalShadow.length=x,i.directionalShadowMap.length=x,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=x,i.pointShadowMatrix.length=M,i.spotLightMatrix.length=v+w-A,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=T,R.directionalLength=d,R.pointLength=m,R.spotLength=_,R.rectAreaLength=g,R.hemiLength=p,R.numDirectionalShadows=x,R.numPointShadows=M,R.numSpotShadows=v,R.numSpotMaps=w,R.numLightProbes=T,i.version=Lx++)}function c(l,f){let h=0,u=0,d=0,m=0,_=0;const g=f.matrixWorldInverse;for(let p=0,x=l.length;p<x;p++){const M=l[p];if(M.isDirectionalLight){const v=i.directional[h];v.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(g),h++}else if(M.isSpotLight){const v=i.spot[d];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(g),d++}else if(M.isRectAreaLight){const v=i.rectArea[m];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(g),o.identity(),s.copy(M.matrixWorld),s.premultiply(g),o.extractRotation(s),v.halfWidth.set(M.width*.5,0,0),v.halfHeight.set(0,M.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),m++}else if(M.isPointLight){const v=i.point[u];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(g),u++}else if(M.isHemisphereLight){const v=i.hemi[_];v.direction.setFromMatrixPosition(M.matrixWorld),v.direction.transformDirection(g),_++}}}return{setup:a,setupView:c,state:i}}function Rh(n){const e=new Nx(n),t=[],i=[];function r(f){l.camera=f,t.length=0,i.length=0}function s(f){t.push(f)}function o(f){i.push(f)}function a(){e.setup(t)}function c(f){e.setupView(t,f)}const l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function Fx(n){let e=new WeakMap;function t(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new Rh(n),e.set(r,[a])):s>=o.length?(a=new Rh(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}const zx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ox=`uniform sampler2D shadow_pass;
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
}`;function Bx(n,e,t){let i=new ha;const r=new Ke,s=new Ke,o=new Ct,a=new l0({depthPacking:sm}),c=new c0,l={},f=t.maxTextureSize,h={[Bi]:hn,[hn]:Bi,[jn]:jn},u=new Mi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ke},radius:{value:4}},vertexShader:zx,fragmentShader:Ox}),d=u.clone();d.defines.HORIZONTAL_PASS=1;const m=new on;m.setAttribute("position",new Cn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Nt(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=la;let p=this.type;this.render=function(A,T,R){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;const y=n.getRenderTarget(),S=n.getActiveCubeFace(),I=n.getActiveMipmapLevel(),L=n.state;L.setBlending(Fi),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);const H=p!==hi&&this.type===hi,V=p===hi&&this.type!==hi;for(let X=0,$=A.length;X<$;X++){const Q=A[X],W=Q.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;r.copy(W.mapSize);const le=W.getFrameExtents();if(r.multiply(le),s.copy(W.mapSize),(r.x>f||r.y>f)&&(r.x>f&&(s.x=Math.floor(f/le.x),r.x=s.x*le.x,W.mapSize.x=s.x),r.y>f&&(s.y=Math.floor(f/le.y),r.y=s.y*le.y,W.mapSize.y=s.y)),W.map===null||H===!0||V===!0){const Ee=this.type!==hi?{minFilter:Sn,magFilter:Sn}:{};W.map!==null&&W.map.dispose(),W.map=new xi(r.x,r.y,Ee),W.map.texture.name=Q.name+".shadowMap",W.camera.updateProjectionMatrix()}n.setRenderTarget(W.map),n.clear();const he=W.getViewportCount();for(let Ee=0;Ee<he;Ee++){const He=W.getViewport(Ee);o.set(s.x*He.x,s.y*He.y,s.x*He.z,s.y*He.w),L.viewport(o),W.updateMatrices(Q,Ee),i=W.getFrustum(),v(T,R,W.camera,Q,this.type)}W.isPointLightShadow!==!0&&this.type===hi&&x(W,R),W.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(y,S,I)};function x(A,T){const R=e.update(_);u.defines.VSM_SAMPLES!==A.blurSamples&&(u.defines.VSM_SAMPLES=A.blurSamples,d.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new xi(r.x,r.y)),u.uniforms.shadow_pass.value=A.map.texture,u.uniforms.resolution.value=A.mapSize,u.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(T,null,R,u,_,null),d.uniforms.shadow_pass.value=A.mapPass.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(T,null,R,d,_,null)}function M(A,T,R,y){let S=null;const I=R.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(I!==void 0)S=I;else if(S=R.isPointLight===!0?c:a,n.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){const L=S.uuid,H=T.uuid;let V=l[L];V===void 0&&(V={},l[L]=V);let X=V[H];X===void 0&&(X=S.clone(),V[H]=X,T.addEventListener("dispose",w)),S=X}if(S.visible=T.visible,S.wireframe=T.wireframe,y===hi?S.side=T.shadowSide!==null?T.shadowSide:T.side:S.side=T.shadowSide!==null?T.shadowSide:h[T.side],S.alphaMap=T.alphaMap,S.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,S.map=T.map,S.clipShadows=T.clipShadows,S.clippingPlanes=T.clippingPlanes,S.clipIntersection=T.clipIntersection,S.displacementMap=T.displacementMap,S.displacementScale=T.displacementScale,S.displacementBias=T.displacementBias,S.wireframeLinewidth=T.wireframeLinewidth,S.linewidth=T.linewidth,R.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const L=n.properties.get(S);L.light=R}return S}function v(A,T,R,y,S){if(A.visible===!1)return;if(A.layers.test(T.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&S===hi)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,A.matrixWorld);const H=e.update(A),V=A.material;if(Array.isArray(V)){const X=H.groups;for(let $=0,Q=X.length;$<Q;$++){const W=X[$],le=V[W.materialIndex];if(le&&le.visible){const he=M(A,le,y,S);A.onBeforeShadow(n,A,T,R,H,he,W),n.renderBufferDirect(R,null,H,he,A,W),A.onAfterShadow(n,A,T,R,H,he,W)}}}else if(V.visible){const X=M(A,V,y,S);A.onBeforeShadow(n,A,T,R,H,X,null),n.renderBufferDirect(R,null,H,X,A,null),A.onAfterShadow(n,A,T,R,H,X,null)}}const L=A.children;for(let H=0,V=L.length;H<V;H++)v(L[H],T,R,y,S)}function w(A){A.target.removeEventListener("dispose",w);for(const R in l){const y=l[R],S=A.target.uuid;S in y&&(y[S].dispose(),delete y[S])}}}const kx={[Sl]:El,[bl]:Al,[Tl]:Rl,[jr]:wl,[El]:Sl,[Al]:bl,[Rl]:Tl,[wl]:jr};function Hx(n,e){function t(){let N=!1;const ae=new Ct;let ue=null;const Me=new Ct(0,0,0,0);return{setMask:function(re){ue!==re&&!N&&(n.colorMask(re,re,re,re),ue=re)},setLocked:function(re){N=re},setClear:function(re,ee,be,Ge,vt){vt===!0&&(re*=Ge,ee*=Ge,be*=Ge),ae.set(re,ee,be,Ge),Me.equals(ae)===!1&&(n.clearColor(re,ee,be,Ge),Me.copy(ae))},reset:function(){N=!1,ue=null,Me.set(-1,0,0,0)}}}function i(){let N=!1,ae=!1,ue=null,Me=null,re=null;return{setReversed:function(ee){if(ae!==ee){const be=e.get("EXT_clip_control");ee?be.clipControlEXT(be.LOWER_LEFT_EXT,be.ZERO_TO_ONE_EXT):be.clipControlEXT(be.LOWER_LEFT_EXT,be.NEGATIVE_ONE_TO_ONE_EXT),ae=ee;const Ge=re;re=null,this.setClear(Ge)}},getReversed:function(){return ae},setTest:function(ee){ee?ne(n.DEPTH_TEST):ye(n.DEPTH_TEST)},setMask:function(ee){ue!==ee&&!N&&(n.depthMask(ee),ue=ee)},setFunc:function(ee){if(ae&&(ee=kx[ee]),Me!==ee){switch(ee){case Sl:n.depthFunc(n.NEVER);break;case El:n.depthFunc(n.ALWAYS);break;case bl:n.depthFunc(n.LESS);break;case jr:n.depthFunc(n.LEQUAL);break;case Tl:n.depthFunc(n.EQUAL);break;case wl:n.depthFunc(n.GEQUAL);break;case Al:n.depthFunc(n.GREATER);break;case Rl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Me=ee}},setLocked:function(ee){N=ee},setClear:function(ee){re!==ee&&(ae&&(ee=1-ee),n.clearDepth(ee),re=ee)},reset:function(){N=!1,ue=null,Me=null,re=null,ae=!1}}}function r(){let N=!1,ae=null,ue=null,Me=null,re=null,ee=null,be=null,Ge=null,vt=null;return{setTest:function(ut){N||(ut?ne(n.STENCIL_TEST):ye(n.STENCIL_TEST))},setMask:function(ut){ae!==ut&&!N&&(n.stencilMask(ut),ae=ut)},setFunc:function(ut,si,qn){(ue!==ut||Me!==si||re!==qn)&&(n.stencilFunc(ut,si,qn),ue=ut,Me=si,re=qn)},setOp:function(ut,si,qn){(ee!==ut||be!==si||Ge!==qn)&&(n.stencilOp(ut,si,qn),ee=ut,be=si,Ge=qn)},setLocked:function(ut){N=ut},setClear:function(ut){vt!==ut&&(n.clearStencil(ut),vt=ut)},reset:function(){N=!1,ae=null,ue=null,Me=null,re=null,ee=null,be=null,Ge=null,vt=null}}}const s=new t,o=new i,a=new r,c=new WeakMap,l=new WeakMap;let f={},h={},u=new WeakMap,d=[],m=null,_=!1,g=null,p=null,x=null,M=null,v=null,w=null,A=null,T=new $e(0,0,0),R=0,y=!1,S=null,I=null,L=null,H=null,V=null;const X=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let $=!1,Q=0;const W=n.getParameter(n.VERSION);W.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(W)[1]),$=Q>=1):W.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),$=Q>=2);let le=null,he={};const Ee=n.getParameter(n.SCISSOR_BOX),He=n.getParameter(n.VIEWPORT),it=new Ct().fromArray(Ee),at=new Ct().fromArray(He);function Qe(N,ae,ue,Me){const re=new Uint8Array(4),ee=n.createTexture();n.bindTexture(N,ee),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let be=0;be<ue;be++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D(ae,0,n.RGBA,1,1,Me,0,n.RGBA,n.UNSIGNED_BYTE,re):n.texImage2D(ae+be,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,re);return ee}const Z={};Z[n.TEXTURE_2D]=Qe(n.TEXTURE_2D,n.TEXTURE_2D,1),Z[n.TEXTURE_CUBE_MAP]=Qe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[n.TEXTURE_2D_ARRAY]=Qe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Z[n.TEXTURE_3D]=Qe(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ne(n.DEPTH_TEST),o.setFunc(jr),Oe(!1),Te(wu),ne(n.CULL_FACE),yt(Fi);function ne(N){f[N]!==!0&&(n.enable(N),f[N]=!0)}function ye(N){f[N]!==!1&&(n.disable(N),f[N]=!1)}function ke(N,ae){return h[N]!==ae?(n.bindFramebuffer(N,ae),h[N]=ae,N===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=ae),N===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=ae),!0):!1}function Ie(N,ae){let ue=d,Me=!1;if(N){ue=u.get(ae),ue===void 0&&(ue=[],u.set(ae,ue));const re=N.textures;if(ue.length!==re.length||ue[0]!==n.COLOR_ATTACHMENT0){for(let ee=0,be=re.length;ee<be;ee++)ue[ee]=n.COLOR_ATTACHMENT0+ee;ue.length=re.length,Me=!0}}else ue[0]!==n.BACK&&(ue[0]=n.BACK,Me=!0);Me&&n.drawBuffers(ue)}function et(N){return m!==N?(n.useProgram(N),m=N,!0):!1}const Kt={[Qi]:n.FUNC_ADD,[Ip]:n.FUNC_SUBTRACT,[Dp]:n.FUNC_REVERSE_SUBTRACT};Kt[Lp]=n.MIN,Kt[Up]=n.MAX;const D={[Np]:n.ZERO,[Fp]:n.ONE,[zp]:n.SRC_COLOR,[Ml]:n.SRC_ALPHA,[Vp]:n.SRC_ALPHA_SATURATE,[Hp]:n.DST_COLOR,[Bp]:n.DST_ALPHA,[Op]:n.ONE_MINUS_SRC_COLOR,[yl]:n.ONE_MINUS_SRC_ALPHA,[Gp]:n.ONE_MINUS_DST_COLOR,[kp]:n.ONE_MINUS_DST_ALPHA,[Wp]:n.CONSTANT_COLOR,[Xp]:n.ONE_MINUS_CONSTANT_COLOR,[qp]:n.CONSTANT_ALPHA,[Yp]:n.ONE_MINUS_CONSTANT_ALPHA};function yt(N,ae,ue,Me,re,ee,be,Ge,vt,ut){if(N===Fi){_===!0&&(ye(n.BLEND),_=!1);return}if(_===!1&&(ne(n.BLEND),_=!0),N!==Pp){if(N!==g||ut!==y){if((p!==Qi||v!==Qi)&&(n.blendEquation(n.FUNC_ADD),p=Qi,v=Qi),ut)switch(N){case Vr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Au:n.blendFunc(n.ONE,n.ONE);break;case Ru:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Cu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case Vr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Au:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Ru:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Cu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}x=null,M=null,w=null,A=null,T.set(0,0,0),R=0,g=N,y=ut}return}re=re||ae,ee=ee||ue,be=be||Me,(ae!==p||re!==v)&&(n.blendEquationSeparate(Kt[ae],Kt[re]),p=ae,v=re),(ue!==x||Me!==M||ee!==w||be!==A)&&(n.blendFuncSeparate(D[ue],D[Me],D[ee],D[be]),x=ue,M=Me,w=ee,A=be),(Ge.equals(T)===!1||vt!==R)&&(n.blendColor(Ge.r,Ge.g,Ge.b,vt),T.copy(Ge),R=vt),g=N,y=!1}function Ve(N,ae){N.side===jn?ye(n.CULL_FACE):ne(n.CULL_FACE);let ue=N.side===hn;ae&&(ue=!ue),Oe(ue),N.blending===Vr&&N.transparent===!1?yt(Fi):yt(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),s.setMask(N.colorWrite);const Me=N.stencilWrite;a.setTest(Me),Me&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),we(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?ne(n.SAMPLE_ALPHA_TO_COVERAGE):ye(n.SAMPLE_ALPHA_TO_COVERAGE)}function Oe(N){S!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),S=N)}function Te(N){N!==wp?(ne(n.CULL_FACE),N!==I&&(N===wu?n.cullFace(n.BACK):N===Ap?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ye(n.CULL_FACE),I=N}function St(N){N!==L&&($&&n.lineWidth(N),L=N)}function we(N,ae,ue){N?(ne(n.POLYGON_OFFSET_FILL),(H!==ae||V!==ue)&&(n.polygonOffset(ae,ue),H=ae,V=ue)):ye(n.POLYGON_OFFSET_FILL)}function qe(N){N?ne(n.SCISSOR_TEST):ye(n.SCISSOR_TEST)}function Vt(N){N===void 0&&(N=n.TEXTURE0+X-1),le!==N&&(n.activeTexture(N),le=N)}function It(N,ae,ue){ue===void 0&&(le===null?ue=n.TEXTURE0+X-1:ue=le);let Me=he[ue];Me===void 0&&(Me={type:void 0,texture:void 0},he[ue]=Me),(Me.type!==N||Me.texture!==ae)&&(le!==ue&&(n.activeTexture(ue),le=ue),n.bindTexture(N,ae||Z[N]),Me.type=N,Me.texture=ae)}function P(){const N=he[le];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function E(){try{n.compressedTexImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function G(){try{n.compressedTexImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function K(){try{n.texSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ie(){try{n.texSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function j(){try{n.compressedTexSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Pe(){try{n.compressedTexSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ce(){try{n.texStorage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ae(){try{n.texStorage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Re(){try{n.texImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function oe(){try{n.texImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function _e(N){it.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),it.copy(N))}function ze(N){at.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),at.copy(N))}function Ce(N,ae){let ue=l.get(ae);ue===void 0&&(ue=new WeakMap,l.set(ae,ue));let Me=ue.get(N);Me===void 0&&(Me=n.getUniformBlockIndex(ae,N.name),ue.set(N,Me))}function me(N,ae){const Me=l.get(ae).get(N);c.get(ae)!==Me&&(n.uniformBlockBinding(ae,Me,N.__bindingPointIndex),c.set(ae,Me))}function We(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),f={},le=null,he={},h={},u=new WeakMap,d=[],m=null,_=!1,g=null,p=null,x=null,M=null,v=null,w=null,A=null,T=new $e(0,0,0),R=0,y=!1,S=null,I=null,L=null,H=null,V=null,it.set(0,0,n.canvas.width,n.canvas.height),at.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:ne,disable:ye,bindFramebuffer:ke,drawBuffers:Ie,useProgram:et,setBlending:yt,setMaterial:Ve,setFlipSided:Oe,setCullFace:Te,setLineWidth:St,setPolygonOffset:we,setScissorTest:qe,activeTexture:Vt,bindTexture:It,unbindTexture:P,compressedTexImage2D:E,compressedTexImage3D:G,texImage2D:Re,texImage3D:oe,updateUBOMapping:Ce,uniformBlockBinding:me,texStorage2D:ce,texStorage3D:Ae,texSubImage2D:K,texSubImage3D:ie,compressedTexSubImage2D:j,compressedTexSubImage3D:Pe,scissor:_e,viewport:ze,reset:We}}function Gx(n,e,t,i,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ke,f=new WeakMap;let h;const u=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(P,E){return d?new OffscreenCanvas(P,E):qo("canvas")}function _(P,E,G){let K=1;const ie=It(P);if((ie.width>G||ie.height>G)&&(K=G/Math.max(ie.width,ie.height)),K<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const j=Math.floor(K*ie.width),Pe=Math.floor(K*ie.height);h===void 0&&(h=m(j,Pe));const ce=E?m(j,Pe):h;return ce.width=j,ce.height=Pe,ce.getContext("2d").drawImage(P,0,0,j,Pe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+j+"x"+Pe+")."),ce}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),P;return P}function g(P){return P.generateMipmaps}function p(P){n.generateMipmap(P)}function x(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(P,E,G,K,ie=!1){if(P!==null){if(n[P]!==void 0)return n[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let j=E;if(E===n.RED&&(G===n.FLOAT&&(j=n.R32F),G===n.HALF_FLOAT&&(j=n.R16F),G===n.UNSIGNED_BYTE&&(j=n.R8)),E===n.RED_INTEGER&&(G===n.UNSIGNED_BYTE&&(j=n.R8UI),G===n.UNSIGNED_SHORT&&(j=n.R16UI),G===n.UNSIGNED_INT&&(j=n.R32UI),G===n.BYTE&&(j=n.R8I),G===n.SHORT&&(j=n.R16I),G===n.INT&&(j=n.R32I)),E===n.RG&&(G===n.FLOAT&&(j=n.RG32F),G===n.HALF_FLOAT&&(j=n.RG16F),G===n.UNSIGNED_BYTE&&(j=n.RG8)),E===n.RG_INTEGER&&(G===n.UNSIGNED_BYTE&&(j=n.RG8UI),G===n.UNSIGNED_SHORT&&(j=n.RG16UI),G===n.UNSIGNED_INT&&(j=n.RG32UI),G===n.BYTE&&(j=n.RG8I),G===n.SHORT&&(j=n.RG16I),G===n.INT&&(j=n.RG32I)),E===n.RGB_INTEGER&&(G===n.UNSIGNED_BYTE&&(j=n.RGB8UI),G===n.UNSIGNED_SHORT&&(j=n.RGB16UI),G===n.UNSIGNED_INT&&(j=n.RGB32UI),G===n.BYTE&&(j=n.RGB8I),G===n.SHORT&&(j=n.RGB16I),G===n.INT&&(j=n.RGB32I)),E===n.RGBA_INTEGER&&(G===n.UNSIGNED_BYTE&&(j=n.RGBA8UI),G===n.UNSIGNED_SHORT&&(j=n.RGBA16UI),G===n.UNSIGNED_INT&&(j=n.RGBA32UI),G===n.BYTE&&(j=n.RGBA8I),G===n.SHORT&&(j=n.RGBA16I),G===n.INT&&(j=n.RGBA32I)),E===n.RGB&&(G===n.UNSIGNED_INT_5_9_9_9_REV&&(j=n.RGB9_E5),G===n.UNSIGNED_INT_10F_11F_11F_REV&&(j=n.R11F_G11F_B10F)),E===n.RGBA){const Pe=ie?Wo:ot.getTransfer(K);G===n.FLOAT&&(j=n.RGBA32F),G===n.HALF_FLOAT&&(j=n.RGBA16F),G===n.UNSIGNED_BYTE&&(j=Pe===mt?n.SRGB8_ALPHA8:n.RGBA8),G===n.UNSIGNED_SHORT_4_4_4_4&&(j=n.RGBA4),G===n.UNSIGNED_SHORT_5_5_5_1&&(j=n.RGB5_A1)}return(j===n.R16F||j===n.R32F||j===n.RG16F||j===n.RG32F||j===n.RGBA16F||j===n.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function v(P,E){let G;return P?E===null||E===mr||E===Gs?G=n.DEPTH24_STENCIL8:E===Jn?G=n.DEPTH32F_STENCIL8:E===Hs&&(G=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===mr||E===Gs?G=n.DEPTH_COMPONENT24:E===Jn?G=n.DEPTH_COMPONENT32F:E===Hs&&(G=n.DEPTH_COMPONENT16),G}function w(P,E){return g(P)===!0||P.isFramebufferTexture&&P.minFilter!==Sn&&P.minFilter!==Hn?Math.log2(Math.max(E.width,E.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?E.mipmaps.length:1}function A(P){const E=P.target;E.removeEventListener("dispose",A),R(E),E.isVideoTexture&&f.delete(E)}function T(P){const E=P.target;E.removeEventListener("dispose",T),S(E)}function R(P){const E=i.get(P);if(E.__webglInit===void 0)return;const G=P.source,K=u.get(G);if(K){const ie=K[E.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&y(P),Object.keys(K).length===0&&u.delete(G)}i.remove(P)}function y(P){const E=i.get(P);n.deleteTexture(E.__webglTexture);const G=P.source,K=u.get(G);delete K[E.__cacheKey],o.memory.textures--}function S(P){const E=i.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),i.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(E.__webglFramebuffer[K]))for(let ie=0;ie<E.__webglFramebuffer[K].length;ie++)n.deleteFramebuffer(E.__webglFramebuffer[K][ie]);else n.deleteFramebuffer(E.__webglFramebuffer[K]);E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer[K])}else{if(Array.isArray(E.__webglFramebuffer))for(let K=0;K<E.__webglFramebuffer.length;K++)n.deleteFramebuffer(E.__webglFramebuffer[K]);else n.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&n.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let K=0;K<E.__webglColorRenderbuffer.length;K++)E.__webglColorRenderbuffer[K]&&n.deleteRenderbuffer(E.__webglColorRenderbuffer[K]);E.__webglDepthRenderbuffer&&n.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const G=P.textures;for(let K=0,ie=G.length;K<ie;K++){const j=i.get(G[K]);j.__webglTexture&&(n.deleteTexture(j.__webglTexture),o.memory.textures--),i.remove(G[K])}i.remove(P)}let I=0;function L(){I=0}function H(){const P=I;return P>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+r.maxTextures),I+=1,P}function V(P){const E=[];return E.push(P.wrapS),E.push(P.wrapT),E.push(P.wrapR||0),E.push(P.magFilter),E.push(P.minFilter),E.push(P.anisotropy),E.push(P.internalFormat),E.push(P.format),E.push(P.type),E.push(P.generateMipmaps),E.push(P.premultiplyAlpha),E.push(P.flipY),E.push(P.unpackAlignment),E.push(P.colorSpace),E.join()}function X(P,E){const G=i.get(P);if(P.isVideoTexture&&qe(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&G.__version!==P.version){const K=P.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(G,P,E);return}}else P.isExternalTexture&&(G.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,G.__webglTexture,n.TEXTURE0+E)}function $(P,E){const G=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&G.__version!==P.version){Z(G,P,E);return}t.bindTexture(n.TEXTURE_2D_ARRAY,G.__webglTexture,n.TEXTURE0+E)}function Q(P,E){const G=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&G.__version!==P.version){Z(G,P,E);return}t.bindTexture(n.TEXTURE_3D,G.__webglTexture,n.TEXTURE0+E)}function W(P,E){const G=i.get(P);if(P.version>0&&G.__version!==P.version){ne(G,P,E);return}t.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+E)}const le={[Il]:n.REPEAT,[ur]:n.CLAMP_TO_EDGE,[Dl]:n.MIRRORED_REPEAT},he={[Sn]:n.NEAREST,[im]:n.NEAREST_MIPMAP_NEAREST,[ro]:n.NEAREST_MIPMAP_LINEAR,[Hn]:n.LINEAR,[ba]:n.LINEAR_MIPMAP_NEAREST,[hr]:n.LINEAR_MIPMAP_LINEAR},Ee={[am]:n.NEVER,[dm]:n.ALWAYS,[lm]:n.LESS,[Nf]:n.LEQUAL,[cm]:n.EQUAL,[fm]:n.GEQUAL,[um]:n.GREATER,[hm]:n.NOTEQUAL};function He(P,E){if(E.type===Jn&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===Hn||E.magFilter===ba||E.magFilter===ro||E.magFilter===hr||E.minFilter===Hn||E.minFilter===ba||E.minFilter===ro||E.minFilter===hr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(P,n.TEXTURE_WRAP_S,le[E.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,le[E.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,le[E.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,he[E.magFilter]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,he[E.minFilter]),E.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,Ee[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Sn||E.minFilter!==ro&&E.minFilter!==hr||E.type===Jn&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){const G=e.get("EXT_texture_filter_anisotropic");n.texParameterf(P,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,r.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function it(P,E){let G=!1;P.__webglInit===void 0&&(P.__webglInit=!0,E.addEventListener("dispose",A));const K=E.source;let ie=u.get(K);ie===void 0&&(ie={},u.set(K,ie));const j=V(E);if(j!==P.__cacheKey){ie[j]===void 0&&(ie[j]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,G=!0),ie[j].usedTimes++;const Pe=ie[P.__cacheKey];Pe!==void 0&&(ie[P.__cacheKey].usedTimes--,Pe.usedTimes===0&&y(E)),P.__cacheKey=j,P.__webglTexture=ie[j].texture}return G}function at(P,E,G){return Math.floor(Math.floor(P/G)/E)}function Qe(P,E,G,K){const j=P.updateRanges;if(j.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,E.width,E.height,G,K,E.data);else{j.sort((oe,_e)=>oe.start-_e.start);let Pe=0;for(let oe=1;oe<j.length;oe++){const _e=j[Pe],ze=j[oe],Ce=_e.start+_e.count,me=at(ze.start,E.width,4),We=at(_e.start,E.width,4);ze.start<=Ce+1&&me===We&&at(ze.start+ze.count-1,E.width,4)===me?_e.count=Math.max(_e.count,ze.start+ze.count-_e.start):(++Pe,j[Pe]=ze)}j.length=Pe+1;const ce=n.getParameter(n.UNPACK_ROW_LENGTH),Ae=n.getParameter(n.UNPACK_SKIP_PIXELS),Re=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,E.width);for(let oe=0,_e=j.length;oe<_e;oe++){const ze=j[oe],Ce=Math.floor(ze.start/4),me=Math.ceil(ze.count/4),We=Ce%E.width,N=Math.floor(Ce/E.width),ae=me,ue=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,We),n.pixelStorei(n.UNPACK_SKIP_ROWS,N),t.texSubImage2D(n.TEXTURE_2D,0,We,N,ae,ue,G,K,E.data)}P.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,ce),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ae),n.pixelStorei(n.UNPACK_SKIP_ROWS,Re)}}function Z(P,E,G){let K=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(K=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(K=n.TEXTURE_3D);const ie=it(P,E),j=E.source;t.bindTexture(K,P.__webglTexture,n.TEXTURE0+G);const Pe=i.get(j);if(j.version!==Pe.__version||ie===!0){t.activeTexture(n.TEXTURE0+G);const ce=ot.getPrimaries(ot.workingColorSpace),Ae=E.colorSpace===Li?null:ot.getPrimaries(E.colorSpace),Re=E.colorSpace===Li||ce===Ae?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re);let oe=_(E.image,!1,r.maxTextureSize);oe=Vt(E,oe);const _e=s.convert(E.format,E.colorSpace),ze=s.convert(E.type);let Ce=M(E.internalFormat,_e,ze,E.colorSpace,E.isVideoTexture);He(K,E);let me;const We=E.mipmaps,N=E.isVideoTexture!==!0,ae=Pe.__version===void 0||ie===!0,ue=j.dataReady,Me=w(E,oe);if(E.isDepthTexture)Ce=v(E.format===Ws,E.type),ae&&(N?t.texStorage2D(n.TEXTURE_2D,1,Ce,oe.width,oe.height):t.texImage2D(n.TEXTURE_2D,0,Ce,oe.width,oe.height,0,_e,ze,null));else if(E.isDataTexture)if(We.length>0){N&&ae&&t.texStorage2D(n.TEXTURE_2D,Me,Ce,We[0].width,We[0].height);for(let re=0,ee=We.length;re<ee;re++)me=We[re],N?ue&&t.texSubImage2D(n.TEXTURE_2D,re,0,0,me.width,me.height,_e,ze,me.data):t.texImage2D(n.TEXTURE_2D,re,Ce,me.width,me.height,0,_e,ze,me.data);E.generateMipmaps=!1}else N?(ae&&t.texStorage2D(n.TEXTURE_2D,Me,Ce,oe.width,oe.height),ue&&Qe(E,oe,_e,ze)):t.texImage2D(n.TEXTURE_2D,0,Ce,oe.width,oe.height,0,_e,ze,oe.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){N&&ae&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Me,Ce,We[0].width,We[0].height,oe.depth);for(let re=0,ee=We.length;re<ee;re++)if(me=We[re],E.format!==Gn)if(_e!==null)if(N){if(ue)if(E.layerUpdates.size>0){const be=rh(me.width,me.height,E.format,E.type);for(const Ge of E.layerUpdates){const vt=me.data.subarray(Ge*be/me.data.BYTES_PER_ELEMENT,(Ge+1)*be/me.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,re,0,0,Ge,me.width,me.height,1,_e,vt)}E.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,re,0,0,0,me.width,me.height,oe.depth,_e,me.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,re,Ce,me.width,me.height,oe.depth,0,me.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else N?ue&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,re,0,0,0,me.width,me.height,oe.depth,_e,ze,me.data):t.texImage3D(n.TEXTURE_2D_ARRAY,re,Ce,me.width,me.height,oe.depth,0,_e,ze,me.data)}else{N&&ae&&t.texStorage2D(n.TEXTURE_2D,Me,Ce,We[0].width,We[0].height);for(let re=0,ee=We.length;re<ee;re++)me=We[re],E.format!==Gn?_e!==null?N?ue&&t.compressedTexSubImage2D(n.TEXTURE_2D,re,0,0,me.width,me.height,_e,me.data):t.compressedTexImage2D(n.TEXTURE_2D,re,Ce,me.width,me.height,0,me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):N?ue&&t.texSubImage2D(n.TEXTURE_2D,re,0,0,me.width,me.height,_e,ze,me.data):t.texImage2D(n.TEXTURE_2D,re,Ce,me.width,me.height,0,_e,ze,me.data)}else if(E.isDataArrayTexture)if(N){if(ae&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Me,Ce,oe.width,oe.height,oe.depth),ue)if(E.layerUpdates.size>0){const re=rh(oe.width,oe.height,E.format,E.type);for(const ee of E.layerUpdates){const be=oe.data.subarray(ee*re/oe.data.BYTES_PER_ELEMENT,(ee+1)*re/oe.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ee,oe.width,oe.height,1,_e,ze,be)}E.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,oe.width,oe.height,oe.depth,_e,ze,oe.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ce,oe.width,oe.height,oe.depth,0,_e,ze,oe.data);else if(E.isData3DTexture)N?(ae&&t.texStorage3D(n.TEXTURE_3D,Me,Ce,oe.width,oe.height,oe.depth),ue&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,oe.width,oe.height,oe.depth,_e,ze,oe.data)):t.texImage3D(n.TEXTURE_3D,0,Ce,oe.width,oe.height,oe.depth,0,_e,ze,oe.data);else if(E.isFramebufferTexture){if(ae)if(N)t.texStorage2D(n.TEXTURE_2D,Me,Ce,oe.width,oe.height);else{let re=oe.width,ee=oe.height;for(let be=0;be<Me;be++)t.texImage2D(n.TEXTURE_2D,be,Ce,re,ee,0,_e,ze,null),re>>=1,ee>>=1}}else if(We.length>0){if(N&&ae){const re=It(We[0]);t.texStorage2D(n.TEXTURE_2D,Me,Ce,re.width,re.height)}for(let re=0,ee=We.length;re<ee;re++)me=We[re],N?ue&&t.texSubImage2D(n.TEXTURE_2D,re,0,0,_e,ze,me):t.texImage2D(n.TEXTURE_2D,re,Ce,_e,ze,me);E.generateMipmaps=!1}else if(N){if(ae){const re=It(oe);t.texStorage2D(n.TEXTURE_2D,Me,Ce,re.width,re.height)}ue&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,_e,ze,oe)}else t.texImage2D(n.TEXTURE_2D,0,Ce,_e,ze,oe);g(E)&&p(K),Pe.__version=j.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function ne(P,E,G){if(E.image.length!==6)return;const K=it(P,E),ie=E.source;t.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+G);const j=i.get(ie);if(ie.version!==j.__version||K===!0){t.activeTexture(n.TEXTURE0+G);const Pe=ot.getPrimaries(ot.workingColorSpace),ce=E.colorSpace===Li?null:ot.getPrimaries(E.colorSpace),Ae=E.colorSpace===Li||Pe===ce?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ae);const Re=E.isCompressedTexture||E.image[0].isCompressedTexture,oe=E.image[0]&&E.image[0].isDataTexture,_e=[];for(let ee=0;ee<6;ee++)!Re&&!oe?_e[ee]=_(E.image[ee],!0,r.maxCubemapSize):_e[ee]=oe?E.image[ee].image:E.image[ee],_e[ee]=Vt(E,_e[ee]);const ze=_e[0],Ce=s.convert(E.format,E.colorSpace),me=s.convert(E.type),We=M(E.internalFormat,Ce,me,E.colorSpace),N=E.isVideoTexture!==!0,ae=j.__version===void 0||K===!0,ue=ie.dataReady;let Me=w(E,ze);He(n.TEXTURE_CUBE_MAP,E);let re;if(Re){N&&ae&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Me,We,ze.width,ze.height);for(let ee=0;ee<6;ee++){re=_e[ee].mipmaps;for(let be=0;be<re.length;be++){const Ge=re[be];E.format!==Gn?Ce!==null?N?ue&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,be,0,0,Ge.width,Ge.height,Ce,Ge.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,be,We,Ge.width,Ge.height,0,Ge.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):N?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,be,0,0,Ge.width,Ge.height,Ce,me,Ge.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,be,We,Ge.width,Ge.height,0,Ce,me,Ge.data)}}}else{if(re=E.mipmaps,N&&ae){re.length>0&&Me++;const ee=It(_e[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Me,We,ee.width,ee.height)}for(let ee=0;ee<6;ee++)if(oe){N?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,_e[ee].width,_e[ee].height,Ce,me,_e[ee].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,We,_e[ee].width,_e[ee].height,0,Ce,me,_e[ee].data);for(let be=0;be<re.length;be++){const vt=re[be].image[ee].image;N?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,be+1,0,0,vt.width,vt.height,Ce,me,vt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,be+1,We,vt.width,vt.height,0,Ce,me,vt.data)}}else{N?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,Ce,me,_e[ee]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,We,Ce,me,_e[ee]);for(let be=0;be<re.length;be++){const Ge=re[be];N?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,be+1,0,0,Ce,me,Ge.image[ee]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,be+1,We,Ce,me,Ge.image[ee])}}}g(E)&&p(n.TEXTURE_CUBE_MAP),j.__version=ie.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function ye(P,E,G,K,ie,j){const Pe=s.convert(G.format,G.colorSpace),ce=s.convert(G.type),Ae=M(G.internalFormat,Pe,ce,G.colorSpace),Re=i.get(E),oe=i.get(G);if(oe.__renderTarget=E,!Re.__hasExternalTextures){const _e=Math.max(1,E.width>>j),ze=Math.max(1,E.height>>j);ie===n.TEXTURE_3D||ie===n.TEXTURE_2D_ARRAY?t.texImage3D(ie,j,Ae,_e,ze,E.depth,0,Pe,ce,null):t.texImage2D(ie,j,Ae,_e,ze,0,Pe,ce,null)}t.bindFramebuffer(n.FRAMEBUFFER,P),we(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,K,ie,oe.__webglTexture,0,St(E)):(ie===n.TEXTURE_2D||ie>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,K,ie,oe.__webglTexture,j),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ke(P,E,G){if(n.bindRenderbuffer(n.RENDERBUFFER,P),E.depthBuffer){const K=E.depthTexture,ie=K&&K.isDepthTexture?K.type:null,j=v(E.stencilBuffer,ie),Pe=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ce=St(E);we(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ce,j,E.width,E.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,ce,j,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,j,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Pe,n.RENDERBUFFER,P)}else{const K=E.textures;for(let ie=0;ie<K.length;ie++){const j=K[ie],Pe=s.convert(j.format,j.colorSpace),ce=s.convert(j.type),Ae=M(j.internalFormat,Pe,ce,j.colorSpace),Re=St(E);G&&we(E)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Re,Ae,E.width,E.height):we(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Re,Ae,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,Ae,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ie(P,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,P),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const K=i.get(E.depthTexture);K.__renderTarget=E,(!K.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),X(E.depthTexture,0);const ie=K.__webglTexture,j=St(E);if(E.depthTexture.format===Vs)we(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ie,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ie,0);else if(E.depthTexture.format===Ws)we(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ie,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ie,0);else throw new Error("Unknown depthTexture format")}function et(P){const E=i.get(P),G=P.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==P.depthTexture){const K=P.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),K){const ie=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,K.removeEventListener("dispose",ie)};K.addEventListener("dispose",ie),E.__depthDisposeCallback=ie}E.__boundDepthTexture=K}if(P.depthTexture&&!E.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");const K=P.texture.mipmaps;K&&K.length>0?Ie(E.__webglFramebuffer[0],P):Ie(E.__webglFramebuffer,P)}else if(G){E.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[K]),E.__webglDepthbuffer[K]===void 0)E.__webglDepthbuffer[K]=n.createRenderbuffer(),ke(E.__webglDepthbuffer[K],P,!1);else{const ie=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,j=E.__webglDepthbuffer[K];n.bindRenderbuffer(n.RENDERBUFFER,j),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,j)}}else{const K=P.texture.mipmaps;if(K&&K.length>0?t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),ke(E.__webglDepthbuffer,P,!1);else{const ie=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,j=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,j),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,j)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Kt(P,E,G){const K=i.get(P);E!==void 0&&ye(K.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),G!==void 0&&et(P)}function D(P){const E=P.texture,G=i.get(P),K=i.get(E);P.addEventListener("dispose",T);const ie=P.textures,j=P.isWebGLCubeRenderTarget===!0,Pe=ie.length>1;if(Pe||(K.__webglTexture===void 0&&(K.__webglTexture=n.createTexture()),K.__version=E.version,o.memory.textures++),j){G.__webglFramebuffer=[];for(let ce=0;ce<6;ce++)if(E.mipmaps&&E.mipmaps.length>0){G.__webglFramebuffer[ce]=[];for(let Ae=0;Ae<E.mipmaps.length;Ae++)G.__webglFramebuffer[ce][Ae]=n.createFramebuffer()}else G.__webglFramebuffer[ce]=n.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){G.__webglFramebuffer=[];for(let ce=0;ce<E.mipmaps.length;ce++)G.__webglFramebuffer[ce]=n.createFramebuffer()}else G.__webglFramebuffer=n.createFramebuffer();if(Pe)for(let ce=0,Ae=ie.length;ce<Ae;ce++){const Re=i.get(ie[ce]);Re.__webglTexture===void 0&&(Re.__webglTexture=n.createTexture(),o.memory.textures++)}if(P.samples>0&&we(P)===!1){G.__webglMultisampledFramebuffer=n.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let ce=0;ce<ie.length;ce++){const Ae=ie[ce];G.__webglColorRenderbuffer[ce]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,G.__webglColorRenderbuffer[ce]);const Re=s.convert(Ae.format,Ae.colorSpace),oe=s.convert(Ae.type),_e=M(Ae.internalFormat,Re,oe,Ae.colorSpace,P.isXRRenderTarget===!0),ze=St(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,ze,_e,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ce,n.RENDERBUFFER,G.__webglColorRenderbuffer[ce])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(G.__webglDepthRenderbuffer=n.createRenderbuffer(),ke(G.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(j){t.bindTexture(n.TEXTURE_CUBE_MAP,K.__webglTexture),He(n.TEXTURE_CUBE_MAP,E);for(let ce=0;ce<6;ce++)if(E.mipmaps&&E.mipmaps.length>0)for(let Ae=0;Ae<E.mipmaps.length;Ae++)ye(G.__webglFramebuffer[ce][Ae],P,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ae);else ye(G.__webglFramebuffer[ce],P,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0);g(E)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Pe){for(let ce=0,Ae=ie.length;ce<Ae;ce++){const Re=ie[ce],oe=i.get(Re);let _e=n.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(_e=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(_e,oe.__webglTexture),He(_e,Re),ye(G.__webglFramebuffer,P,Re,n.COLOR_ATTACHMENT0+ce,_e,0),g(Re)&&p(_e)}t.unbindTexture()}else{let ce=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ce=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ce,K.__webglTexture),He(ce,E),E.mipmaps&&E.mipmaps.length>0)for(let Ae=0;Ae<E.mipmaps.length;Ae++)ye(G.__webglFramebuffer[Ae],P,E,n.COLOR_ATTACHMENT0,ce,Ae);else ye(G.__webglFramebuffer,P,E,n.COLOR_ATTACHMENT0,ce,0);g(E)&&p(ce),t.unbindTexture()}P.depthBuffer&&et(P)}function yt(P){const E=P.textures;for(let G=0,K=E.length;G<K;G++){const ie=E[G];if(g(ie)){const j=x(P),Pe=i.get(ie).__webglTexture;t.bindTexture(j,Pe),p(j),t.unbindTexture()}}}const Ve=[],Oe=[];function Te(P){if(P.samples>0){if(we(P)===!1){const E=P.textures,G=P.width,K=P.height;let ie=n.COLOR_BUFFER_BIT;const j=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Pe=i.get(P),ce=E.length>1;if(ce)for(let Re=0;Re<E.length;Re++)t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Re,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Re,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer);const Ae=P.texture.mipmaps;Ae&&Ae.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let Re=0;Re<E.length;Re++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ie|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ie|=n.STENCIL_BUFFER_BIT)),ce){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Pe.__webglColorRenderbuffer[Re]);const oe=i.get(E[Re]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,oe,0)}n.blitFramebuffer(0,0,G,K,0,0,G,K,ie,n.NEAREST),c===!0&&(Ve.length=0,Oe.length=0,Ve.push(n.COLOR_ATTACHMENT0+Re),P.depthBuffer&&P.resolveDepthBuffer===!1&&(Ve.push(j),Oe.push(j),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Oe)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ve))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ce)for(let Re=0;Re<E.length;Re++){t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Re,n.RENDERBUFFER,Pe.__webglColorRenderbuffer[Re]);const oe=i.get(E[Re]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Re,n.TEXTURE_2D,oe,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&c){const E=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}}function St(P){return Math.min(r.maxSamples,P.samples)}function we(P){const E=i.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function qe(P){const E=o.render.frame;f.get(P)!==E&&(f.set(P,E),P.update())}function Vt(P,E){const G=P.colorSpace,K=P.format,ie=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||G!==Jr&&G!==Li&&(ot.getTransfer(G)===mt?(K!==Gn||ie!==ni)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),E}function It(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=H,this.resetTextureUnits=L,this.setTexture2D=X,this.setTexture2DArray=$,this.setTexture3D=Q,this.setTextureCube=W,this.rebindTextures=Kt,this.setupRenderTarget=D,this.updateRenderTargetMipmap=yt,this.updateMultisampleRenderTarget=Te,this.setupDepthRenderbuffer=et,this.setupFrameBufferTexture=ye,this.useMultisampledRTT=we}function Vx(n,e){function t(i,r=Li){let s;const o=ot.getTransfer(r);if(i===ni)return n.UNSIGNED_BYTE;if(i===zc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Oc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Pf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===If)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Rf)return n.BYTE;if(i===Cf)return n.SHORT;if(i===Hs)return n.UNSIGNED_SHORT;if(i===Fc)return n.INT;if(i===mr)return n.UNSIGNED_INT;if(i===Jn)return n.FLOAT;if(i===Ks)return n.HALF_FLOAT;if(i===Df)return n.ALPHA;if(i===Lf)return n.RGB;if(i===Gn)return n.RGBA;if(i===Vs)return n.DEPTH_COMPONENT;if(i===Ws)return n.DEPTH_STENCIL;if(i===ua)return n.RED;if(i===Bc)return n.RED_INTEGER;if(i===Uf)return n.RG;if(i===kc)return n.RG_INTEGER;if(i===Hc)return n.RGBA_INTEGER;if(i===Co||i===Po||i===Io||i===Do)if(o===mt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Co)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Po)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Io)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Do)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Co)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Po)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Io)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Do)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ll||i===Ul||i===Nl||i===Fl)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Ll)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ul)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Nl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Fl)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===zl||i===Ol||i===Bl)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===zl||i===Ol)return o===mt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Bl)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===kl||i===Hl||i===Gl||i===Vl||i===Wl||i===Xl||i===ql||i===Yl||i===$l||i===jl||i===Kl||i===Zl||i===Jl||i===Ql)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===kl)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Hl)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Gl)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Vl)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Wl)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Xl)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ql)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Yl)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===$l)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===jl)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Kl)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Zl)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Jl)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ql)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ec||i===tc||i===nc)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===ec)return o===mt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===tc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===nc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ic||i===rc||i===sc||i===oc)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===ic)return s.COMPRESSED_RED_RGTC1_EXT;if(i===rc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===sc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===oc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Gs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const Wx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Xx=`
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

}`;class qx{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new Xf(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new Mi({vertexShader:Wx,fragmentShader:Xx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Nt(new Dn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Yx extends is{constructor(e,t){super();const i=this;let r=null,s=1,o=null,a="local-floor",c=1,l=null,f=null,h=null,u=null,d=null,m=null;const _=typeof XRWebGLBinding<"u",g=new qx,p={},x=t.getContextAttributes();let M=null,v=null;const w=[],A=[],T=new Ke;let R=null;const y=new wn;y.viewport=new Ct;const S=new wn;S.viewport=new Ct;const I=[y,S],L=new d0;let H=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let ne=w[Z];return ne===void 0&&(ne=new Xa,w[Z]=ne),ne.getTargetRaySpace()},this.getControllerGrip=function(Z){let ne=w[Z];return ne===void 0&&(ne=new Xa,w[Z]=ne),ne.getGripSpace()},this.getHand=function(Z){let ne=w[Z];return ne===void 0&&(ne=new Xa,w[Z]=ne),ne.getHandSpace()};function X(Z){const ne=A.indexOf(Z.inputSource);if(ne===-1)return;const ye=w[ne];ye!==void 0&&(ye.update(Z.inputSource,Z.frame,l||o),ye.dispatchEvent({type:Z.type,data:Z.inputSource}))}function $(){r.removeEventListener("select",X),r.removeEventListener("selectstart",X),r.removeEventListener("selectend",X),r.removeEventListener("squeeze",X),r.removeEventListener("squeezestart",X),r.removeEventListener("squeezeend",X),r.removeEventListener("end",$),r.removeEventListener("inputsourceschange",Q);for(let Z=0;Z<w.length;Z++){const ne=A[Z];ne!==null&&(A[Z]=null,w[Z].disconnect(ne))}H=null,V=null,g.reset();for(const Z in p)delete p[Z];e.setRenderTarget(M),d=null,u=null,h=null,r=null,v=null,Qe.stop(),i.isPresenting=!1,e.setPixelRatio(R),e.setSize(T.width,T.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){s=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Z){l=Z},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return h===null&&_&&(h=new XRWebGLBinding(r,t)),h},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(Z){if(r=Z,r!==null){if(M=e.getRenderTarget(),r.addEventListener("select",X),r.addEventListener("selectstart",X),r.addEventListener("selectend",X),r.addEventListener("squeeze",X),r.addEventListener("squeezestart",X),r.addEventListener("squeezeend",X),r.addEventListener("end",$),r.addEventListener("inputsourceschange",Q),x.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(T),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let ye=null,ke=null,Ie=null;x.depth&&(Ie=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ye=x.stencil?Ws:Vs,ke=x.stencil?Gs:mr);const et={colorFormat:t.RGBA8,depthFormat:Ie,scaleFactor:s};h=this.getBinding(),u=h.createProjectionLayer(et),r.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),v=new xi(u.textureWidth,u.textureHeight,{format:Gn,type:ni,depthTexture:new da(u.textureWidth,u.textureHeight,ke,void 0,void 0,void 0,void 0,void 0,void 0,ye),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{const ye={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,t,ye),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new xi(d.framebufferWidth,d.framebufferHeight,{format:Gn,type:ni,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(a),Qe.setContext(r),Qe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Q(Z){for(let ne=0;ne<Z.removed.length;ne++){const ye=Z.removed[ne],ke=A.indexOf(ye);ke>=0&&(A[ke]=null,w[ke].disconnect(ye))}for(let ne=0;ne<Z.added.length;ne++){const ye=Z.added[ne];let ke=A.indexOf(ye);if(ke===-1){for(let et=0;et<w.length;et++)if(et>=A.length){A.push(ye),ke=et;break}else if(A[et]===null){A[et]=ye,ke=et;break}if(ke===-1)break}const Ie=w[ke];Ie&&Ie.connect(ye)}}const W=new F,le=new F;function he(Z,ne,ye){W.setFromMatrixPosition(ne.matrixWorld),le.setFromMatrixPosition(ye.matrixWorld);const ke=W.distanceTo(le),Ie=ne.projectionMatrix.elements,et=ye.projectionMatrix.elements,Kt=Ie[14]/(Ie[10]-1),D=Ie[14]/(Ie[10]+1),yt=(Ie[9]+1)/Ie[5],Ve=(Ie[9]-1)/Ie[5],Oe=(Ie[8]-1)/Ie[0],Te=(et[8]+1)/et[0],St=Kt*Oe,we=Kt*Te,qe=ke/(-Oe+Te),Vt=qe*-Oe;if(ne.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(Vt),Z.translateZ(qe),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),Ie[10]===-1)Z.projectionMatrix.copy(ne.projectionMatrix),Z.projectionMatrixInverse.copy(ne.projectionMatrixInverse);else{const It=Kt+qe,P=D+qe,E=St-Vt,G=we+(ke-Vt),K=yt*D/P*It,ie=Ve*D/P*It;Z.projectionMatrix.makePerspective(E,G,K,ie,It,P),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function Ee(Z,ne){ne===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(ne.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(r===null)return;let ne=Z.near,ye=Z.far;g.texture!==null&&(g.depthNear>0&&(ne=g.depthNear),g.depthFar>0&&(ye=g.depthFar)),L.near=S.near=y.near=ne,L.far=S.far=y.far=ye,(H!==L.near||V!==L.far)&&(r.updateRenderState({depthNear:L.near,depthFar:L.far}),H=L.near,V=L.far),L.layers.mask=Z.layers.mask|6,y.layers.mask=L.layers.mask&3,S.layers.mask=L.layers.mask&5;const ke=Z.parent,Ie=L.cameras;Ee(L,ke);for(let et=0;et<Ie.length;et++)Ee(Ie[et],ke);Ie.length===2?he(L,y,S):L.projectionMatrix.copy(y.projectionMatrix),He(Z,L,ke)};function He(Z,ne,ye){ye===null?Z.matrix.copy(ne.matrixWorld):(Z.matrix.copy(ye.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(ne.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(ne.projectionMatrix),Z.projectionMatrixInverse.copy(ne.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Xs*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(u===null&&d===null))return c},this.setFoveation=function(Z){c=Z,u!==null&&(u.fixedFoveation=Z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Z)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(L)},this.getCameraTexture=function(Z){return p[Z]};let it=null;function at(Z,ne){if(f=ne.getViewerPose(l||o),m=ne,f!==null){const ye=f.views;d!==null&&(e.setRenderTargetFramebuffer(v,d.framebuffer),e.setRenderTarget(v));let ke=!1;ye.length!==L.cameras.length&&(L.cameras.length=0,ke=!0);for(let D=0;D<ye.length;D++){const yt=ye[D];let Ve=null;if(d!==null)Ve=d.getViewport(yt);else{const Te=h.getViewSubImage(u,yt);Ve=Te.viewport,D===0&&(e.setRenderTargetTextures(v,Te.colorTexture,Te.depthStencilTexture),e.setRenderTarget(v))}let Oe=I[D];Oe===void 0&&(Oe=new wn,Oe.layers.enable(D),Oe.viewport=new Ct,I[D]=Oe),Oe.matrix.fromArray(yt.transform.matrix),Oe.matrix.decompose(Oe.position,Oe.quaternion,Oe.scale),Oe.projectionMatrix.fromArray(yt.projectionMatrix),Oe.projectionMatrixInverse.copy(Oe.projectionMatrix).invert(),Oe.viewport.set(Ve.x,Ve.y,Ve.width,Ve.height),D===0&&(L.matrix.copy(Oe.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),ke===!0&&L.cameras.push(Oe)}const Ie=r.enabledFeatures;if(Ie&&Ie.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&_){h=i.getBinding();const D=h.getDepthInformation(ye[0]);D&&D.isValid&&D.texture&&g.init(D,r.renderState)}if(Ie&&Ie.includes("camera-access")&&_){e.state.unbindTexture(),h=i.getBinding();for(let D=0;D<ye.length;D++){const yt=ye[D].camera;if(yt){let Ve=p[yt];Ve||(Ve=new Xf,p[yt]=Ve);const Oe=h.getCameraImage(yt);Ve.sourceTexture=Oe}}}}for(let ye=0;ye<w.length;ye++){const ke=A[ye],Ie=w[ye];ke!==null&&Ie!==void 0&&Ie.update(ke,ne,l||o)}it&&it(Z,ne),ne.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ne}),m=null}const Qe=new Kf;Qe.setAnimationLoop(at),this.setAnimationLoop=function(Z){it=Z},this.dispose=function(){}}}const ji=new In,$x=new dt;function jx(n,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,Hf(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function r(g,p,x,M,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(g,p):p.isMeshToonMaterial?(s(g,p),h(g,p)):p.isMeshPhongMaterial?(s(g,p),f(g,p)):p.isMeshStandardMaterial?(s(g,p),u(g,p),p.isMeshPhysicalMaterial&&d(g,p,v)):p.isMeshMatcapMaterial?(s(g,p),m(g,p)):p.isMeshDepthMaterial?s(g,p):p.isMeshDistanceMaterial?(s(g,p),_(g,p)):p.isMeshNormalMaterial?s(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?c(g,p,x,M):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===hn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===hn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const x=e.get(p),M=x.envMap,v=x.envMapRotation;M&&(g.envMap.value=M,ji.copy(v),ji.x*=-1,ji.y*=-1,ji.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(ji.y*=-1,ji.z*=-1),g.envMapRotation.value.setFromMatrix4($x.makeRotationFromEuler(ji)),g.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,x,M){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*x,g.scale.value=M*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function f(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function h(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function u(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,x){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===hn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function _(g,p){const x=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function Kx(n,e,t,i){let r={},s={},o=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(x,M){const v=M.program;i.uniformBlockBinding(x,v)}function l(x,M){let v=r[x.id];v===void 0&&(m(x),v=f(x),r[x.id]=v,x.addEventListener("dispose",g));const w=M.program;i.updateUBOMapping(x,w);const A=e.render.frame;s[x.id]!==A&&(u(x),s[x.id]=A)}function f(x){const M=h();x.__bindingPointIndex=M;const v=n.createBuffer(),w=x.__size,A=x.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,w,A),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,M,v),v}function h(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(x){const M=r[x.id],v=x.uniforms,w=x.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let A=0,T=v.length;A<T;A++){const R=Array.isArray(v[A])?v[A]:[v[A]];for(let y=0,S=R.length;y<S;y++){const I=R[y];if(d(I,A,y,w)===!0){const L=I.__offset,H=Array.isArray(I.value)?I.value:[I.value];let V=0;for(let X=0;X<H.length;X++){const $=H[X],Q=_($);typeof $=="number"||typeof $=="boolean"?(I.__data[0]=$,n.bufferSubData(n.UNIFORM_BUFFER,L+V,I.__data)):$.isMatrix3?(I.__data[0]=$.elements[0],I.__data[1]=$.elements[1],I.__data[2]=$.elements[2],I.__data[3]=0,I.__data[4]=$.elements[3],I.__data[5]=$.elements[4],I.__data[6]=$.elements[5],I.__data[7]=0,I.__data[8]=$.elements[6],I.__data[9]=$.elements[7],I.__data[10]=$.elements[8],I.__data[11]=0):($.toArray(I.__data,V),V+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,L,I.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(x,M,v,w){const A=x.value,T=M+"_"+v;if(w[T]===void 0)return typeof A=="number"||typeof A=="boolean"?w[T]=A:w[T]=A.clone(),!0;{const R=w[T];if(typeof A=="number"||typeof A=="boolean"){if(R!==A)return w[T]=A,!0}else if(R.equals(A)===!1)return R.copy(A),!0}return!1}function m(x){const M=x.uniforms;let v=0;const w=16;for(let T=0,R=M.length;T<R;T++){const y=Array.isArray(M[T])?M[T]:[M[T]];for(let S=0,I=y.length;S<I;S++){const L=y[S],H=Array.isArray(L.value)?L.value:[L.value];for(let V=0,X=H.length;V<X;V++){const $=H[V],Q=_($),W=v%w,le=W%Q.boundary,he=W+le;v+=le,he!==0&&w-he<Q.storage&&(v+=w-he),L.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=v,v+=Q.storage}}}const A=v%w;return A>0&&(v+=w-A),x.__size=v,x.__cache={},this}function _(x){const M={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(M.boundary=4,M.storage=4):x.isVector2?(M.boundary=8,M.storage=8):x.isVector3||x.isColor?(M.boundary=16,M.storage=12):x.isVector4?(M.boundary=16,M.storage=16):x.isMatrix3?(M.boundary=48,M.storage=48):x.isMatrix4?(M.boundary=64,M.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),M}function g(x){const M=x.target;M.removeEventListener("dispose",g);const v=o.indexOf(M.__bindingPointIndex);o.splice(v,1),n.deleteBuffer(r[M.id]),delete r[M.id],delete s[M.id]}function p(){for(const x in r)n.deleteBuffer(r[x]);o=[],r={},s={}}return{bind:c,update:l,dispose:p}}class Zx{constructor(e={}){const{canvas:t=Dm(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;const m=new Uint32Array(4),_=new Int32Array(4);let g=null,p=null;const x=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=zi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const v=this;let w=!1;this._outputColorSpace=cn;let A=0,T=0,R=null,y=-1,S=null;const I=new Ct,L=new Ct;let H=null;const V=new $e(0);let X=0,$=t.width,Q=t.height,W=1,le=null,he=null;const Ee=new Ct(0,0,$,Q),He=new Ct(0,0,$,Q);let it=!1;const at=new ha;let Qe=!1,Z=!1;const ne=new dt,ye=new F,ke=new Ct,Ie={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let et=!1;function Kt(){return R===null?W:1}let D=i;function yt(b,z){return t.getContext(b,z)}try{const b={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:f,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Uc}`),t.addEventListener("webglcontextlost",ue,!1),t.addEventListener("webglcontextrestored",Me,!1),t.addEventListener("webglcontextcreationerror",re,!1),D===null){const z="webgl2";if(D=yt(z,b),D===null)throw yt(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let Ve,Oe,Te,St,we,qe,Vt,It,P,E,G,K,ie,j,Pe,ce,Ae,Re,oe,_e,ze,Ce,me,We;function N(){Ve=new av(D),Ve.init(),Ce=new Vx(D,Ve),Oe=new ev(D,Ve,e,Ce),Te=new Hx(D,Ve),Oe.reversedDepthBuffer&&u&&Te.buffers.depth.setReversed(!0),St=new uv(D),we=new Rx,qe=new Gx(D,Ve,Te,we,Oe,Ce,St),Vt=new nv(v),It=new ov(v),P=new g0(D),me=new J_(D,P),E=new lv(D,P,St,me),G=new fv(D,E,P,St),oe=new hv(D,Oe,qe),ce=new tv(we),K=new Ax(v,Vt,It,Ve,Oe,me,ce),ie=new jx(v,we),j=new Px,Pe=new Fx(Ve),Re=new Z_(v,Vt,It,Te,G,d,c),Ae=new Bx(v,G,Oe),We=new Kx(D,St,Oe,Te),_e=new Q_(D,Ve,St),ze=new cv(D,Ve,St),St.programs=K.programs,v.capabilities=Oe,v.extensions=Ve,v.properties=we,v.renderLists=j,v.shadowMap=Ae,v.state=Te,v.info=St}N();const ae=new Yx(v,D);this.xr=ae,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const b=Ve.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=Ve.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(b){b!==void 0&&(W=b,this.setSize($,Q,!1))},this.getSize=function(b){return b.set($,Q)},this.setSize=function(b,z,q=!0){if(ae.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}$=b,Q=z,t.width=Math.floor(b*W),t.height=Math.floor(z*W),q===!0&&(t.style.width=b+"px",t.style.height=z+"px"),this.setViewport(0,0,b,z)},this.getDrawingBufferSize=function(b){return b.set($*W,Q*W).floor()},this.setDrawingBufferSize=function(b,z,q){$=b,Q=z,W=q,t.width=Math.floor(b*q),t.height=Math.floor(z*q),this.setViewport(0,0,b,z)},this.getCurrentViewport=function(b){return b.copy(I)},this.getViewport=function(b){return b.copy(Ee)},this.setViewport=function(b,z,q,Y){b.isVector4?Ee.set(b.x,b.y,b.z,b.w):Ee.set(b,z,q,Y),Te.viewport(I.copy(Ee).multiplyScalar(W).round())},this.getScissor=function(b){return b.copy(He)},this.setScissor=function(b,z,q,Y){b.isVector4?He.set(b.x,b.y,b.z,b.w):He.set(b,z,q,Y),Te.scissor(L.copy(He).multiplyScalar(W).round())},this.getScissorTest=function(){return it},this.setScissorTest=function(b){Te.setScissorTest(it=b)},this.setOpaqueSort=function(b){le=b},this.setTransparentSort=function(b){he=b},this.getClearColor=function(b){return b.copy(Re.getClearColor())},this.setClearColor=function(){Re.setClearColor(...arguments)},this.getClearAlpha=function(){return Re.getClearAlpha()},this.setClearAlpha=function(){Re.setClearAlpha(...arguments)},this.clear=function(b=!0,z=!0,q=!0){let Y=0;if(b){let k=!1;if(R!==null){const se=R.texture.format;k=se===Hc||se===kc||se===Bc}if(k){const se=R.texture.type,ge=se===ni||se===mr||se===Hs||se===Gs||se===zc||se===Oc,Se=Re.getClearColor(),ve=Re.getClearAlpha(),Ne=Se.r,Be=Se.g,De=Se.b;ge?(m[0]=Ne,m[1]=Be,m[2]=De,m[3]=ve,D.clearBufferuiv(D.COLOR,0,m)):(_[0]=Ne,_[1]=Be,_[2]=De,_[3]=ve,D.clearBufferiv(D.COLOR,0,_))}else Y|=D.COLOR_BUFFER_BIT}z&&(Y|=D.DEPTH_BUFFER_BIT),q&&(Y|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ue,!1),t.removeEventListener("webglcontextrestored",Me,!1),t.removeEventListener("webglcontextcreationerror",re,!1),Re.dispose(),j.dispose(),Pe.dispose(),we.dispose(),Vt.dispose(),It.dispose(),G.dispose(),me.dispose(),We.dispose(),K.dispose(),ae.dispose(),ae.removeEventListener("sessionstart",qn),ae.removeEventListener("sessionend",lu),Hi.stop()};function ue(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function Me(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;const b=St.autoReset,z=Ae.enabled,q=Ae.autoUpdate,Y=Ae.needsUpdate,k=Ae.type;N(),St.autoReset=b,Ae.enabled=z,Ae.autoUpdate=q,Ae.needsUpdate=Y,Ae.type=k}function re(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function ee(b){const z=b.target;z.removeEventListener("dispose",ee),be(z)}function be(b){Ge(b),we.remove(b)}function Ge(b){const z=we.get(b).programs;z!==void 0&&(z.forEach(function(q){K.releaseProgram(q)}),b.isShaderMaterial&&K.releaseShaderCache(b))}this.renderBufferDirect=function(b,z,q,Y,k,se){z===null&&(z=Ie);const ge=k.isMesh&&k.matrixWorld.determinant()<0,Se=Cd(b,z,q,Y,k);Te.setMaterial(Y,ge);let ve=q.index,Ne=1;if(Y.wireframe===!0){if(ve=E.getWireframeAttribute(q),ve===void 0)return;Ne=2}const Be=q.drawRange,De=q.attributes.position;let Ze=Be.start*Ne,pt=(Be.start+Be.count)*Ne;se!==null&&(Ze=Math.max(Ze,se.start*Ne),pt=Math.min(pt,(se.start+se.count)*Ne)),ve!==null?(Ze=Math.max(Ze,0),pt=Math.min(pt,ve.count)):De!=null&&(Ze=Math.max(Ze,0),pt=Math.min(pt,De.count));const wt=pt-Ze;if(wt<0||wt===1/0)return;me.setup(k,Y,Se,q,ve);let xt,_t=_e;if(ve!==null&&(xt=P.get(ve),_t=ze,_t.setIndex(xt)),k.isMesh)Y.wireframe===!0?(Te.setLineWidth(Y.wireframeLinewidth*Kt()),_t.setMode(D.LINES)):_t.setMode(D.TRIANGLES);else if(k.isLine){let Le=Y.linewidth;Le===void 0&&(Le=1),Te.setLineWidth(Le*Kt()),k.isLineSegments?_t.setMode(D.LINES):k.isLineLoop?_t.setMode(D.LINE_LOOP):_t.setMode(D.LINE_STRIP)}else k.isPoints?_t.setMode(D.POINTS):k.isSprite&&_t.setMode(D.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)qs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),_t.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(Ve.get("WEBGL_multi_draw"))_t.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{const Le=k._multiDrawStarts,Et=k._multiDrawCounts,rt=k._multiDrawCount,fn=ve?P.get(ve).bytesPerElement:1,_r=we.get(Y).currentProgram.getUniforms();for(let dn=0;dn<rt;dn++)_r.setValue(D,"_gl_DrawID",dn),_t.render(Le[dn]/fn,Et[dn])}else if(k.isInstancedMesh)_t.renderInstances(Ze,wt,k.count);else if(q.isInstancedBufferGeometry){const Le=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Et=Math.min(q.instanceCount,Le);_t.renderInstances(Ze,wt,Et)}else _t.render(Ze,wt)};function vt(b,z,q){b.transparent===!0&&b.side===jn&&b.forceSinglePass===!1?(b.side=hn,b.needsUpdate=!0,io(b,z,q),b.side=Bi,b.needsUpdate=!0,io(b,z,q),b.side=jn):io(b,z,q)}this.compile=function(b,z,q=null){q===null&&(q=b),p=Pe.get(q),p.init(z),M.push(p),q.traverseVisible(function(k){k.isLight&&k.layers.test(z.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),b!==q&&b.traverseVisible(function(k){k.isLight&&k.layers.test(z.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),p.setupLights();const Y=new Set;return b.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;const se=k.material;if(se)if(Array.isArray(se))for(let ge=0;ge<se.length;ge++){const Se=se[ge];vt(Se,q,k),Y.add(Se)}else vt(se,q,k),Y.add(se)}),p=M.pop(),Y},this.compileAsync=function(b,z,q=null){const Y=this.compile(b,z,q);return new Promise(k=>{function se(){if(Y.forEach(function(ge){we.get(ge).currentProgram.isReady()&&Y.delete(ge)}),Y.size===0){k(b);return}setTimeout(se,10)}Ve.get("KHR_parallel_shader_compile")!==null?se():setTimeout(se,10)})};let ut=null;function si(b){ut&&ut(b)}function qn(){Hi.stop()}function lu(){Hi.start()}const Hi=new Kf;Hi.setAnimationLoop(si),typeof self<"u"&&Hi.setContext(self),this.setAnimationLoop=function(b){ut=b,ae.setAnimationLoop(b),b===null?Hi.stop():Hi.start()},ae.addEventListener("sessionstart",qn),ae.addEventListener("sessionend",lu),this.render=function(b,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),ae.enabled===!0&&ae.isPresenting===!0&&(ae.cameraAutoUpdate===!0&&ae.updateCamera(z),z=ae.getCamera()),b.isScene===!0&&b.onBeforeRender(v,b,z,R),p=Pe.get(b,M.length),p.init(z),M.push(p),ne.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),at.setFromProjectionMatrix(ne,Qn,z.reversedDepth),Z=this.localClippingEnabled,Qe=ce.init(this.clippingPlanes,Z),g=j.get(b,x.length),g.init(),x.push(g),ae.enabled===!0&&ae.isPresenting===!0){const se=v.xr.getDepthSensingMesh();se!==null&&ya(se,z,-1/0,v.sortObjects)}ya(b,z,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(le,he),et=ae.enabled===!1||ae.isPresenting===!1||ae.hasDepthSensing()===!1,et&&Re.addToRenderList(g,b),this.info.render.frame++,Qe===!0&&ce.beginShadows();const q=p.state.shadowsArray;Ae.render(q,b,z),Qe===!0&&ce.endShadows(),this.info.autoReset===!0&&this.info.reset();const Y=g.opaque,k=g.transmissive;if(p.setupLights(),z.isArrayCamera){const se=z.cameras;if(k.length>0)for(let ge=0,Se=se.length;ge<Se;ge++){const ve=se[ge];uu(Y,k,b,ve)}et&&Re.render(b);for(let ge=0,Se=se.length;ge<Se;ge++){const ve=se[ge];cu(g,b,ve,ve.viewport)}}else k.length>0&&uu(Y,k,b,z),et&&Re.render(b),cu(g,b,z);R!==null&&T===0&&(qe.updateMultisampleRenderTarget(R),qe.updateRenderTargetMipmap(R)),b.isScene===!0&&b.onAfterRender(v,b,z),me.resetDefaultState(),y=-1,S=null,M.pop(),M.length>0?(p=M[M.length-1],Qe===!0&&ce.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,x.pop(),x.length>0?g=x[x.length-1]:g=null};function ya(b,z,q,Y){if(b.visible===!1)return;if(b.layers.test(z.layers)){if(b.isGroup)q=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(z);else if(b.isLight)p.pushLight(b),b.castShadow&&p.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||at.intersectsSprite(b)){Y&&ke.setFromMatrixPosition(b.matrixWorld).applyMatrix4(ne);const ge=G.update(b),Se=b.material;Se.visible&&g.push(b,ge,Se,q,ke.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||at.intersectsObject(b))){const ge=G.update(b),Se=b.material;if(Y&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),ke.copy(b.boundingSphere.center)):(ge.boundingSphere===null&&ge.computeBoundingSphere(),ke.copy(ge.boundingSphere.center)),ke.applyMatrix4(b.matrixWorld).applyMatrix4(ne)),Array.isArray(Se)){const ve=ge.groups;for(let Ne=0,Be=ve.length;Ne<Be;Ne++){const De=ve[Ne],Ze=Se[De.materialIndex];Ze&&Ze.visible&&g.push(b,ge,Ze,q,ke.z,De)}}else Se.visible&&g.push(b,ge,Se,q,ke.z,null)}}const se=b.children;for(let ge=0,Se=se.length;ge<Se;ge++)ya(se[ge],z,q,Y)}function cu(b,z,q,Y){const k=b.opaque,se=b.transmissive,ge=b.transparent;p.setupLightsView(q),Qe===!0&&ce.setGlobalState(v.clippingPlanes,q),Y&&Te.viewport(I.copy(Y)),k.length>0&&no(k,z,q),se.length>0&&no(se,z,q),ge.length>0&&no(ge,z,q),Te.buffers.depth.setTest(!0),Te.buffers.depth.setMask(!0),Te.buffers.color.setMask(!0),Te.setPolygonOffset(!1)}function uu(b,z,q,Y){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Y.id]===void 0&&(p.state.transmissionRenderTarget[Y.id]=new xi(1,1,{generateMipmaps:!0,type:Ve.has("EXT_color_buffer_half_float")||Ve.has("EXT_color_buffer_float")?Ks:ni,minFilter:hr,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ot.workingColorSpace}));const se=p.state.transmissionRenderTarget[Y.id],ge=Y.viewport||I;se.setSize(ge.z*v.transmissionResolutionScale,ge.w*v.transmissionResolutionScale);const Se=v.getRenderTarget(),ve=v.getActiveCubeFace(),Ne=v.getActiveMipmapLevel();v.setRenderTarget(se),v.getClearColor(V),X=v.getClearAlpha(),X<1&&v.setClearColor(16777215,.5),v.clear(),et&&Re.render(q);const Be=v.toneMapping;v.toneMapping=zi;const De=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),p.setupLightsView(Y),Qe===!0&&ce.setGlobalState(v.clippingPlanes,Y),no(b,q,Y),qe.updateMultisampleRenderTarget(se),qe.updateRenderTargetMipmap(se),Ve.has("WEBGL_multisampled_render_to_texture")===!1){let Ze=!1;for(let pt=0,wt=z.length;pt<wt;pt++){const xt=z[pt],_t=xt.object,Le=xt.geometry,Et=xt.material,rt=xt.group;if(Et.side===jn&&_t.layers.test(Y.layers)){const fn=Et.side;Et.side=hn,Et.needsUpdate=!0,hu(_t,q,Y,Le,Et,rt),Et.side=fn,Et.needsUpdate=!0,Ze=!0}}Ze===!0&&(qe.updateMultisampleRenderTarget(se),qe.updateRenderTargetMipmap(se))}v.setRenderTarget(Se,ve,Ne),v.setClearColor(V,X),De!==void 0&&(Y.viewport=De),v.toneMapping=Be}function no(b,z,q){const Y=z.isScene===!0?z.overrideMaterial:null;for(let k=0,se=b.length;k<se;k++){const ge=b[k],Se=ge.object,ve=ge.geometry,Ne=ge.group;let Be=ge.material;Be.allowOverride===!0&&Y!==null&&(Be=Y),Se.layers.test(q.layers)&&hu(Se,z,q,ve,Be,Ne)}}function hu(b,z,q,Y,k,se){b.onBeforeRender(v,z,q,Y,k,se),b.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),k.onBeforeRender(v,z,q,Y,b,se),k.transparent===!0&&k.side===jn&&k.forceSinglePass===!1?(k.side=hn,k.needsUpdate=!0,v.renderBufferDirect(q,z,Y,k,b,se),k.side=Bi,k.needsUpdate=!0,v.renderBufferDirect(q,z,Y,k,b,se),k.side=jn):v.renderBufferDirect(q,z,Y,k,b,se),b.onAfterRender(v,z,q,Y,k,se)}function io(b,z,q){z.isScene!==!0&&(z=Ie);const Y=we.get(b),k=p.state.lights,se=p.state.shadowsArray,ge=k.state.version,Se=K.getParameters(b,k.state,se,z,q),ve=K.getProgramCacheKey(Se);let Ne=Y.programs;Y.environment=b.isMeshStandardMaterial?z.environment:null,Y.fog=z.fog,Y.envMap=(b.isMeshStandardMaterial?It:Vt).get(b.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&b.envMap===null?z.environmentRotation:b.envMapRotation,Ne===void 0&&(b.addEventListener("dispose",ee),Ne=new Map,Y.programs=Ne);let Be=Ne.get(ve);if(Be!==void 0){if(Y.currentProgram===Be&&Y.lightsStateVersion===ge)return du(b,Se),Be}else Se.uniforms=K.getUniforms(b),b.onBeforeCompile(Se,v),Be=K.acquireProgram(Se,ve),Ne.set(ve,Be),Y.uniforms=Se.uniforms;const De=Y.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(De.clippingPlanes=ce.uniform),du(b,Se),Y.needsLights=Id(b),Y.lightsStateVersion=ge,Y.needsLights&&(De.ambientLightColor.value=k.state.ambient,De.lightProbe.value=k.state.probe,De.directionalLights.value=k.state.directional,De.directionalLightShadows.value=k.state.directionalShadow,De.spotLights.value=k.state.spot,De.spotLightShadows.value=k.state.spotShadow,De.rectAreaLights.value=k.state.rectArea,De.ltc_1.value=k.state.rectAreaLTC1,De.ltc_2.value=k.state.rectAreaLTC2,De.pointLights.value=k.state.point,De.pointLightShadows.value=k.state.pointShadow,De.hemisphereLights.value=k.state.hemi,De.directionalShadowMap.value=k.state.directionalShadowMap,De.directionalShadowMatrix.value=k.state.directionalShadowMatrix,De.spotShadowMap.value=k.state.spotShadowMap,De.spotLightMatrix.value=k.state.spotLightMatrix,De.spotLightMap.value=k.state.spotLightMap,De.pointShadowMap.value=k.state.pointShadowMap,De.pointShadowMatrix.value=k.state.pointShadowMatrix),Y.currentProgram=Be,Y.uniformsList=null,Be}function fu(b){if(b.uniformsList===null){const z=b.currentProgram.getUniforms();b.uniformsList=Lo.seqWithValue(z.seq,b.uniforms)}return b.uniformsList}function du(b,z){const q=we.get(b);q.outputColorSpace=z.outputColorSpace,q.batching=z.batching,q.batchingColor=z.batchingColor,q.instancing=z.instancing,q.instancingColor=z.instancingColor,q.instancingMorph=z.instancingMorph,q.skinning=z.skinning,q.morphTargets=z.morphTargets,q.morphNormals=z.morphNormals,q.morphColors=z.morphColors,q.morphTargetsCount=z.morphTargetsCount,q.numClippingPlanes=z.numClippingPlanes,q.numIntersection=z.numClipIntersection,q.vertexAlphas=z.vertexAlphas,q.vertexTangents=z.vertexTangents,q.toneMapping=z.toneMapping}function Cd(b,z,q,Y,k){z.isScene!==!0&&(z=Ie),qe.resetTextureUnits();const se=z.fog,ge=Y.isMeshStandardMaterial?z.environment:null,Se=R===null?v.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Jr,ve=(Y.isMeshStandardMaterial?It:Vt).get(Y.envMap||ge),Ne=Y.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Be=!!q.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),De=!!q.morphAttributes.position,Ze=!!q.morphAttributes.normal,pt=!!q.morphAttributes.color;let wt=zi;Y.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(wt=v.toneMapping);const xt=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,_t=xt!==void 0?xt.length:0,Le=we.get(Y),Et=p.state.lights;if(Qe===!0&&(Z===!0||b!==S)){const tn=b===S&&Y.id===y;ce.setState(Y,b,tn)}let rt=!1;Y.version===Le.__version?(Le.needsLights&&Le.lightsStateVersion!==Et.state.version||Le.outputColorSpace!==Se||k.isBatchedMesh&&Le.batching===!1||!k.isBatchedMesh&&Le.batching===!0||k.isBatchedMesh&&Le.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&Le.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&Le.instancing===!1||!k.isInstancedMesh&&Le.instancing===!0||k.isSkinnedMesh&&Le.skinning===!1||!k.isSkinnedMesh&&Le.skinning===!0||k.isInstancedMesh&&Le.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Le.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Le.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Le.instancingMorph===!1&&k.morphTexture!==null||Le.envMap!==ve||Y.fog===!0&&Le.fog!==se||Le.numClippingPlanes!==void 0&&(Le.numClippingPlanes!==ce.numPlanes||Le.numIntersection!==ce.numIntersection)||Le.vertexAlphas!==Ne||Le.vertexTangents!==Be||Le.morphTargets!==De||Le.morphNormals!==Ze||Le.morphColors!==pt||Le.toneMapping!==wt||Le.morphTargetsCount!==_t)&&(rt=!0):(rt=!0,Le.__version=Y.version);let fn=Le.currentProgram;rt===!0&&(fn=io(Y,z,k));let _r=!1,dn=!1,ls=!1;const bt=fn.getUniforms(),En=Le.uniforms;if(Te.useProgram(fn.program)&&(_r=!0,dn=!0,ls=!0),Y.id!==y&&(y=Y.id,dn=!0),_r||S!==b){Te.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),bt.setValue(D,"projectionMatrix",b.projectionMatrix),bt.setValue(D,"viewMatrix",b.matrixWorldInverse);const an=bt.map.cameraPosition;an!==void 0&&an.setValue(D,ye.setFromMatrixPosition(b.matrixWorld)),Oe.logarithmicDepthBuffer&&bt.setValue(D,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&bt.setValue(D,"isOrthographic",b.isOrthographicCamera===!0),S!==b&&(S=b,dn=!0,ls=!0)}if(k.isSkinnedMesh){bt.setOptional(D,k,"bindMatrix"),bt.setOptional(D,k,"bindMatrixInverse");const tn=k.skeleton;tn&&(tn.boneTexture===null&&tn.computeBoneTexture(),bt.setValue(D,"boneTexture",tn.boneTexture,qe))}k.isBatchedMesh&&(bt.setOptional(D,k,"batchingTexture"),bt.setValue(D,"batchingTexture",k._matricesTexture,qe),bt.setOptional(D,k,"batchingIdTexture"),bt.setValue(D,"batchingIdTexture",k._indirectTexture,qe),bt.setOptional(D,k,"batchingColorTexture"),k._colorsTexture!==null&&bt.setValue(D,"batchingColorTexture",k._colorsTexture,qe));const bn=q.morphAttributes;if((bn.position!==void 0||bn.normal!==void 0||bn.color!==void 0)&&oe.update(k,q,fn),(dn||Le.receiveShadow!==k.receiveShadow)&&(Le.receiveShadow=k.receiveShadow,bt.setValue(D,"receiveShadow",k.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(En.envMap.value=ve,En.flipEnvMap.value=ve.isCubeTexture&&ve.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&z.environment!==null&&(En.envMapIntensity.value=z.environmentIntensity),dn&&(bt.setValue(D,"toneMappingExposure",v.toneMappingExposure),Le.needsLights&&Pd(En,ls),se&&Y.fog===!0&&ie.refreshFogUniforms(En,se),ie.refreshMaterialUniforms(En,Y,W,Q,p.state.transmissionRenderTarget[b.id]),Lo.upload(D,fu(Le),En,qe)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(Lo.upload(D,fu(Le),En,qe),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&bt.setValue(D,"center",k.center),bt.setValue(D,"modelViewMatrix",k.modelViewMatrix),bt.setValue(D,"normalMatrix",k.normalMatrix),bt.setValue(D,"modelMatrix",k.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){const tn=Y.uniformsGroups;for(let an=0,Sa=tn.length;an<Sa;an++){const Gi=tn[an];We.update(Gi,fn),We.bind(Gi,fn)}}return fn}function Pd(b,z){b.ambientLightColor.needsUpdate=z,b.lightProbe.needsUpdate=z,b.directionalLights.needsUpdate=z,b.directionalLightShadows.needsUpdate=z,b.pointLights.needsUpdate=z,b.pointLightShadows.needsUpdate=z,b.spotLights.needsUpdate=z,b.spotLightShadows.needsUpdate=z,b.rectAreaLights.needsUpdate=z,b.hemisphereLights.needsUpdate=z}function Id(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(b,z,q){const Y=we.get(b);Y.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),we.get(b.texture).__webglTexture=z,we.get(b.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:q,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,z){const q=we.get(b);q.__webglFramebuffer=z,q.__useDefaultFramebuffer=z===void 0};const Dd=D.createFramebuffer();this.setRenderTarget=function(b,z=0,q=0){R=b,A=z,T=q;let Y=!0,k=null,se=!1,ge=!1;if(b){const ve=we.get(b);if(ve.__useDefaultFramebuffer!==void 0)Te.bindFramebuffer(D.FRAMEBUFFER,null),Y=!1;else if(ve.__webglFramebuffer===void 0)qe.setupRenderTarget(b);else if(ve.__hasExternalTextures)qe.rebindTextures(b,we.get(b.texture).__webglTexture,we.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const De=b.depthTexture;if(ve.__boundDepthTexture!==De){if(De!==null&&we.has(De)&&(b.width!==De.image.width||b.height!==De.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");qe.setupDepthRenderbuffer(b)}}const Ne=b.texture;(Ne.isData3DTexture||Ne.isDataArrayTexture||Ne.isCompressedArrayTexture)&&(ge=!0);const Be=we.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Be[z])?k=Be[z][q]:k=Be[z],se=!0):b.samples>0&&qe.useMultisampledRTT(b)===!1?k=we.get(b).__webglMultisampledFramebuffer:Array.isArray(Be)?k=Be[q]:k=Be,I.copy(b.viewport),L.copy(b.scissor),H=b.scissorTest}else I.copy(Ee).multiplyScalar(W).floor(),L.copy(He).multiplyScalar(W).floor(),H=it;if(q!==0&&(k=Dd),Te.bindFramebuffer(D.FRAMEBUFFER,k)&&Y&&Te.drawBuffers(b,k),Te.viewport(I),Te.scissor(L),Te.setScissorTest(H),se){const ve=we.get(b.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+z,ve.__webglTexture,q)}else if(ge){const ve=z;for(let Ne=0;Ne<b.textures.length;Ne++){const Be=we.get(b.textures[Ne]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Ne,Be.__webglTexture,q,ve)}}else if(b!==null&&q!==0){const ve=we.get(b.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,ve.__webglTexture,q)}y=-1},this.readRenderTargetPixels=function(b,z,q,Y,k,se,ge,Se=0){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ve=we.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&ge!==void 0&&(ve=ve[ge]),ve){Te.bindFramebuffer(D.FRAMEBUFFER,ve);try{const Ne=b.textures[Se],Be=Ne.format,De=Ne.type;if(!Oe.textureFormatReadable(Be)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Oe.textureTypeReadable(De)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=b.width-Y&&q>=0&&q<=b.height-k&&(b.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Se),D.readPixels(z,q,Y,k,Ce.convert(Be),Ce.convert(De),se))}finally{const Ne=R!==null?we.get(R).__webglFramebuffer:null;Te.bindFramebuffer(D.FRAMEBUFFER,Ne)}}},this.readRenderTargetPixelsAsync=async function(b,z,q,Y,k,se,ge,Se=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ve=we.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&ge!==void 0&&(ve=ve[ge]),ve)if(z>=0&&z<=b.width-Y&&q>=0&&q<=b.height-k){Te.bindFramebuffer(D.FRAMEBUFFER,ve);const Ne=b.textures[Se],Be=Ne.format,De=Ne.type;if(!Oe.textureFormatReadable(Be))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Oe.textureTypeReadable(De))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ze=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Ze),D.bufferData(D.PIXEL_PACK_BUFFER,se.byteLength,D.STREAM_READ),b.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Se),D.readPixels(z,q,Y,k,Ce.convert(Be),Ce.convert(De),0);const pt=R!==null?we.get(R).__webglFramebuffer:null;Te.bindFramebuffer(D.FRAMEBUFFER,pt);const wt=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Lm(D,wt,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Ze),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,se),D.deleteBuffer(Ze),D.deleteSync(wt),se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,z=null,q=0){const Y=Math.pow(2,-q),k=Math.floor(b.image.width*Y),se=Math.floor(b.image.height*Y),ge=z!==null?z.x:0,Se=z!==null?z.y:0;qe.setTexture2D(b,0),D.copyTexSubImage2D(D.TEXTURE_2D,q,0,0,ge,Se,k,se),Te.unbindTexture()};const Ld=D.createFramebuffer(),Ud=D.createFramebuffer();this.copyTextureToTexture=function(b,z,q=null,Y=null,k=0,se=null){se===null&&(k!==0?(qs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),se=k,k=0):se=0);let ge,Se,ve,Ne,Be,De,Ze,pt,wt;const xt=b.isCompressedTexture?b.mipmaps[se]:b.image;if(q!==null)ge=q.max.x-q.min.x,Se=q.max.y-q.min.y,ve=q.isBox3?q.max.z-q.min.z:1,Ne=q.min.x,Be=q.min.y,De=q.isBox3?q.min.z:0;else{const bn=Math.pow(2,-k);ge=Math.floor(xt.width*bn),Se=Math.floor(xt.height*bn),b.isDataArrayTexture?ve=xt.depth:b.isData3DTexture?ve=Math.floor(xt.depth*bn):ve=1,Ne=0,Be=0,De=0}Y!==null?(Ze=Y.x,pt=Y.y,wt=Y.z):(Ze=0,pt=0,wt=0);const _t=Ce.convert(z.format),Le=Ce.convert(z.type);let Et;z.isData3DTexture?(qe.setTexture3D(z,0),Et=D.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(qe.setTexture2DArray(z,0),Et=D.TEXTURE_2D_ARRAY):(qe.setTexture2D(z,0),Et=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,z.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,z.unpackAlignment);const rt=D.getParameter(D.UNPACK_ROW_LENGTH),fn=D.getParameter(D.UNPACK_IMAGE_HEIGHT),_r=D.getParameter(D.UNPACK_SKIP_PIXELS),dn=D.getParameter(D.UNPACK_SKIP_ROWS),ls=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,xt.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,xt.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Ne),D.pixelStorei(D.UNPACK_SKIP_ROWS,Be),D.pixelStorei(D.UNPACK_SKIP_IMAGES,De);const bt=b.isDataArrayTexture||b.isData3DTexture,En=z.isDataArrayTexture||z.isData3DTexture;if(b.isDepthTexture){const bn=we.get(b),tn=we.get(z),an=we.get(bn.__renderTarget),Sa=we.get(tn.__renderTarget);Te.bindFramebuffer(D.READ_FRAMEBUFFER,an.__webglFramebuffer),Te.bindFramebuffer(D.DRAW_FRAMEBUFFER,Sa.__webglFramebuffer);for(let Gi=0;Gi<ve;Gi++)bt&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,we.get(b).__webglTexture,k,De+Gi),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,we.get(z).__webglTexture,se,wt+Gi)),D.blitFramebuffer(Ne,Be,ge,Se,Ze,pt,ge,Se,D.DEPTH_BUFFER_BIT,D.NEAREST);Te.bindFramebuffer(D.READ_FRAMEBUFFER,null),Te.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(k!==0||b.isRenderTargetTexture||we.has(b)){const bn=we.get(b),tn=we.get(z);Te.bindFramebuffer(D.READ_FRAMEBUFFER,Ld),Te.bindFramebuffer(D.DRAW_FRAMEBUFFER,Ud);for(let an=0;an<ve;an++)bt?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,bn.__webglTexture,k,De+an):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,bn.__webglTexture,k),En?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,tn.__webglTexture,se,wt+an):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,tn.__webglTexture,se),k!==0?D.blitFramebuffer(Ne,Be,ge,Se,Ze,pt,ge,Se,D.COLOR_BUFFER_BIT,D.NEAREST):En?D.copyTexSubImage3D(Et,se,Ze,pt,wt+an,Ne,Be,ge,Se):D.copyTexSubImage2D(Et,se,Ze,pt,Ne,Be,ge,Se);Te.bindFramebuffer(D.READ_FRAMEBUFFER,null),Te.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else En?b.isDataTexture||b.isData3DTexture?D.texSubImage3D(Et,se,Ze,pt,wt,ge,Se,ve,_t,Le,xt.data):z.isCompressedArrayTexture?D.compressedTexSubImage3D(Et,se,Ze,pt,wt,ge,Se,ve,_t,xt.data):D.texSubImage3D(Et,se,Ze,pt,wt,ge,Se,ve,_t,Le,xt):b.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,se,Ze,pt,ge,Se,_t,Le,xt.data):b.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,se,Ze,pt,xt.width,xt.height,_t,xt.data):D.texSubImage2D(D.TEXTURE_2D,se,Ze,pt,ge,Se,_t,Le,xt);D.pixelStorei(D.UNPACK_ROW_LENGTH,rt),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,fn),D.pixelStorei(D.UNPACK_SKIP_PIXELS,_r),D.pixelStorei(D.UNPACK_SKIP_ROWS,dn),D.pixelStorei(D.UNPACK_SKIP_IMAGES,ls),se===0&&z.generateMipmaps&&D.generateMipmap(Et),Te.unbindTexture()},this.initRenderTarget=function(b){we.get(b).__webglFramebuffer===void 0&&qe.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?qe.setTextureCube(b,0):b.isData3DTexture?qe.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?qe.setTexture2DArray(b,0):qe.setTexture2D(b,0),Te.unbindTexture()},this.resetState=function(){A=0,T=0,R=null,Te.reset(),me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=ot._getDrawingBufferColorSpace(e),t.unpackColorSpace=ot._getUnpackColorSpace()}}function Jx(n,e,t){const i=n.clone(),r=e.clone().multiplyScalar(-Math.max(0,n.max.y+4)/e.y);return i.union(n.clone().translate(r)).expandByScalar(t)}function Ch(n,e,t,i){const r=n.min,s=n.max,o=new F;let a=t,c=i,l=0,f=0;for(const h of[r.x,s.x])for(const u of[r.y,s.y])for(const d of[r.z,s.z]){if(o.set(h,u,d).applyMatrix4(e.matrixWorldInverse),o.z>=-e.near)return;o.applyMatrix4(e.projectionMatrix);const m=(o.x+1)*t/2,_=(o.y+1)*i/2;a=Math.min(a,Math.floor(m)-2),c=Math.min(c,Math.floor(_)-2),l=Math.max(l,Math.ceil(m)+2),f=Math.max(f,Math.ceil(_)+2)}return a=Math.max(0,a),c=Math.max(0,c),{x:a,y:c,w:Math.max(0,Math.min(t,l)-a),h:Math.max(0,Math.min(i,f)-c)}}const An=96,Kn=new Uint8Array(An*An),Qx=Float64Array.from({length:An*An},(n,e)=>Fe(e%An-48,Math.floor(e/An)-48)),eM=Array.from({length:192},(n,e)=>[Math.sin(e*Math.PI/96),Math.cos(e*Math.PI/96)]),Ui=new Uint8Array(An*An),Ph=new Uint8Array(Ui.length);let el=0;const Ih=new WeakMap,Dh=new Uint16Array(Ui.length),tl=new Uint8Array(Ui.length);function tM(n,e){Ui.fill(0);for(const t of e)if(!(t.hp<=0||t.kind==="wall"||t.kind==="fence"))for(let i=Math.max(-48,Math.ceil(t.z-t.d/2));i<48&&i<t.z+t.d/2;i++)for(let r=Math.max(-48,Math.ceil(t.x-t.w/2));r<48&&r<t.x+t.w/2;r++)yi(J(r,i),t)&&(Ui[r+48+An*(i+48)]=1);Ui.some((t,i)=>t!==Ph[i])&&(el++,Ph.set(Ui));for(let t=0;t<Kn.length;t++)Kn[t]=Kn[t]>50?108:48;for(const t of n)for(let i of te(t)){const r=tf(t.vehicle?.kind),s=i.port?.sign??0,o=Ih.get(i);if(o&&o.x===i.x&&o.z===i.z&&o.sign===s&&o.range===r&&o.generation===el){for(let l=0;l<o.cells.length;l++)Kn[o.cells[l]]=255;continue}let a=0;tl.fill(0);const c=Fe(i.x,i.z);for(const[l,f]of eM)if(!(i.port&&(f*i.port.sign<=0||Math.abs(l)>=3*Math.abs(f))))for(let h=0;h<r;h++){let u=Math.round(i.x+h*l),d=Math.round(i.z+h*f);if(u<-48||u>=48||d<-48||d>=48)break;let m=u+48+An*(d+48);if(tl[m]||(tl[m]=1,Dh[a++]=m,Kn[m]=255),Ui[m]&&(!i.port||h>1)||Qx[m]>c+1.55)break}Ih.set(i,{x:i.x,z:i.z,range:r,sign:s,generation:el,cells:Dh.slice(0,a)})}}const zt=new $c,Bt=new wn(41,1,.3,230),ft=new Zx({antialias:!1});document.body.append(ft.domElement);zt.background=new $e(14145216);zt.fog=new Yc(14998212,.006);const un=new f0(16769974,2.55);un.position.set(-32,47,-18);un.castShadow=!0;Object.assign(un.shadow.camera,{left:-48,right:48,top:48,bottom:-48,far:140});un.shadow.mapSize.set(2048,2048);un.shadow.normalBias=.045;ft.shadowMap.enabled=!0;ft.shadowMap.autoUpdate=!1;ft.shadowMap.needsUpdate=!0;ft.shadowMap.type=la;const nM=new $f(15134463,10784881,1.66),Xn=new $c;Xn.background=zt.background;Xn.fog=zt.fog;zt.background=null;const td=un.clone();td.castShadow=!1;zt.add(td,nM);Xn.add(un,new $f(15134463,10784881,1.66));const Pt=new F(0,0,5);let ei=.27,kt=46;function Rn(n=0,e=1){ei+=n,kt=Im.clamp(kt*e,10,80),Pt.clampScalar(-35,35),Bt.position.set(Math.sin(ei)*.73,.69,Math.cos(ei)*.73).multiplyScalar(kt).add(Pt),Bt.lookAt(Pt),Bt.updateMatrixWorld()}let eu=1;function nd(n=1,e=1){eu=e;const t=e<=1?Rp:la;if(ft.shadowMap.type!==t){ft.shadowMap.type=t;const r=new Set;Xn.traverse(s=>{if(s instanceof Nt&&s.receiveShadow)for(const o of Array.isArray(s.material)?s.material:[s.material])r.add(o)});for(const s of r)s.needsUpdate=!0;$s()}const i=[512,1024,1536,2048][e];un.shadow.mapSize.x!==i&&(un.shadow.map?.dispose(),un.shadow.map=null,un.shadow.mapSize.set(i,i),ft.shadowMap.needsUpdate=!0,Xr=""),ft.setPixelRatio(n),ft.setSize(innerWidth,innerHeight),Bt.aspect=innerWidth/innerHeight,Bt.updateProjectionMatrix(),Rn()}const _s=new p0,iM=new Pi(new F(0,1,0),0);function vn(n,e){_s.setFromCamera(new Ke(n/innerWidth*2-1,1-e/innerHeight*2),Bt);const t=_s.ray.intersectPlane(iM,new F);for(let i=0;i<5;i++)_s.ray.at((Fe(t.x,t.z)-_s.ray.origin.y)/_s.ray.direction.y,t);return t}const Yo=new xi(1,1);Yo.depthTexture=new da(1,1);let Xr="",cc=0,Uo="";const id=new xi(1,1);id.depthTexture=new da(1,1);const _a=new $c;_a.background=Xn.background;_a.fog=Xn.fog;const $o=new Wf(Kn,An,An,ua);$o.magFilter=$o.minFilter=Hn;const rd=new dt,Ys=new Nt(new Dn(2,2),new Mi({uniforms:{vision:{value:$o},inverseVP:{value:rd},img:{value:Yo.texture},depth:{value:Yo.depthTexture}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`uniform mat4 inverseVP;uniform sampler2D img,depth,vision;varying vec2 v;void main(){
gl_FragDepth=texture2D(depth,v).r;
vec4 world=inverseVP*vec4(v*2.-1.,gl_FragDepth*2.-1.,1.);
vec2 pos=world.xz/world.w;
float visibility=texture2D(vision,(pos+48.5)/96.).r;
if(max(abs(pos.x),abs(pos.y))>35.5)visibility*=.56;
gl_FragColor=texture2D(img,v);
gl_FragColor.rgb=mix(vec3(.009,.019,.026),gl_FragColor.rgb,visibility);
#include <colorspace_fragment>
}`}));Ys.frustumCulled=!1;Ys.renderOrder=-100;zt.add(Ys);let tr;function $s(n){if(n&&Xr&&!ft.shadowMap.needsUpdate){tr=n,ft.shadowMap.needsUpdate=!0;return}tr=void 0,Xr="",ft.shadowMap.needsUpdate=!0}function rM(){return performance.now()<cc||Uo!==[Pt.x,Pt.z,ei,kt].join()}function sM(){let{width:n,height:e}=ft.domElement;const t=[Pt.x,Pt.z,ei,kt].join(),i=performance.now();Uo&&t!==Uo&&(cc=i+220),Uo=t;const r=i<cc;let s=[n,e,t,r].join();if(Xr!=s||tr){const a=r?id:Yo,c=r?Math.min(1,[360,440,580,720][eu]/n):1;a.setSize(Math.round(n*c),Math.round(e*c));const l=!r&&Xn.userData.cutaway?.();l&&(ft.shadowMap.needsUpdate=!0);const f=un.shadow.map;if(tr&&!r&&!l&&Xr===s&&f){const u=384/f.width,d=Ch(tr,un.shadow.camera,f.width,f.height);d&&(f.scissor.set(d.x,d.y,d.w,d.h),f.scissorTest=!0);const m=Ch(Jx(tr,un.position,u),Bt,a.width,a.height);m&&(a.scissor.set(m.x,m.y,m.w,m.h),a.scissorTest=!0)}tr=void 0;const h=ft.shadowMap.needsUpdate;r&&(ft.shadowMap.needsUpdate=!1),ft.setRenderTarget(a),ft.render(r?_a:Xn,Bt),a.scissorTest=!1,f&&(f.scissorTest=!1),ft.setRenderTarget(null),r&&(ft.shadowMap.needsUpdate=h),Ys.material.uniforms.img.value=a.texture,Ys.material.uniforms.depth.value=a.depthTexture,rd.multiplyMatrices(Bt.matrixWorld,Bt.projectionMatrixInverse),Xr=s}const o=ft.shadowMap.needsUpdate;ft.shadowMap.needsUpdate=!1,ft.render(zt,Bt),ft.shadowMap.needsUpdate=o}const di=document.createElementNS("http://www.w3.org/2000/svg","svg");di.id="fireArc";di.innerHTML='<path id="fan"/><path id="axis"/><path id="tip"/>';let Lh="",Uh=[],Nh;function oM(n,e,t,i,r){di.parentElement||document.getElementById("hud").prepend(di);const s=n?.mg?te(n):[],o=n&&ns(n);if(!n||!o||s.length<2||n.boarding!=null||s.some(I=>I.route.length||I.walk>.2)){di.style.display="none";return}di.style.display="block",di.classList.toggle("ready",Tc(n));const a=[o.x,o.z,n.axis,o.port?.sign,t].join();(Nh!==e||a!==Lh)&&(Nh=e,Lh=a,Uh=Wd(o,n.axis,e));const c=I=>I.x.toFixed(1)+" "+I.z.toFixed(1),l=I=>new F(I.x,Fe(I.x,I.z)+.18,I.z).applyMatrix4(Bt.matrixWorldInverse),f=I=>{const L=I.clone().applyMatrix4(Bt.projectionMatrix);return{x:(L.x+1)*i/2,z:(1-L.y)*r/2}},h=l(o),u=Uh.map(l),d=-Bt.near,m=(I,L)=>I.clone().lerp(L,(d-I.z)/(L.z-I.z)),_=[h,...u],g=[];let p=_[_.length-1];for(const I of _)I.z<=d!=p.z<=d&&g.push(m(p,I)),I.z<=d&&g.push(I),p=I;if(g.length<3){di.style.display="none";return}const x=(I,L)=>{const H=di.children[I];H.getAttribute("d")!==L&&H.setAttribute("d",L)};x(0,"M"+g.map(I=>c(f(I))).join("L")+"Z");const M=u[32];if(h.z>d&&M.z>d){x(1,""),x(2,"");return}const v=f(h.z>d?m(h,M):h),w=f(M.z>d?m(h,M):M),A=B(v,w);x(1,"M"+c(v)+"L"+c(w));const T=(w.x-v.x)/(A||1),R=(w.z-v.z)/(A||1),y=(I,L)=>c({x:v.x+T*I-R*L,z:v.z+R*I+T*L}),S=Math.min(A-3,58);x(2,A<22?"":"M"+y(S-11,6)+"L"+y(S,0)+"L"+y(S-11,-6))}function aM(n,e){const{random:t,...i}=n;return{schema:1,state:i,view:e,at:Date.now()}}function lM(n){if(n.schema!==1||!Array.isArray(n.state?.squads)||!n.state.blocks?.length||n.view.fog.length!==9216||n.state.winner!==-1)throw new Error("Несовместимое сохранение");const e=new Pc(n.state.blocks);Object.assign(e,n.state);for(const t of e.squads){t.axis??=t.men[t.gunner]?.angle??(t.team?0:Math.PI),t.morale??=1,t.regroupUntil??=0;const i=t.men[t.gunner];t.beltTime??=t.mg&&t.belt===24&&i?.reload>0?Math.max(0,i.cool):0,t.strength??=t.men.filter(r=>r.hp>0).length,t.byRush??=!1,t.bounding??=!1,t.leg??=0,t.wave??=0,t.stance??=0,t.entry??=1,t.inside??=!1;for(const r of t.men)r.covering??=!1,r.fireteam??=t.men.indexOf(r)%2,r.pose??=0,r.alert??=0,r.fatigue??=0}return e}let cM;function sd(){return cM??=new Promise((n,e)=>{const t=indexedDB.open("pereprava",1);t.onupgradeneeded=()=>t.result.createObjectStore("matches"),t.onsuccess=()=>n(t.result),t.onerror=()=>e(t.error),t.onblocked=()=>e(new Error("Хранилище занято"))})}async function uM(n,e){const t=await sd();await new Promise((i,r)=>{const s=t.transaction("matches","readwrite");s.oncomplete=()=>i(),s.onabort=()=>r(s.error),s.objectStore("matches").put(e,n)})}async function hM(n){const e=await sd();return new Promise((t,i)=>{const r=e.transaction("matches").objectStore("matches").get(n);r.onsuccess=()=>t(r.result),r.onerror=()=>i(r.error)})}const Fh=n=>document.getElementById(n);let nl=0;function od(n,e,t,i,r){return uM(t,aM(n,{x:Pt.x,z:Pt.z,yaw:ei,zoom:kt,selected:[...e],groups:i.map(s=>[...s]),reports:[...r.values()],fog:Kn.slice()}))}function ad(n,e,t,i,r){const s=++nl,o=Fh("save");o&&(o.onclick=async()=>{try{await od(n,e,"manual",t,i),nl===s&&(o.textContent=C("Сохранено","Saved"),ad(n,e,t,i,r))}catch{o.textContent=C("Ошибка записи","Save failed")}});for(const a of["manual","auto"]){const c=Fh(a);hM(a).then(l=>{!l||nl!==s||(c.hidden=!1,c.textContent=(a==="auto"?C("Авто","Auto"):C("Загрузить","Load"))+" · "+(l.state.player?C("ГЕР","GER"):C("США","USA"))+" "+Math.floor(l.state.time)+C(" с"," s"),c.onclick=()=>{try{r(lM(l),l.view)}catch{c.textContent=C("Ошибка чтения","Load failed")}})}).catch(()=>{o&&(o.textContent=C("Нет доступа","Unavailable"))})}}let jo=[];const tu=new Map;let uc=0,ws=0;function fM(n,e){uc=n,ws=e,jo=[],tu.clear()}function dM(n,e){jo.push({...n,w:e*1.35,h:e})}function ld(n,e,t){const i=t?23:14;if(!(n.x<0||n.x>uc||n.z<0||n.z>ws-45))for(let[r,s]of[[0,0],[0,-29],[0,29],[-48,0],[48,0],[-48,-29],[48,-29],[0,-58],[-90,0],[90,0],[0,58]]){const o=n.x+r,a=n.z+s;if(!(a<i+54||a>ws-74||o<e/2||o>uc-e/2)&&!(o<Math.min(153,ws*.22+18)+e/2&&a<ws*.22+48)&&!jo.some(c=>Math.abs(c.x-o)<(c.w+e)/2+4&&Math.abs(c.z-a)<(c.h+i)/2+4))return jo.push({x:o,z:a,w:e,h:i}),J(o,a)}}function pM(n,e,t){const i=ld(J(e.x,e.z-13),t?107:50,!0);return i&&tu.set(n,i),i}function mM(n,e){return ld(n,Math.max(48,e.length*7+10),!1)}const zh=.32;function cd(n,e){return Math.abs(e)>(Math.abs(n)<3.8?3.85:3.15)}function gM(){let n=new Map,e=-1;return{reset(){n.clear(),e=-1},update(t,i,r){const s=new Map;(i<e||i-e>.5)&&n.clear(),e=i;for(const o of t){const a=o.men[0];if(!o.vehicle||!a?.hp)continue;const c=o.vehicle.kind,l=c==="scout",f=l?1:c==="carrier"?1.04:c==="light"?1.06:c==="heavy"?1.19*1.16:1.19,h=l?.32:c==="heavy"?.69:c==="carrier"||c==="light"?.46:.59;for(const u of[-1,1]){const d=o.id*2+(u===1?1:0),m=a.x+Math.cos(a.angle)*f*u,_=a.z-Math.sin(a.angle)*f*u,g=n.get(d),p={x:m,z:_,remaining:zh};if(s.set(d,p),!g)continue;const x=m-g.x,M=_-g.z,v=Math.hypot(x,M);if(v>5)continue;let w=g.remaining;for(;w<=v;w+=zh){const A=g.x+x*w/v,T=g.z+M*w/v;cd(A,T)&&r({x:A,z:T,width:h,tire:l,angle:Math.atan2(x,M)})}p.remaining=w-v}}n=s}}}function _M(n){return{clouds:n?Math.min(10,Math.floor(80/n)):0,fragments:n?Math.min(9,Math.floor(96/n)):0}}let xn,Ko;const Ni={},Oh=new WeakSet,il=new WeakMap,Bh=new WeakMap,Ri=new Map;let rl=0,sl=0,kh=-1;function vM(){if(!xn){xn=new AudioContext,Ko=xn.createGain(),Ko.connect(xn.destination);for(let n of["rifle","impact","cannon","motor","reload","stride","crash","breeze","distant"])fetch("./"+n+".wav").then(e=>e.arrayBuffer()).then(e=>xn.decodeAudioData(e)).then(e=>Ni[n]=e).catch(console.warn)}xn.resume()}function hc(n,e){const t=xn.createBufferSource(),i=xn.createGain(),r=xn.createStereoPanner();return t.buffer=n,t.loop=e,i.gain.value=0,t.connect(i).connect(r).connect(Ko),t.start(),{source:t,pan:r,gain:i}}function ud(n,e,t){const i=e.x-Pt.x,r=e.z-Pt.z,s=t/(1+Math.hypot(i,r,kt*.25)*.075);n.gain.gain.setTargetAtTime(s,xn.currentTime,.012),n.pan.pan.value=Math.max(-1,Math.min(1,(i*Math.cos(ei)-r*Math.sin(ei))/Math.max(8,kt*.43)))}function vs(n,e,t,i=10){if(!Ni[n]||rl>=i)return;const r=hc(Ni[n],!1);rl++,r.source.onended=()=>rl--,ud(r,e,t)}function xM(n,e,t,i){if(!xn)return;Ko.gain.setTargetAtTime(i?0:1,xn.currentTime,.016),t<kh&&(sl=0),kh=t;const r=new Set;if(!i){Ni.breeze&&(Ri.has(-1)||Ri.set(-1,hc(Ni.breeze,!0)),Ri.get(-1).gain.gain.setTargetAtTime(.33,xn.currentTime,.4),r.add(-1)),t>=sl&&Ni.distant&&(vs("distant",{x:-20,z:0},.5,5),sl=t+18+6*Math.sin(t));for(const s of n)if(!Oh.has(s)){if(Oh.add(s),s.age>.2)continue;const o=s.kind==="rocket"?"cannon":s.kind==="bounce"?"impact":s.kind??"rifle";vs(o,s.from,s.kind?.66:.32,s.kind?10:7),s.breakage&&vs("crash",s.from,.75)}for(const s of e)if(s.vehicle&&s.men[0].hp>0&&Ni.motor){const o=s.men[0];Ri.has(s.id)||Ri.set(s.id,hc(Ni.motor,!0));const a=Ri.get(s.id);r.add(s.id),a.source.playbackRate.value=.79+o.walk*.08,ud(a,o,.08+o.walk*.025)}else if(!s.vehicle){for(const o of s.men)if(o.hp>0){const a=Math.floor(o.phase/Math.PI);o.walk>.15&&il.has(o)&&il.get(o)!==a&&vs("stride",o,.095,3),il.set(o,a),o.reload>0&&o.reload>(Bh.get(o)??0)&&vs("reload",o,.35,6),Bh.set(o,o.reload)}}}for(const[s,o]of Ri)r.has(s)||(o.source.stop(),Ri.delete(s))}const Ii=new ri(new ii,new sn({color:16768914}),64);Ii.frustumCulled=!1;const va=new Nt(new eo(4.27,4.36,72),new sn({color:16766856,transparent:!0,opacity:.76}));va.rotation.x=-Math.PI/2;va.position.y=.21;zt.add(Ii,va);function MM(){const n=document.createElement("canvas");n.width=n.height=64;const e=n.getContext("2d");let t=e.createRadialGradient(32,32,1,32,32,31);return t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.48,"rgba(255,255,255,.62)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,64,64),new fa(n)}const nu=MM(),kn=new ri(new Dn(2.4,2.4),new sn({transparent:!0,map:nu,opacity:.87,depthWrite:!1}),100);kn.frustumCulled=!1;zt.add(kn);const yM=new $e;let fc=100;function Nr(n,e,t,i,r){kn.count>=fc||(ct.quaternion.copy(Bt.quaternion),ct.position.set(n,e,t),ct.scale.setScalar(i),ct.updateMatrix(),kn.setMatrixAt(kn.count,ct.matrix),kn.setColorAt(kn.count++,yM.setHex(r)))}const nr=new ri(new ii,new sn({color:5982517}),96);nr.frustumCulled=!1;zt.add(nr);const SM=[0,1].map(()=>{const n=new Nt(new eo(Hr-.17,Hr,48),new sn({color:16734262,transparent:!0,depthTest:!1,depthWrite:!1}));return n.rotation.x=-Math.PI/2,n.renderOrder=8,zt.add(n),n}),ct=new Dt;function iu(n,e,t,i,r){xM(n,i,r,e),nr.count=0,kn.count=0;const s=Math.max(0,n.length-32);let o=0;for(let l=s;l<n.length;l++){const f=n[l].kind;(f==="impact"||f==="bounce")&&o++}const{clouds:a,fragments:c}=_M(o);fc=100-o*a,TM(i,r),SM.forEach((l,f)=>{const h=t.find(u=>u.team===f&&u.kind==="barrage");l.visible=!!h,h&&(l.material.opacity=.6+.3*Math.sin(r*8),l.position.set(h.from.x,Fe(h.from.x,h.from.z)+.1,h.from.z))});for(const l of t){if(l.kind==="barrage"){const d=l.duration-l.age;d<.55&&Nr(l.to.x,Fe(l.to.x,l.to.z)+d*30,l.to.z,.24,16766618);continue}const f=l.age/l.duration,h=l.from.x+(l.to.x-l.from.x)*f,u=l.from.z+(l.to.z-l.from.z)*f;Nr(h,Fe(h,u)+2-f+.7*Math.sin(Math.PI*f),u,.165,16768132)}for(const l of i)if(l.vehicle&&l.men[0].hp<60){const f=l.men[0];for(let h=0;h<9;h++){const u=(r*.45+h/9)%1;Nr(f.x+1.6*u,Fe(f.x,f.z)+1.6+u*4,f.z+.28*Math.sin(h),.25+u*.55,f.hp<=0&&u<.18?16748327:3552305)}}Ii.count=0;for(let l=s;l<n.length;l++){const f=n[l];let h=f.from,u=f.to;if(f.kind==="impact"||f.kind==="bounce"){fc+=a;const _=f.age;for(let g=0;g<c;g++){const p=Math.floor(g*9/c),x=.18+(2+p*.47)*_-6*_*_;x<=0||(ct.position.set(h.x+Math.cos(p*2.4)*_*3,Fe(h.x,h.z)+x,h.z+Math.sin(p*2.4)*_*3),ct.rotation.set(p+_*8,p-_*4,_*9),ct.scale.set(.12,.1,.27),ct.updateMatrix(),nr.count<96&&nr.setMatrixAt(nr.count++,ct.matrix))}for(let g=0;g<a;g++){const p=a===10?g:g*2*Math.PI/a;Nr(h.x+Math.cos(p)*Math.min(.25,_)*7+_,Fe(h.x,h.z)+.3+_*(p+2)*.28,h.z+Math.sin(p)*Math.min(.25,_)*7,(.55+Math.sqrt(_)*1.7)*(1-_/1.2),f.age<.1?16758849:8680284)}continue}if(f.kind==="cannon"){const _=4/Math.max(1,Math.hypot(h.x-u.x,h.z-u.z));Nr(h.x+(u.x-h.x)*_,Fe(h.x,h.z)+2,h.z+(u.z-h.z)*_,.6-f.age*2,16760649);continue}let d=new F(h.x,Fe(h.x,h.z)+(f.muzzle??1.4),h.z),m=new F(u.x,Fe(u.x,u.z)+(f.chest??1),u.z);ct.position.copy(d).lerp(m,.17+f.age*4),ct.lookAt(m),ct.scale.set(.042,.042,d.distanceTo(m)*.23),ct.updateMatrix(),Ii.setMatrixAt(Ii.count++,ct.matrix),ct.position.copy(d).lerp(m,Math.min(1,1.3/Math.max(.01,d.distanceTo(m)))),ct.scale.setScalar(.17),ct.updateMatrix(),Ii.setMatrixAt(Ii.count++,ct.matrix)}nr.instanceMatrix.needsUpdate=!0,kn.instanceMatrix.needsUpdate=!0,kn.instanceColor&&(kn.instanceColor.needsUpdate=!0),Ii.instanceMatrix.needsUpdate=!0}const ir=new ri(new Dn(2.9,2.9),new sn({map:nu,color:1904904,transparent:!0,opacity:.72,depthWrite:!1}),96);ir.frustumCulled=!1;zt.add(ir);let Hh;function EM(n){if(!(ir.count===n.length&&Hh===n.at(-1))){Hh=n.at(-1),ir.count=0;for(const{x:e,z:t}of n)ct.rotation.set(-Math.PI/2+Math.atan((Fe(e,t-1)-Fe(e,t+1))*.5),Math.atan((Fe(e-1,t)-Fe(e+1,t))*.5),0),ct.position.set(e,Fe(e,t)+.055,t),ct.scale.set(1.15,.92,1),ct.updateMatrix(),ir.setMatrixAt(ir.count++,ct.matrix);ir.instanceMatrix.needsUpdate=!0}}const rr=new ri(new Dn(1,1),new sn({map:nu,transparent:!0,color:1511689,opacity:.66,depthWrite:!1}),160);function hd(n,e){const t=document.createElement("canvas");t.width=64,t.height=48;const i=t.getContext("2d"),r=(c,l,f,h,u)=>{i.fillStyle="rgba(255,255,255,"+u+")",i.fillRect(c,l,f,h)},s=i.createLinearGradient(0,0,64,0);for(const[c,l]of[[0,0],[.15,.42],[.85,.42],[1,0]])s.addColorStop(c,"rgba(255,255,255,"+l+")");if(i.fillStyle=s,i.fillRect(0,0,64,48),n){for(const c of[7,21,35,49])r(c,0,7,48,.58);for(let c=0;c<4;c++)r(4,12*c,56,4,.45)}else for(const c of[2,24]){r(5,c,54,14,.62),r(12,c+4,40,5,.88);for(const l of[0,56])r(l,c+5,8,13,.68)}const o=new ri(new Dn(1,.34),new sn({map:new fa(t),color:3548953,transparent:!0,opacity:.48,depthWrite:!1}),e);o.count=0,o.name=n?"tire-marks":"tread-marks",o.frustumCulled=!1,o.renderOrder=-12,zt.add(o);let a=0;return{clear(){a=o.count=0},stamp(c){o.setMatrixAt(a,md(c.x,c.z,c.angle,c.width,1)),a=(a+1)%e,o.count=Math.min(o.count+1,e),o.instanceMatrix.needsUpdate=!0}}}const fd=hd(!1,640),dd=hd(!0,240),pd=gM();rr.frustumCulled=!1;zt.add(rr);let No=-1;function bM(n,e){return Math.abs(n)<3.5&&Math.abs(e)<3.54?.17:Fe(n,e)+.055}function md(n,e,t,i,r){const s=Math.atan((Fe(n,e-1)-Fe(n,e+1))*.5),o=Math.atan((Fe(n+1,e)-Fe(n-1,e))*.5);return ct.position.set(n,bM(n,e),e),ct.rotation.set(s,0,o),ct.rotateY(t),ct.rotateX(-Math.PI/2),ct.scale.set(i,r,1),ct.updateMatrix(),ct.matrix}function dc(){pd.reset(),fd.clear(),dd.clear(),No=-1}function TM(n,e){(e<No||No<0)&&dc(),No=e,pd.update(n,e,t=>(t.tire?dd:fd).stamp(t)),rr.count=0;for(const t of n)for(const i of t.men)if(!(i.hp<=0)){if(!t.vehicle){rr.count<160&&rr.setMatrixAt(rr.count++,md(i.x+.2,i.z+.11,i.angle,1.08,1.35));continue}if(!(i.walk<.08))for(let r=0;r<3;r++){const s=(e*1.4+r/3)%1,o=i.x-1.9*Math.sin(i.angle)*Math.sign(t.vehicle.speed)+.35*r,a=i.z-1.9*Math.cos(i.angle)*Math.sign(t.vehicle.speed);cd(o,a)&&Nr(o,Fe(o,a)+s*.8,a,.16*i.walk*(1-s),11639672)}}rr.instanceMatrix.needsUpdate=!0}const gt=n=>document.getElementById(n);function Zo(){return{heavy:C("Тяжёлый Tiger I","Tiger I heavy"),destroyer:C("ПТ-САУ M10","M10 tank destroyer"),carrier:C("БТР","Half-track"),scout:C("Бронеавтомобиль","Scout car"),light:C("Лёгкий танк","Light tank"),barrage:C("Артобстрел","Barrage"),mg:C("Пулемёт · 3","MG team · 3"),infantry:C("Стрелки","Rifles"),armor:C("Средний танк","Medium tank"),drill:C("Меткость +12%","Accuracy +12%"),replace:C("Пополнение +1","Reinforce +1"),repair:C("Ремонт","Repair"),rally:C("Снять подавление","Rally")}}const gd=["infantry","mg","scout","light","carrier","armor","heavy","destroyer","barrage","replace","repair","drill","rally"],Gh=[7983871,16482405,16241034,10066312],Vh=Array.from({length:7},(n,e)=>{const t=e>=5?5.95:4.4,i=new eo(t-.15,t,64);i.rotateX(-Math.PI/2);const r=new Nt(i,new sn({transparent:!0,opacity:.9,depthWrite:!1}));return r.visible=!1,zt.add(r),r});let Ci,pc=[],ol;function wM(n,e){const t=n.supply,i=t.nodes[e];return i.contested||i.owner===-1?2:i.owner===n.player?_n(t,n.player,e)?0:3:1}function AM(n){Pt.set(n.x,0,n.z),Rn(),gt("hq").hidden=!0}function _d(n){gt("hud").insertAdjacentHTML("beforeend",`
<button id="openHQ"></button>
<div id="sites"></div>
<section hidden id="hq">
<div class="head"><strong>${C("Штаб","HQ")}</strong><b id="limit"></b><button id="closeHQ">${C("Закрыть","Close")}</button></div>
<div id="holdings"></div><div id="income"></div><div id="queue"></div>
<div id="orders"></div>
<p id="why">${C("Удерживайте склад и переправы. Серый сектор отрезан.","Hold the depot and crossings. Gray sectors are cut off.")}</p>
<nav id="jumps"></nav>
</section>`),gt("openHQ").onclick=()=>{gt("hq").hidden=!gt("hq").hidden},gt("closeHQ").onclick=()=>gt("hq").hidden=!0;for(const e of gd){const t=document.createElement("button"),i=cr[e];t.id="buy-"+e,On(t,Zo()[e]+"<span>"+[i.men?i.men+C(" рез."," MP"):"",i.ammo?i.ammo+C(" боеп."," ammo"):"",i.fuel?i.fuel+C(" топл."," fuel"):"",i.time?i.time+C(" с"," s"):""].filter(Boolean).join(" · ")+"</span>"),t.onclick=()=>{const r=pc.length===1?Ci.squads[pc[0]]:void 0;if(e==="barrage"){const o=Cc(Ci,Ci.player,e);if(o){gt("why").textContent=o;return}gt("hq").hidden=!0,n();return}const s=ln(Ci,Ci.player,e,r);gt("why").textContent=s||(e==="mg"?C("Заказ принят. Остановите двух или трёх бойцов на 1,6 с для огня очередями.","Ordered. Stop two or three crew for 1.6 s to fire bursts."):Zo()[e]+(i.time?C(" — заказ принят"," ordered"):C(" — выполнено"," complete")))},gt("orders").append(t)}for(let e of[5,0,2,3,4,1]){let t=document.createElement("button");t.textContent=e===5?C("База","Base"):[C("Юг","South"),C("Сев.","North"),"W",C("Мост","Bridge"),"E"][e],t.id="go-"+e,t.onclick=()=>AM(e===5?gi[Ci.player]:Ci.supply.nodes[e]),gt("jumps").append(t)}}function RM(n,e,t,i){Ci=n,pc=e;const r=n.supply;if(va.visible=!r&&!n.annihilation,gt("hud").classList.toggle("supply",!!r),gt("openHQ").hidden=gt("sites").hidden=!r,(i||!r||ol!==n)&&(gt("hq").hidden=!0),ol!==n&&(ol=n,gt("buy-heavy").hidden=n.player!==1,gt("buy-destroyer").hidden=n.player!==0,gt("why").textContent=C("Удерживайте склад и переправы. Серый сектор отрезан.","Hold the depot and crossings. Gray sectors are cut off."),Vh.forEach((h,u)=>{if(h.visible=!!r,!r)return;const d=u>=5?gi[u-5]:r.nodes[u];h.position.set(d.x,0,d.z);const m=h.geometry.attributes.position;for(let _=0;_<m.count;_++)m.setY(_,Fe(d.x+m.getX(_),d.z+m.getZ(_))+(u===3?.21:.12));m.needsUpdate=!0})),!r)return;const s=n.player,o=r.teams[s],a=Go(r,s),c=Go(r,1-s),l=o.queue;On(gt("openHQ"),"<b>"+C("ШТАБ","HQ")+(l?" · "+Math.max(0,Math.ceil(l.due-n.time))+C(" с"," s"):"")+"</b><span>"+Math.floor(o.men)+C(" Р　"," M　")+Math.floor(o.ammo)+C(" Б　"," A　")+Math.floor(o.fuel)+C(" Т"," F")+"</span>"),On(gt("score"),"<span>"+Math.ceil(n.score[s])+"</span><small>"+C("ФЛАГИ","FLAGS")+"　"+a.flags+" / "+c.flags+"</small><span>"+Math.ceil(n.score[1-s])+"</span>");let f="";for(const h of[0,1]){const u=n.shells.find(m=>m.kind==="barrage"&&m.team===h);if(!u)continue;const d=t(u.from,.6);f+='<b class="incoming" style="left:'+d.x+"px;top:"+d.z+'px">'+(h===s?C("Залп","Salvo"):C("Обстрел","Incoming"))+" · "+Math.ceil(u.duration-u.age)+C(" с"," s")+"</b>"}if(Vh.forEach((h,u)=>{const d=u>=5?gi[u-5]:r.nodes[u],m=u>=5?u-5===s?0:1:wM(n,u);h.material.color.setHex(Gh[m]);const _=t({x:d.x,z:d.z+(n.player?3.1:-3.1)},.3),g=r.nodes[u],p=g?Math.floor(Math.abs(g.progress)*100):0;let x=u>=5?C("База","Base"):Qd()[u];g?.contested?x+=C(" · бой"," · contested"):p>0&&p<100?x+=" "+p+"%":m===3&&(x+=" ×");const M=mM(_,x);M&&(f+='<span style="left:'+M.x+"px;top:"+M.z+"px;color:#"+Gh[m].toString(16)+'">'+x+"</span>")}),On(gt("sites"),f),!gt("hq").hidden){gt("limit").textContent=C("Армия ","Army ")+mf(n,s)+" / "+pf,gt("holdings").textContent=C("Резервы ","Manpower ")+Math.floor(o.men)+C("　 Боеприпасы ","　 Ammo ")+Math.floor(o.ammo)+C("　 Топливо ","　 Fuel ")+Math.floor(o.fuel),gt("income").textContent=C("В минуту　+","Per min　+")+Math.round(a.men*60)+C(" резервов　+"," MP　+")+Math.round(a.ammo*60)+C(" боепр.　+"," ammo　+")+Math.round(a.fuel*60)+C(" топлива"," fuel"),gt("queue").textContent=l?Zo()[l.unit]+" · "+Math.max(0,Math.ceil(l.due-n.time))+C(" с"," s"):o.trained?C("Подготовка завершена","Training complete"):C("Производство свободно","Production available");for(const h of gd){const u=Cc(n,s,h,e.length===1?n.squads[e[0]]:void 0),d=gt("buy-"+h);d.classList.toggle("unavailable",!!u),d.title=u||Zo()[h]}}}const fr=document.createElement("canvas");fr.width=fr.height=216;fr.id="mini";const Ue=fr.getContext("2d");function CM(){document.getElementById("hud").append(fr),fr.onpointerdown=n=>{let e=fr.getBoundingClientRect();Pt.set(((n.clientX-e.left)/e.width-.5)*72,0,((n.clientY-e.top)/e.height-.5)*72),Rn()}}function PM(n,e,t,i,r=!1,s=[],o=[]){Ue.setTransform(3,0,0,3,108,108),Ue.fillStyle="#4b503e",Ue.fillRect(-36,-36,72,72),Ue.fillStyle="#365761",Ue.fillRect(-36,-3,72,6),Ue.fillStyle="#938468";for(let a of[-23,0,23])Ue.fillRect(a-3,-3,6,6);for(let a of n)Ue.fillStyle=a.hp<=0?"#514336":a.kind==="tree"?"#252d1c":"#a49479",Ue.fillRect(a.x-a.w/2,a.z-a.d/2,a.w,a.d);for(let a=-36;a<36;a+=2)for(let c=-36;c<36;c+=2){let l=Kn[a+48+(c+48)*96];l!=255&&(Ue.fillStyle=l<60?"#111821bb":"#11182170",Ue.fillRect(a,c,2,2))}if(Ue.lineWidth=.64,i){for(let a of[0,1]){const c=i.nodes[a];Ue.strokeStyle=a===t?"#8dbddb98":"#e0937998",Ue.beginPath(),Ue.moveTo(gi[a].x,gi[a].z),Ue.lineTo(c.x,c.z);for(const l of i.nodes.slice(2))Ue.moveTo(c.x,c.z),Ue.lineTo(l.x,l.z);Ue.stroke()}i.nodes.forEach((a,c)=>{Ue.strokeStyle=a.owner===-1||a.contested?"#ffdf93":a.owner===t?_n(i,t,c)?"#77dcff":"#888":"#ff7055",Ue.beginPath(),Ue.arc(a.x,a.z,4,0,7),Ue.stroke()})}else r||(Ue.strokeStyle="#ffdf93",Ue.beginPath(),Ue.arc(0,0,4,0,7),Ue.stroke());for(const a of o)Ue.strokeStyle="#ffd3a4",Ue.lineWidth=.85,Ue.beginPath(),a.vehicle?Ue.rect(a.x-2.4,a.z-2.4,4.8,4.8):Ue.arc(a.x,a.z,2.5,0,Math.PI*2),Ue.stroke();for(let a of e){const c=pe(a);Ue.fillStyle=a.team==t?"#77dcff":"#ff7055",Ue.beginPath(),Ue.arc(c.x,c.z,2,0,7),Ue.fill()}for(const a of[0,1]){const c=s.find(l=>l.kind==="barrage"&&l.team===a);c&&(Ue.beginPath(),Ue.arc(c.from.x,c.from.z,Hr,0,Math.PI*2),Ue.fillStyle=a===t?"#ffbb473f":"#ff462050",Ue.strokeStyle=a===t?"#ffda82":"#ff5636",Ue.lineWidth=1.1,Ue.fill(),Ue.stroke())}Ue.lineWidth=.64,Ue.strokeStyle="#ffffffa6",Ue.beginPath();for(let[a,c]of[[0,0],[innerWidth,0],[innerWidth,innerHeight],[0,innerHeight]]){let l=vn(a,c);Ue.lineTo(l.x,l.z)}Ue.closePath(),Ue.stroke()}function IM(n){const e=new WeakMap;return t=>{const i=ml(t);let r=e.get(t);return(!r||r.level!==i)&&(r={level:i,data:n(t)},e.set(t,r)),r.data}}const DM=new ii,LM=new Kc(.55),UM=new F(-32,47,-18).normalize(),NM=new sn({vertexColors:!0}),mc=new Nt(new on,NM);function FM(n){const e=[],t=[],i=[],r=new F,s=new F,o=new $e,a=new dt,c=new In;function l(h,u,d,m,_,g,p,x=0,M=DM){const v=e.length/3;a.makeRotationFromEuler(c.set(x,0,0)),o.setHex(p);const{position:w,normal:A}=M.attributes;for(let T=0;T<w.count;T++){r.fromBufferAttribute(w,T),r.set(r.x*m,r.y*_,r.z*g).applyMatrix4(a),e.push(r.x+h,r.y+u,r.z+d),s.fromBufferAttribute(A,T).applyMatrix4(a);const R=.64+.65*Math.max(0,s.dot(UM));t.push(o.r*R,o.g*R,o.b*R)}for(let T=0;T<(M.index?.count??w.count);T++)i.push(v+(M.index?.getX(T)??T))}for(const{x:h,z:u,w:d,d:m,kind:_,hp:g}of n){const p=Fe(h,u);if(g<=0){_!=="tree"&&l(h,p+.12,u,d,.36,m,7365201);continue}if(_==="house"){l(h,p+1.74,u,d,4.6,m,12298634);const x=(17123+(h+60)*541+(u+60)*173)*16807%2147483647/2147483647>.45?8669491:5001296;for(const M of[-1,1]){g>130&&l(h,p+4.96,u+M*1.57,d+.65,.22,4.05,x,M*.53);for(let v=-1;v<=1;v++)l(h+v*d*.32,p+2,u+M*m/2,1,2.7,.13,4801593)}}else if(_==="tree")l(h,p+2.6,u,.45,5.4,.45,5718832),l(h,p+6,u,5,7,5,5660724,0,LM);else if(_==="wall"){const x=g>60?.94:.4;l(h,p+x/2-.12,u,d,x,m,9865843)}else l(h,p+.62,u,d,.64,.14,8941132)}l(0,.035,0,6.9,.13,7,7953732);for(const h of[-1,1])l(h*3.46,.78,0,.14,.16,7,5326136);const f=new on;f.setAttribute("position",new Mt(e,3)),f.setAttribute("color",new Mt(t,3)),f.setIndex(i),mc.geometry.dispose(),mc.geometry=f}function zM(){let n=document.createElement("canvas");n.width=n.height=256;let e=n.getContext("2d"),t=431;const i=()=>(t=t*16807%2147483647)/2147483647;for(let s=0;s<100;s++){let o=i()*6.28,a=Math.sqrt(i())*102,c=128+a*Math.sin(o),l=128+a*Math.cos(o),f=110+85*i()+.38*(128-l);for(let h=0;h<65;h++){let u=i()*6.28,d=i()*23,m=Math.floor(f+i()*64-32);e.fillStyle="rgb("+m+","+m+","+m+")",e.beginPath(),e.ellipse(c+Math.cos(u)*d,l+Math.sin(u)*d,2+i()*4,1+i()*2,u,0,7),e.fill()}}const r=new fa(n);return r.colorSpace=cn,new Jc({map:r,alphaTest:.43,side:jn})}let Jo=23;const st=()=>(Jo=Jo*16807%2147483647)/2147483647,Qo=new Dn,OM=zM(),sr=new ii,Fo=new jc(.55),Fr=new Js(.38,.55,1,7),vd=new qf({roughness:.94,flatShading:!0});function xa(){return{parts:new Map,groups:new Map([sr,Fr,Qo,Fo].map(n=>[n,[]]))}}let ti=xa();const xs=new Dt,BM=IM(n=>{ti=xa(),kM(n);const e=new Pn,t=new Pn;for(const[i,r]of ti.parts){i.boundingBox||i.computeBoundingBox();for(const s of r)e.union(t.copy(i.boundingBox).applyMatrix4(s.matrix))}return{...ti,bounds:e}}),al=new Map,gc=new Zc(.55);function pi(n,e,t,i,r,s,o,a,c=0,l=0,f=0){xs.position.set(t,i,r),xs.rotation.set(c,l,f),xs.scale.set(s,o,a),xs.updateMatrix(),ti.parts.has(n)||ti.parts.set(n,[]),ti.parts.get(n).push({matrix:xs.matrix.clone(),color:new $e(e)})}const lt=pi.bind(null,sr),ea=new bs;Xn.add(ea);function kM({x:n,z:e,w:t,d:i,kind:r,hp:s}){const o=ti.parts,a=ti.groups,c=a.get(sr);Jo=17123+(n+60)*541+(e+60)*173;let l=Fe(n,e);if(s<=0){if(r==="tree"&&pi(Fr,4863266,n,l+.27,e,.55,.85,.54),r==="house")for(let h=0;h<16;h++)lt(7759443,n+(st()-.5)*t,l+.15,e+(st()-.5)*i,1.4,.58,.42,st(),st()*3);const f=r==="tree"||r==="fence";for(let h=0;h<(r==="house"?85:16);h++)pi(f?sr:Fo,f?7888963:7497814,n+(st()-.5)*t,l+.15,e+(st()-.5)*i,f?.3+st()*1.1:.7,f?.1:.65*st(),f?.14:.65,st(),st());return}if(r==="fence"){for(let f=0;f<=t;f+=1.5)lt(6377532,n-t/2+f,Fe(n-t/2+f,e)+.58,e,.13,1.25,.14);for(let f of[.36,.91])lt(8941132,n,l+f,e,t,.15,.08)}else if(r=="house"){l=Kh({x:n,z:e,w:t,d:i})-.115,lt(6116679,n,l-.49,e,t,1.17,i);for(let u=0;u<12;u++)lt(u%3===0?8678736:9533785,n,l+.108,e-i/2+(u+.5)*i/12,t,.014,i/12-.025);for(const u of[-1,1]){for(const d of[-.32,0,.32])lt(12101513,n+d*t,l+.4,e+u*i/2,1.08,.13,.33);lt(5588021,n+u*(t/2-.2),l+.135,e,.47,.04,1.18)}for(const u of[-1,1])lt(9733224,n+u*t/2,l+.17,e,.18,.38,i),lt(9733224,n,l+.17,e+u*i/2,t,.38,.18);const f={start:o.get(sr).length,end:0,cut:!1,bounds:new Pn(new F(n-t/2-1.6,l-.5,e-i/2-1.6),new F(n+t/2+1.6,l+(s<=130?4.1:6),e+i/2+1.6))};c.push(f);const h=st()>.45?8669491:5001296;lt(st()>.4?12891285:10061938,n,l+1.74,e,t,4.6,i);for(let u of[-1,1]){if(s>130){lt(h,n,l+4.96,e+u*1.57,t+.65,.22,4.05,u*.53);for(let m=0;m<10;m++)lt(3747113,n,l+5.99-m*.203,e+u*(.07+m*.345),t+.72,.042,.065)}for(let m=-1;m<=1;m++)for(let _=0;_<2;_++){const g=n+m*t*.32,p=l+1.03+1.93*_,x=e+u*(i/2+.05);lt(2631977,g,p,x,.88,1.28,.12),lt(11708043,g,p-.67,x,1.19,.11,.36),lt(8550241,g,p,x,.07,1.32,.17);for(let M of[-1,1])lt(4543046,g+M*.68,p,x,.35,1.31,.1)}let d=n+u*(t/2+.035);lt(5060652,d,l+1.01,e,.12,2.19,1.22),lt(7561806,d+u*.23,l+.04,e,.64,.3,1.69),lt(6178102,d+u*.16,l+2.22,e,.49,.14,1.65);for(let m of[-1,1])lt(3223335,d,l+2.98,e+m*1.5,.11,1.15,.87),lt(12297866,d+u*.04,l+2.98,e+m*1.5,.13,1.15,.07),lt(12297866,d+u*.04,l+2.98,e+m*1.5,.13,.07,.87),lt(9668471,d+u*.04,l+2.37,e+m*1.5,.27,.1,1.1);if(s>130)for(let m=0;m<7;m++)lt(11903876,n+u*(t/2-.1),l+4+m*.29,e,.2,.32,6-m*.86)}if(s<=130){lt(4142123,n,l+4.06,e,t,.1,i),f.end=o.get(sr).length;return}lt(8611410,n+1.9,l+5.8,e-.55,.74,2,.78),lt(4799281,n+1.9,l+6.82,e-.55,.88,.21,.88),f.end=o.get(sr).length}else if(r=="wall"){let f=Math.ceil(Math.max(t,i));for(let h=0;h<f;h++)for(let u=0;u<(s<=60?2:4);u++){let d=h+.5-f/2+u%2*.18,m=n+(t>i?d:0),_=e+(i>t?d:0);lt([9865843,7958369,10853255][Math.floor(st()*3)],m,Fe(m,_)+u*.28-.025,_,t>i?.99:.64,.29,i>t?.99:.64,0,st()*.08)}}else{let f=5+st()*3;const h=[Qo,Fo,Fr].map(u=>{const d={start:o.get(u)?.length??0,end:0,cut:!1,bounds:new Pn(new F(n-4.1,l+.4,e-4.1),new F(n+4.1,l+f+3.5,e+4.1))};return a.get(u).push(d),()=>{d.end=o.get(u).length}});pi(Fr,5718832,n,l+f*.4,e,.56,f*.95,.56,.08);for(let u=0;u<42;u++){let d=u*2.4,m=Math.sqrt(st())*2.35,_=st()*2.6-m*.76,g=n+m*Math.sin(d),p=e+m*Math.cos(d);u<12&&pi(Fo,3620900,g,l+f+_,p,1.8,1.7,1.8,d,_),u<8&&pi(Fr,5522482,n+m*.4*Math.sin(d),l+f-1.9,e+m*.4*Math.cos(d),.18,2.7,.18,.65,d),pi(Qo,[8622913,7701564,9738322,7702321,8753475][u%5],g,l+f+_,p,3.2+st(),3.7+st(),1,-.6+st()*.9,d)}for(const u of h)u();pi(Fr,5718832,n,l+.2,e,.55,.6,.55)}}function HM(){for(let n=-7;n<=7;n++)lt(7953732,0,.035,n*.48,6.9,.13,.465);for(let n of[-1,1]){lt(5326136,3.46*n,.78,0,.14,.16,7);for(let e=-3;e<=3;e+=2)lt(6639932,n*3.46,.1,e,.24,1.85,.24)}Jo=714;for(let n=0;n<2400;n++){let e=st()*86-43,t=st()*80-40;if(Math.abs(e)<3||Math.abs(t)<3)continue;let i=st()*.32;pi(gc,n%2?8551485:6645550,e,Fe(e,t),t,.12+st()*.33,i,.24)}}let Ms=[];function ta(n){const e=n.map(BM),t=new Pn;for(let a=0;a<Math.max(e.length,Ms.length);a++)e[a]!==Ms[a]&&(Ms[a]&&t.union(Ms[a].bounds),e[a]&&t.union(e[a].bounds));Ms=e,FM(n);const{parts:i,groups:r}=xa();function s(a){for(const[c,l]of a.parts){i.has(c)||i.set(c,[]);const f=i.get(c);for(const h of a.groups.get(c))r.get(c).push({...h,start:h.start+f.length,end:h.end+f.length});f.push(...l)}}for(const a of e)s(a);for(const[a,c]of al)c.visible=i.has(a);const o=[];Xn.userData.cutaway=()=>{let a=!1;for(const c of o)c()&&(a=!0);return a};for(let[a,c]of i){const l=al.get(a),f=l&&l.instanceMatrix.count>=c.length?l:new ri(a,a===Qo?OM:vd,Math.ceil(c.length*1.2));f!==l&&(l&&(ea.remove(l),l.dispose()),f.castShadow=!0,f.receiveShadow=!0,al.set(a,f),ea.add(f)),f.count=c.length,c.forEach((u,d)=>{f.setMatrixAt(d,u.matrix),f.setColorAt(d,u.color)}),f.instanceMatrix.needsUpdate=!0,f.instanceColor.needsUpdate=!0,f.boundingSphere??=new gr(new F,90);const h=r.get(a);if(h?.length){const u=new Xc,d=new F,m=new dt().makeTranslation(0,-100,0);o.push(()=>{u.origin.copy(Pt),u.origin.y=Fe(Pt.x,Pt.z)+.9,u.direction.subVectors(Bt.position,u.origin).normalize();let _=!1;for(const g of h){const p=kt<26&&(g.bounds.containsPoint(u.origin)||!!u.intersectBox(g.bounds,d)&&u.origin.distanceTo(d)<kt);if(p!==g.cut){g.cut=p,_=!0;for(let x=g.start;x<g.end;x++)f.setMatrixAt(x,p?m:c[x].matrix)}}return _&&(f.instanceMatrix.needsUpdate=!0),_})}}return t.isEmpty()?void 0:t}function GM(n){let e=document.createElement("canvas");e.width=e.height=2048;let t=e.getContext("2d");t.fillStyle="#86834b",t.fillRect(0,0,2048,2048),t.translate(1024,1024),t.scale(16,16);for(let h=0;h<7e3;h++)t.fillStyle=h%2?"#32371512":"#c0ac6319",t.beginPath(),t.arc(st()*128-64,st()*128-64,st()*2.3,0,7),t.fill();for(let h of[-1,1]){t.fillStyle="#ae884e",t.fillRect(12*h,20*h,30*h,19*h);for(let u=0;u<52;u++)t.fillStyle="#71583066",t.fillRect(h*(12+u*.57),20*h,.18,19*h)}for(let h=-10;h<=10;h++){t.lineWidth=h==0?4.9:.22,t.strokeStyle=h==0?"#bc9f72":Math.abs(h)==5?"#77543799":"#b09770aa",t.beginPath();for(let u=-65;u<=65;u++)t.lineTo(h*.24+1.32*Math.sin(u*.18)+st()*.19,u);t.stroke();for(let u of[-1,1]){t.beginPath();for(let d=-50;d<50;d++)t.lineTo(d,u*(4.6+Math.sin(d*.21))+h*.168+st()*.2);t.stroke()}}for(let h of n){let u=t.createRadialGradient(h.x,h.z,0,h.x,h.z,Math.max(h.w,h.d)*.6+1.8);u.addColorStop(0,"#1f2317bb"),u.addColorStop(1,"#34362200"),t.fillStyle=u,t.fillRect(h.x-8,h.z-8,16,16)}for(let h=0;h<95;h++)t.fillStyle=h%2?"#d3dec414":"#39565e25",t.fillRect(-64,st()*5.7-2.85,128,.14);let i=t.getImageData(0,0,2048,2048),r=i.data;for(let h=0;h<r.length;h+=4){let u=Math.abs(Math.floor(h/8192)/16-64),d=Math.abs(h%8192/64-64),m=(st()-.5)*42;if(u<2.72+st()*.27&&Math.abs(d-23)>3)r[h]=68+m*.36,r[h+1]=97+m*.36,r[h+2]=95+m*.36;else for(let _=0;_<3;_++)r[h+_]+=m}t.putImageData(i,0,0);const s=new fa(e);s.colorSpace=cn,s.anisotropy=4;const o=new Dn(128,128,160,160);o.rotateX(-Math.PI/2);let a=o.attributes.position;for(let h=0;h<a.count;h++)a.setY(h,Fe(a.getX(h),a.getZ(h)));o.computeVertexNormals();let c=new Nt(o,new Jc({map:s}));const l=new Dn(128,128,48,48);l.rotateX(-Math.PI/2);const f=l.attributes.position;for(let h=0;h<f.count;h++)f.setY(h,Fe(f.getX(h),f.getZ(h)));_a.add(mc,new Nt(l,new sn({map:s,color:15392713}))),c.receiveShadow=!0,Xn.add(c),ti=xa(),HM();for(const[h,u]of ti.parts){const d=new ri(h,vd,u.length);d.name=h===gc?"grass":"bridge",d.castShadow=h!==gc,d.receiveShadow=!0,u.forEach((m,_)=>{d.setMatrixAt(_,m.matrix),d.setColorAt(_,m.color)}),ea.add(d)}ta(n)}function xd(n,e){const t=Fe(n,e),i=Math.min(3.45-Math.abs(n),3.59-Math.abs(e));return t+Math.max(0,.1-t)*Math.min(1,Math.max(0,.5+i/.48))}function VM(n,e,t,i="armor",r=xd){const s=i==="heavy",o=i==="scout",a=i==="light",c=i==="carrier",l=s?1.16:1,f=s?1.08:1,h=s?1.14:1,u=(o?1:c?1.04:a?1.06:1.19)*l,d=(o?1.4:a?1.6:c?1.9:2.16)*h,m=Math.sin(t),_=Math.cos(t),g=(L,H)=>r(n+L*_+H*m,e-L*m+H*_),p=[],x=[];let M=0,v=0,w=0;const A=d/3;for(let L=-3;L<=3;L++){const H=g(-u,L*A),V=g(u,L*A);p.push(H),x.push(V),M+=H+V,v+=V-H,w+=(H+V)*L}const T=M/14;v/=14*u,w/=56*A;const R=-Math.atan(w),y=Math.atan(v*Math.cos(R));for(const L of[-1,1]){const H=L<0?p:x;for(let V=0;V<7;V++){const X=H[V]-T-v*L*u-w*(V-3)*A;H[V]=Math.max(-.14,Math.min(.14,X/f))}}function S(L,H){const V=Math.max(0,Math.min(6,3+H*h/A)),X=Math.min(5,Math.floor(V)),$=L<0?p:x;return $[X]+($[X+1]-$[X])*(V-X)}function I(L,H){const V=(1+Math.cos(H.angle))/2;if(V<1e-6)return;const X=(S(L,H.z+.1)-S(L,H.z-.1))/.2;H.y+=V*S(L,H.z),H.angle-=Math.atan(X)*V}return{y:T,pitch:R,roll:y,offset:S,flex:I}}const zn=6,dr=10,na=(zn+1)*(dr+1);function Wh(n){const e=new on,t=[],i=[];for(let r=0;r<n;r++)for(let s=0;s<=dr;s++)for(let o=0;o<=zn;o++){const a=Math.min(o,zn-o),c=Math.min(s,dr-s),l=Math.min(1,a/1.5,c/1.7);if(t.push(.012,.009,.006,l*.59),o<zn&&s<dr){const f=r*na+s*(zn+1)+o;i.push(f,f+zn+1,f+1,f+1,f+zn+1,f+zn+2)}}return e.setAttribute("color",new Mt(t,4)),e.setAttribute("position",new Cn(new Float32Array(na*n*3),3).setUsage(pm)),e.setIndex(i),e}function WM(n){let e=8,t=0;const i=new Nt(Wh(e),new sn({transparent:!0,vertexColors:!0,depthWrite:!1,fog:!1}));return i.frustumCulled=!1,i.renderOrder=-10,i.name="vehicle-contact",n.add(i),{begin(){t=0},add(r){if(t===e){const d=i.geometry;i.geometry=Wh(e*=2),i.geometry.attributes.position.array.set(d.attributes.position.array),d.dispose()}const s=r.men[0],o=r.vehicle.kind,a=Math.sin(s.angle),c=Math.cos(s.angle),l=o==="heavy"?2.42:o==="scout"||o==="carrier"||o==="light"?1.76:2.08,f=o==="heavy"?3.8:o==="scout"||o==="light"?2.8:3.37,h=i.geometry.attributes.position;let u=t++*na;for(let d=0;d<=dr;d++)for(let m=0;m<=zn;m++){const _=l*(2*m/zn-1),g=f*(2*d/dr-1),p=s.x+_*c+g*a,x=s.z-_*a+g*c;h.setXYZ(u++,p,xd(p,x)+.034,x)}},finish(){if(i.visible=t>0,i.geometry.setDrawRange(0,t*zn*dr*6),!t)return;const r=i.geometry.getAttribute("position");r.clearUpdateRanges(),r.addUpdateRange(0,t*na*3),r.needsUpdate=!0}}}function XM(n,e,t,i,r){return(n-t*1.19*i*e)/r}const As=2.16,fi=.47,Rs=2*As,_c=Math.PI*fi,zo=2*(Rs+_c),Md=50,Xh=zo/Md;function qM(n){let e=(n%zo+zo)%zo;if(e<Rs)return{z:As-e,y:.54-fi,angle:0};if(e-=Rs,e<_c){const i=e/fi;return{z:-As-fi*Math.sin(i),y:.54-fi*Math.cos(i),angle:i}}if(e-=_c,e<Rs)return{z:e-As,y:.54+fi,angle:Math.PI};const t=(e-Rs)/fi;return{z:As+fi*Math.sin(t),y:.54+fi*Math.cos(t),angle:Math.PI+t}}const Ki=n=>{const e=Math.max(0,Math.min(1,n));return e*e*(3-2*e)};function YM(n,e,t,i,r=n.reload*dl/2.6,s=!1){const o=Math.min(1,n.walk/2.6),a=n.port?0:(1-Ki(e/(or*.38)))*(1-Ki(n.pose-1)),c=a*o*Math.sin(n.phase),l=s?0:a*.265+c*.045,f=s?1-Ki((e-.4)/(Gr-.4))+Ki((e-Gr)/(wc-Gr)):1,h=.2+(t-.148*a+.014*c-.2)*f,u=(i-.055*a-.027*n.kick)*f,d=Math.sin(l),m=Math.cos(l),_=1-Math.max(0,Math.min(1,r/dl)),g=(T,R)=>Ki((_-T)/(R-T)),p=(g(0,.15)-g(.81,1))*(1-a),x=(g(.18,.43)-g(.49,.74))*(1-a),M=(g(.04,.18)-g(.74,.9))*(1-a),v={x:-.05-.29*x,distance:.54-.235*x,up:-.09-.093*x,fresh:_>=.46||r<=0,lid:M};function w(T,R=0){return{y:h-T*d+R*m,z:u+T*m+R*d}}function A(T){const R=T>0,y=R?w(.26,-.105):w(.575+p*(v.distance-.575),-.063+p*(v.up+.063)),S={x:R?.11:.04+p*(v.x-.135-.04),...y},I=S.x-T*.2,L=S.y-t,H=S.z-i,V=Math.hypot(I,L,H),X=I/V,$=L/V,Q=H/V,W=T*(.55+.5*Ki(n.pose-1)),le=-1+.55*Ki(n.pose-1),he=X*W+$*le,Ee=W-he*X,He=le-he*$,it=-he*Q,at=Math.sqrt(Math.max(0,.343**2-V**2/4))/Math.hypot(Ee,He,it),Qe={x:T*.2+I/2+Ee*at,y:t+L/2+He*at,z:i+H/2+it*at};return{hand:S,elbow:Qe}}return{y:h,z:u,lower:l,point:w,arm:A,box:v}}function $M(n,e,t,i,r,s=0){const o=Math.min(1,Math.max(0,(t/or-.38)/.62)),a=o*o*(3-2*o),c=i+.32*Math.sin(s)-.055*Math.cos(s),l=.083+e*(.045+.155*a),f=r-(.32*Math.cos(s)+.055*Math.sin(s))*(1-a)+.055*a,h=Math.sin(n.angle),u=Math.cos(n.angle),d=Fe(n.x+l*u+f*h,n.z-l*h+f*u)-Fe(n.x,n.z)-.05,m=c+a*(d+.02-c);return{x:l,y:m,z:f,opened:a}}const ll=WM(zt),ru=[new ii,new pa(.5,9,7),new Js(.46,.52,1,9),new ma(.54,.023,5,26)],jM=[ru[0],new pa(.5,6,4),new Js(.46,.52,1,5),new ma(.54,.023,3,16)],yd=new ha,cl=new gr,KM=new Jc,Sd=new qf;let gn=!1;function ul(n,e,t){return cl.center.set(n,Fe(n,e)+1,e),cl.radius=t,yd.intersectsSphere(cl)}const ia=ru.map((n,e)=>{let t=new ri(n,e===3?new sn:Sd,2048);return t.castShadow=!1,t.frustumCulled=!1,zt.add(t),t}),At=new Dt,ys=new Dt,Ed=new dt,qh=new $e;function O(n,e,t,i,r,s,o,a,c=0,l=0){ys.position.set(t,i,r),ys.scale.set(s,o,a),ys.rotation.set(c,0,l),ys.updateMatrix();let f=ia[n];if(f.count===f.instanceMatrix.count){const h=new ri(f.geometry,f.material,f.count*2);h.frustumCulled=!1,h.instanceMatrix.array.set(f.instanceMatrix.array),h.setColorAt(0,qh),h.instanceColor.array.set(f.instanceColor.array),h.count=f.count,zt.remove(f),f.dispose(),zt.add(h),f=ia[n]=h}f.setMatrixAt(f.count,Ed.multiplyMatrices(At.matrix,ys.matrix)),f.setColorAt(f.count++,qh.setHex(e))}function Lr(n,e,t,i,r,s,o,a){const c=s-t,l=o-i,f=a-r;O(2,n,(t+s)/2,(i+o)/2,(r+a)/2,e,Math.hypot(c,l,f)+.05,e,Math.atan2(f,l),-Math.atan2(c,Math.hypot(l,f)))}function ZM(n,e){yd.setFromProjectionMatrix(Ed.multiplyMatrices(Bt.projectionMatrix,Bt.matrixWorldInverse)),gn=kt>54||rM()||kt>30&&eu<=1;const t=gn&&ft.domElement.height/(kt*.748)<16;ia.forEach((i,r)=>{i.count=0,i.geometry=(gn?jM:ru)[r],r!==3&&(i.material=gn?KM:Sd)}),ll.begin();for(const i of n)i.vehicle&&ul(i.men[0].x,i.men[0].z,5)&&(ll.add(i),JM(i,e.includes(i.id)));ll.finish();for(const i of n){const r=i.retrieval;if(!(!r||i.gunner<0||i.setup>=Gr||!ul(r.x,r.z,1.65))){At.position.set(r.x,Fe(r.x,r.z)+.25,r.z),At.rotation.set(0,r.angle,0),At.updateMatrix(),O(0,3684658,.083,0,.43,.081,.104,.87),O(0,2698797,.083,0,.45,.15,.17,.48),O(0,6579007,-.05,-.09,.54,.18,.21,.26),O(2,2631202,.083,.022,.94,.055,.48,.055,Math.PI/2);for(const s of[-1,1])Lr(2501414,.035,.083+s*.032,0,.8,.083+s*.2,-.22,.855)}}for(let i of n)for(let r of te(i)){if(i.vehicle||!ul(r.x,r.z,1.65))continue;At.rotation.set(0,0,0,"XYZ"),At.position.set(r.x,(r.port?.floor??Fe(r.x,r.z))+.05,r.z),At.rotation.x=r.hit>0?-.13:0,At.rotation.y=r.angle,At.updateMatrix();let s=i.team?5527894:8418375,o=i.team?3949380:4868657,a=3024159;const c=Math.min(1,r.pose),l=Math.max(0,r.pose-1),f=Math.sin(r.phase)*Math.min(1,r.walk/2.6),h=i.retrieval&&r===i.men[i.gunner]&&i.setup<Gr,u=!h&&i.mg&&i.strength>=2&&r===i.men[i.gunner],d=u&&!r.port&&l>.85&&i.setup>0,m=Math.sin(Math.PI*r.reload/2.6),_=.91-.37*c-.34*l+.045*Math.abs(f),g=-.14*c-.08*l,p=i.retrieval?.lifting&&r===i.men[i.gunner]?Math.max(0,1-Math.abs(i.setup-Gr)/.4):0,x=.14+l*1.14+.17*Math.abs(f)+p*(1-l)*1.14,M=_+.5*Math.cos(x),v=g+.5*Math.sin(x),w=u||h&&i.retrieval?.lifting&&i.setup>.4?YM(r,i.setup,M,v,i.beltTime,!!i.retrieval&&i.setup<wc):void 0,A=w?.lower??(.5-.29*l)*m,T=w?0:.092*r.kick,R=w?.y??M,y=w?.z??v-T;e.includes(i.id)&&O(3,7988470,0,.035,0,1,1,1,Math.PI/2);for(const L of[-1,1]){const H=L*f,V=L===1,X=(.485-(V?.035:.36)*c)*(1-l)+.124*l,$=(.065+.19*H+(V?.24:-.08)*c)*(1-l)-.62*l,Q=(.28*H+(V?.29:-.47)*c)*(1-l)-1.04*l,W=.095+.12*Math.max(0,Math.cos(r.phase)*L)*Math.min(1,r.walk/2.6),le=L*(.115+.09*l);Lr(o,.2,L*.1,_,g,le,X,$),Lr(o,.166,le,X,$,le,W,Q),O(0,a,le,W,Q+.04,.17,.165,.3,l*.38);const he=w?.arm(L),Ee=V?.28:.61,He=he?.hand.x??.077,it=he?.hand.z??v+Ee*Math.cos(A)-T,at=he?.hand.y??M-Ee*Math.sin(A)-.055,Qe=he?.elbow.x??L*.3,Z=he?.elbow.y??M-.245-A*.16+.065*l,ne=he?.elbow.z??v+(V?.04:.31);Lr(s,.174,L*.2,M,v,Qe,Z,ne),Lr(s,.142,Qe,Z,ne,He,at,it),!t&&(O(1,11765347,He,at,it,.13,.14,.15),O(0,5919029,.17*L,_+.105,g+.165,.146,.18,.09,x))}O(2,s,0,(_+M)/2,(g+v)/2,.505,.62,.37,x),t||O(2,a,0,_+.058,g,.51,.09,.39,x),O(0,o,0,M-.15*Math.cos(x)+.214*Math.sin(x),v-.15*Math.sin(x)-.214*Math.cos(x),.385,.41,.225,x);const S=M+.197-.068*l,I=v+.062+.139*l;if(O(1,11897960,-.025,S,I,.275,.37,.29),O(1,o,-.025,S+.13,I-.025,.406,.279,.413),t||O(2,o,-.025,S+.083,I,.42,.05,.445),!(h&&i.retrieval?.lifting)){if(O(0,u?3684658:5256479,.083,R-.43*Math.sin(A),y+.43*Math.cos(A),.081,.104,.87,A),w){if(!t){const V=w.point(.26,-.09);O(0,3156e3,.083,V.y,V.z,.072,.16,.065,A-.16);const{y:X,z:$}=w.point(.8,-.025);O(0,2435362,.083,X,$,.128,.095,.087,A);for(const Q of[-1,1]){const W=$M(r,Q,d?i.setup:0,X,$,A);Lr(2501414,.035,.083+Q*.032,X,$,W.x,W.y,W.z),W.opened>.5&&O(0,1514777,W.x,W.y,W.z,.076,.034,.1)}O(0,1777180,.083,w.point(.99,.09).y,w.point(.99,.09).z,.034,.097,.041,A)}O(0,2698797,.083,w.point(.45).y,w.point(.45).z,.15,.17,.48,A);const L=w.box,H=w.point(L.distance,L.up);if(O(0,L.fresh?6579007:4736817,L.x,H.y,H.z,.18,.21,.26,A),!t){const V=w.point(.66,.09),X=A+L.lid*1.12;O(0,4475202,.083,V.y+.135*Math.sin(X),V.z-.135*Math.cos(X),.155,.034,.27,X);const $=w.point(L.distance,L.up+.103);if(O(0,3685416,L.x,$.y,$.z,.19,.026,.27,A),L.fresh)for(let Q=0;Q<Math.min(4,i.belt);Q++){const W=w.point(L.distance,L.up+.13+.013*Q);O(0,11766595,L.x-.055+.038*Q,W.y,W.z,.029,.03,.13,A)}}O(2,3684918,.083,w.point(.87,.022).y,w.point(.87,.022).z,.09,.54,.09,Math.PI/2+A)}O(2,2631202,.083,R+.022-.94*Math.sin(A),y+.94*Math.cos(A),.047,.48,.047,Math.PI/2+A)}}for(let i of ia)if(i.count)for(const r of[i.instanceMatrix,i.instanceColor])r&&(r.clearUpdateRanges(),r.addUpdateRange(0,i.count*r.itemSize),r.needsUpdate=!0)}function JM(n,e){const t=n.men[0],i=n.vehicle,r=t.hp<=0,s=r?3156258:n.team?10061669:5594424,o=r?2235931:3422001,a=2105117,c=VM(t.x,t.z,t.angle,i.kind);At.scale.setScalar(1),At.position.set(t.x,c.y+(i.kind==="light"?.03:.008),t.z),At.rotation.set(c.pitch,t.angle,c.roll,"YXZ"),At.updateMatrix();function l(){At.rotateY(i.turret-t.angle),r&&(At.rotateX(.18),At.rotateZ(.16)),At.updateMatrix()}function f(m,_,g){const p=t.phase-m*t.angle;for(let x=0;x<g;x++){const M=_+x*.22+(-p%.22+.22)%.22;O(0,o,m,.1+c.offset(m,M),M,.48,.15,.13)}}if(e&&!r&&O(3,9100534,0,.09,0,5.7,5.7,1,Math.PI/2),i.kind==="carrier"){const m=n.team?.33:0;O(0,o,0,.62,0,1.73,.54,4.76),O(0,s,0,.92,-.6,2.1,.38,3.8),O(0,s,0,1.03,1.78,1.73,.64,1.48,-.1),O(0,o,0,1.02,2.53,1.55,.61,.09);for(let _=-4;_<=4;_++)O(0,s,_*.16,1.04,2.59,.07,.53,.06);O(0,s,0,1.51,.94,2,.75,.19,-.36),O(0,s,0,1.39,-2.46,2.02,.92,.16,.12),O(0,o,0,1.13,-.98,1.89,.1,2.75);for(const _ of[-1,1]){const g=_*1.04;O(0,s,g,1.42,-.75,.14,.95,3.55,0,_*m),O(0,o,_*.47,1.65,.99,.59,.13,.09,-.36),O(0,s,g,1.04,1.68,.56,.11,1.32),O(1,13547653,_*.79,1.31,2.31,.24,.21,.23),O(0,5654328,_*.68,1.24,-1.07,.42,.18,2.48),O(0,s,g*1.08,.96,-.84,.5,.1,3.07);for(const p of[.075,.78])O(0,a,g,p,-.85,.44,.14,2.78);gn||f(g,-2.18,13);for(const p of[-2,-1.41,-.82,-.23,.36,1.76]){const x=p>1?.97:.66,M=(p>1?.48:.42)+c.offset(_,p);O(2,a,g,M,p,x,.41,x,0,Math.PI/2),O(2,s,g+_*.22,M,p,x*.71,.05,x*.71,0,Math.PI/2),O(2,o,g+_*.26,M,p,.19,.07,.19,0,Math.PI/2),gn||O(0,o,g+_*.25,M+.16*Math.cos((t.phase-g*t.angle)*2/x),p+.16*Math.sin((t.phase-g*t.angle)*2/x),.04,.07,.07)}}if(!gn){for(const _ of[-1,1]){O(0,o,1.14*_,1.55,.65,.045,.36,.15),O(0,s,1.06*_,1.89,-.75,.11,.08,3.55),O(0,o,_*.93,.93,-2.47,.15,.22,.12),O(0,8535085,_*.93,.99,-2.54,.12,.08,.05);for(let g=0;g<3;g++){const p=-1.98+g*.47;O(0,6709833,_*1.14,1.34,p,.21,.53,.42),O(0,o,_*1.26,1.33,p,.025,.54,.055),O(0,o,_*1.26,1.33,p,.025,.048,.42)}for(let g=0;g<8;g++)O(1,9932145,1.14*_,1.73,.79-g*.42,.044,.044,.044);O(0,o,_*.86,1.04,2.52,.11,.07,.29),O(2,o,_*.55,1.43,1.81,.06,1.31,.06,Math.PI/2)}O(2,o,-.94,2.69,-2.01,.028,1.93,.028),O(0,5983287,0,1.44,-2.61,1.55,.37,.31);for(const _ of[-1,1])O(0,o,_*.51,1.44,-2.62,.08,.4,.34)}if(i.passenger!=null&&!r)for(let _=0;_<(i.riders??0);_++){const g=_%2?.63:-.63,p=-.31-.7*Math.floor(_/2);if(O(0,n.team?5527894:8418375,g,1.59,p,.43,.57,.45),O(1,11766377,g,1.9,p,.28,.31,.28),!gn){const x=Math.sign(g),M=n.team?5527894:8418375;for(const v of[-1,1])O(2,M,g-x*.14,1.61,p+v*.22,.15,.43,.15,0,-x*.49),O(2,4537904,g-x*.28,1.46,p+v*.11,.17,.42,.17,0,Math.PI/2);O(0,5849902,g-x*.22,1.82,p+.16,.065,.83,.09,-.22),O(2,o,g-x*.22,2.31,p+.05,.041,.32,.041,-.22),O(2,n.team?4014654:5461559,g,1.96,p,.43,.04,.43)}O(1,n.team?4014654:5461559,g,2.01,p,.42,.27,.42)}O(0,o,0,1.92,0,.09,.83,.09),l(),O(0,o,0,2.28,.08,.21,.19,.68),O(2,o,0,2.28,.93,.075,1.06,.075,Math.PI/2),n.team&&O(0,s,0,2.18,.35,.87,.49,.08,-.24);return}if(i.kind==="scout"||i.kind==="light"){const m=i.kind==="scout",_=m?1.39:1.55;O(0,o,0,.68,0,1.52,.62,3.8),O(0,s,0,_-.34,-.16,m?1.88:2.08,.67,3.58),O(0,s,0,_-.5,1.78,m?1.88:2.08,.86,.27,-.7),O(0,s,0,_-.37,-1.92,1.77,.62,.22,.38);for(const p of[-1,1]){const x=p*(m?1:1.06);if(O(0,s,x,1.01,0,.49,.11,4.14),!m){for(const v of[.04,.87])O(0,a,x,v,0,.46,.14,3.73);gn||f(x,-1.85,17)}const M=m?n.team?[-1.28,1.28]:[-1.51,-.47,1.38]:n.team?[-1.59,-.76,0,.76,1.59]:[-1.6,-.94,-.32,.32,.94,1.6];for(const v of M){const w=m?.94:n.team?.82:.68,A=(m?.47:w*.5+.075)+c.offset(p,v);if(O(2,a,x,A,v,w,.41,w,0,Math.PI/2),O(2,s,x+p*.217,A,v,w*.68,.055,w*.68,0,Math.PI/2),O(2,o,x+p*.257,A,v,.22,.08,.22,0,Math.PI/2),!gn)for(let T=0;T<4;T++){const R=2*(t.phase-x*t.angle)/w+T*Math.PI/2;O(0,o,x+p*.25,A+.21*Math.cos(R),v+.21*Math.sin(R),.04,.054,.054)}}O(1,14863509,p*.74,_-.14,1.64,.18,.18,.15),O(0,o,p*.47,_+.02,1.11,.44,.07,.29),O(0,s,p*.93,_-.16,-.74,.23,.47,.86)}for(let p=0;p<6;p++)O(0,o,0,_+.015,-1.05-p*.13,1.15,.048,.077);l(),O(2,o,0,_+.06,0,1.58,.14,1.58),O(m||!n.team?2:0,s,0,_+.43,0,1.47,.66,1.53),m?(O(2,a,0,_+.77,0,1.15,.045,1.18),O(1,s,.29,_+.84,-.15,.38,.32,.38),O(0,o,0,_+.94,.37,.11,.14,.95)):(O(2,o,.26,_+.79,-.26,.62,.11,.62),O(2,s,.26,_+.89,-.26,.58,.11,.58),O(0,s,0,_+.43,-.69,1.18,.54,.42)),O(2,o,-.56,_+1.24,-.39,.027,1.65,.027),O(0,o,0,_+.43,.75,.66,.42,.26);const g=n.team?1.29:1.67;O(2,s,0,_+.43,.78+g/2-i.recoil,.13,g,.13,Math.PI/2),O(2,o,0,_+.43,.78+g-i.recoil,.15,.22,.15,Math.PI/2);return}const h=i.kind==="heavy",u=i.kind==="destroyer";h&&(At.scale.set(1.16,1.08,1.14),At.updateMatrix()),O(0,o,0,.78,0,2,.85,4.8),O(0,s,0,1.23,-.12,2.56,.68,4.47),O(0,s,0,1.13,2.14,2.48,.94,.35,-.62);for(let m of[-1,1]){let _=m*1.19;const g=XM(t.phase,t.angle,m,At.scale.x,At.scale.z),p=!gn&&kt<31;if(O(0,a,_,.94,0,.54,.15,4.5),!p)O(0,a,_,.08,0,.54,.15,4.5);else for(let M=0;M<6;M++){const v=-2.16+.72*M,w=c.offset(m,v),A=c.offset(m,v+.72);O(0,a,_,.08+(w+A)/2,v+.36,.54,.12,Math.hypot(.72,A-w)+.008,-Math.atan2(A-w,.72))}let x=n.team?8:6;for(let M=0;M<x;M++){const v=-1.69+3.38*M/(x-1),w=h?.79:n.team?.48:.64;h&&(_=m*(M%2?1.25:1.13));const A=g*2/w,T=w*.5+.112+c.offset(m,v);if(O(2,a,_,T,v,w,.5,w,0,Math.PI/2),p)for(const R of[-1,1])O(0,o,_+m*.292,T+R*w*.26*Math.cos(A),v+R*w*.26*Math.sin(A),.04,.066,.066,A);O(2,s,_+m*.26,T,v,w*.76,.05,w*.76,0,Math.PI/2),O(2,o,_+m*.29,T,v,.19,.06,.19,0,Math.PI/2)}_=m*1.19;for(let M of[-1,1]){const v=.54+.5*c.offset(m,M*2.16);O(2,a,_,v,2.16*M,.97,.53,.97,0,Math.PI/2),O(2,s,_+.26*m,v,2.16*M,.74,.07,.74,0,Math.PI/2)}if(_=m*1.19,p)for(let M=0;M<Md;M++){const v=qM(M*Xh+g);c.flex(m,v);const w=i.tracks&&m===1&&M%10===0;O(0,w?6766375:M%3===0?4933952:o,_,v.y,v.z,.606,.108,Xh*.86,v.angle)}if(O(0,s,_,1.08,0,.66,.12,5.04),O(1,13942937,m*.93,1.43,2.18,.21,.21,.16),O(0,o,m*.97,1.64,-1.85,.42,.3,.59),h){O(2,o,.64*m,1.26,-2.46,.36,.95,.36),O(2,s,.64*m,1.76,-2.46,.41,.07,.41),O(0,s,m*1.49,1.06,0,.18,.32,4.52);for(let M=0;M<6;M++)O(0,o,m*1.59,1.06,-1.86+.74*M,.04,.25,.042)}else if(n.team)for(let M=0;M<4;M++)O(0,s,m*1.54,1,-1.58+M*1.03,.08,.95,1)}for(let m=0;m<8;m++)O(0,o,0,1.58,-1.19-m*.14,1.44,.045,.076);if(!gn&&kt<31){const m=r?o:n.team?11903094:7502162;for(const _ of[-1,1]){O(2,o,_*.59,1.58,1.54,.64,.06,.65),O(2,s,_*.59,1.64,1.54,.59,.08,.61),O(0,m,_*.59,1.72,1.66,.25,.12,.15),O(0,a,_*.59,1.73,1.742,.18,.052,.025),O(0,o,_*.93,1.55,2.18,.34,.043,.24),O(0,o,_*1.36,1.16,-.54,.25,.08,1.5);for(const g of[-1.12,-.07])O(0,m,_*1.36,1.23,g,.29,.066,.087);if(h){O(2,o,_*.45,1.63,-1.7,.78,.1,.78),O(2,s,_*.45,1.69,-1.7,.32,.08,.32);for(let g=0;g<5;g++)O(0,m,_*.45,1.69,-1.94+g*.12,.58,.04,.039)}}if(!n.team){O(2,6774852,.03,1.76,-2.09,.39,1.51,.39,0,Math.PI/2);for(const _ of[-1,1])O(2,4209198,.45*_,1.76,-2.09,.43,.075,.43,0,Math.PI/2)}}if((i.engine||t.hp<70)&&O(1,1644826,-.62,1.63,-1.52,.84,.15,.8),l(),O(2,o,0,1.66,0,1.92,.23,1.92),u){O(2,a,0,1.79,0,1.84,.08,1.88),O(0,s,0,2.1,.88,1.9,.84,.22,-.26),O(0,o,0,2,1.08,.88,.71,.45,-.14);for(const m of[-1,1])O(0,s,m*.94,2.08,-.07,.16,.83,1.93,0,m*.27),O(0,s,m*.54,2.15,-1.08,.92,.69,.48),O(0,o,m*.55,2.5,-1.09,.8,.05,.39),r||(O(1,4474930,m*.48,2.11,-.18,.53,.6,.45),O(1,11305823,m*.48,2.43,-.15,.29,.33,.3),O(1,4343857,m*.48,2.57,-.15,.41,.28,.43));O(0,o,0,2.16,.35-i.recoil,.38,.41,1.26),O(2,o,-.65,2.77,-1,.06,.61,.06),O(0,o,-.65,3.05,-.7,.12,.14,1.28),O(0,s,-.78,3.04,-.99,.24,.23,.32)}else if(h){O(2,s,0,2.07,0,2.12,.95,2.19),O(0,s,0,2.05,-1.1,1.88,.72,.57),O(0,o,0,2.44,-1.1,1.9,.045,.55),O(2,o,.48,2.6,-.42,.77,.24,.77),O(2,s,.48,2.76,-.42,.81,.11,.81),O(2,s,-.42,2.58,.04,.59,.08,.59),O(0,s,0,2.04,.93,1.66,.81,.45);for(let m of[-1,1])for(let _=-1;_<=1;_++)O(0,o,m*1.04,2.13,_*.24,.14,.55,.18);O(2,o,0,2,1.21,.49,.45,.49,Math.PI/2),O(2,o,0,2,4.5-i.recoil,.31,.43,.31,Math.PI/2)}else O(n.team?0:2,s,0,2,-.02,1.92,.85,2.19),O(0,s,0,2.02,-1.04,1.5,.69,.55),O(2,o,.48,2.44,-.31,.76,.2,.76),O(2,s,.48,2.58,-.31,.8,.12,.8),O(2,o,-.45,2.44,-.15,.57,.08,.57),O(2,o,-.79,3.01,-.73,.026,1.8,.026),O(0,o,0,2.01,1.02,.97,.6,.32);if(!gn&&kt<31){if(u)for(const m of[-1,1]){O(0,o,m*.79,2.29,-.47,.15,.19,.66);for(let _=0;_<4;_++)O(2,11571797,m*.79,2.4,-.68+_*.137,.085,.12,.085)}else{const m=h?2.82:2.64,_=h?-.42:-.31;O(0,o,.48,m,_,.24,.078,.073);for(let g=0;g<8;g++){const p=g*Math.PI/4;O(2,s,.48+.338*Math.cos(p),m-.146,_+.338*Math.sin(p),.092,.147,.092)}}O(2,i.gun?a:o,0,2,1.39-i.recoil,.29,.55,.29,Math.PI/2)}let d=h?3.72:u?3.68:n.team?3.24:2.76;O(2,s,0,2,1+d/2-i.recoil,.18,d,.18,Math.PI/2),O(2,o,0,2,1+d-i.recoil,.23,.24,.23,Math.PI/2),O(2,1447446,0,2,1.13+d-i.recoil,.14,.03,.14,Math.PI/2),At.scale.setScalar(1)}function QM(n,e,t,i){let r=new Map,s=!1,o=!1,a;const c=ft.domElement;c.onpointerdown=l=>{window.clearTimeout(a),c.setPointerCapture(l.pointerId),r.set(l.pointerId,l),s=r.size>1,s&&t(),o=!s&&e(l.clientX,l.clientY),!o&&!s&&(a=window.setTimeout(()=>{!s&&r.has(l.pointerId)&&(o=i(l.clientX,l.clientY))},380))},c.onpointermove=l=>{let f=r.get(l.pointerId);if(!f)return;if(o){e(l.clientX,l.clientY),r.set(l.pointerId,l);return}const h=[...r.values()].find(u=>u!==f);if(h){let u=h.clientX,d=h.clientY,m=g=>Math.atan2(g.clientY-d,g.clientX-u),_=g=>Math.max(10,Math.hypot(g.clientY-d,g.clientX-u));Rn(m(l)-m(f),_(f)/_(l))}else{if(!s&&Math.hypot(l.clientX-f.clientX,l.clientY-f.clientY)<7)return;s=!0,Pt.add(vn(f.clientX,f.clientY).sub(vn(l.clientX,l.clientY))),Rn()}r.set(l.pointerId,l)},c.onpointerup=l=>{window.clearTimeout(a),!s&&r.has(l.pointerId)&&(!o||e(l.clientX,l.clientY))&&n(l.clientX,l.clientY),o=!1,t(),r.delete(l.pointerId)},c.onpointercancel=l=>{window.clearTimeout(a),o=!1,t(),r.delete(l.pointerId),s=!0},c.onwheel=l=>Rn(0,Math.exp(l.deltaY*.001)),c.oncontextmenu=l=>l.preventDefault(),onresize=()=>nd(),onkeydown=l=>{(l.key=="q"||l.key=="e")&&Rn(l.key=="q"?-.15:.15)}}const js=new Tp;let nt=-1,Ot=!1,ra=!0,Ma=!1,tt=Zh(),sa=0;GM(tt);let U=new Pc(tt,0,1,Math.random,!0),xe=[0],Oi=xl(),Ns=vl(),je=!0,yn=!1,kr=!1,es=4,zr=!1;document.body.insertAdjacentHTML("beforeend",'<div id="hud"><div id="slotsPreview"></div><div id="tags"></div><div id="score"></div><div id="fps"></div><button id="pause">II</button><div id="hint"></div><div id="squadsBar"></div><div id="cards"></div><button id="lessonTarget" hidden></button><div id="actions"><div id="maneuvers"><button id="turn" hidden></button><button id="bounds" hidden></button><button id="house" hidden></button><button id="stance" hidden></button><button id="bomb" hidden>По цели</button></div><button id="repair" hidden>Ремонт</button><button id="reverse" hidden>Назад</button><button id="group">Группа</button><button id="stop">Стоп</button><button id="back">Отход</button></div><section id="menu"></section></div>');const de=n=>document.getElementById(n),vc=de("menu");CM();_d(Td);const Cs=n=>n.vehicle?jt(n.team,n.vehicle.kind).name:n.mg?C("ПЛ","MG")+(n.id-4):n.id<4?[C("А","A"),C("Б","B")][n.id%2]:C("П","R")+(n.id-4);let oa=15;function su(){zr&&U.winner<0&&od(U,xe,"auto",Oi,Ns).catch(()=>{qt=C("Автосохранение недоступно","Autosave unavailable"),Rt=U.time+3})}function as(){Qt=void 0,aa=void 0,ht=!1,nt=-1,Ot=!1,ra=!0;for(const[i,r]of[["bomb",C("По цели","Fire here")],["repair",C("Ремонт","Repair")],["reverse",C("Назад","Reverse")],["group",C("Группа","Group")],["stop",C("Стоп","Stop")],["back",C("Отход","Retreat")]])de(i).textContent=r;je=!0,vc.hidden=!1,vc.innerHTML=`<small>${C("РУБЕЖ 1944 · НОРМАНДИЯ","RUBEZH 1944 · NORMANDY")}</small><h1>${U.winner<0?C("Переправа","Crossing"):U.winner===2?C("Ничья","Draw"):U.winner==U.player?C("Победа","Victory"):C("Поражение","Defeat")}</h1><p id="brief">${U.winner<0?C("Займите круг у моста. Удерживайте его 90 секунд или уничтожьте врага. Нажмите на стену, чтобы укрыться.","Hold the bridge for 90 seconds or eliminate the enemy. Tap a wall to take cover."):Math.floor(U.time)+C(" с боя · Выжило "," s · Survivors ")+U.squads.filter(i=>i.team===U.player&&!i.vehicle).flatMap(i=>i.men).filter(i=>i.hp>0).length+(U.supply?C(" бойцов · Захватов "," · Captures ")+U.supply.teams[U.player].captured:C(" из 10"," of 10"))}</p>${Ep(U)}
<div><select id="mode"><option>${C("Пехота и танки","Combined arms")}</option><option>${C("Только пехота","Infantry")}</option><option>${C("Снабжение","Supply lines")}</option><option>${C("Уничтожение","Annihilation")}</option><option>${C("Обучение","Training")}</option><option>${C("Прорыв","Breakthrough")}</option><option>${C("Учебный танк","Tank training")}</option></select><select id="side"><option>${C("США","USA")}</option><option>${C("Германия","Germany")}</option></select><select id="level"><option>${C("Новичок","Rookie")}</option><option>${C("Тактик","Tactician")}</option><option>${C("Ветеран","Veteran")}</option></select></div>
<div><button id="language"></button><button id="mute">${kr?C("Без звука","Muted"):C("Звук вкл.","Sound on")}</button><select id="quality"><option>${C("Низкое","Low")}</option><option>${C("Среднее","Medium")}</option><option>${C("Высокое","High")}</option><option>${C("Ультра","Ultra")}</option><option>${C("Авто","Auto")}</option></select><button id="help" aria-label="${C("Управление","Controls")}" title="${C("Управление","Controls")}">?</button></div>
<div>${zr&&U.winner<0?'<button id="resume">'+C("Продолжить","Resume")+"</button>":""}<button class="gold" id="new">${zr?C("Новый бой","New match"):C("Начать бой","Start battle")}</button></div>
<div id="saves">${zr&&U.winner<0?'<button id="save">'+C("Сохранить","Save")+"</button>":""}<button hidden id="manual"></button><button hidden id="auto"></button></div>`,de("help").onclick=xp,de("language").textContent=Yr?"Русский":"English",de("language").onclick=()=>{const i=["mode","side","level"],r=i.map(s=>de(s).selectedIndex);cf(!Yr);for(const s of["openHQ","sites","hq"])de(s).remove();_d(Td),as(),i.forEach((s,o)=>de(s).selectedIndex=r[o]),de("mode").dispatchEvent(new Event("change"))},ad(U,xe,Oi,Ns,(i,r)=>{U=i,tt=U.blocks,sa=U.revision,ta(tt),$s(),dc(),de("cards").replaceChildren(),Xt=void 0,Kn.set(r.fog),ts=-1,zs=0,xe=r.selected,Oi=xl(r.groups),Ns=vl(r.reports),zr=!0,yn=Ft=ht=!1,Rt=0,de("group").className="",Pt.set(r.x,0,r.z),Rn(r.yaw-ei,r.zoom/kt),oa=U.time+15,hl()});for(let[i,r]of[["side",U.player],["mode",U.armorCourse?6:U.breakthrough?5:U.tutorial>=0?4:U.annihilation?3:U.supply?2:U.mechanized?0:1],["level",U.level],["quality",es]])de(i).selectedIndex=r;const n=de("mode"),e=de("brief").textContent;function t(){U.winner<0&&(de("brief").textContent=n.selectedIndex===6?C("Освойте разворот лобовой брони, задний ход и прицельный выстрел. До конца урока враг удерживает свой берег.","Practice facing frontal armour, reversing and aimed fire. The enemy holds its bank until the lesson ends."):n.selectedIndex===5?C("Снабжение с M10 против Tiger I. США — бейте в борт с дистанции. Германия — держите лоб к противнику. Удерживайте переправы и склад.","Supply lines with M10 vs Tiger I. USA — flank at range. Germany — face the enemy. Hold crossings and your depot."):n.selectedIndex===4?C("Освойте стрельбу с колена и перебежки к стене. Когда будете готовы, отправьте отряд к мосту.","Practice kneeling and bounding to cover. When ready, send your squad to the bridge."):n.selectedIndex===3?C("Уничтожьте все вражеские подразделения. Счётчик врага показывает видимые отряды. Знак «?» отмечает последнюю позицию на 9 секунд.","Eliminate every enemy unit. The enemy count shows visible units. A ? marks the last sighting for 9 seconds."):n.selectedIndex===2?C("Захватите переправы и удерживайте свой склад. Перевес по связанным флагам снимает очки противника. Заказывайте войска в штабе.","Hold your depot and capture crossings. More connected flags drain enemy points. Order units at HQ."):e)}n.onchange=t,t(),de("mute").onclick=()=>{kr=!kr,de("mute").textContent=kr?C("Без звука","Muted"):C("Звук вкл.","Sound on")},de("quality").onchange=()=>{es=de("quality").selectedIndex,to()},de("new").onclick=()=>{dc(),tt=Zh(),Rt=0,ta(tt),$s(),sa=0,U=new Pc(tt,de("side").selectedIndex,de("level").selectedIndex,Math.random,![1,4].includes(n.selectedIndex),n.selectedIndex===2,n.selectedIndex===5),U.annihilation=n.selectedIndex===3,U.tutorial=n.selectedIndex===4?0:-1,U.tutorial>=0&&(U.level=0),n.selectedIndex===6&&_p(U),oa=15,de("cards").replaceChildren(),Xt=void 0,Kn.fill(0),ts=-1,zs=0,xe=[U.player*2],Oi=xl(),Ns=vl(),zr=!0,yn=!1,Rt=0,Ft=ht=!1,de("group").className="",Pt.set(0,0,U.player?-11:11),Rn(.27+Math.PI*U.player-ei,46/kt),hl()},de("resume")&&(de("resume").onclick=hl)}let pr=innerWidth,mi=innerHeight;function to(){pr=innerWidth,mi=innerHeight;const n=es===4?js.level:es;nd(bp(n,innerWidth,innerHeight,devicePixelRatio),n),ra=!0,js.reset()}function hl(){Ma||(js.reset(),Oo=0,Bo=performance.now(),Fs=performance.now(),kr||vM(),vc.hidden=!0,je=!1)}function bd(n){nt=-1,Ot=!1,U.armorCourse?.step===0&&n.id===U.armorCourse.unit&&(U.armorCourse.step=1),U.tutorial===0&&!U.armorCourse&&(U.tutorial=1,U.trainee=n.id),Ft=ht=!1,yn?xe.includes(n.id)&&xe.length>1?xe=xe.filter(e=>e!=n.id):xe.includes(n.id)||xe.push(n.id):xe=[n.id]}const e1=new F;function Mn(n,e=0){let t=e1.set(n.x,Fe(n.x,n.z)+e,n.z).project(Bt);return J((t.x+1)*pr/2,(1-t.y)*mi/2)}let Zn=[],Xt,ts=-1,fl=0,Yh;function t1(){const n=U.side(U.player);U.time>=ts&&(tM(n,tt),$o.needsUpdate=!0,ts=U.time+.3);const e=U.contacts(U.player),t=yp(Ns,e,n,tt,U.time);Zn=[...n,...e],xe=[...new Set(xe.map(u=>U.squads[u].carrier??u))].filter(u=>te(U.squads[u]).length),!xe.length&&n.length&&(xe=[n[0].id],Ft=ht=!1);for(const[u,d]of i1.entries()){const m=wf(U,Oi[u]);if(d.hidden=!yn&&!m.length,d.hidden)continue;const _=(yn?m.length?"↻ ":"+ ":"")+(u+1);d.textContent!==_&&(d.textContent=_),d.title=(yn?C("Назначить группу ","Assign group "):C("Выбрать группу ","Recall group "))+(u+1),d.classList.toggle("active",m.length===xe.length&&m.every(g=>xe.includes(g)))}(U.time>=fl||Yh!==tt||U.time<fl-.1)&&(PM(tt,Zn,U.player,U.supply,U.annihilation,U.shells,t),fl=U.time+.1,Yh=tt),fM(pr,mi);for(const u of Zn)if(u.vehicle){const d=pe(u);dM(Mn(d,1.2),Math.min(160,mi*3.1/kt))}On(de("tags"),Zn.map(u=>{const d=pM(u.id,Mn(pe(u),u.inside?6.5:u.vehicle?3.3:2.25),!!u.vehicle);return d?`<div class="tag ${u.team!=U.player?"enemy":xe.includes(u.id)?"sel":""}" style="left:${d.x}px;top:${d.z+13}px">${Cs(u)}　${u.vehicle?Math.ceil(u.men[0].hp)+"%":te(u).length}</div>`:""}).join("")+t.map(u=>{const d=Mn(u,1.5);if(d.x<16||d.x>pr-16||d.z<64||d.z>mi-58)return"";const m=Math.min(1,(Tf-U.time+u.time)/3);return`<div class="memory ${u.vehicle?"armoured":""}" aria-label="${C("Последняя позиция","Last sighting")}" style="left:${Math.round(d.x)}px;top:${Math.round(d.z)}px;opacity:${m.toFixed(1)}"><b>?</b></div>`}).join("")+(Xt?'<div class="tag" style="left:'+Mn(Xt).x+"px;top:"+Mn(Xt).z+'px">⌖</div>':""));let i=[C("США","USA"),C("ГЕР","GER")];U.annihilation?On(de("score"),"<span>"+i[U.player]+"　"+n.length+"</span><small>"+C("ОТРЯДЫ","UNITS")+"</small><span>"+i[1-U.player]+"　"+C("видно ","seen ")+e.length+"</span>"):U.supply||On(de("score"),`<span>${i[U.player]}　${Math.ceil(U.score[U.player])}</span><small>${C("МОСТ","BRIDGE")}　${U.zone==0?"◇":i[U.zone>0?0:1]+" "+Math.round(Math.abs(U.zone)*100)+"%"}</small><span>${Math.ceil(U.score[1-U.player])}　${i[1-U.player]}</span>`);const r=Zn.filter(u=>u.team!==U.player).flatMap(te);for(let u of n){let d="s"+u.id;if(!de(d)){let M=document.createElement("button");M.id=d,de("cards").append(M),M.onclick=()=>{if(!je){if(xe.includes(u.id)&&!yn){let v=pe(u);Pt.set(v.x,0,v.z),Rn()}bd(u)}}}let m=de(d),_=u.vehicle?[]:te(u).map(M=>Sf(M,u.team,r,tt)),g=_.filter(Boolean).length,p=_.filter(M=>M>=.5).length;m.classList.toggle("active",xe.includes(u.id));const x=String(xe.includes(u.id));if(m.getAttribute("aria-pressed")!==x&&m.setAttribute("aria-pressed",x),u.vehicle){const M=u.vehicle;On(m,Cs(u)+(M.passenger!=null?" + "+Cs(U.squads[M.passenger]):"")+" · "+(M.repair?C("Ремонт","Repair"):M.traffic?C("Уступает","Yielding"):M.tracks?C("Ходовая","Tracks"):M.engine?C("Мотор","Engine"):M.gun?C("Башня","Turret"):Math.ceil(u.men[0].hp)+"%")+'<i style="background:linear-gradient(90deg,#91caa2 '+u.men[0].hp+'%,#454b47 0)"></i>');continue}On(m,Cs(u)+"　"+te(u).length+"/"+u.men.length+"　"+(u.house!=null?u.inside?C("В доме","Inside"):C("К дому","Entering"):u.boarding!=null?C("Посадка","Boarding"):u.stress>.5?C("Подавлен","Pinned"):u.mg?te(u).length<2?C("Один","Solo"):u.retrieval&&u.setup<wc?C("Подбор","Pickup"):u.beltTime>0?C("Лента ","Belt ")+Math.ceil(u.beltTime):Tc(u)?C("Готов","Ready"):u.setup>0?C("Установка","Setup"):C("Перенос","Packed"):u.bounding?C("Рывок","Bound"):u.morale<.38?C("Дух низок","Shaken"):g?p?C("Тяж. ","Hard ")+p+(g>p?" + "+(g-p):""):C("Лёгк. ","Light ")+g:te(u).some(M=>M.fatigue>.6)?C("Усталость","Tired"):C("Стрелки","Rifles"))+'<i style="background:linear-gradient(90deg,#91caa2 '+te(u).reduce((M,v)=>M+v.hp,0)/u.men.length+'%,#454b47 0)"></i><small class="spirit">'+C("Дух ","Morale ")+Math.round(u.morale*100)+"%　"+C("Опыт ","XP ")+u.xp+(Ho(u)?" · "+["","I","II"][Ho(u)]:"")+"</small>")}for(let u of[...de("cards").children])n.some(d=>"s"+d.id==u.id)||u.remove();Mp(de("cards"),xe);const s=xe.length===1?U.squads[xe[0]]:void 0,o=de("turn");o.classList.toggle("hull",!!s?.vehicle),o.hidden=!s?.vehicle&&(!s?.mg||te(s).length<2||s.boarding!=null||s.house!=null&&!s.inside),(o.hidden||s?.id!==nt)&&(nt=-1),o.hidden||(o.textContent=nt>=0?C("Отмена","Cancel"):s?.vehicle?C("Корпус","Hull"):C("Сектор","Arc")),o.classList.toggle("active",nt>=0||s?.vehicle?.facing!=null),oM(o.hidden?void 0:s,tt,U.revision,pr,mi);const a=de("stance"),c=de("house");c.hidden=!s||!!s.vehicle||s.boarding!=null||!s.inside&&s.house==null&&!uf(U,s),!c.hidden&&s&&(c.textContent=s.inside?C("Выйти","Leave"):s.house!=null?C("Отмена","Cancel"):C("Занять дом","Garrison")),a.hidden=s?.house!=null||!s||!!s.vehicle||s.boarding!=null,!a.hidden&&s&&(a.textContent=[C("Поза · авто","Pose · auto"),C("С колена","Kneel"),C("Лёжа ","Prone ")+te(s).filter(u=>u.pose>1.8).length+"/"+te(s).length][s.stance],a.classList.toggle("active",s.stance>0));const l=de("bounds");l.hidden=a.hidden||!s||te(s).length<2,!l.hidden&&s&&(l.textContent=s.bounding?C("Вместе","Together"):s.byRush?C("Отменить","Cancel"):C("Перебежки","Bound"),l.classList.toggle("active",s.byRush||s.bounding));const f=s?.vehicle?.kind==="carrier"||s&&!s.vehicle&&n.some(u=>u.vehicle?.kind==="carrier"&&u.vehicle.passenger==null);de("bomb").hidden=s?.house!=null||!s?.vehicle&&!f;const h=f?s?.vehicle?.passenger!=null?C("Высадить","Unload"):s?.boarding!=null?C("Отмена","Cancel"):C("Посадка","Board"):C("По цели","Fire here");de("bomb").textContent!==h&&(de("bomb").textContent=h),de("bomb").classList.toggle("ride",!!f&&!s?.vehicle),de("bomb").classList.toggle("active",ht||!!s?.vehicle?.aim),de("repair").hidden=de("reverse").hidden=!s?.vehicle,de("repair").classList.toggle("active",!!s?.vehicle?.repair),de("reverse").classList.toggle("active",Ft&&!!s?.vehicle),de("hint").hidden=!!U.supply||je||U.time>5||mi<450||!!s?.vehicle,de("hint").textContent=C("Касание — приказ · Удерживайте для проверки укрытия","Tap to order · Hold to preview infantry cover")}let aa,Qt;function ou(n){return xe.length===n.length&&n.every((e,t)=>U.squads[xe[t]]===e)}function n1(){const n=de("slotsPreview");if(!Qt||je||!ou(Qt.squads)||Ot||nt>=0){Qt=void 0,On(n,"");return}const e=Zn.filter(s=>s.team!==U.player).flatMap(te);n.classList.toggle("multiple",Qt.squads.length>1);const t=Ef(Qt.squads,Qt.p,tt,e,U.squads);if(On(n,t?.map(({dest:s,quality:o,squad:a})=>{const c=Mn(s,.15);return`<i data-unit="${a}" class="${o>=.5?"hard":o?"light":"open"}" style="left:${Math.round(c.x)}px;top:${Math.round(c.z)}px"></i>`}).join("")??""),!t)return C("Здесь нельзя построиться","Cannot form up here");const i=t.filter(s=>s.quality>=.5).length,r=t.filter(s=>s.quality>0&&s.quality<.5).length;return(e.length?C("От врага","Vs enemy"):C("С фронта","From front"))+C(" · Тяж. "," · Hard ")+i+C(" · Лёгк. "," · Light ")+r+C(" · Открыто "," · Open ")+(t.length-i-r)}let Ft=!1,ht=!1,qt="",Rt=0;de("turn").onclick=()=>{je||(Ot=ht=Ft=!1,nt=nt<0?xe[0]:-1,Rt=0)};function Td(){nt=-1,Ot=!0,ht=Ft=!1}de("bomb").onclick=()=>{nt=-1,Ot=!1;const n=U.squads[xe[0]];if(!(!n||je)){if(!n.vehicle||n.vehicle.kind==="carrier"){ht=Ft=!1;const e=U.side(U.player).sort((i,r)=>B(pe(i),pe(n))-B(pe(r),pe(n))),t=n.vehicle?n:e.find(i=>i.vehicle?.kind==="carrier"&&i.vehicle.passenger==null);if(!t)return;if(n.boarding!=null){n.boarding=void 0;for(const i of te(n))i.route=[];qt=C("Посадка отменена","Boarding cancelled")}else if(t.vehicle.passenger!=null){const i=t.vehicle.passenger;qt=Rc(U,t),qt||(xe=[i],qt=C("Отряд высажен","Squad deployed"))}else{const i=n.vehicle?e.find(r=>!r.vehicle&&r.boarding==null&&r.house==null):n;qt=i?ff(U,t,i)||C("К машине · ","Boarding · ")+Cs(i):C("Нет свободного отряда","No available squad")}Rt=U.time+2.5;return}ht=!ht,Ft=!1}};de("repair").onclick=()=>{nt=-1,Ot=!1;const n=U.squads[xe[0]];if(!(je||!n?.vehicle)){if(ht=!1,U.supply&&!n.vehicle.repair){const e=ln(U,U.player,"repair",n);e&&(qt=e,Rt=U.time+2);return}ki(n),n.vehicle.facing=void 0,n.vehicle.aim=void 0,n.vehicle.repair=!n.vehicle.repair,n.men[0].route=[],Ft=ht=!1}};de("reverse").onclick=()=>{nt=-1,Ot=!1,ht=!1,Ft=!Ft};function wd(n,e){return Zn.find(t=>{let i=tu.get(t.id);return i&&Math.abs(i.x-n)<(t.vehicle?43:25)&&Math.abs(i.z-e)<17})??Zn.find(t=>[Mn(pe(t),t.vehicle?3.6:2.6),...te(t).map(i=>Mn(i,1))].some(i=>B(J(n,e),i)<22))}function Ad(n,e){if(Qt){const{squads:o,p:a}=Qt;!je&&ou(o)&&Ef(o,a,tt,[],U.squads)&&(bu(o,a,tt,U.squads),Xt=a,Rt=0);return}if(je)return;if(nt>=0){const o=U.squads[nt];if(nt=-1,o.vehicle){up(o,vn(n,e))?(Ea(U,o.id,"hull",vn(n,e)),Xt=void 0,qt=C("Разворот корпуса","Turning hull")):qt=C("Укажите точку дальше от машины","Tap farther from the vehicle"),Rt=U.time+1.5;return}if(pl(o,vn(n,e))){Vn(o);for(const a of te(o))a.route=[];o.goal=pe(o),o.target=-1,Xt=void 0}else qt=o.inside?C("Выберите направление перед окном","Choose a direction in front of the window"):C("Укажите точку дальше от расчёта","Tap farther from the crew"),Rt=U.time+2;return}if(Ot){const o=vn(n,e);nt=-1,Ot=!1,qt=ln(U,U.player,"barrage",void 0,J(o.x,o.z))||C("Батарея открывает огонь","Battery firing"),Rt=U.time+2;return}if(ht&&xe.length===1&&U.squads[xe[0]].vehicle){const o=U.squads[xe[0]];ht=!1,ap(o,vn(n,e),tt)?(Xt=o.vehicle.aim,Ea(U,o.id,"fire",vn(n,e))):(qt=C("Цель вне допустимой дальности","Target outside firing range"),Rt=U.time+2);return}const t=wd(n,e);if(t?.team===U.player){bd(t);return}let i=vn(n,e);if(Math.max(Math.abs(i.x),Math.abs(i.z))>35)return;if(!t&&xe.length===1){const o=U.squads[xe[0]],a=tt.find(c=>c.kind==="house"&&c.hp>0&&yi(i,c));if(a&&!o.vehicle&&o.house==null){qt=Ac(U,o,a)||C("К боковому входу","Moving to doorway"),Xt=o.goal,Rt=U.time+2;return}}const r=xe.map(o=>U.squads[o]);if(!t&&U.tutorial<0&&Lc(r)){Xt=J(i.x,i.z),bu(r,Xt,tt,U.squads),Ft=ht=!1,Rt=0;return}const s=U.tutorial<0?Dc(r,U.squads):[];for(let[o,a]of xe.entries()){let c=U.squads[a];if(t){if(c.vehicle&&(ki(c),c.vehicle.repair=!1,c.vehicle.facing=void 0,c.vehicle.aim=void 0),Vn(c),c.target=t.id,c.mg&&!t.vehicle&&te(c).length>=2){const l=ns(c),f=te(t).find(h=>B(l,h)<bc.range&&Tt(l,h,tt));if(f&&pl(c,f)){te(c).forEach(h=>h.route=[]),c.goal=pe(c);continue}}B(pe(c),pe(t))<(c.vehicle?jt(c.team,c.vehicle.kind).range-.5:t.vehicle?8:16)?te(c).forEach(l=>l.route=[]):(Yt(c,pe(t),tt,!1,s),c.target=t.id)}else{if(U.tutorial<=1&&U.tutorial>=0&&!U.armorCourse){const l=U.player?-1:1;c.byRush&&B(i,J(-6*l,6*l))<3.8?(U.tutorial=1,U.lesson=2,U.trainee=c.id):U.tutorial=2}Rt=0,Xt=J(i.x,i.z),Yt(c,J(i.x+3*o,i.z),tt,c.byRush,s),c.vehicle&&(c.vehicle.reverse=Ft,Ft&&Ea(U,c.id,"reverse",i))}}Ft=ht=!1}QM(Ad,(n,e)=>{if(Qt){if(je||!ou(Qt.squads)||Ot||nt>=0)return!1;const i=vn(n,e);return Qt.p=J(i.x,i.z),!0}if(je||xe.length!==1||!U.squads[xe[0]]?.vehicle||!ht&&nt!==xe[0])return!1;const t=vn(n,e);return aa=J(t.x,t.z),!0},()=>{aa=void 0,Qt=void 0},(n,e)=>{const t=xe.map(r=>U.squads[r]);if(je||U.tutorial>=0||Ot||nt>=0||!Lc(t)||wd(n,e))return!1;const i=vn(n,e);return tt.some(r=>r.hp>0&&r.kind==="house"&&yi(i,r))?!1:(Qt={squads:t,p:J(i.x,i.z)},!0)});de("house").onclick=()=>{nt=-1;const n=U.squads[xe[0]];if(je||!n||n.vehicle||xe.length!==1)return;if(n.house!=null){$r(n,tt);return}const e=uf(U,n);e&&(qt=Ac(U,n,e)||C("К боковому входу","Moving to doorway"),Rt=U.time+2,Xt=n.goal)};de("bounds").onclick=()=>{const n=U.squads[xe[0]];if(!(je||!n||n.vehicle||xe.length!==1)){if(nt=-1,Ot=!1,n.bounding){Vn(n);return}n.byRush=!n.byRush,n.byRush||(Rt=0),n.byRush&&U.tutorial<0&&(qt=C("Укажите цель перебежек","Tap a destination"),Rt=U.time+2)}};de("stance").onclick=()=>{nt=-1;const n=U.squads[xe[0]];je||!n||n.vehicle||xe.length!==1||(n.stance=(n.stance+1)%3)};function Rd(n,e){if(je||U.winner>=0)return;const t=wf(U,e?xe:Oi[n]);if(t.length){if(e)Oi[n]=t,qt=C("Группа ","Group ")+(n+1)+C(" сохранена"," saved"),Rt=U.time+2;else{if(t.length===xe.length&&t.every(i=>xe.includes(i))){const i=t.map(r=>pe(U.squads[r]));Pt.set(i.reduce((r,s)=>r+s.x,0)/t.length,0,i.reduce((r,s)=>r+s.z,0)/t.length),Rn()}xe=t,Rt=0}nt=-1,Ot=Ft=ht=yn=!1,de("group").classList.remove("active")}}const i1=Oi.map((n,e)=>{const t=document.createElement("button");return t.id="squadKey"+(e+1),t.hidden=!0,t.onclick=()=>Rd(e,yn),de("squadsBar").append(t),t});addEventListener("keydown",n=>{je||n.repeat||n.altKey||n.metaKey||n.shiftKey||!/^[123]$/.test(n.key)||(n.preventDefault(),Rd(Number(n.key)-1,n.ctrlKey))});de("group").onclick=()=>{nt=-1,Ot=!1,je||(yn=!yn,Ft=ht=!1,qt=C("Выберите отряды и номер · ↻ заменить","Pick units and a number · ↻ replace"),Rt=yn?U.time+4:0,de("group").classList.toggle("active",yn))};de("stop").onclick=()=>{if(Qt){Qt=void 0;return}if(Ot||ht||nt>=0){ht=!1,nt=-1,Ot=!1;return}if(!je)for(let n of xe){Xt=void 0,U.squads[n].inside||$r(U.squads[n],tt),U.squads[n].retrieval&&Wn(U.squads[n]),Vn(U.squads[n]),U.squads[n].boarding=void 0,U.squads[n].target=-1,ht=Ft=!1;const e=U.squads[n].vehicle;e&&(ki(U.squads[n]),e.facing=void 0,e.aim=void 0,e.repair=!1),te(U.squads[n]).forEach(t=>t.route=[])}};de("back").onclick=()=>{if(nt=-1,Ot=!1,!je)for(let n of xe)Yt(U.squads[n],J(n%2*4,U.player?-25:25),tt)};de("pause").onclick=()=>{je||as()};function au(){je||(iu([],!0,[],[],U.time),su(),as())}document.addEventListener("visibilitychange",()=>{document.hidden&&au()});document.addEventListener("freeze",au);window.addEventListener("pagehide",au);ft.domElement.addEventListener("webglcontextlost",n=>{n.preventDefault(),Ma=!0,je||(su(),as()),iu([],!0,[],[],U.time)});ft.domElement.addEventListener("webglcontextrestored",()=>{Ma=!1,$s(),ts=-1,to()});onresize=to;to();as();let Fs=performance.now(),zs=0,Oo=0,Bo=Fs;function r1(){const n=de("lessonTarget");n.hidden=!0;const e=de("hint");if(e.classList.toggle("practice",U.tutorial>=0),je||U.tutorial<0)return;e.hidden=!1;const t=U.squads[xe[0]],i=U.player?-1:1,r=U.armorCourse;if(r&&r.step<7){if(U.squads[r.unit].men[0].hp<=0){e.textContent=C("Учебный танк потерян. Начните новый урок через паузу.","Training tank lost. Start a new lesson from pause.");return}if(r.step===0||xe.length!==1||t?.id!==r.unit){e.textContent=C("1 / 5　Выберите карточку танка","1 / 5　Tap the tank card");return}e.textContent=["",C("2 / 5　Нажмите «Корпус», затем метку «Направление»","2 / 5　Tap Hull, then Face here"),C("2 / 5　Дождитесь разворота лобовой брони","2 / 5　Wait for the hull to turn"),C("3 / 5　Нажмите «Назад», затем метку «Позиция»","3 / 5　Tap Reverse, then Position"),C("3 / 5　Танк отходит, сохраняя лоб к угрозе","3 / 5　The tank reverses with its front towards the threat"),C("4 / 5　Нажмите «По цели», затем метку «Мишень»","4 / 5　Tap Fire here, then Target"),C("4 / 5　Дождитесь поворота башни и выстрела","4 / 5　Wait for the turret and the shot")][r.step];const o=r.step===1&&nt===r.unit?"hull":r.step===3&&Ft?"reverse":r.step===5&&ht?"fire":void 0;if(o){const a=Ds(U,o),c=Mn(a);n.hidden=!1,n.classList.remove("wallTarget"),n.textContent=o==="hull"?C("Направление","Face here"):o==="reverse"?C("Позиция","Position"):C("Мишень","Target"),n.style.left=Math.max(70,Math.min(pr-90,c.x))+"px",n.style.top=Math.max(119,Math.min(mi-184,c.z))+"px",n.onclick=()=>{if(je||xe.length!==1||xe[0]!==r.unit)return;const l=Mn(a);Ad(l.x,l.z)}}return}if(r?.step===7){e.textContent=C("5 / 5　Урок пройден. Подведите пехоту и танк к мосту.","5 / 5　Lesson complete. Bring infantry and your tank to the bridge.");return}if(U.tutorial===1&&t){if(t.house!=null)e.textContent=C("Выйдите из дома, чтобы продолжить","Leave the house to continue");else if(xe.length!==1||te(t).length<2)e.textContent=C("Выберите один полный отряд","Select one full squad");else{const s=J(-6*i,6*i);t.id!==U.trainee&&(U.trainee=t.id,U.lesson=0),U.lesson===0&&t.stance===1&&(U.lesson=1),U.lesson===2&&B(pe(t),s)<2.7&&!t.bounding&&(U.lesson=3);const o=U.lesson===3?4:U.lesson===2?3:t.byRush?2:U.lesson?1:0;if(e.textContent=[C("2 / 6　Нажмите «Поза · авто», чтобы встать на колено","2 / 6　Tap Pose · auto to kneel"),C("3 / 6　Нажмите «Перебежки»","3 / 6　Tap Bound"),C("4 / 6　Нажмите метку «Стена»","4 / 6　Tap Wall"),C("4 / 6　Одна группа бежит, вторая прикрывает","4 / 6　One team moves, the other covers"),C("5 / 6　За стеной есть защита. Нажмите «Мост»","5 / 6　The wall protects you. Tap Bridge")][o],U.lesson===2&&!t.bounding&&B(pe(t),s)>=2.7&&(U.lesson=1),o===2||o===4){const a=o===2?s:J(0,0),c=Mn(a,.6);n.hidden=!1,n.classList.toggle("wallTarget",o===2),n.textContent=o===2?C("Стена","Wall"):C("Мост","Bridge"),n.style.left=Math.max(50,Math.min(pr-76,c.x+(o===2?84:0)))+"px",n.style.top=Math.max(119,Math.min(mi-184,c.z))+"px",n.onclick=()=>{je||(Yt(t,a,tt,o===2),Xt=a,o===2?U.lesson=2:U.tutorial=2,Pt.set(a.x,0,a.z+4*i),Rn())}}}return}e.textContent=U.tutorial===0?C("1 / 6　Выберите карточку стрелков","1 / 6　Tap a rifle squad card"):U.tutorial===2?C("6 / 6　Войдите в круг у моста","6 / 6　Enter the bridge circle"):C("Удерживайте мост. Подведите второй отряд.","Hold the bridge. Bring up your second squad.")}const Ji=new URLSearchParams(location.search).has("profile"),xc=[];Ji&&Object.assign(window,{frameCosts:xc});let $h=!0;function Mc(n){if(Ma||je&&!ra){requestAnimationFrame(Mc);return}const e=Ji?performance.now():0;for(ra=!1,!je&&es===4&&js.sample(n-Fs)&&to(),je||(zs+=Math.max(0,Math.min(.5,(n-Fs)/1e3))),Fs=n;zs>=.05;)U.step(),zs-=.05;!je&&U.time>=oa&&(oa=U.time+15,su()),U.winner>=0&&!je&&as(),Xt&&!xe.some(h=>U.squads[h].vehicle?.aim||U.squads[h].vehicle?.traffic||te(U.squads[h]).some(u=>u.route.length))&&(Xt=void 0);const t=Ji?performance.now():0;let i=-1;U.revision!==sa&&($s(ta(tt)),sa=U.revision,Ji&&(i=performance.now()-t),ts=-1),EM(U.craters),t1(),RM(U,xe,Mn,je),r1();const r=Sp(!je&&xe.length===1&&(ht||nt===xe[0])?U.squads[xe[0]]:void 0,ht,aa,tt,Mn),s=n1();de("hint").classList.toggle("direction",nt>=0||ht||!!s),!je&&nt>=0?(de("hint").hidden=!1,de("hint").textContent=U.squads[nt].vehicle?C("Укажите направление лобовой брони","Tap to face frontal armour"):C("Коснитесь карты для поворота · 90° / 23 м","Tap terrain to face · 90° / 23 m")):!je&&(Ot||ht||U.time<Rt)&&(de("hint").hidden=!1,de("hint").textContent=Ot?C("Укажите видимую точку · Стоп для отмены","Tap visible ground · Stop to cancel"):ht?C("Ведите прицел · 3–","Drag to aim · 3–")+jt(U.player,U.squads[xe[0]]?.vehicle?.kind).range+C(" м"," m"):qt),r&&(de("hint").textContent=r),s&&(de("hint").hidden=!1,de("hint").textContent=s);const o=Ji?performance.now():0,a=U.side(U.player),c=U.squads.filter(h=>h.vehicle&&!te(h).length&&(h.team===U.player||_i(h.men[0],a,tt))),l=c.length?[...Zn,...c]:Zn;ZM(l,xe),iu(U.shots.filter(h=>_i(h.from,a,tt)),kr||je,U.shells.filter(h=>h.kind==="barrage"||_i(h.from,a,tt)),l,U.time);const f=Ji?performance.now():0;sM(),$h&&($h=!1,window.dispatchEvent(new Event("game-ready"))),Ji&&!je&&xc.length<1e3&&xc.push([t-e,o-t,f-o,performance.now()-f,i,U.time,n]),Oo++,n-Bo>=1500&&(de("fps").textContent=(Oo*1e3/(n-Bo)).toFixed(1)+" FPS"+(es===4?" · A"+(js.level+1):""),Oo=0,Bo=n),requestAnimationFrame(Mc)}requestAnimationFrame(Mc);(location.protocol==="https:"||location.hostname==="localhost")&&"serviceWorker"in navigator&&!document.querySelector('script[src*="@vite/client"]')&&navigator.serviceWorker.register("./sw.js").catch(n=>console.warn("Offline",n));
