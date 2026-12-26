(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();let Cr=!1;try{Cr=localStorage.getItem("language")==="en"}catch{}function I(n,e){return Cr?e:n}function oh(n){Cr=n,document.documentElement.lang=n?"en":"ru",document.title=I("Рубеж 1944 · Переправа","Rubezh 1944 · Crossing");try{localStorage.setItem("language",n?"en":"ru")}catch{}}typeof document<"u"&&oh(Cr);function wf(n){if(n.winner<0||!n.supply)return"";const e=n.supply.teams[1-n.player].opening,t=e==="flank"?I("Обход через брод","Ford flank"):e==="screen"?I("Прикрытие у стены","Wall cover"):I("Бросок к мосту","Bridge push"),i=(s,o)=>"<tr><th>"+s+"</th>"+o.map(a=>"<td>"+a+"</td>").join("")+"</tr>",r=n.supply.teams.map((s,o)=>s.replaced+n.squads.filter(a=>a.team===o&&!a.vehicle).reduce((a,c)=>a+c.men.filter(l=>l.hp<=0).length,0));return'<section id="debrief"><table><thead><tr><th>'+I("Итоги боя","Battle report")+"</th><td>"+I("США","USA")+"</td><td>"+I("ГЕР","GER")+"</td></tr></thead><tbody>"+i(I("Очки","Points"),n.score.map(Math.ceil))+i(I("Захваты","Captures"),n.supply.teams.map(s=>s.captured))+i(I("Потери пехоты","Infantry lost"),r)+i(I("Потери техники","Vehicles lost"),[0,1].map(s=>n.squads.filter(o=>o.team===s&&o.vehicle&&o.men[0].hp<=0).length))+"</tbody></table>"+(e?"<small>"+I("Первый приказ ИИ · ","AI opening · ")+t+"</small>":"")+"</section>"}const ae=(n,e)=>({x:n,z:e}),W=(n,e)=>Math.hypot(n.x-e.x,n.z-e.z);function Le(n,e){return Math.min(1,Math.max(0,(Math.abs(e)-3)/7))*(.55*Math.sin(n*.19)*Math.sin(e*.22)+2*Math.exp(-((n+22)**2+(e-18)**2)/130))}function ah(n,e,t=0){return Math.abs(e)<2.7+t&&Math.abs(n)>3.4-t&&Math.abs(Math.abs(n)-23)>3-t}function lh(n){let e=Le(n.x,n.z);for(const t of[-1,0,1])for(const i of[-1,0,1])e=Math.max(e,Le(n.x+t*n.w/2,n.z+i*n.d/2));return e+.12}function ch(){let n=[];function e(t,i,r,s,o,a){n.push({kind:t,x:i,z:r,w:s,d:o,hp:a})}for(let t of[-1,1]){e("fence",14*t,20*t,8,.32,42),e("fence",-12*t,20*t,5,.32,42);for(let[i,r,s,o]of[[-12,9,7,6],[13,16,8,6],[-21,24,9,6],[28,9,6,6],[8,31,7,6]])e("house",i*t,r*t,s,o,300);for(let[i,r,s,o]of[[-6,6,6,.6],[7,10,6,.6],[-6,18,7,.6],[17,8,4,.6],[5,23,6,.6],[-18,13,5,.6],[17,24,.6,7]])e("wall",i*t,r*t,s,o,105);for(let[i,r]of[[-18,10],[12,9],[20,14],[-10,15],[-15,17],[27,20],[26,22],[-29,9],[7,19],[-27,17],[-26,18],[-28,17],[30,14],[-32,10]])e("tree",i*t,r*t,1,1,65)}return n}const kr=(n,e,t=0)=>Math.abs(n.x-e.x)<e.w/2+t&&Math.abs(n.z-e.z)<e.d/2+t;function It(n,e,t){const i=n.port,r=e.port,s=e.x-n.x,o=e.z-n.z;for(const h of t){if(h.hp<=0||h.kind==="wall"||h.kind==="fence"||i&&t[i.index]===h&&(e.z-n.z)*i.sign>0&&Math.abs(e.x-n.x)<3*Math.abs(e.z-n.z)||r&&t[r.index]===h&&(n.z-e.z)*r.sign>0&&Math.abs(n.x-e.x)<3*Math.abs(n.z-e.z))continue;const u=h.x-n.x,f=h.z-n.z,p=h.w/2,g=h.d/2;if(!s&&Math.abs(u)>=p||!o&&Math.abs(f)>=g)continue;const _=s?(u-Math.sign(s)*p)/s:0,m=s?(u+Math.sign(s)*p)/s:1,d=o?(f-Math.sign(o)*g)/o:0,x=o?(f+Math.sign(o)*g)/o:1;if(Math.max(0,_,d)<Math.min(1,m,x))return!1}if(Math.min(n.x,e.x)>-7||Math.max(n.z,e.z)<3)return!0;const a=Math.ceil(W(n,e)*2),c=Le(n.x,n.z)+1.5,l=Le(e.x,e.z)+1.5;for(let h=1;h<a;h++){const u=h/a;if(Le(n.x+u*s,n.z+u*o)>c+(l-c)*u)return!1}return!0}const Dc=new WeakMap,Af=[];function Wl(n,e,t){if(t>2||e.length<12)return e;let i=Dc.get(e);if(!i||i.length!==e.length){const r=new Map;for(const s of e)for(let o=Math.floor((s.x-s.w/2-2)/6);o<=Math.floor((s.x+s.w/2+2)/6);o++)for(let a=Math.floor((s.z-s.d/2-2)/6);a<=Math.floor((s.z+s.d/2+2)/6);a++){const c=o+a*256;r.has(c)||r.set(c,[]),r.get(c).push(s)}i={cells:r,length:e.length},Dc.set(e,i)}return i.cells.get(Math.floor(n.x/6)+Math.floor(n.z/6)*256)??Af}function Gt(n,e,t=.32){return Math.max(Math.abs(n.x),Math.abs(n.z))<=35&&!ah(n.x,n.z,t)&&!Wl(n,e,t).some(i=>i.hp>0&&kr(n,i,t))}function gs(n,e,t=[],i=.32){const r=Math.round(n.x),s=Math.round(n.z);for(let o=0;o<=10;o++){let a;for(let c=-o;c<=o;c++)for(let l=-o;l<=o;l++){if(Math.max(Math.abs(c),Math.abs(l))!==o)continue;const h=ae(r+c,s+l);Gt(h,e,i)&&!t.some(u=>W(u,h)<.95)&&(!a||W(h,n)<W(a,n))&&(a=h)}if(a)return a}return n}function Pr(n,e,t,i=.32){const r=u=>u.z*100+u.x,s=gs(n,t,[],i);e=gs(e,t,[],i);const o=[{p:s,g:0,f:0}],a=new Map,c=new Map([[r(s),0]]);let l=s;for(;o.length;){let u=0;for(let g=1;g<o.length;g++)o[g].f<o[u].f&&(u=g);const{p:f,g:p}=o.splice(u,1)[0];if(!(p>c.get(r(f)))){if(W(f,e)<W(l,e)&&(l=f),W(l,e)<.72||i<1&&p>W(n,e)+22&&W(l,e)<6)break;for(let g=-1;g<=1;g++)for(let _=-1;_<=1;_++){const m=ae(f.x+g,f.z+_),d=p+Math.hypot(g,_);(c.get(r(m))??1/0)<=d||!Gt(m,t,i)||g*_&&(!Gt(ae(f.x,m.z),t,i)||!Gt(ae(m.x,f.z),t,i))||(a.set(r(m),f),c.set(r(m),d),o.push({p:m,g:d,f:d+W(m,e)}))}}}let h=[];for(;a.has(r(l));)h.unshift(l),l=a.get(r(l));return W(n,s)>.42&&h.unshift(s),h}function vo(n){return n.xp>=12?2:n.xp>=5?1:0}function Rf(n,e,t=!1){const i=n.men.filter(c=>c.hp>0).length,r=Math.max(0,n.strength-i);n.strength=i;const s=vo(n),o=n.stress<.18&&!n.men.some(c=>c.hp>0&&c.alert>0),a=t?.085:o?n.inside?.05:.03:n.stress>.62?-.062:0;n.morale=Math.min(1,Math.max(0,n.morale-r*(.175-.025*s)+e*a)),n.stress=Math.max(0,n.stress-e*(t?.42:.095)*(1+.12*s)*(.72+.28*n.morale))}function Cf(n){return(1+.045*vo(n))*(.7+.3*n.morale)}function ri(n){n.byRush=!1,n.bounding=!1,n.leg=0;for(const e of n.men)e.covering=!1}function Pf(n,e){const t=n.men.filter(r=>r.hp>0),i=t.filter(r=>r.route.length);if(!n.bounding||n.house!=null||n.boarding!=null||t.length<2||!i.length){ri(n);return}n.leg||(n.wave=0,t.forEach((r,s)=>r.fireteam=s%2)),(n.leg>=1.65||!i.some(r=>r.fireteam===n.wave))&&(n.wave=1-n.wave,n.leg=0),n.leg+=e;for(const r of t)r.covering=r.fireteam!==n.wave&&r.route.length>0,r.covering&&(r.walk=0,r.alert=Math.max(r.alert,.35),r.kick<=0&&r.cool<=0&&W(r,n.goal)>.1&&(r.angle=Math.atan2(n.goal.x-r.x,n.goal.z-r.z)))}const Xl={range:23,damage:15,mag:24,delay:1.75},yi=1.6;function Ir(n){n.setup=0,n.burst=0}function If(n,e){if(!n.mg)return;const t=n.men.filter(r=>r.hp>0),i=n.men.indexOf(t[0]);if(i!==n.gunner&&(Ir(n),n.gunner=i),t.length<2||n.carrier!=null||n.boarding!=null||n.bounding||t.some(r=>r.route.length||r.walk>.2)){Ir(n);return}if(n.setup<yi){const r=t[0],s=n.axis-r.angle;r.angle+=Math.atan2(Math.sin(s),Math.cos(s))*Math.min(1,e/Math.max(e,yi-n.setup))}return n.setup=Math.min(yi,n.setup+e),n.setup>=yi?t[0]:void 0}const uh=Math.PI/4;function hh(n,e,t){const i=W(e,t);return i>0&&(t.x-e.x)*Math.sin(n)+(t.z-e.z)*Math.cos(n)>=i*Math.cos(uh)-1e-9}function za(n,e){const t=n.men.filter(a=>a.hp>0),i=t[0];if(!n.mg||t.length<2||n.carrier!=null||n.boarding!=null||!n.inside&&n.house!=null||W(i,e)<.25)return!1;const r=e.x-i.x,s=e.z-i.z;if(i.port&&(s*i.port.sign<=0||Math.abs(r)>=3*Math.abs(s)))return!1;const o=Math.atan2(r,s);return Math.cos(o-n.axis)<.999999&&Ir(n),n.axis=o,!0}function Df(n,e,t){const i=[];for(let r=-32;r<=32;r++){const s=e+r*uh/32,o=Math.sin(s),a=Math.cos(s),c=h=>ae(n.x+h*o,n.z+h*a);let l=Xl.range;if(!It(n,c(l),t)){let h=0;for(let u=0;u<9;u++){const f=(h+l)/2;It(n,c(f),t)?h=f:l=f}l=h}i.push(c(l))}return i}function Lf(n,e,t,i){const r=n.route.length>0&&!n.covering;n.fatigue=Math.min(1,Math.max(0,n.fatigue+i*(n.walk>2?e.bounding?.06:.037:r?-.009:-.077)));const s=e.mg&&e.men[e.gunner]===n&&e.strength>=2&&e.setup>0&&!e.bounding&&e.boarding==null;let o=0;if(e.inside)o=1;else if(r)o=e.stress>.27||e.stance!==0?.55:0;else if((s||e.stance||e.stress>.16||n.alert>0)&&(o=Wl(n,t,1.25).some(l=>l.hp>0&&(l.kind==="wall"||l.kind==="fence")&&kr(n,l,1.25))?1:e.stance||(s||e.stress>.57?2:1),o===2)){const l=Math.sin(n.angle),h=Math.cos(n.angle);e.men.some(u=>u!==n&&u.hp>0&&Math.abs((u.x-n.x)*h-(u.z-n.z)*l)<.48&&Math.abs((u.x-n.x)*l+(u.z-n.z)*h)<1.85)&&(o=1);for(const u of[-1,-.5,.5])if(!Gt(ae(n.x+u*l,n.z+u*h),t,.22)){o=1;break}}n.alert=Math.max(0,n.alert-i);const a=i*(r?4:2.55+.28*Math.sin(n.phase));n.pose+=Math.max(-a,Math.min(a,o-n.pose))}function fh(n){return(n.walk?.8:1)*(1-.085*Math.min(n.pose,1)-.165*Math.max(0,n.pose-1))}function Uf(n){return 1.43-.37*Math.min(1,n)-.64*Math.max(0,n-1)}function so(n){return Uf(n.pose)+(n.port?n.port.floor-Le(n.x,n.z):0)}function Lc(n){return n.port?{...ae(n.x,n.z),port:n.port}:ae(n.x,n.z)}const oo=9,dh=79,xo={min:.74,width:.55},ql=[{range:17,delay:1.6,damage:29,mag:8},{range:17.6,delay:1.88,damage:35,mag:5}],ss=[{name:"M4",speed:5.5,turn:1.02,slew:1.22,delay:4.2,armor:[74,42,34],penetration:82,damage:39,range:19.8},{name:"Pz IV",speed:4.9,turn:.92,slew:.96,delay:5.1,armor:[80,35,30],penetration:93,damage:45,range:20.2}],ph=n=>n===0?"destroyer":"heavy",Nf={armor:ss,carrier:[{name:"M3",speed:7.6,turn:1.28,slew:1.9,delay:.48,armor:[15,9,7],penetration:0,damage:18,range:15},{name:"Sd 251",speed:7.2,turn:1.32,slew:2.1,delay:.38,armor:[18,12,8],penetration:0,damage:15,range:14.5}],scout:[{name:"M8",speed:8.6,turn:1.75,slew:1.85,delay:2.7,armor:[21,13,9],penetration:43,damage:19,range:16},{name:"Sd 222",speed:8.2,turn:1.84,slew:2.05,delay:1.95,armor:[26,12,8],penetration:34,damage:14,range:15}],light:[{name:"M5A1",speed:6.8,turn:1.4,slew:1.55,delay:3.1,armor:[49,29,25],penetration:56,damage:27,range:18},{name:"Luchs",speed:7.1,turn:1.46,slew:1.75,delay:2.1,armor:[35,22,18],penetration:39,damage:18,range:17}]};function dn(n,e="armor"){return e==="heavy"?{name:"Tiger I",speed:3.85,turn:.68,slew:.65,delay:5.9,armor:[108,76,68],penetration:118,damage:58,range:22}:e==="destroyer"?{name:"M10",speed:5.9,turn:1.04,slew:.46,delay:4.7,armor:[51,25,19],penetration:116,damage:51,range:25.5}:Nf[e][n]}const mh=n=>n==="scout"?40:30,bi=n=>n==="heavy"?1.83:n==="destroyer"?1.59:n==="scout"?1.26:n==="light"?1.38:n==="carrier"?1.45:1.64,os={heavy:11,destroyer:8,carrier:5,armor:8,light:6,scout:4,infantry:5,mg:4},gh={heavy:{splash:4.1,damage:86,blast:138},destroyer:{splash:2.55,damage:54,blast:74},carrier:{splash:0,damage:0,blast:0},armor:{splash:3.7,damage:76,blast:108},light:{splash:2.8,damage:57,blast:54},scout:{splash:2.1,damage:43,blast:28},barrage:{splash:4.7,damage:91,blast:145}},Fn={delay:4,interval:.8,rounds:4,spread:3.6,cooldown:48,armorDamage:46,armorRadius:3,trackRadius:1.6},Er=Fn.spread+gh.barrage.splash;function _h(n,e,t){const i=Math.ceil(W(n,e)/.24);for(let r=1;r<i;r++){const s=r/i;if(!Gt(ae(n.x+(e.x-n.x)*s,n.z+(e.z-n.z)*s),t,.18))return!1}return!0}function vh(n,e,t){const i=e.vehicle;if(i?.kind!=="carrier"||e.team!==t.team||!ne(e).length||t.house!=null||t.vehicle||!ne(t).length||i.passenger!=null||i.repair)return I("Посадка недоступна","Cannot board");if(n.squads.some(s=>s!==t&&s.boarding===e.id))return I("Уже идёт посадка","Already boarding");if(t.stress>.75)return I("Отряд подавлен","Squad pinned");const r=e.men[0];return r.route=[],e.goal=ae(r.x,r.z),i.reverse=!1,Kt(t,ae(r.x,r.z),n.blocks),t.boarding=e.id,t.deadline=n.time+24,""}function Yl(n,e){const t=e.vehicle;if(t?.passenger==null)return I("Нет пассажиров","No passengers");const i=e.men[0],r=i.hp<=0,s=n.squads[t.passenger];if(!r&&(Math.abs(t.speed)>.1||i.route.length))return I("Сначала остановитесь","Stop first");const o=s.men.filter(l=>l.hp>0),a=[],c=n.squads.filter(l=>l!==e&&l!==s);for(let l=2.7;l<=6.5&&a.length<o.length;l+=.9)for(let h=0;h<20&&a.length<o.length;h++){const u=i.angle+Math.PI+(h%2?1:-1)*Math.ceil(h/2)*Math.PI/10,f=ae(i.x+l*Math.sin(u),i.z+l*Math.cos(u));!Gt(f,n.blocks,.32)||!_h(i,f,n.blocks)||a.some(p=>W(p,f)<.96)||c.some(p=>p.vehicle?W(p.men[0],f)<bi(p.vehicle.kind)+.45:ne(p).some(g=>W(g,f)<.88))||a.push(f)}return!r&&a.length<o.length?I("Нет места для высадки","No room to unload"):(delete t.passenger,delete t.riders,s.carrier=void 0,s.stress=r?1:Math.max(s.stress,.15),o.forEach((l,h)=>{r&&(l.hp=a[h]?Math.max(0,l.hp-45):0),a[h]&&Object.assign(l,a[h]),l.route=[],l.walk=0,l.cool=Math.max(l.cool,r?3:1)}),s.goal=Pe(s),"")}function Uc(n){for(const e of n.squads){if(e.boarding!=null){const r=n.squads[e.boarding],s=r?.vehicle;if(!s||!ne(r).length||!ne(e).length||s.passenger!=null||s.repair||n.time>=e.deadline||r.men[0].route.length){e.boarding=void 0;for(const a of ne(e))a.route=[];continue}const o=r.men[0];if(Math.abs(s.speed)>.1||e.stress>.75||!ne(e).every(a=>W(a,o)<4.3&&_h(a,o,n.blocks)))continue;s.riders=ne(e).length,s.passenger=e.id,e.carrier=r.id,e.boarding=void 0,e.target=-1}if(e.carrier==null)continue;const t=n.squads[e.carrier],i=t.men[0];for(const r of e.men)r.hp>0&&(r.x=i.x,r.z=i.z,r.route.length=0,r.walk=0);i.hp<=0&&Yl(n,t)}}function Ff(n,e){const t=n.contacts(e),i=e?-1:1,r=n.side(e),s=r.find(o=>o.vehicle);for(const[o,a]of r.entries()){const c=Pe(a),l=f=>W(Pe(f),c)-(f.vehicle&&a.vehicle?18:0)+(f.vehicle&&!a.vehicle?6:0),h=t.slice().sort((f,p)=>l(f)-l(p))[0],u=[ae(0,i*2),ae(0,-i*19),ae(20,-i*23),ae(23,0),ae(20,i*24),ae(0,i*28),ae(-24,i*23),ae(-23,0),ae(-23,-i*22),ae(-3,-i*30)];if(n.level>0&&ss[e].penetration<ss[1-e].penetration&&n.time<40&&a.vehicle&&c.z*i>-8&&(!h||W(c,Pe(h))>ss[e].range)){const f=ae(23*i,i*(Math.abs(c.x)<19?6:-10));(W(a.goal,f)>1||!ne(a)[0].route.length)&&Kt(a,f,n.blocks);continue}if(h){a.target=h.id;const f=Pe(h),p=a.vehicle?ss[e].range:h.vehicle?9:ql[e].range,g=W(c,f),m=(!a.vehicle&&h.vehicle?ne(a).slice(0,1):ne(a)).some(d=>ne(h).some(x=>W(d,x)<p&&It(d,x,n.blocks)));if(!a.vehicle&&n.level>0&&o===1&&g>16&&Math.abs(c.x)>12&&Math.sign(c.z)===i){const d=ae(23*Math.sign(c.x),-i*12);W(a.goal,d)>2&&Kt(a,d,n.blocks);continue}if(n.level>0&&!a.vehicle&&o===0&&s&&n.time<23&&g>19&&(W(c,Pe(s))>6||t.some(d=>d.vehicle&&d.men[0].hp>45))){for(const d of ne(a))d.route=[];a.goal=c;continue}if(m&&g<p+1){for(const d of ne(a))d.route=[];a.goal=c}else{const d=a.vehicle&&n.level>0&&n.time<80?ae(f.x+(c.x-f.x)*.46,f.z+(c.z-f.z)*.46):f;(W(d,a.goal)>3||!ne(a).some(x=>x.route.length))&&Kt(a,d,n.blocks),a.target=h.id}}else ne(a).some(f=>f.route.length)||(a.patrol===0&&(a.patrol=o===1?e?3:7:0),Kt(a,u[a.patrol%u.length],n.blocks),a.patrol++)}}const Of=()=>[I("Южный склад","South depot"),I("Северный склад","North depot"),I("Брод W","West ford"),I("Мост","Bridge"),I("Брод E","East ford")],ti=[ae(0,30),ae(0,-30)],xh=4.4,Mh=30,br={heavy:{men:205,ammo:0,fuel:84,time:22},destroyer:{men:145,ammo:0,fuel:52,time:15},mg:{men:105,ammo:0,fuel:0,time:11},infantry:{men:115,ammo:0,fuel:0,time:10},carrier:{men:95,ammo:0,fuel:24,time:9},scout:{men:85,ammo:0,fuel:20,time:8},light:{men:120,ammo:0,fuel:35,time:13},barrage:{men:0,ammo:45,fuel:0,time:0},armor:{men:150,ammo:0,fuel:65,time:17},replace:{men:19,ammo:0,fuel:0,time:0},repair:{men:0,ammo:0,fuel:12,time:0},drill:{men:55,ammo:45,fuel:0,time:0},rally:{men:0,ammo:30,fuel:0,time:0}};function Yr(n,e,t=-1){return{x:n,z:e,owner:t,progress:t===-1?0:t===0?1:-1,contested:!1}}function Nc(){return{men:160,ammo:45,fuel:38,opening:void 0,trained:!1,rallyUntil:0,nextRally:0,nextBarrage:0,fireSeed:0,queue:null,produced:0,replaced:0,captured:0}}function zf(){return{nodes:[Yr(0,15,0),Yr(0,-15,1),Yr(-23,0),Yr(0,0),Yr(23,0)],teams:[Nc(),Nc()]}}function Ti(n,e,t){const i=n.nodes[e];if(i.owner!==e||i.contested)return!1;const r=n.nodes[t];return r.owner!==e||r.contested?!1:t===e||t>=2||n.nodes.slice(2).some(s=>s.owner===e&&!s.contested)}function hs(n,e,t){return W(t,ti[e])<=6||n.nodes.some((i,r)=>Ti(n,e,r)&&W(i,t)<=xh+1)}function Mo(n,e){let t=1,i=.1,r=.08,s=0;return n.nodes.forEach((o,a)=>{Ti(n,e,a)&&(a<2?(t+=1.1,i+=.22,r+=.2):(s++,t+=.4,i+=a===2?1.15:.28,r+=a===4?1.05:.19))}),{men:t,ammo:i,fuel:r,flags:s}}function Sh(n,e){const t=n.supply?.teams[e].queue;return n.squads.filter(i=>i.team===e&&i.men.some(r=>r.hp>0)).reduce((i,r)=>i+(r.vehicle?os[r.vehicle.kind??"armor"]:r.mg?os.mg:os.infantry),0)+(t?os[t.unit]:0)}function $l(n,e,t,i){if(!n.supply||n.winner>=0)return I("Бой завершён","Match over");const r=n.supply.teams[e],s=br[t];if(t==="heavy"||t==="destroyer"||t==="carrier"||t==="armor"||t==="mg"||t==="infantry"||t==="scout"||t==="light"){if((t==="heavy"||t==="destroyer")&&t!==ph(e))return I("Другая армия","Wrong faction");if(r.queue)return I("Штаб занят","HQ busy");if(Sh(n,e)+os[t]>Mh)return I("Лимит армии","Army limit");if(t!=="mg"&&t!=="infantry"&&n.side(e).filter(o=>o.vehicle).length>=2)return I("Максимум две машины","Two vehicles maximum")}if(t==="replace"||t==="repair"){if(!i||i.team!==e||!ne(i).length)return I("Выберите подразделение","Select a unit");if(t==="replace"&&i.house!=null)return I("Покиньте дом","Leave building");if(t==="replace"&&(i.vehicle||ne(i).length===i.men.length))return I("Нужен неполный отряд","Select a depleted squad");if(t==="repair"&&(!i.vehicle||i.men[0].hp>=100||i.vehicle.repair))return I("Ремонт не требуется","No repair needed");if(!hs(n.supply,e,Pe(i)))return I("Нужна база или связанный сектор","Move to base or a connected sector")}return t==="barrage"&&(r.nextBarrage??0)>n.time?I("Орудия заняты","Battery busy")+" · "+Math.ceil(r.nextBarrage-n.time)+I(" с"," s"):t==="rally"&&r.nextRally>n.time?I("Связь восстанавливается","Rally cooling down"):t==="drill"&&r.trained?I("Подготовка завершена","Training complete"):r.men<s.men?I("Не хватает резервов","Insufficient manpower"):r.ammo<s.ammo?I("Не хватает боеприпасов","Insufficient ammo"):r.fuel<s.fuel?I("Не хватает топлива","Insufficient fuel"):""}function en(n,e,t,i,r){const s=$l(n,e,t,i);if(s)return s;const o=n.supply.teams[e],a=br[t];if(t==="barrage"){if(!r||!Number.isFinite(r.x+r.z)||Math.max(Math.abs(r.x),Math.abs(r.z))>35||!Tr(r,n.side(e),n.blocks))return I("Нужна видимая цель","Target must be visible");o.nextBarrage=n.time+Fn.cooldown,o.fireSeed||(o.fireSeed=(n.seed+(e+1)*7879)%2147483646+1);const c=()=>(o.fireSeed=o.fireSeed*16807%2147483647)/2147483647;for(let l=0;l<Fn.rounds;l++){const h=c()*2*Math.PI,u=l===0?0:Math.sqrt(c())*Fn.spread;n.shells.push({kind:"barrage",team:e,from:ae(r.x,r.z),to:ae(r.x+Math.cos(h)*u,r.z+Math.sin(h)*u),age:0,duration:Fn.delay+l*Fn.interval})}}if(o.men-=a.men,o.ammo-=a.ammo,o.fuel-=a.fuel,(t==="heavy"||t==="destroyer"||t==="carrier"||t==="mg"||t==="infantry"||t==="armor"||t==="light"||t==="scout")&&(o.queue={unit:t,due:n.time+a.time}),t==="drill"&&(o.trained=!0),t==="rally"){o.nextRally=n.time+35,o.rallyUntil=n.time+9;for(const c of n.side(e))c.stress=0,c.morale=Math.min(1,c.morale+.35)}if(t==="replace"&&i){const c=i.men.findIndex(h=>h.hp<=0),l=gs(Pe(i),n.blocks,n.squads.flatMap(ne));i.men[c]={...Wi(e,l.x,l.z,i.id).men[c],...l,arrivedAt:n.time,cool:1.5},i.strength=ne(i).length,i.morale=Math.min(1,i.morale+.08),o.replaced++}return t==="repair"&&i?.vehicle&&(i.vehicle.aim=void 0,i.vehicle.repair=!0,i.men[0].route=[]),""}function Bf(n,e){const t=n.supply.teams[e],i=t.queue;if(!i||n.time<i.due)return;const r=e?-1:1,s=n.squads.length;for(const o of[0,-5,4,-10,12,-14,16]){const a=ae(o*r,30*r),c=i.unit!=="infantry"&&i.unit!=="mg"?ka(e,s,a.x,a.z,i.unit):Wi(e,a.x,a.z,s,i.unit==="mg");if(c.men.every(l=>Gt(l,n.blocks,c.vehicle?bi(c.vehicle.kind):.32))&&!n.squads.some(l=>l.men.some(h=>(h.hp>0||l.vehicle)&&c.men.some(u=>W(u,h)<(c.vehicle?bi(c.vehicle.kind)+.06:.45)+(l.vehicle?bi(l.vehicle.kind)+.06:.45))))){n.squads.push(c),t.queue=null,t.produced++;return}}}function kf(n,e){const t=n.supply,i=[0,1].map(o=>n.side(o).flatMap(ne));for(const o of t.nodes){const[a,c]=i.map(h=>h.some(u=>W(o,u)<=xh));if(o.contested=a&&c,a===c)continue;const l=a?0:1;o.progress=Math.max(-1,Math.min(1,o.progress+(a?1:-1)*e/5)),o.owner!==-1&&o.owner!==l&&(a?o.progress>=0:o.progress<=0)&&(o.owner=-1),Math.abs(o.progress)===1&&o.owner!==l&&(o.owner=l,t.teams[l].captured++)}const r=[Mo(t,0),Mo(t,1)];for(const o of[0,1]){const a=t.teams[o],c=r[o];a.men=Math.min(480,a.men+e*c.men),a.ammo=Math.min(180,a.ammo+e*c.ammo),a.fuel=Math.min(150,a.fuel+e*c.fuel),Bf(n,o);for(const h of n.side(o))h.vehicle?.repair&&!hs(t,o,Pe(h))&&(h.vehicle.repair=!1);const l=r[1-o].flags-c.flags;l>0&&(n.score[o]=Math.max(0,n.score[o]-e*l))}n.zone=t.nodes[3].progress;const s=[0,1].map(o=>n.score[o]<=0||!n.side(o).length&&!t.teams[o].queue);(s[0]||s[1])&&(n.winner=s[0]&&s[1]?2:s[0]?1:0)}function yh(n,e){if(!n.supply||!n.breakthrough||!n.level||n.time>=14)return"bridge";const t=n.supply.teams[e];if(!t.opening){const i=(Math.imul(n.seed^(e?22883:10609),e?22695477:1664525)>>>0)/4294967296;t.opening=i<.34?"bridge":i<.67?"screen":"flank"}return t.opening}function Hf(n,e){const t=e.team,i=n.supply;if(!i||e.id!==t*2||e.vehicle||e.house!=null||!Ti(i,t,t)||e.stress>.45)return;const r=yh(n,t),s=t?-1:1;if(r==="screen"&&n.time<8){const o=n.blocks.find(a=>a.kind==="wall"&&a.x===-6*s&&a.z===6*s&&a.hp>60);if(o)return{point:o,index:3}}if(r==="flank"){const o=t?2:4,a=i.nodes[o];if(a.owner!==t&&!a.contested)return{point:a,index:o}}}function Vf(n,e){const t=n.supply,i=t.teams[e],r=n.side(e),s=e?-1:1,o=n.contacts(e).map(u=>({...u,men:u.men.filter(f=>f.arrivedAt!==n.time)})).filter(u=>u.men.length);yh(n,e);const a=r.filter(u=>u.vehicle),c=r.filter(u=>!u.vehicle);if(n.level>0&&i.ammo>=45&&(i.nextBarrage??0)<=n.time){const u=o.flatMap(ne),f=r.flatMap(ne),p=u.filter(g=>g.walk<.35&&!f.some(_=>W(g,_)<Er+.2)).map(g=>({m:g,count:u.filter(_=>W(g,_)<4&&_.walk<.35).length})).sort((g,_)=>_.count-g.count)[0];p&&p.count>=4&&en(n,e,"barrage",void 0,p.m)}if(!i.queue&&n.level>0&&a.length===1&&c.length>=2&&i.produced===0){const u=(Math.imul(n.seed^e*9973,48271)>>>0)%3,f=o.some(g=>g.vehicle)?"light":["carrier","light","scout"][u],p=!Ti(t,e,e)||a[0].men[0].hp<70?br.repair.fuel:0;i.fuel-br[f].fuel>=p?en(n,e,f):i.fuel-br.scout.fuel>=p&&en(n,e,"scout")}if(!i.queue&&n.level&&a.length===1&&c.length>=2&&c.some(u=>W(Pe(u),ti[e])<11)&&i.produced>0&&en(n,e,"carrier"),!i.queue){const u=n.level>0&&!a.length&&c.length>=2,f=u&&i.fuel>48&&Ti(t,e,4)&&c.length>=3;if(!(u&&(n.breakthrough||o.some(g=>g.vehicle))&&!en(n,e,ph(e)))&&(!u||en(n,e,"armor")&&!f)){const g=n.level>0&&c.length>=2&&!n.squads.some(_=>_.team===e&&_.mg&&_.men.some(m=>m.hp>0))&&o.some(_=>!_.vehicle);en(n,e,g?"mg":"infantry")}}n.level&&r.some(u=>u.stress>.6||u.morale<.35)&&en(n,e,"rally"),n.level&&c.length>=3&&i.ammo>60&&en(n,e,"drill");const l=new Map;for(const u of a.filter(f=>f.vehicle?.kind==="carrier")){const f=Pe(u);if(u.vehicle.passenger!=null){o.some(g=>W(f,Pe(g))<13)||W(f,u.goal)<4||n.time>=u.holdUntil?(u.men[0].route=[],Yl(n,u)):u.men[0].route.length||Kt(u,u.goal,n.blocks);continue}const p=c.find(g=>W(Pe(g),f)<11&&W(f,ti[e])<10&&g.boarding==null);p&&!c.some(g=>g.boarding===u.id)&&!vh(n,u,p)&&(u.goal=ae(t.nodes[2].owner!==e?-23:23,s*5),u.holdUntil=n.time+32)}let h=!1;for(const u of[...c,...a]){let f=function(v){(W(u.goal,v)>1.35||!ne(u).some(T=>T.route.length)&&W(p,v)>4.3)&&Kt(u,v,n.blocks,n.level===2&&!u.vehicle&&u.stress>.22&&u.morale>=.4&&ne(u).length>=3&&W(p,v)>7&&o.length>0&&!n.shells.some(T=>T.kind==="barrage"&&T.age>0&&W(p,T.from)<Er))};if(u.boarding!=null||u.vehicle?.passenger!=null||c.some(v=>v.boarding===u.id))continue;const p=Pe(u),g=o.slice().sort((v,T)=>W(p,Pe(v))-W(p,Pe(T)))[0],_=n.shells.find(v=>v.kind==="barrage"&&v.age>0&&W(p,v.from)<Er);if(n.level&&_&&!u.vehicle?.repair){const v=Math.atan2(p.x-_.from.x,p.z-_.from.z);f(ae(_.from.x+9*Math.sin(v),_.from.z+9*Math.cos(v)));continue}if(n.level&&hs(t,e,p)&&(!u.vehicle&&ne(u).length<u.men.length&&en(n,e,"replace",u),u.vehicle&&u.men[0].hp<64&&en(n,e,"repair",u)),u.vehicle?.repair||n.level&&u.stress>.65&&hs(t,e,p)&&ne(u).length<3)continue;if(n.level&&r.length>1&&(u.vehicle?u.men[0].hp<32:ne(u).length<=(u.mg?1:2))&&!hs(t,e,p)&&(u.vehicle?i.fuel>=12:i.men>=19)){f(t.nodes[e].owner===e&&!t.nodes[e].contested?t.nodes[e]:ti[e]),u.vehicle&&(u.vehicle.reverse=!0);continue}if(u.mg&&n.level&&u.boarding==null&&u.house==null&&ne(u).length>=2){const v=ne(u)[0],T=o.find(w=>!w.vehicle&&ne(w).some(A=>W(v,A)<22.5&&It(v,A,n.blocks)));if(T){for(const A of ne(u))A.route=[];ri(u),u.goal=p,u.target=T.id;const w=ne(T).filter(A=>W(v,A)<22.5&&It(v,A,n.blocks));w.some(A=>hh(u.axis,v,A))||za(u,w[0]);continue}}if(u.vehicle?.kind==="destroyer"){const v=o.filter(T=>T.vehicle&&It(p,Pe(T),n.blocks)).sort((T,w)=>W(p,Pe(T))-W(p,Pe(w)))[0];if(v){const T=Pe(v),w=W(p,T);if(w>.1&&w<dn(e,"destroyer").range+2){const A=dn(e,"destroyer").range-.8;w<A-1.1?(f(ae(p.x+(p.x-T.x)*(A-w)/w,p.z+(p.z-T.z)*(A-w)/w)),u.vehicle.reverse=!0):w<=A+.6?(u.men[0].route=[],u.goal=p):f(T),u.target=v.id;continue}}}if(h&&u.id===4+e&&u.vehicle){f(ae(-s*2,s*10));continue}if(n.time<u.regroupUntil)continue;const m=Hf(n,u);if(m){if(m.index!==3&&Oc(n,u,o,m.point))continue;m.index===3&&(h=!0),l.set(m.index,(l.get(m.index)??0)+1),(m.index===3||W(p,m.point)<7||!Fc(n,u,o,m.point))&&f(m.point);continue}let d=-1/0,x=3;t.nodes.forEach((v,T)=>{let w=0;T===e?w=Ti(t,e,T)?-30:100:T===1-e?w=n.level===2&&t.nodes.slice(2).filter(A=>A.owner===e).length>=2&&v.owner!==e?35:-50:(w=v.owner===e?4:v.owner===-1?32:40,u.vehicle?.kind==="scout"&&T!==3&&(w+=10),T===3&&(w+=n.level?5:14),n.level===2&&(u.vehicle?.kind==="armor"||u.vehicle?.kind==="heavy"||u.vehicle?.kind==="destroyer")&&T===3&&v.owner===-1&&c.some(A=>W(A.goal,v)<7)&&(w+=12),T===4&&!a.length&&(w+=6),n.level===2&&T!==3&&Math.sign(v.x)===Math.sign(p.x)&&Math.abs(p.x)>3&&(w+=5),n.level===2&&T===2&&i.ammo<25&&(w+=5),n.level===2&&v.owner===e&&o.some(A=>W(Pe(A),v)<10)&&(w+=21),u.vehicle&&c.some(A=>W(A.goal,v)<7)&&!a.some(A=>A!==u&&W(A.goal,v)<8)&&(w+=n.level?20:0)),v.contested&&(w+=13),w-=W(v,p)*.51,w-=(l.get(T)??0)*(n.level?24:11),n.level===2&&(w-=o.filter(A=>W(Pe(A),v)<8).length*3),W(u.goal,v)<4.5&&(w+=7),w>d&&(d=w,x=T)}),l.set(x,(l.get(x)??0)+1);const M=t.nodes[x];(x===2||x===4)&&Oc(n,u,o,M)||ed(n,u,o,M)||Fc(n,u,o,M)||(u.vehicle&&x>=2&&c.some(v=>W(v.goal,M)<7)&&M.owner!==1-e?f(ae(M.x,s*6)):f(ae(M.x+s*(l.get(x)-1)*1.5,M.z+s*1.1)),g&&(u.target=o.find(v=>v.vehicle&&u.vehicle)?.id??g.id))}}function _s(n,e,t){const i=n.port;if(i){const s=t[i.index];if(s?.hp>0&&(e.z-n.z)*i.sign>0)return s.hp>130?.76:.48}let r=W(n,e);if(!r)return 0;for(let s=.25;s<=Math.min(2,r);s+=.25){let o=ae(n.x+s*(e.x-n.x)/r,n.z+s*(e.z-n.z)/r);for(let a of Wl(o,t,.08))if(kr(o,a,.08)){if(a.hp<=0)return .3;if(a.kind==="fence")return .19;if(a.kind=="wall")return a.hp<=60?.39:.62}}return 0}function Tr(n,e,t){return e.some(i=>ne(i).some(r=>W(r,n)<mh(i.vehicle?.kind)&&It(r,n,t)))}class jl{constructor(e,t=0,i=1,r=Math.random,s=!1,o=!1,a=!1){this.blocks=e,this.player=t,this.level=i,this.mechanized=s,this.breakthrough=a,this.random=r===Math.random?()=>(this.seed=this.seed*16807%2147483647)/2147483647:r,(o||a)&&(this.supply=zf(),this.score=[120,120],this.mechanized=!0),this.mechanized&&this.squads.push(ka(0,4,4,20,a?"destroyer":"armor"),ka(1,5,-4,-20,a?"heavy":"armor"))}blocks;player;level;mechanized;breakthrough;supply;annihilation=!1;tutorial=-1;lesson=0;trainee=-1;seed=Math.floor(Math.random()*2147483646)+1;random;revision=0;craters=[];time=0;zone=0;score=[90,90];winner=-1;shots=[];shells=[];next=0;squads=[Wi(0,0,19,0),Wi(0,-5,22,1),Wi(1,0,-19,2),Wi(1,5,-22,3)];side(e){return this.squads.filter(t=>t.team==e&&ne(t).length)}contacts(e){const t=this.side(e);return this.side(1-e).map(i=>({...i,men:ne(i).filter(r=>Tr(r,t,this.blocks))})).filter(i=>i.men.length>0).map(i=>i.mg?{...i,gunner:i.men.indexOf(this.squads[i.id].men[i.gunner])}:i)}seen(e,t){return ne(e).some(i=>Tr(i,this.side(t),this.blocks))}think(e){if(this.annihilation)return Ff(this,e);if(this.supply)return Vf(this,e);let t=this.contacts(e),i=this.side(e),r=e?-1:1;for(let[s,o]of i.entries()){if(o.vehicle){Kf(this,o);continue}let a=Pe(o),c=t.slice().sort((h,u)=>W(Pe(h),a)-W(Pe(u),a))[0],l=ae(0,r*1.6);this.level&&s>0&&(l=ae(-6*r,6*r)),this.level&&s===0&&this.time<4&&(l=ae(1*r,5*r)),s>0&&this.level&&c&&ne(o).length<=2&&i.length>1&&this.time<36?l=ae(0,r*18):this.level==2&&c&&s>0&&this.time<30&&_s(Pe(c),a,this.blocks)>0?l=ae(23*r,-r*5):s>0&&(this.zone*r<-.3||this.time>=36)&&(l=ae(2*r,r*2)),(W(o.goal,l)>1.1||!ne(o).some(h=>h.route.length)&&W(a,l)>3)&&Kt(o,l,this.blocks),c&&(o.target=c.id)}}step(e=.05){if(this.winner>=0)return;this.time+=e,this.shots=this.shots.filter(s=>(s.age+=e)<(s.kind==="impact"||s.kind==="bounce"?1.2:.18)),this.time>=this.next&&(this.tutorial<0||this.tutorial>=2)&&(this.think(1-this.player),this.next=this.time+[5,2.5,1.25][this.level]),Qf(this.squads,this.blocks,e),zc(this),Uc(this),this.shells=this.shells.filter(s=>(s.age+=e)<s.duration?!0:(Zf(this,s),!1)),zc(this);const t=Math.round(this.time*20)%2;for(let s of[...this.side(t),...this.side(1-t)]){if(s.vehicle){ne(s).length&&jf(this,s,e);continue}Rf(s,e,(this.supply?.teams[s.team].rallyUntil??0)>this.time);const o=If(s,e),a=this.side(1-s.team).map(c=>({f:c,men:ne(c)}));for(let c of ne(s)){const l=c===o,h=l?Xl:ql[s.team];if(c.hit=Math.max(0,c.hit-e),c.reload=Math.max(0,c.reload-e),c.kick=Math.max(0,c.kick-e*5),(c.cool-=e)>0||s.mg&&c===s.men[s.gunner]&&s.strength>=2&&!l||c.walk>.2||c.route.length&&!c.covering)continue;let u=1/0,f,p;for(let{f:x,men:M}of a)for(let v of M){if(v.hp<=0||l&&!hh(s.axis,c,v))continue;let T=W(c,v),w=T-(s.target==x.id?35:0);x.vehicle&&(s.mg||c!==ne(s)[0]||T>oo)||T<h.range&&w<u&&It(c,v,this.blocks)&&(u=w,f=v,p=x)}if(!f||!p){l&&(s.burst=0),c.cool=.2;continue}c.kick=1,c.alert=3.5;let g=f;if(c.angle=Math.atan2(g.x-c.x,g.z-c.z),p.vehicle){const x=Th(p,c,dh,29,this.random);this.shots.push({from:Lc(c),to:ae(g.x,g.z),kind:"rocket",muzzle:so(c),age:0,hit:x}),x&&(s.xp+=2),c.cool=6;continue}let _=_s(g,c,this.blocks),m=(this.supply?.teams[s.team].trained?1.12:1)*(.84-.021*W(c,g))*(1-.62*s.stress)*(1-_)*fh(g)*(1-.12*c.fatigue)*Cf(s)*(l?.69:1),d=this.random()<m;if(g.alert=3.5,p.stress=Math.min(1,p.stress+(l?.108:.062)*(1-_)),d&&(g.hp-=h.damage*(1-_*.52),g.hit=.18,s.xp++),this.shots.push({from:Lc(c),muzzle:so(c),chest:so(g)-.1,to:ae(g.x+(d?0:this.random()*2-1),g.z),age:0,hit:d}),l){s.burst++,c.cool=.15,s.burst>=4&&(s.burst=0,c.cool=h.delay*(1+s.stress)),--s.belt<=0&&(s.belt=h.mag,s.burst=0,c.reload=2.6,c.cool=3.7);continue}c.cool=(h.delay+this.random()*.5)*(1+s.stress),--c.ammo<=0&&(c.reload=2.6,c.cool+=2.6,c.ammo=h.mag)}}if(Uc(this),this.supply)return kf(this,e);if(this.annihilation){const s=this.side(0).length,o=this.side(1).length;(!s||!o)&&(this.winner=s?0:o?1:2);return}this.tutorial===2&&this.side(this.player).some(s=>ne(s).some(o=>Math.hypot(o.x,o.z)<4.4))&&(this.tutorial=3);let i=[0,1].map(s=>this.side(s).flatMap(ne).filter(o=>Math.hypot(o.x,o.z)<4.4).length);(!i[0]||!i[1])&&(this.zone=Math.max(-1,Math.min(1,this.zone+Math.sign(i[0]-i[1])*e*.17)));for(let s of[0,1])this.zone==(s?1:-1)&&(this.score[s]=Math.max(0,this.score[s]-e));const r=[0,1].map(s=>!this.side(s).length||this.score[s]<=0);(r[0]||r[1])&&(this.winner=r[0]&&r[1]?2:r[0]?1:0)}}function Ba(n){return n.hp<=0?0:n.kind==="house"&&n.hp<=130||n.kind==="wall"&&n.hp<=60?1:2}function Gf(n,e,t=108){for(const i of n.blocks){if(i.hp<=0)continue;const r=Math.hypot(Math.max(0,Math.abs(e.x-i.x)-i.w/2),Math.max(0,Math.abs(e.z-i.z)-i.d/2));if(r>3.3)continue;const s=Ba(i);i.hp=Math.max(0,i.hp-t*(1-r/3.4)),s!==Ba(i)&&n.revision++}!ah(e.x,e.z)&&Math.abs(e.z)>3.6&&!n.craters.some(i=>W(e,i)<1.45)&&(n.craters.push(ae(e.x,e.z)),n.craters.length>96&&n.craters.shift())}function Zl(n,e,t){const i=Math.ceil(W(n,e)*6);for(let r=1;r<=i;r++){let s=r/i,o=ae(n.x+s*(e.x-n.x),n.z+s*(e.z-n.z));if(t.some(a=>a.hp>0&&a.kind!=="fence"&&kr(o,a,.06))||Le(o.x,o.z)>Le(n.x,n.z)*(1-s)+Le(e.x,e.z)*s+1.4)return o}return ae(e.x,e.z)}function Wf(n,e,t){const i=n.vehicle,r=n.men[0];if(!i||i.kind==="carrier"||!r.hp||Math.max(Math.abs(e.x),Math.abs(e.z))>35)return!1;const s=Zl(r,e,t);return W(r,s)>dn(n.team,i.kind).range||W(r,s)<3?!1:(i.aim=s,i.repair=i.reverse=!1,n.target=-1,r.route=[],!0)}function Xf(n,e,t,i){const r=Pe(e);let s,o=1/0;for(const a of n.blocks){if(a.kind!=="wall"||a.hp<=0||W(r,a)>8||W(a,i)>12)continue;const c=a.w>a.d?ae(a.x,a.z+Math.sign(r.z-a.z)):ae(a.x+Math.sign(r.x-a.x),a.z);if(!Gt(c,n.blocks)||!It(c,t,n.blocks)||W(c,t)>ql[e.team].range-1||_s(c,t,n.blocks)<.35)continue;const l=W(r,c)+W(c,i)*.4;l<o&&(s=a,o=l)}return s}function Fc(n,e,t,i){if(!n.level||!t.length||e.vehicle)return!1;const r=Pe(e);let s,o=1/0;for(const l of t){const h=Pe(l),u=W(r,h);if(u>(l.vehicle?8:15)||!ne(e).some(p=>It(p,h,n.blocks)))continue;const f=u+(l.vehicle?-5:ne(l).length);f<o&&(o=f,s=l)}if(!s)return!1;const a=Pe(s);if(n.time<e.holdUntil)return e.target=s.id,!0;if(n.time<e.nextHold||W(r,i)<3.4)return!1;const c=s.vehicle?void 0:Xf(n,e,a,i);if(c)Kt(e,c,n.blocks);else{if(s.vehicle&&W(a,r)>7)return!1;for(const l of ne(e))l.route=[];e.goal=r}return e.target=s.id,e.holdUntil=n.time+(c?6:3),e.nextHold=e.holdUntil+4,!0}function qf(n,e,t){const i=Zl(e.men[0],t,n.blocks);return n.side(e.team).some(r=>r!==e&&!r.vehicle&&ne(r).some(s=>W(s,i)<3.4))}function Oc(n,e,t,i){if(!n.level||e.vehicle||e.mg||e.house!=null)return!1;const r=Pe(e),s=e.team?-1:1;if(W(r,i)>13||r.z*s<-2)return!1;const o=ne(e),a=o[0],c=t.filter(p=>{if(!p.vehicle)return!1;const g=p.men[0],_=dn(p.team,p.vehicle.kind).range;return W(g,i)<_&&It(g,i,n.blocks)||o.some(m=>W(m,g)<_&&It(m,g,n.blocks))});if(!c.length)return!1;const l=c.filter(p=>dn(p.team,p.vehicle.kind).armor[bh(p.men[0],a)]<dh*(xo.min+xo.width)),h=l.find(p=>W(a,p.men[0])<=oo&&It(a,p.men[0],n.blocks));if(h&&a.cool<=.5){ri(e);for(const p of o)p.route=[];return e.goal=r,e.target=h.id,!0}if(c.length===1&&l.length&&!h&&a.cool<=.5&&e.stress<.3&&W(a,l[0].men[0])<oo+4&&W(i,l[0].men[0])<oo-1)return!1;let u,f=-1/0;for(const p of[23,28,18,12,32])for(const g of[14,18,22]){const _=ae(Math.sign(i.x)*p,s*g);if(!Gt(_,n.blocks,1.5))continue;const d=Math.min(...c.map(x=>{const M=x.men[0],v=W(M,_);return v+(It(M,_,n.blocks)?v>dn(x.team,x.vehicle.kind).range?12:0:30)}))-W(_,r)*1.1;d>f&&(u=_,f=d)}return u?(Kt(e,u,n.blocks),e.regroupUntil=n.time+5,!0):!1}function ka(n,e,t,i,r="armor"){const s=Wi(n,t,i,e);return s.men=[{...s.men[0],x:t,z:i}],s.vehicle={kind:r,speed:0,turret:s.men[0].angle,reverse:!1,engine:!1,gun:!1,tracks:!1,recoil:0,repair:!1,blocked:0},s}function Eh(n){return Math.atan2(Math.sin(n),Math.cos(n))}function Ha(n,e,t){return n+Math.max(-t,Math.min(t,e-n))}function Yf(n,e,t,i){const r=n.vehicle,s=n.men[0],o=dn(n.team,r.kind);for(r.recoil=Math.max(0,r.recoil-i*1.6),s.hit=Math.max(0,s.hit-i),s.cool-=i,r.repair&&s.hit<=0&&Math.abs(r.speed)<.05&&(s.hp=Math.min(100,s.hp+i*4),s.hp>=100&&(r.tracks=r.engine=r.gun=r.repair=!1));s.route.length&&W(s,s.route[0])<.19;)s.route.shift();let a=s.route[0],c=0;if(a){const p=Math.atan2(a.x-s.x,a.z-s.z)+(r.reverse?Math.PI:0),g=Eh(p-s.angle);s.angle=Ha(s.angle,s.angle+g,o.turn*i*(r.tracks?.42:1));const _=o.speed*(r.engine?.43:1)*(r.tracks?.52:1)*(r.reverse?.53:1);Math.abs(g)<.35&&(c=Math.min(_,Math.sqrt(8*Jf(s)))*(r.reverse?-1:1))}r.speed=Ha(r.speed,c,i*(Math.abs(c)>Math.abs(r.speed)?2.2:6));const l=r.speed*i,h=ae(s.x+Math.sin(s.angle)*l,s.z+Math.cos(s.angle)*l),u=bi(r.kind),f=t.find(p=>p!==n&&p.vehicle&&W(p.men[0],h)<u+bi(p.vehicle.kind)+.12&&W(p.men[0],h)<W(p.men[0],s));if(s.walk=0,!Gt(h,e,u-.12)||f){if(r.speed=0,++r.blocked>=6){const p=f?[...e,{...ae(f.men[0].x,f.men[0].z),w:3.5,d:3.5,kind:"hull",hp:1}]:e;s.route=Pr(s,n.goal,p,u),r.blocked=0}return}r.blocked=0,Object.assign(s,h),s.walk=Math.abs(r.speed),s.phase+=l}function bh(n,e){const t=Math.cos(Math.atan2(e.x-n.x,e.z-n.z)-n.angle);return t>.64?0:t<-.64?2:1}function Th(n,e,t,i,r){const s=n.men[0],o=n.vehicle,a=dn(n.team,o.kind).armor[bh(s,e)];if(t*(xo.min+r()*xo.width)<a)return!1;s.hp=Math.max(0,s.hp-i),s.hit=.45,o.repair=!1;let c=r();return c<.14?o.engine=!0:c<.28?o.tracks=!0:c<.42&&(o.gun=!0),s.hp||(o.speed=0,s.route=[]),!0}const wh=n=>Math.max(.1,n/55);function $f(n,e,t=!1){const i=e.walk*(t?-1:1),r=Math.sin(e.angle)*i,s=Math.cos(e.angle)*i;let o=e;for(let a=0;a<3;a++){const c=wh(W(n,o));o=ae(e.x+r*c,e.z+s*c)}return o}function jf(n,e,t){const i=e.vehicle,r=e.men[0],s=dn(e.team,i.kind);if(i.repair)return;let o,a,c=1/0,l;for(const p of n.side(1-e.team))for(const g of ne(p)){if(i.kind==="carrier"&&p.vehicle)continue;const _=W(r,g),m=_-(p.vehicle?18:0)-(p.id===e.target?40:0);_<s.range&&m<c&&It(r,g,n.blocks)&&(c=m,l=g,o=g,a=p)}if(i.aim?l=i.aim:o&&i.kind!=="carrier"&&o.walk>.1&&(l=$f(r,o,(a?.vehicle?.speed??0)<0)),!l)return;const h=Eh(Math.atan2(l.x-r.x,l.z-r.z)-i.turret);if(i.turret=Ha(i.turret,i.turret+h,s.slew*t*(i.gun?.36:1)),Math.abs(h)>.07||r.cool>0)return;if(i.kind==="carrier"&&a&&o){const p=_s(o,r,n.blocks),g=n.random()<(r.walk>.2?.24:.51)*(1-p)*fh(o);o.alert=3.5,a.stress=Math.min(1,a.stress+.14*(1-p)),g&&(o.hp-=s.damage,o.hit=.16),n.shots.push({from:ae(r.x,r.z),to:ae(o.x,o.z),muzzle:1.98,chest:so(o)-.1,age:0,hit:g}),r.cool=s.delay*(i.gun?1.7:1);return}const u=(.012+r.walk*.012)*W(r,l);let f=ae(l.x+u*(n.random()*2-1),l.z+u*(n.random()*2-1));if(!(!i.aim&&qf(n,e,f))){if(i.aim){if(r.walk>.1)return;f=i.aim,i.aim=void 0}f=Zl(r,f,n.blocks),i.recoil=.37,r.cool=s.delay*(i.gun?1.7:1),n.shells.push({from:ae(r.x,r.z),to:f,age:0,kind:i.kind,duration:wh(W(r,f)),team:e.team}),n.shots.push({from:ae(r.x,r.z),to:f,hit:!1,age:0,kind:"cannon"})}}function Zf(n,e){const{from:t,to:i,team:r}=e,s=e.kind==="barrage",o=gh[e.kind??"armor"],a=dn(r,e.kind==="barrage"?void 0:e.kind);let c=!1;for(let h of n.squads)for(let u of ne(h)){const f=W(u,i);h.vehicle?s&&f<Fn.armorRadius?(u.hp=Math.max(0,u.hp-Math.round(Fn.armorDamage*(1-f/Fn.armorRadius))),u.hit=.45,h.vehicle.repair=!1,f<Fn.trackRadius&&(h.vehicle.tracks=!0),u.hp||(u.route=[],h.vehicle.speed=0)):!s&&f<bi(h.vehicle.kind)+.04&&(c=!Th(h,t,a.penetration,a.damage,n.random)):f<o.splash&&It(i,u,n.blocks)&&(u.hp-=(1-f/o.splash)*o.damage,u.hit=.18,h.stress=Math.min(1,h.stress+.17))}const l=n.revision;Gf(n,i,o.blast),n.shots.push({breakage:n.revision!==l,from:i,to:t,kind:c?"bounce":"impact",age:0,hit:!c})}function Kf(n,e){const t=e.vehicle,i=e.men[0],r=e.team?-1:1,s=n.side(1-e.team).filter(c=>n.seen(c,e.team)),o=n.level>0&&i.hp<35&&n.side(e.team).length>1,a=o?ae(0,r*18):ae(0,r*(n.side(e.team).length===1||n.time>42?1:7));if(o&&W(i,a)<3){t.repair=!0,i.route=[];return}W(e.goal,a)>1.2&&(Kt(e,a,n.blocks),t.reverse=o),e.target=s.find(c=>c.vehicle)?.id??-1}function Jf(n){const[e,t]=n.route;let i=W(n,e);if(!t)return i;const r=t.x-e.x,s=t.z-e.z;for(let o=1;o<n.route.length;o++){const a=n.route[o-1],c=n.route[o];if(c.x-a.x!==r||c.z-a.z!==s)break;i+=W(a,c)}return i}function Wi(n,e,t,i,r=!1){return{team:n,carrier:void 0,boarding:void 0,deadline:0,vehicle:void 0,id:i,goal:ae(e,t),target:-1,stress:0,stance:0,house:void 0,inside:!1,entry:1,xp:0,morale:1,mg:r,axis:n?0:Math.PI,gunner:0,setup:0,belt:24,burst:0,strength:r?3:5,byRush:!1,bounding:!1,wave:0,leg:0,patrol:0,holdUntil:0,regroupUntil:0,nextHold:0,men:Array.from({length:r?3:5},(s,o)=>({x:e+(n?-1:1)*(o%3-1)*1.35,z:t+(n?-1:1)*(o>=3?1.32:0),hp:100,arrivedAt:-1,covering:!1,fireteam:o%2,port:void 0,alert:0,pose:0,fatigue:0,angle:n?0:Math.PI,phase:o*1.7,walk:0,route:[],detour:void 0,cool:o*.17,ammo:n?5:8,hit:0,reload:0,kick:0}))}}const ne=n=>n.carrier!=null?[]:n.men.filter(e=>e.hp>0);function Pe(n){let e=ne(n);return e.length?e.reduce((t,i)=>ae(t.x+i.x/e.length,t.z+i.z/e.length),ae(0,0)):n.goal}function Kt(n,e,t,i=!1){if(n.carrier!=null)return;if(n.mg){Ir(n);const a=Pe(n);W(a,e)>.25&&(n.axis=Math.atan2(e.x-a.x,e.z-a.z))}if(Dr(n,t,e),ri(n),n.bounding=i&&!n.vehicle&&ne(n).length>1,n.boarding=void 0,n.goal=e,n.target=-1,n.vehicle){n.vehicle.aim=void 0,n.vehicle.reverse=n.vehicle.repair=!1,n.men[0].route=Pr(n.men[0],e,t,bi(n.vehicle.kind));return}let r=t.find(a=>a.hp>0&&a.kind=="wall"&&W(e,a)<3.8),s=Pe(n);const o=[];ne(n).forEach((a,c)=>{let l=ae(e.x+(n.team?-1:1)*(c%3-1)*1.3,e.z+(n.team?-1:1)*Math.floor(c/3)*(n.stance===2?2.45:1.45));if(r){let h=c-(n.mg?1:2);l=r.w>r.d?ae(r.x+h,r.z+(s.z>r.z?1:-1)):ae(r.x+(s.x>r.x?1:-1),r.z+h)}l=gs(l,t,o),o.push(l),a.route=Pr(a,l,t)})}function Qf(n,e,t){for(const s of n)s.vehicle&&ne(s).length&&Yf(s,e,n,t);for(const s of n)s.bounding&&Pf(s,t);const i=n.filter(s=>s.vehicle).map(s=>s.men[0]);let r=n.filter(s=>!s.vehicle).flatMap(ne);for(let s of n)for(let o of ne(s)){if(s.vehicle||(Lf(o,s,e,t),s.inside||o.covering))continue;if(o.route.length&&o.pose>1){o.walk=0;continue}for(const _ of i)if(W(o,_)<1.72){let d=Math.atan2(o.x-_.x,o.z-_.z),x=ae(o.x+Math.sin(d)*.24,o.z+Math.cos(d)*.24);Gt(x,e,.22)&&Object.assign(o,x)}for(;o.route.length&&W(o,o.route[0])<(o.route.length>1?.34:.13);)o.route.shift();const a=o.route[0];if(a&&o.detour!==a&&i.some(_=>_.walk<.1&&W(_,a)<1.76)){const _=i.filter(d=>d.walk<.1).map(d=>({x:d.x,z:d.z,kind:"hull",hp:1,w:2.96,d:2.96})),m=Pr(o,o.route.at(-1),[...e,..._]);m.length&&(o.route=m),o.detour=o.route[0]}const c=o.route[0];if(o.walk=0,!c)continue;const l=W(o,c);let h=(c.x-o.x)/l,u=(c.z-o.z)/l;for(let _ of r)if(_!==o){let m=W(o,_);m<.82&&m>.001&&(h+=(o.x-_.x)*(.82-m)*1.7/m,u+=(o.z-_.z)*(.82-m)*1.7/m)}const f=(h*(c.x-o.x)+u*(c.z-o.z))/l;f<.48&&(h+=(.48-f)*(c.x-o.x)/l+(c.z-o.z)*.35/l,u+=(.48-f)*(c.z-o.z)/l-(c.x-o.x)*.35/l);let p=(2.85+.14*Math.cos(o.phase))*(1-.72*s.stress)*(1-.21*o.fatigue)*(s.bounding?1.19:s.stance?.78:1),g=ae(o.x+h*p*t,o.z+u*p*t);if((!Gt(g,e,.24)||W(g,c)>=l)&&(g=ae(o.x+(c.x-o.x)/l*Math.min(p*t,l),o.z+(c.z-o.z)/l*Math.min(p*t,l))),!Gt(g,e,.21)){o.route=Pr(o,o.route.at(-1)??s.goal,e);continue}o.walk=W(o,g)/t,o.phase+=o.walk*t*4.1,o.angle=Math.atan2(h,u),Object.assign(o,g)}}function Ah(n,e){const t=Pe(e);return n.blocks.filter(i=>i.kind==="house"&&i.hp>0&&W(t,i)<17).sort((i,r)=>W(t,i)-W(t,r))[0]}function Xi(n,e){return ae(n.x+e*(n.w/2+1),n.z)}function Kl(n,e,t){const i=n.blocks.indexOf(t);if(i<0||t.kind!=="house"||t.hp<=0||e.vehicle||e.carrier!=null||e.house!=null||!ne(e).length)return I("Вход недоступен","Cannot enter");if(n.squads.some(c=>c.house===i&&ne(c).length&&c.team===e.team))return I("Дом занят","Occupied");const r=Pe(e),s=[1,-1].filter(c=>Gt(Xi(t,c),n.blocks)).sort((c,l)=>W(r,Xi(t,c))-W(r,Xi(t,l)))[0];if(!s)return I("Вход закрыт","Door blocked");const o=Xi(t,s),a=ne(e).map(c=>Pr(c,o,n.blocks));return a.some((c,l)=>W(c.at(-1)??ne(e)[l],o)>1.3)?I("Нет пути","No route"):(ri(e),e.mg&&Ir(e),e.boarding=void 0,e.house=i,e.entry=s,e.goal=o,e.target=-1,e.deadline=n.time+30,ne(e).forEach((c,l)=>c.route=a[l]),"")}function Dr(n,e,t){if(n.house==null)return;n.mg&&Ir(n);const i=e[n.house],r=n.inside;n.house=void 0,n.inside=!1;const s=[];if(i&&t&&r){const o=t.x>i.x?1:-1;Gt(Xi(i,o),e)&&(n.entry=o)}for(const o of ne(n))if(o.route=[],o.port=void 0,!(!r||!i))if(i.hp<=0)o.hp=Math.max(0,o.hp-36),o.hit=.4,n.stress=1,o.cool=Math.max(2,o.cool);else{const a=gs(Xi(i,n.entry),e,s);s.push(a),Object.assign(o,a),o.cool=Math.max(1,o.cool)}n.goal=Pe(n)}function zc(n){for(const e of n.squads){if(e.house==null)continue;const t=n.blocks[e.house],i=ne(e);if(!t||t.hp<=0||!i.length){Dr(e,n.blocks);continue}if(e.inside)continue;const r=i.every(s=>W(s,e.goal)<1.9);if(n.time>=e.deadline||r&&n.squads.some(s=>s.inside&&s.house===e.house&&ne(s).length)){Dr(e,n.blocks);continue}!r||e.stress>.75||(e.inside=!0,i.forEach((s,o)=>{const a=(o<3?1:-1)*(e.team?1:-1);s.port={index:e.house,sign:a,floor:lh(t)},s.x=t.x+[0,-1,1,-1,1][o]*.32*t.w,s.z=t.z+a*(t.d/2-.18),s.walk=0,s.route=[],s.angle=a>0?0:Math.PI,e.mg&&o===0&&(e.axis=s.angle),s.pose=1,s.cool=Math.max(s.cool,1.1)}),e.goal=Pe(e))}}function ed(n,e,t,i){if(n.level!==2||e.vehicle||e.boarding!=null)return!1;if(e.house!=null)return n.blocks[e.house].hp>130&&n.time<e.holdUntil&&(!e.inside||t.some(o=>ne(e).some(a=>ne(o).some(c=>W(a,c)<17&&It(a,c,n.blocks)))))?!0:(Dr(e,n.blocks),e.nextHold=n.time+5,!1);if(!t.length||n.time<e.nextHold||e.stress>.6||ne(e).length<3)return!1;const r=Pe(e);if(W(i,r)<4.4)return!1;for(const[s,o]of n.blocks.entries()){if(o.kind!=="house"||o.hp<=130||W(o,i)>13||W(r,o)>8||![1,-1].some(l=>W(r,Xi(o,l))<4.2))continue;const a=e.team?1:-1,c={x:o.x,z:o.z+a*(o.d/2-.18),port:{index:s,sign:a}};if(t.some(l=>!l.vehicle&&ne(l).some(h=>W(c,h)<15&&It(c,h,n.blocks)))&&!Kl(n,e,o))return e.holdUntil=n.time+9,e.nextHold=n.time+16,!0}return!1}function td(n,e,t,i){return Math.min(Math.min(i,1.6)*[.58,.85,1,1.25][n],Math.sqrt([38e4,85e4,16e5,26e5][n]/(e*t)))}class nd{level=1;samples=[];elapsed=0;headroom=0;reset(){this.samples.length=0,this.elapsed=this.headroom=0}sample(e){if(e<=0||e>500||(this.samples.push(e),this.elapsed+=e,this.elapsed<2200||this.samples.length<12))return!1;const t=this.samples.sort((s,o)=>s-o),i=t[Math.ceil(t.length*.9)-1],r=this.elapsed/t.length;return this.elapsed=this.samples.length=0,this.headroom=r<18&&i<22?this.headroom+1:0,this.level>0&&(r>36||i>54)?(this.level--,this.reset(),!0):this.level<3&&this.headroom>=4?(this.level++,this.reset(),!0):!1}}const Bc=new WeakMap;function Qn(n,e){Bc.get(n)!==e&&(Bc.set(n,e),n.innerHTML=e)}const xn=96,On=new Uint8Array(xn*xn),id=Float64Array.from({length:xn*xn},(n,e)=>Le(e%xn-48,Math.floor(e/xn)-48)),rd=Array.from({length:192},(n,e)=>[Math.sin(e*Math.PI/96),Math.cos(e*Math.PI/96)]),xi=new Uint8Array(xn*xn),kc=new Uint8Array(xi.length);let Ko=0;const Hc=new WeakMap,Vc=new Uint16Array(xi.length),Jo=new Uint8Array(xi.length);function sd(n,e){xi.fill(0);for(const t of e)if(!(t.hp<=0||t.kind==="wall"||t.kind==="fence"))for(let i=Math.max(-48,Math.ceil(t.z-t.d/2));i<48&&i<t.z+t.d/2;i++)for(let r=Math.max(-48,Math.ceil(t.x-t.w/2));r<48&&r<t.x+t.w/2;r++)kr(ae(r,i),t)&&(xi[r+48+xn*(i+48)]=1);xi.some((t,i)=>t!==kc[i])&&(Ko++,kc.set(xi));for(let t=0;t<On.length;t++)On[t]=On[t]>50?108:48;for(const t of n)for(let i of ne(t)){const r=mh(t.vehicle?.kind),s=i.port?.sign??0,o=Hc.get(i);if(o&&o.x===i.x&&o.z===i.z&&o.sign===s&&o.range===r&&o.generation===Ko){for(let l=0;l<o.cells.length;l++)On[o.cells[l]]=255;continue}let a=0;Jo.fill(0);const c=Le(i.x,i.z);for(const[l,h]of rd)if(!(i.port&&(h*i.port.sign<=0||Math.abs(l)>=3*Math.abs(h))))for(let u=0;u<r;u++){let f=Math.round(i.x+u*l),p=Math.round(i.z+u*h);if(f<-48||f>=48||p<-48||p>=48)break;let g=f+48+xn*(p+48);if(Jo[g]||(Jo[g]=1,Vc[a++]=g,On[g]=255),xi[g]&&(!i.port||u>1)||id[g]>c+1.55)break}Hc.set(i,{x:i.x,z:i.z,range:r,sign:s,generation:Ko,cells:Vc.slice(0,a)})}}const Jl="180",od=0,Gc=1,ad=2,ld=0,Oo=1,cd=2,Zn=3,Ri=0,sn=1,zn=2,wi=0,wr=1,Wc=2,Xc=3,qc=4,ud=5,Bi=100,hd=101,fd=102,dd=103,pd=104,md=200,gd=201,_d=202,vd=203,Va=204,Ga=205,xd=206,Md=207,Sd=208,yd=209,Ed=210,bd=211,Td=212,wd=213,Ad=214,Wa=0,Xa=1,qa=2,Lr=3,Ya=4,$a=5,ja=6,Za=7,Ql=0,Rd=1,Cd=2,Ai=0,Pd=1,Id=2,Dd=3,Ld=4,Ud=5,Nd=6,Fd=7,Rh=300,Ur=301,Nr=302,Ka=303,Ja=304,zo=306,Qa=1e3,qi=1001,el=1002,pn=1003,Od=1004,Fs=1005,Rn=1006,Qo=1007,Yi=1008,Vn=1009,Ch=1010,Ph=1011,vs=1012,ec=1013,Ji=1014,Bn=1015,Rs=1016,tc=1017,nc=1018,xs=1020,Ih=35902,Dh=35899,Lh=1021,Uh=1022,Cn=1023,Ms=1026,Ss=1027,Bo=1028,ic=1029,Nh=1030,rc=1031,sc=1033,ao=33776,lo=33777,co=33778,uo=33779,tl=35840,nl=35841,il=35842,rl=35843,sl=36196,ol=37492,al=37496,ll=37808,cl=37809,ul=37810,hl=37811,fl=37812,dl=37813,pl=37814,ml=37815,gl=37816,_l=37817,vl=37818,xl=37819,Ml=37820,Sl=37821,yl=36492,El=36494,bl=36495,Tl=36283,wl=36284,Al=36285,Rl=36286,zd=3200,Bd=3201,oc=0,kd=1,Mi="",tn="srgb",Fr="srgb-linear",So="linear",ut="srgb",tr=7680,Yc=519,Hd=512,Vd=513,Gd=514,Fh=515,Wd=516,Xd=517,qd=518,Yd=519,$c=35044,jc="300 es",kn=2e3,yo=2001;class Hr{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const kt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Zc=1234567;const fs=Math.PI/180,ys=180/Math.PI;function Vr(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(kt[n&255]+kt[n>>8&255]+kt[n>>16&255]+kt[n>>24&255]+"-"+kt[e&255]+kt[e>>8&255]+"-"+kt[e>>16&15|64]+kt[e>>24&255]+"-"+kt[t&63|128]+kt[t>>8&255]+"-"+kt[t>>16&255]+kt[t>>24&255]+kt[i&255]+kt[i>>8&255]+kt[i>>16&255]+kt[i>>24&255]).toLowerCase()}function Ke(n,e,t){return Math.max(e,Math.min(t,n))}function ac(n,e){return(n%e+e)%e}function $d(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function jd(n,e,t){return n!==e?(t-n)/(e-n):0}function ds(n,e,t){return(1-t)*n+t*e}function Zd(n,e,t,i){return ds(n,e,1-Math.exp(-t*i))}function Kd(n,e=1){return e-Math.abs(ac(n,e*2)-e)}function Jd(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Qd(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function ep(n,e){return n+Math.floor(Math.random()*(e-n+1))}function tp(n,e){return n+Math.random()*(e-n)}function np(n){return n*(.5-Math.random())}function ip(n){n!==void 0&&(Zc=n);let e=Zc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function rp(n){return n*fs}function sp(n){return n*ys}function op(n){return(n&n-1)===0&&n!==0}function ap(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function lp(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function cp(n,e,t,i,r){const s=Math.cos,o=Math.sin,a=s(t/2),c=o(t/2),l=s((e+i)/2),h=o((e+i)/2),u=s((e-i)/2),f=o((e-i)/2),p=s((i-e)/2),g=o((i-e)/2);switch(r){case"XYX":n.set(a*h,c*u,c*f,a*l);break;case"YZY":n.set(c*f,a*h,c*u,a*l);break;case"ZXZ":n.set(c*u,c*f,a*h,a*l);break;case"XZX":n.set(a*h,c*g,c*p,a*l);break;case"YXY":n.set(c*p,a*h,c*g,a*l);break;case"ZYZ":n.set(c*g,c*p,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function gr(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function jt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const up={DEG2RAD:fs,RAD2DEG:ys,generateUUID:Vr,clamp:Ke,euclideanModulo:ac,mapLinear:$d,inverseLerp:jd,lerp:ds,damp:Zd,pingpong:Kd,smoothstep:Jd,smootherstep:Qd,randInt:ep,randFloat:tp,randFloatSpread:np,seededRandom:ip,degToRad:rp,radToDeg:sp,isPowerOfTwo:op,ceilPowerOfTwo:ap,floorPowerOfTwo:lp,setQuaternionFromProperEuler:cp,normalize:jt,denormalize:gr};class je{constructor(e=0,t=0){je.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ke(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Ke(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Cs{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let c=i[r+0],l=i[r+1],h=i[r+2],u=i[r+3];const f=s[o+0],p=s[o+1],g=s[o+2],_=s[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=p,e[t+2]=g,e[t+3]=_;return}if(u!==_||c!==f||l!==p||h!==g){let m=1-a;const d=c*f+l*p+h*g+u*_,x=d>=0?1:-1,M=1-d*d;if(M>Number.EPSILON){const T=Math.sqrt(M),w=Math.atan2(T,d*x);m=Math.sin(m*w)/T,a=Math.sin(a*w)/T}const v=a*x;if(c=c*m+f*v,l=l*m+p*v,h=h*m+g*v,u=u*m+_*v,m===1-a){const T=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=T,l*=T,h*=T,u*=T}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,r,s,o){const a=i[r],c=i[r+1],l=i[r+2],h=i[r+3],u=s[o],f=s[o+1],p=s[o+2],g=s[o+3];return e[t]=a*g+h*u+c*p-l*f,e[t+1]=c*g+h*f+l*u-a*p,e[t+2]=l*g+h*p+a*f-c*u,e[t+3]=h*g-a*u-c*f-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(r/2),u=a(s/2),f=c(i/2),p=c(r/2),g=c(s/2);switch(o){case"XYZ":this._x=f*h*u+l*p*g,this._y=l*p*u-f*h*g,this._z=l*h*g+f*p*u,this._w=l*h*u-f*p*g;break;case"YXZ":this._x=f*h*u+l*p*g,this._y=l*p*u-f*h*g,this._z=l*h*g-f*p*u,this._w=l*h*u+f*p*g;break;case"ZXY":this._x=f*h*u-l*p*g,this._y=l*p*u+f*h*g,this._z=l*h*g+f*p*u,this._w=l*h*u-f*p*g;break;case"ZYX":this._x=f*h*u-l*p*g,this._y=l*p*u+f*h*g,this._z=l*h*g-f*p*u,this._w=l*h*u+f*p*g;break;case"YZX":this._x=f*h*u+l*p*g,this._y=l*p*u+f*h*g,this._z=l*h*g-f*p*u,this._w=l*h*u-f*p*g;break;case"XZY":this._x=f*h*u-l*p*g,this._y=l*p*u-f*h*g,this._z=l*h*g+f*p*u,this._w=l*h*u+f*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],f=i+a+u;if(f>0){const p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-c)*p,this._y=(s-l)*p,this._z=(o-r)*p}else if(i>a&&i>u){const p=2*Math.sqrt(1+i-a-u);this._w=(h-c)/p,this._x=.25*p,this._y=(r+o)/p,this._z=(s+l)/p}else if(a>u){const p=2*Math.sqrt(1+a-i-u);this._w=(s-l)/p,this._x=(r+o)/p,this._y=.25*p,this._z=(c+h)/p}else{const p=2*Math.sqrt(1+u-i-a);this._w=(o-r)/p,this._x=(s+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ke(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=i*h+o*a+r*l-s*c,this._y=r*h+o*c+s*a-i*l,this._z=s*h+o*l+i*c-r*a,this._w=o*h-i*a-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,r=this._y,s=this._z,o=this._w;let a=o*e._w+i*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;const c=1-a*a;if(c<=Number.EPSILON){const p=1-t;return this._w=p*o+t*this._w,this._x=p*i+t*this._x,this._y=p*r+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-t)*h)/l,f=Math.sin(t*h)/l;return this._w=o*u+this._w*f,this._x=i*u+this._x*f,this._y=r*u+this._y*f,this._z=s*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class N{constructor(e=0,t=0,i=0){N.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Kc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Kc.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*r-a*i),h=2*(a*t-s*r),u=2*(s*i-o*t);return this.x=t+c*l+o*u-a*h,this.y=i+c*h+a*l-s*u,this.z=r+c*u+s*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this.z=Ke(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this.z=Ke(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ke(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,c=t.z;return this.x=r*c-s*a,this.y=s*o-i*c,this.z=i*a-r*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return ea.copy(this).projectOnVector(e),this.sub(ea)}reflect(e){return this.sub(ea.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Ke(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ea=new N,Kc=new Cs;class We{constructor(e,t,i,r,s,o,a,c,l){We.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,c,l)}set(e,t,i,r,s,o,a,c,l){const h=this.elements;return h[0]=e,h[1]=r,h[2]=a,h[3]=t,h[4]=s,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],u=i[7],f=i[2],p=i[5],g=i[8],_=r[0],m=r[3],d=r[6],x=r[1],M=r[4],v=r[7],T=r[2],w=r[5],A=r[8];return s[0]=o*_+a*x+c*T,s[3]=o*m+a*M+c*w,s[6]=o*d+a*v+c*A,s[1]=l*_+h*x+u*T,s[4]=l*m+h*M+u*w,s[7]=l*d+h*v+u*A,s[2]=f*_+p*x+g*T,s[5]=f*m+p*M+g*w,s[8]=f*d+p*v+g*A,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-i*s*h+i*a*c+r*s*l-r*o*c}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,f=a*c-h*s,p=l*s-o*c,g=t*u+i*f+r*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return e[0]=u*_,e[1]=(r*l-h*i)*_,e[2]=(a*i-r*o)*_,e[3]=f*_,e[4]=(h*t-r*c)*_,e[5]=(r*s-a*t)*_,e[6]=p*_,e[7]=(i*c-l*t)*_,e[8]=(o*t-i*s)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){const c=Math.cos(s),l=Math.sin(s);return this.set(i*c,i*l,-i*(c*o+l*a)+o+e,-r*l,r*c,-r*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(ta.makeScale(e,t)),this}rotate(e){return this.premultiply(ta.makeRotation(-e)),this}translate(e,t){return this.premultiply(ta.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const ta=new We;function Oh(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Eo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function hp(){const n=Eo("canvas");return n.style.display="block",n}const Jc={};function Es(n){n in Jc||(Jc[n]=!0,console.warn(n))}function fp(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}const Qc=new We().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),eu=new We().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function dp(){const n={enabled:!0,workingColorSpace:Fr,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===ut&&(r.r=ni(r.r),r.g=ni(r.g),r.b=ni(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ut&&(r.r=Ar(r.r),r.g=Ar(r.g),r.b=Ar(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Mi?So:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Es("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Es("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Fr]:{primaries:e,whitePoint:i,transfer:So,toXYZ:Qc,fromXYZ:eu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:tn},outputColorSpaceConfig:{drawingBufferColorSpace:tn}},[tn]:{primaries:e,whitePoint:i,transfer:ut,toXYZ:Qc,fromXYZ:eu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:tn}}}),n}const tt=dp();function ni(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ar(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let nr;class pp{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{nr===void 0&&(nr=Eo("canvas")),nr.width=e.width,nr.height=e.height;const r=nr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=nr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Eo("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=ni(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ni(t[i]/255)*255):t[i]=ni(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let mp=0;class lc{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:mp++}),this.uuid=Vr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(na(r[o].image)):s.push(na(r[o]))}else s=na(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function na(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?pp.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let gp=0;const ia=new N;class Wt extends Hr{constructor(e=Wt.DEFAULT_IMAGE,t=Wt.DEFAULT_MAPPING,i=qi,r=qi,s=Rn,o=Yi,a=Cn,c=Vn,l=Wt.DEFAULT_ANISOTROPY,h=Mi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:gp++}),this.uuid=Vr(),this.name="",this.source=new lc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new je(0,0),this.repeat=new je(1,1),this.center=new je(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new We,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ia).x}get height(){return this.source.getSize(ia).y}get depth(){return this.source.getSize(ia).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Rh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Qa:e.x=e.x-Math.floor(e.x);break;case qi:e.x=e.x<0?0:1;break;case el:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Qa:e.y=e.y-Math.floor(e.y);break;case qi:e.y=e.y<0?0:1;break;case el:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Wt.DEFAULT_IMAGE=null;Wt.DEFAULT_MAPPING=Rh;Wt.DEFAULT_ANISOTROPY=1;class Tt{constructor(e=0,t=0,i=0,r=1){Tt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const c=e.elements,l=c[0],h=c[4],u=c[8],f=c[1],p=c[5],g=c[9],_=c[2],m=c[6],d=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(l+p+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const M=(l+1)/2,v=(p+1)/2,T=(d+1)/2,w=(h+f)/4,A=(u+_)/4,D=(g+m)/4;return M>v&&M>T?M<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(M),r=w/i,s=A/i):v>T?v<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(v),i=w/r,s=D/r):T<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(T),i=A/s,r=D/s),this.set(i,r,s,t),this}let x=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(f-h)*(f-h));return Math.abs(x)<.001&&(x=1),this.x=(m-g)/x,this.y=(u-_)/x,this.z=(f-h)/x,this.w=Math.acos((l+p+d-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this.z=Ke(this.z,e.z,t.z),this.w=Ke(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this.z=Ke(this.z,e,t),this.w=Ke(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ke(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class _p extends Hr{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Rn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Tt(0,0,e,t),this.scissorTest=!1,this.viewport=new Tt(0,0,e,t);const r={width:e,height:t,depth:i.depth},s=new Wt(r);this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){const t={minFilter:Rn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new lc(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class si extends _p{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class zh extends Wt{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=pn,this.minFilter=pn,this.wrapR=qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class vp extends Wt{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=pn,this.minFilter=pn,this.wrapR=qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class oi{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(yn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(yn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=yn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,yn):yn.fromBufferAttribute(s,o),yn.applyMatrix4(e.matrixWorld),this.expandByPoint(yn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Os.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Os.copy(i.boundingBox)),Os.applyMatrix4(e.matrixWorld),this.union(Os)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,yn),yn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter($r),zs.subVectors(this.max,$r),ir.subVectors(e.a,$r),rr.subVectors(e.b,$r),sr.subVectors(e.c,$r),ci.subVectors(rr,ir),ui.subVectors(sr,rr),Ii.subVectors(ir,sr);let t=[0,-ci.z,ci.y,0,-ui.z,ui.y,0,-Ii.z,Ii.y,ci.z,0,-ci.x,ui.z,0,-ui.x,Ii.z,0,-Ii.x,-ci.y,ci.x,0,-ui.y,ui.x,0,-Ii.y,Ii.x,0];return!ra(t,ir,rr,sr,zs)||(t=[1,0,0,0,1,0,0,0,1],!ra(t,ir,rr,sr,zs))?!1:(Bs.crossVectors(ci,ui),t=[Bs.x,Bs.y,Bs.z],ra(t,ir,rr,sr,zs))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,yn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(yn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Xn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Xn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Xn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Xn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Xn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Xn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Xn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Xn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Xn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Xn=[new N,new N,new N,new N,new N,new N,new N,new N],yn=new N,Os=new oi,ir=new N,rr=new N,sr=new N,ci=new N,ui=new N,Ii=new N,$r=new N,zs=new N,Bs=new N,Di=new N;function ra(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){Di.fromArray(n,s);const a=r.x*Math.abs(Di.x)+r.y*Math.abs(Di.y)+r.z*Math.abs(Di.z),c=e.dot(Di),l=t.dot(Di),h=i.dot(Di);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const xp=new oi,jr=new N,sa=new N;class Qi{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):xp.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;jr.subVectors(e,this.center);const t=jr.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(jr,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(sa.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(jr.copy(e.center).add(sa)),this.expandByPoint(jr.copy(e.center).sub(sa))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const qn=new N,oa=new N,ks=new N,hi=new N,aa=new N,Hs=new N,la=new N;class cc{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,qn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=qn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(qn.copy(this.origin).addScaledVector(this.direction,t),qn.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){oa.copy(e).add(t).multiplyScalar(.5),ks.copy(t).sub(e).normalize(),hi.copy(this.origin).sub(oa);const s=e.distanceTo(t)*.5,o=-this.direction.dot(ks),a=hi.dot(this.direction),c=-hi.dot(ks),l=hi.lengthSq(),h=Math.abs(1-o*o);let u,f,p,g;if(h>0)if(u=o*c-a,f=o*a-c,g=s*h,u>=0)if(f>=-g)if(f<=g){const _=1/h;u*=_,f*=_,p=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=s,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*c)+l;else f=-s,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*c)+l;else f<=-g?(u=Math.max(0,-(-o*s+a)),f=u>0?-s:Math.min(Math.max(-s,-c),s),p=-u*u+f*(f+2*c)+l):f<=g?(u=0,f=Math.min(Math.max(-s,-c),s),p=f*(f+2*c)+l):(u=Math.max(0,-(o*s+a)),f=u>0?s:Math.min(Math.max(-s,-c),s),p=-u*u+f*(f+2*c)+l);else f=o>0?-s:s,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(oa).addScaledVector(ks,f),p}intersectSphere(e,t){qn.subVectors(e.center,this.origin);const i=qn.dot(this.direction),r=qn.dot(qn)-i*i,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(i=(e.min.x-f.x)*l,r=(e.max.x-f.x)*l):(i=(e.max.x-f.x)*l,r=(e.min.x-f.x)*l),h>=0?(s=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(s=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),u>=0?(a=(e.min.z-f.z)*u,c=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,c=(e.min.z-f.z)*u),i>c||a>r)||((a>i||i!==i)&&(i=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,qn)!==null}intersectTriangle(e,t,i,r,s){aa.subVectors(t,e),Hs.subVectors(i,e),la.crossVectors(aa,Hs);let o=this.direction.dot(la),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;hi.subVectors(this.origin,e);const c=a*this.direction.dot(Hs.crossVectors(hi,Hs));if(c<0)return null;const l=a*this.direction.dot(aa.cross(hi));if(l<0||c+l>o)return null;const h=-a*hi.dot(la);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class lt{constructor(e,t,i,r,s,o,a,c,l,h,u,f,p,g,_,m){lt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,c,l,h,u,f,p,g,_,m)}set(e,t,i,r,s,o,a,c,l,h,u,f,p,g,_,m){const d=this.elements;return d[0]=e,d[4]=t,d[8]=i,d[12]=r,d[1]=s,d[5]=o,d[9]=a,d[13]=c,d[2]=l,d[6]=h,d[10]=u,d[14]=f,d[3]=p,d[7]=g,d[11]=_,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new lt().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,r=1/or.setFromMatrixColumn(e,0).length(),s=1/or.setFromMatrixColumn(e,1).length(),o=1/or.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(r),l=Math.sin(r),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){const f=o*h,p=o*u,g=a*h,_=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=p+g*l,t[5]=f-_*l,t[9]=-a*c,t[2]=_-f*l,t[6]=g+p*l,t[10]=o*c}else if(e.order==="YXZ"){const f=c*h,p=c*u,g=l*h,_=l*u;t[0]=f+_*a,t[4]=g*a-p,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=p*a-g,t[6]=_+f*a,t[10]=o*c}else if(e.order==="ZXY"){const f=c*h,p=c*u,g=l*h,_=l*u;t[0]=f-_*a,t[4]=-o*u,t[8]=g+p*a,t[1]=p+g*a,t[5]=o*h,t[9]=_-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){const f=o*h,p=o*u,g=a*h,_=a*u;t[0]=c*h,t[4]=g*l-p,t[8]=f*l+_,t[1]=c*u,t[5]=_*l+f,t[9]=p*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){const f=o*c,p=o*l,g=a*c,_=a*l;t[0]=c*h,t[4]=_-f*u,t[8]=g*u+p,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=p*u+g,t[10]=f-_*u}else if(e.order==="XZY"){const f=o*c,p=o*l,g=a*c,_=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=f*u+_,t[5]=o*h,t[9]=p*u-g,t[2]=g*u-p,t[6]=a*h,t[10]=_*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Mp,e,Sp)}lookAt(e,t,i){const r=this.elements;return un.subVectors(e,t),un.lengthSq()===0&&(un.z=1),un.normalize(),fi.crossVectors(i,un),fi.lengthSq()===0&&(Math.abs(i.z)===1?un.x+=1e-4:un.z+=1e-4,un.normalize(),fi.crossVectors(i,un)),fi.normalize(),Vs.crossVectors(un,fi),r[0]=fi.x,r[4]=Vs.x,r[8]=un.x,r[1]=fi.y,r[5]=Vs.y,r[9]=un.y,r[2]=fi.z,r[6]=Vs.z,r[10]=un.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],u=i[5],f=i[9],p=i[13],g=i[2],_=i[6],m=i[10],d=i[14],x=i[3],M=i[7],v=i[11],T=i[15],w=r[0],A=r[4],D=r[8],b=r[12],y=r[1],C=r[5],U=r[9],H=r[13],q=r[2],Y=r[6],j=r[10],Q=r[14],X=r[3],ue=r[7],me=r[11],Te=r[15];return s[0]=o*w+a*y+c*q+l*X,s[4]=o*A+a*C+c*Y+l*ue,s[8]=o*D+a*U+c*j+l*me,s[12]=o*b+a*H+c*Q+l*Te,s[1]=h*w+u*y+f*q+p*X,s[5]=h*A+u*C+f*Y+p*ue,s[9]=h*D+u*U+f*j+p*me,s[13]=h*b+u*H+f*Q+p*Te,s[2]=g*w+_*y+m*q+d*X,s[6]=g*A+_*C+m*Y+d*ue,s[10]=g*D+_*U+m*j+d*me,s[14]=g*b+_*H+m*Q+d*Te,s[3]=x*w+M*y+v*q+T*X,s[7]=x*A+M*C+v*Y+T*ue,s[11]=x*D+M*U+v*j+T*me,s[15]=x*b+M*H+v*Q+T*Te,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],f=e[10],p=e[14],g=e[3],_=e[7],m=e[11],d=e[15];return g*(+s*c*u-r*l*u-s*a*f+i*l*f+r*a*p-i*c*p)+_*(+t*c*p-t*l*f+s*o*f-r*o*p+r*l*h-s*c*h)+m*(+t*l*u-t*a*p-s*o*u+i*o*p+s*a*h-i*l*h)+d*(-r*a*h-t*c*u+t*a*f+r*o*u-i*o*f+i*c*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],f=e[10],p=e[11],g=e[12],_=e[13],m=e[14],d=e[15],x=u*m*l-_*f*l+_*c*p-a*m*p-u*c*d+a*f*d,M=g*f*l-h*m*l-g*c*p+o*m*p+h*c*d-o*f*d,v=h*_*l-g*u*l+g*a*p-o*_*p-h*a*d+o*u*d,T=g*u*c-h*_*c-g*a*f+o*_*f+h*a*m-o*u*m,w=t*x+i*M+r*v+s*T;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/w;return e[0]=x*A,e[1]=(_*f*s-u*m*s-_*r*p+i*m*p+u*r*d-i*f*d)*A,e[2]=(a*m*s-_*c*s+_*r*l-i*m*l-a*r*d+i*c*d)*A,e[3]=(u*c*s-a*f*s-u*r*l+i*f*l+a*r*p-i*c*p)*A,e[4]=M*A,e[5]=(h*m*s-g*f*s+g*r*p-t*m*p-h*r*d+t*f*d)*A,e[6]=(g*c*s-o*m*s-g*r*l+t*m*l+o*r*d-t*c*d)*A,e[7]=(o*f*s-h*c*s+h*r*l-t*f*l-o*r*p+t*c*p)*A,e[8]=v*A,e[9]=(g*u*s-h*_*s-g*i*p+t*_*p+h*i*d-t*u*d)*A,e[10]=(o*_*s-g*a*s+g*i*l-t*_*l-o*i*d+t*a*d)*A,e[11]=(h*a*s-o*u*s-h*i*l+t*u*l+o*i*p-t*a*p)*A,e[12]=T*A,e[13]=(h*_*r-g*u*r+g*i*f-t*_*f-h*i*m+t*u*m)*A,e[14]=(g*a*r-o*_*r-g*i*c+t*_*c+o*i*m-t*a*m)*A,e[15]=(o*u*r-h*a*r+h*i*c-t*u*c-o*i*f+t*a*f)*A,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,c=e.z,l=s*o,h=s*a;return this.set(l*o+i,l*a-r*c,l*c+r*a,0,l*a+r*c,h*a+i,h*c-r*o,0,l*c-r*a,h*c+r*o,s*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,o=t._y,a=t._z,c=t._w,l=s+s,h=o+o,u=a+a,f=s*l,p=s*h,g=s*u,_=o*h,m=o*u,d=a*u,x=c*l,M=c*h,v=c*u,T=i.x,w=i.y,A=i.z;return r[0]=(1-(_+d))*T,r[1]=(p+v)*T,r[2]=(g-M)*T,r[3]=0,r[4]=(p-v)*w,r[5]=(1-(f+d))*w,r[6]=(m+x)*w,r[7]=0,r[8]=(g+M)*A,r[9]=(m-x)*A,r[10]=(1-(f+_))*A,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;let s=or.set(r[0],r[1],r[2]).length();const o=or.set(r[4],r[5],r[6]).length(),a=or.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],En.copy(this);const l=1/s,h=1/o,u=1/a;return En.elements[0]*=l,En.elements[1]*=l,En.elements[2]*=l,En.elements[4]*=h,En.elements[5]*=h,En.elements[6]*=h,En.elements[8]*=u,En.elements[9]*=u,En.elements[10]*=u,t.setFromRotationMatrix(En),i.x=s,i.y=o,i.z=a,this}makePerspective(e,t,i,r,s,o,a=kn,c=!1){const l=this.elements,h=2*s/(t-e),u=2*s/(i-r),f=(t+e)/(t-e),p=(i+r)/(i-r);let g,_;if(c)g=s/(o-s),_=o*s/(o-s);else if(a===kn)g=-(o+s)/(o-s),_=-2*o*s/(o-s);else if(a===yo)g=-o/(o-s),_=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=kn,c=!1){const l=this.elements,h=2/(t-e),u=2/(i-r),f=-(t+e)/(t-e),p=-(i+r)/(i-r);let g,_;if(c)g=1/(o-s),_=o/(o-s);else if(a===kn)g=-2/(o-s),_=-(o+s)/(o-s);else if(a===yo)g=-1/(o-s),_=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const or=new N,En=new lt,Mp=new N(0,0,0),Sp=new N(1,1,1),fi=new N,Vs=new N,un=new N,tu=new lt,nu=new Cs;class Mn{constructor(e=0,t=0,i=0,r=Mn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],h=r[9],u=r[2],f=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(Ke(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ke(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ke(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Ke(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Ke(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Ke(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return tu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(tu,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return nu.setFromEuler(this),this.setFromQuaternion(nu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Mn.DEFAULT_ORDER="XYZ";class uc{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let yp=0;const iu=new N,ar=new Cs,Yn=new lt,Gs=new N,Zr=new N,Ep=new N,bp=new Cs,ru=new N(1,0,0),su=new N(0,1,0),ou=new N(0,0,1),au={type:"added"},Tp={type:"removed"},lr={type:"childadded",child:null},ca={type:"childremoved",child:null};class Rt extends Hr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:yp++}),this.uuid=Vr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Rt.DEFAULT_UP.clone();const e=new N,t=new Mn,i=new Cs,r=new N(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new lt},normalMatrix:{value:new We}}),this.matrix=new lt,this.matrixWorld=new lt,this.matrixAutoUpdate=Rt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Rt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new uc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ar.setFromAxisAngle(e,t),this.quaternion.multiply(ar),this}rotateOnWorldAxis(e,t){return ar.setFromAxisAngle(e,t),this.quaternion.premultiply(ar),this}rotateX(e){return this.rotateOnAxis(ru,e)}rotateY(e){return this.rotateOnAxis(su,e)}rotateZ(e){return this.rotateOnAxis(ou,e)}translateOnAxis(e,t){return iu.copy(e).applyQuaternion(this.quaternion),this.position.add(iu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ru,e)}translateY(e){return this.translateOnAxis(su,e)}translateZ(e){return this.translateOnAxis(ou,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Yn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Gs.copy(e):Gs.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),Zr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Yn.lookAt(Zr,Gs,this.up):Yn.lookAt(Gs,Zr,this.up),this.quaternion.setFromRotationMatrix(Yn),r&&(Yn.extractRotation(r.matrixWorld),ar.setFromRotationMatrix(Yn),this.quaternion.premultiply(ar.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(au),lr.child=e,this.dispatchEvent(lr),lr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Tp),ca.child=e,this.dispatchEvent(ca),ca.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Yn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Yn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Yn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(au),lr.child=e,this.dispatchEvent(lr),lr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zr,e,Ep),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zr,bp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];s(e.shapes,u)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(e.materials,this.material[c]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];r.animations.push(s(e.animations,c))}}if(t){const a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),p=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=r,i;function o(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}}Rt.DEFAULT_UP=new N(0,1,0);Rt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Rt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const bn=new N,$n=new N,ua=new N,jn=new N,cr=new N,ur=new N,lu=new N,ha=new N,fa=new N,da=new N,pa=new Tt,ma=new Tt,ga=new Tt;class wn{constructor(e=new N,t=new N,i=new N){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),bn.subVectors(e,t),r.cross(bn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){bn.subVectors(r,t),$n.subVectors(i,t),ua.subVectors(e,t);const o=bn.dot(bn),a=bn.dot($n),c=bn.dot(ua),l=$n.dot($n),h=$n.dot(ua),u=o*l-a*a;if(u===0)return s.set(0,0,0),null;const f=1/u,p=(l*c-a*h)*f,g=(o*h-a*c)*f;return s.set(1-p-g,g,p)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,jn)===null?!1:jn.x>=0&&jn.y>=0&&jn.x+jn.y<=1}static getInterpolation(e,t,i,r,s,o,a,c){return this.getBarycoord(e,t,i,r,jn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,jn.x),c.addScaledVector(o,jn.y),c.addScaledVector(a,jn.z),c)}static getInterpolatedAttribute(e,t,i,r,s,o){return pa.setScalar(0),ma.setScalar(0),ga.setScalar(0),pa.fromBufferAttribute(e,t),ma.fromBufferAttribute(e,i),ga.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(pa,s.x),o.addScaledVector(ma,s.y),o.addScaledVector(ga,s.z),o}static isFrontFacing(e,t,i,r){return bn.subVectors(i,t),$n.subVectors(e,t),bn.cross($n).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return bn.subVectors(this.c,this.b),$n.subVectors(this.a,this.b),bn.cross($n).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return wn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return wn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return wn.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return wn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return wn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let o,a;cr.subVectors(r,i),ur.subVectors(s,i),ha.subVectors(e,i);const c=cr.dot(ha),l=ur.dot(ha);if(c<=0&&l<=0)return t.copy(i);fa.subVectors(e,r);const h=cr.dot(fa),u=ur.dot(fa);if(h>=0&&u<=h)return t.copy(r);const f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(i).addScaledVector(cr,o);da.subVectors(e,s);const p=cr.dot(da),g=ur.dot(da);if(g>=0&&p<=g)return t.copy(s);const _=p*l-c*g;if(_<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(i).addScaledVector(ur,a);const m=h*g-p*u;if(m<=0&&u-h>=0&&p-g>=0)return lu.subVectors(s,r),a=(u-h)/(u-h+(p-g)),t.copy(r).addScaledVector(lu,a);const d=1/(m+_+f);return o=_*d,a=f*d,t.copy(i).addScaledVector(cr,o).addScaledVector(ur,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Bh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},di={h:0,s:0,l:0},Ws={h:0,s:0,l:0};function _a(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class $e{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=tn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,tt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=tt.workingColorSpace){return this.r=e,this.g=t,this.b=i,tt.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=tt.workingColorSpace){if(e=ac(e,1),t=Ke(t,0,1),i=Ke(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=_a(o,s,e+1/3),this.g=_a(o,s,e),this.b=_a(o,s,e-1/3)}return tt.colorSpaceToWorking(this,r),this}setStyle(e,t=tn){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=tn){const i=Bh[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ni(e.r),this.g=ni(e.g),this.b=ni(e.b),this}copyLinearToSRGB(e){return this.r=Ar(e.r),this.g=Ar(e.g),this.b=Ar(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=tn){return tt.workingToColorSpace(Ht.copy(this),e),Math.round(Ke(Ht.r*255,0,255))*65536+Math.round(Ke(Ht.g*255,0,255))*256+Math.round(Ke(Ht.b*255,0,255))}getHexString(e=tn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=tt.workingColorSpace){tt.workingToColorSpace(Ht.copy(this),t);const i=Ht.r,r=Ht.g,s=Ht.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let c,l;const h=(a+o)/2;if(a===o)c=0,l=0;else{const u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case i:c=(r-s)/u+(r<s?6:0);break;case r:c=(s-i)/u+2;break;case s:c=(i-r)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=tt.workingColorSpace){return tt.workingToColorSpace(Ht.copy(this),t),e.r=Ht.r,e.g=Ht.g,e.b=Ht.b,e}getStyle(e=tn){tt.workingToColorSpace(Ht.copy(this),e);const t=Ht.r,i=Ht.g,r=Ht.b;return e!==tn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(di),this.setHSL(di.h+e,di.s+t,di.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(di),e.getHSL(Ws);const i=ds(di.h,Ws.h,t),r=ds(di.s,Ws.s,t),s=ds(di.l,Ws.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ht=new $e;$e.NAMES=Bh;let wp=0;class Gr extends Hr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:wp++}),this.uuid=Vr(),this.name="",this.type="Material",this.blending=wr,this.side=Ri,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Va,this.blendDst=Ga,this.blendEquation=Bi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $e(0,0,0),this.blendAlpha=0,this.depthFunc=Lr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Yc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=tr,this.stencilZFail=tr,this.stencilZPass=tr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==wr&&(i.blending=this.blending),this.side!==Ri&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Va&&(i.blendSrc=this.blendSrc),this.blendDst!==Ga&&(i.blendDst=this.blendDst),this.blendEquation!==Bi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Lr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Yc&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==tr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==tr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==tr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const c=s[a];delete c.metadata,o.push(c)}return o}if(t){const s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class on extends Gr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new $e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.combine=Ql,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Pt=new N,Xs=new je;let Ap=0;class Dn{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ap++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=$c,this.updateRanges=[],this.gpuType=Bn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Xs.fromBufferAttribute(this,t),Xs.applyMatrix3(e),this.setXY(t,Xs.x,Xs.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Pt.fromBufferAttribute(this,t),Pt.applyMatrix3(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Pt.fromBufferAttribute(this,t),Pt.applyMatrix4(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Pt.fromBufferAttribute(this,t),Pt.applyNormalMatrix(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Pt.fromBufferAttribute(this,t),Pt.transformDirection(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=gr(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=jt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=gr(t,this.array)),t}setX(e,t){return this.normalized&&(t=jt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=gr(t,this.array)),t}setY(e,t){return this.normalized&&(t=jt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=gr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=jt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=gr(t,this.array)),t}setW(e,t){return this.normalized&&(t=jt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=jt(t,this.array),i=jt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=jt(t,this.array),i=jt(i,this.array),r=jt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=jt(t,this.array),i=jt(i,this.array),r=jt(r,this.array),s=jt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==$c&&(e.usage=this.usage),e}}class kh extends Dn{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Hh extends Dn{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class St extends Dn{constructor(e,t,i){super(new Float32Array(e),t,i)}}let Rp=0;const _n=new lt,va=new Rt,hr=new N,hn=new oi,Kr=new oi,Ft=new N;class an extends Hr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Rp++}),this.uuid=Vr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Oh(e)?Hh:kh)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new We().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return _n.makeRotationFromQuaternion(e),this.applyMatrix4(_n),this}rotateX(e){return _n.makeRotationX(e),this.applyMatrix4(_n),this}rotateY(e){return _n.makeRotationY(e),this.applyMatrix4(_n),this}rotateZ(e){return _n.makeRotationZ(e),this.applyMatrix4(_n),this}translate(e,t,i){return _n.makeTranslation(e,t,i),this.applyMatrix4(_n),this}scale(e,t,i){return _n.makeScale(e,t,i),this.applyMatrix4(_n),this}lookAt(e){return va.lookAt(e),va.updateMatrix(),this.applyMatrix4(va.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(hr).negate(),this.translate(hr.x,hr.y,hr.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new St(i,3))}else{const i=Math.min(e.length,t.count);for(let r=0;r<i;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new oi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];hn.setFromBufferAttribute(s),this.morphTargetsRelative?(Ft.addVectors(this.boundingBox.min,hn.min),this.boundingBox.expandByPoint(Ft),Ft.addVectors(this.boundingBox.max,hn.max),this.boundingBox.expandByPoint(Ft)):(this.boundingBox.expandByPoint(hn.min),this.boundingBox.expandByPoint(hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Qi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){const i=this.boundingSphere.center;if(hn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const a=t[s];Kr.setFromBufferAttribute(a),this.morphTargetsRelative?(Ft.addVectors(hn.min,Kr.min),hn.expandByPoint(Ft),Ft.addVectors(hn.max,Kr.max),hn.expandByPoint(Ft)):(hn.expandByPoint(Kr.min),hn.expandByPoint(Kr.max))}hn.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)Ft.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Ft));if(t)for(let s=0,o=t.length;s<o;s++){const a=t[s],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Ft.fromBufferAttribute(a,l),c&&(hr.fromBufferAttribute(e,l),Ft.add(hr)),r=Math.max(r,i.distanceToSquared(Ft))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Dn(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let D=0;D<i.count;D++)a[D]=new N,c[D]=new N;const l=new N,h=new N,u=new N,f=new je,p=new je,g=new je,_=new N,m=new N;function d(D,b,y){l.fromBufferAttribute(i,D),h.fromBufferAttribute(i,b),u.fromBufferAttribute(i,y),f.fromBufferAttribute(s,D),p.fromBufferAttribute(s,b),g.fromBufferAttribute(s,y),h.sub(l),u.sub(l),p.sub(f),g.sub(f);const C=1/(p.x*g.y-g.x*p.y);isFinite(C)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(C),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(C),a[D].add(_),a[b].add(_),a[y].add(_),c[D].add(m),c[b].add(m),c[y].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let D=0,b=x.length;D<b;++D){const y=x[D],C=y.start,U=y.count;for(let H=C,q=C+U;H<q;H+=3)d(e.getX(H+0),e.getX(H+1),e.getX(H+2))}const M=new N,v=new N,T=new N,w=new N;function A(D){T.fromBufferAttribute(r,D),w.copy(T);const b=a[D];M.copy(b),M.sub(T.multiplyScalar(T.dot(b))).normalize(),v.crossVectors(w,b);const C=v.dot(c[D])<0?-1:1;o.setXYZW(D,M.x,M.y,M.z,C)}for(let D=0,b=x.length;D<b;++D){const y=x[D],C=y.start,U=y.count;for(let H=C,q=C+U;H<q;H+=3)A(e.getX(H+0)),A(e.getX(H+1)),A(e.getX(H+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Dn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,p=i.count;f<p;f++)i.setXYZ(f,0,0,0);const r=new N,s=new N,o=new N,a=new N,c=new N,l=new N,h=new N,u=new N;if(e)for(let f=0,p=e.count;f<p;f+=3){const g=e.getX(f+0),_=e.getX(f+1),m=e.getX(f+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,_),o.fromBufferAttribute(t,m),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,_),l.fromBufferAttribute(i,m),a.add(h),c.add(h),l.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(_,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,p=t.count;f<p;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Ft.fromBufferAttribute(e,t),Ft.normalize(),e.setXYZ(t,Ft.x,Ft.y,Ft.z)}toNonIndexed(){function e(a,c){const l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h);let p=0,g=0;for(let _=0,m=c.length;_<m;_++){a.isInterleavedBufferAttribute?p=c[_]*a.data.stride+a.offset:p=c[_]*h;for(let d=0;d<h;d++)f[g++]=l[p++]}return new Dn(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new an,i=this.index.array,r=this.attributes;for(const a in r){const c=r[a],l=e(c,i);t.setAttribute(a,l)}const s=this.morphAttributes;for(const a in s){const c=[],l=s[a];for(let h=0,u=l.length;h<u;h++){const f=l[h],p=e(f,i);c.push(p)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const c in i){const l=i[c];e.data.attributes[c]=l.toJSON(e.data)}const r={};let s=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){const p=l[u];h.push(p.toJSON(e.data))}h.length>0&&(r[c]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const l in r){const h=r[l];this.setAttribute(l,h.clone(t))}const s=e.morphAttributes;for(const l in s){const h=[],u=s[l];for(let f=0,p=u.length;f<p;f++)h.push(u[f].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let l=0,h=o.length;l<h;l++){const u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const cu=new lt,Li=new cc,qs=new Qi,uu=new N,Ys=new N,$s=new N,js=new N,xa=new N,Zs=new N,hu=new N,Ks=new N;class Dt extends Rt{constructor(e=new an,t=new on){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){Zs.set(0,0,0);for(let c=0,l=s.length;c<l;c++){const h=a[c],u=s[c];h!==0&&(xa.fromBufferAttribute(u,e),o?Zs.addScaledVector(xa,h):Zs.addScaledVector(xa.sub(t),h))}t.add(Zs)}return t}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),qs.copy(i.boundingSphere),qs.applyMatrix4(s),Li.copy(e.ray).recast(e.near),!(qs.containsPoint(Li.origin)===!1&&(Li.intersectSphere(qs,uu)===null||Li.origin.distanceToSquared(uu)>(e.far-e.near)**2))&&(cu.copy(s).invert(),Li.copy(e.ray).applyMatrix4(cu),!(i.boundingBox!==null&&Li.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Li)))}_computeIntersections(e,t,i){let r;const s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,f=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){const m=f[g],d=o[m.materialIndex],x=Math.max(m.start,p.start),M=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let v=x,T=M;v<T;v+=3){const w=a.getX(v),A=a.getX(v+1),D=a.getX(v+2);r=Js(this,d,e,i,l,h,u,w,A,D),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const g=Math.max(0,p.start),_=Math.min(a.count,p.start+p.count);for(let m=g,d=_;m<d;m+=3){const x=a.getX(m),M=a.getX(m+1),v=a.getX(m+2);r=Js(this,o,e,i,l,h,u,x,M,v),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){const m=f[g],d=o[m.materialIndex],x=Math.max(m.start,p.start),M=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let v=x,T=M;v<T;v+=3){const w=v,A=v+1,D=v+2;r=Js(this,d,e,i,l,h,u,w,A,D),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const g=Math.max(0,p.start),_=Math.min(c.count,p.start+p.count);for(let m=g,d=_;m<d;m+=3){const x=m,M=m+1,v=m+2;r=Js(this,o,e,i,l,h,u,x,M,v),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}}function Cp(n,e,t,i,r,s,o,a){let c;if(e.side===sn?c=i.intersectTriangle(o,s,r,!0,a):c=i.intersectTriangle(r,s,o,e.side===Ri,a),c===null)return null;Ks.copy(a),Ks.applyMatrix4(n.matrixWorld);const l=t.ray.origin.distanceTo(Ks);return l<t.near||l>t.far?null:{distance:l,point:Ks.clone(),object:n}}function Js(n,e,t,i,r,s,o,a,c,l){n.getVertexPosition(a,Ys),n.getVertexPosition(c,$s),n.getVertexPosition(l,js);const h=Cp(n,e,t,i,Ys,$s,js,hu);if(h){const u=new N;wn.getBarycoord(hu,Ys,$s,js,u),r&&(h.uv=wn.getInterpolatedAttribute(r,a,c,l,u,new je)),s&&(h.uv1=wn.getInterpolatedAttribute(s,a,c,l,u,new je)),o&&(h.normal=wn.getInterpolatedAttribute(o,a,c,l,u,new N),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const f={a,b:c,c:l,normal:new N,materialIndex:0};wn.getNormal(Ys,$s,js,f.normal),h.face=f,h.barycoord=u}return h}class Gn extends an{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const c=[],l=[],h=[],u=[];let f=0,p=0;g("z","y","x",-1,-1,i,t,e,o,s,0),g("z","y","x",1,-1,i,t,-e,o,s,1),g("x","z","y",1,1,e,i,t,r,o,2),g("x","z","y",1,-1,e,i,-t,r,o,3),g("x","y","z",1,-1,e,t,i,r,s,4),g("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(c),this.setAttribute("position",new St(l,3)),this.setAttribute("normal",new St(h,3)),this.setAttribute("uv",new St(u,2));function g(_,m,d,x,M,v,T,w,A,D,b){const y=v/A,C=T/D,U=v/2,H=T/2,q=w/2,Y=A+1,j=D+1;let Q=0,X=0;const ue=new N;for(let me=0;me<j;me++){const Te=me*C-H;for(let Xe=0;Xe<Y;Xe++){const ot=Xe*y-U;ue[_]=ot*x,ue[m]=Te*M,ue[d]=q,l.push(ue.x,ue.y,ue.z),ue[_]=0,ue[m]=0,ue[d]=w>0?1:-1,h.push(ue.x,ue.y,ue.z),u.push(Xe/A),u.push(1-me/D),Q+=1}}for(let me=0;me<D;me++)for(let Te=0;Te<A;Te++){const Xe=f+Te+Y*me,ot=f+Te+Y*(me+1),ft=f+(Te+1)+Y*(me+1),Qe=f+(Te+1)+Y*me;c.push(Xe,ot,Qe),c.push(ot,ft,Qe),X+=6}a.addGroup(p,X,b),p+=X,f+=Q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Gn(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Or(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function Zt(n){const e={};for(let t=0;t<n.length;t++){const i=Or(n[t]);for(const r in i)e[r]=i[r]}return e}function Pp(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Vh(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:tt.workingColorSpace}const Ip={clone:Or,merge:Zt};var Dp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Lp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ai extends Gr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Dp,this.fragmentShader=Lp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Or(e.uniforms),this.uniformsGroups=Pp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class Gh extends Rt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new lt,this.projectionMatrix=new lt,this.projectionMatrixInverse=new lt,this.coordinateSystem=kn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const pi=new N,fu=new je,du=new je;class vn extends Gh{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=ys*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(fs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ys*2*Math.atan(Math.tan(fs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){pi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(pi.x,pi.y).multiplyScalar(-e/pi.z),pi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(pi.x,pi.y).multiplyScalar(-e/pi.z)}getViewSize(e,t){return this.getViewBounds(e,fu,du),t.subVectors(du,fu)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(fs*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,t-=o.offsetY*i/l,r*=o.width/c,i*=o.height/l}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const fr=-90,dr=1;class Up extends Rt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new vn(fr,dr,e,t);r.layers=this.layers,this.add(r);const s=new vn(fr,dr,e,t);s.layers=this.layers,this.add(s);const o=new vn(fr,dr,e,t);o.layers=this.layers,this.add(o);const a=new vn(fr,dr,e,t);a.layers=this.layers,this.add(a);const c=new vn(fr,dr,e,t);c.layers=this.layers,this.add(c);const l=new vn(fr,dr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,c]=t;for(const l of t)this.remove(l);if(e===kn)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===yo)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,c,l,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,o),e.setRenderTarget(i,2,r),e.render(t,a),e.setRenderTarget(i,3,r),e.render(t,c),e.setRenderTarget(i,4,r),e.render(t,l),i.texture.generateMipmaps=_,e.setRenderTarget(i,5,r),e.render(t,h),e.setRenderTarget(u,f,p),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class Wh extends Wt{constructor(e=[],t=Ur,i,r,s,o,a,c,l,h){super(e,t,i,r,s,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Np extends si{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Wh(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Gn(5,5,5),s=new ai({name:"CubemapFromEquirect",uniforms:Or(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:sn,blending:wi});s.uniforms.tEquirect.value=t;const o=new Dt(r,s),a=t.minFilter;return t.minFilter===Yi&&(t.minFilter=Rn),new Up(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}}class as extends Rt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Fp={type:"move"};class Ma{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new as,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new as,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new as,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(const _ of e.hand.values()){const m=t.getJointPose(_,i),d=this._getHandJoint(l,_);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),p=.02,g=.005;l.inputState.pinching&&f>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Fp)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new as;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}class hc{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new $e(e),this.density=t}clone(){return new hc(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class fc extends Rt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Mn,this.environmentIntensity=1,this.environmentRotation=new Mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Xh extends Wt{constructor(e=null,t=1,i=1,r,s,o,a,c,l=pn,h=pn,u,f){super(null,o,a,c,l,h,r,s,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class pu extends Dn{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const pr=new lt,mu=new lt,Qs=[],gu=new oi,Op=new lt,Jr=new Dt,Qr=new Qi;class li extends Dt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new pu(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,Op)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new oi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,pr),gu.copy(e.boundingBox).applyMatrix4(pr),this.boundingBox.union(gu)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Qi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,pr),Qr.copy(e.boundingSphere).applyMatrix4(pr),this.boundingSphere.union(Qr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=e*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(e,t){const i=this.matrixWorld,r=this.count;if(Jr.geometry=this.geometry,Jr.material=this.material,Jr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Qr.copy(this.boundingSphere),Qr.applyMatrix4(i),e.ray.intersectsSphere(Qr)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,pr),mu.multiplyMatrices(i,pr),Jr.matrixWorld=mu,Jr.raycast(e,Qs);for(let o=0,a=Qs.length;o<a;o++){const c=Qs[o];c.instanceId=s,c.object=this,t.push(c)}Qs.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new pu(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Xh(new Float32Array(r*this.count),r,this.count,Bo,Bn));const s=this.morphTexture.source.data.data;let o=0;for(let l=0;l<i.length;l++)o+=i[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=r*e;s[c]=a,s.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Sa=new N,zp=new N,Bp=new We;class _i{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=Sa.subVectors(i,t).cross(zp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(Sa),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||Bp.getNormalMatrix(e),r=this.coplanarPoint(Sa).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ui=new Qi,kp=new je(.5,.5),eo=new N;class ko{constructor(e=new _i,t=new _i,i=new _i,r=new _i,s=new _i,o=new _i){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=kn,i=!1){const r=this.planes,s=e.elements,o=s[0],a=s[1],c=s[2],l=s[3],h=s[4],u=s[5],f=s[6],p=s[7],g=s[8],_=s[9],m=s[10],d=s[11],x=s[12],M=s[13],v=s[14],T=s[15];if(r[0].setComponents(l-o,p-h,d-g,T-x).normalize(),r[1].setComponents(l+o,p+h,d+g,T+x).normalize(),r[2].setComponents(l+a,p+u,d+_,T+M).normalize(),r[3].setComponents(l-a,p-u,d-_,T-M).normalize(),i)r[4].setComponents(c,f,m,v).normalize(),r[5].setComponents(l-c,p-f,d-m,T-v).normalize();else if(r[4].setComponents(l-c,p-f,d-m,T-v).normalize(),t===kn)r[5].setComponents(l+c,p+f,d+m,T+v).normalize();else if(t===yo)r[5].setComponents(c,f,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ui.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ui.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ui)}intersectsSprite(e){Ui.center.set(0,0,0);const t=kp.distanceTo(e.center);return Ui.radius=.7071067811865476+t,Ui.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ui)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(eo.x=r.normal.x>0?e.max.x:e.min.x,eo.y=r.normal.y>0?e.max.y:e.min.y,eo.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(eo)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class dc extends Wt{constructor(e,t,i,r,s,o,a,c,l){super(e,t,i,r,s,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ho extends Wt{constructor(e,t,i=Ji,r,s,o,a=pn,c=pn,l,h=Ms,u=1){if(h!==Ms&&h!==Ss)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:u};super(f,r,s,o,a,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new lc(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class qh extends Wt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Ps extends an{constructor(e=1,t=1,i=1,r=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};const l=this;r=Math.floor(r),s=Math.floor(s);const h=[],u=[],f=[],p=[];let g=0;const _=[],m=i/2;let d=0;x(),o===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new St(u,3)),this.setAttribute("normal",new St(f,3)),this.setAttribute("uv",new St(p,2));function x(){const v=new N,T=new N;let w=0;const A=(t-e)/i;for(let D=0;D<=s;D++){const b=[],y=D/s,C=y*(t-e)+e;for(let U=0;U<=r;U++){const H=U/r,q=H*c+a,Y=Math.sin(q),j=Math.cos(q);T.x=C*Y,T.y=-y*i+m,T.z=C*j,u.push(T.x,T.y,T.z),v.set(Y,A,j).normalize(),f.push(v.x,v.y,v.z),p.push(H,1-y),b.push(g++)}_.push(b)}for(let D=0;D<r;D++)for(let b=0;b<s;b++){const y=_[b][D],C=_[b+1][D],U=_[b+1][D+1],H=_[b][D+1];(e>0||b!==0)&&(h.push(y,C,H),w+=3),(t>0||b!==s-1)&&(h.push(C,U,H),w+=3)}l.addGroup(d,w,0),d+=w}function M(v){const T=g,w=new je,A=new N;let D=0;const b=v===!0?e:t,y=v===!0?1:-1;for(let U=1;U<=r;U++)u.push(0,m*y,0),f.push(0,y,0),p.push(.5,.5),g++;const C=g;for(let U=0;U<=r;U++){const q=U/r*c+a,Y=Math.cos(q),j=Math.sin(q);A.x=b*j,A.y=m*y,A.z=b*Y,u.push(A.x,A.y,A.z),f.push(0,y,0),w.x=Y*.5+.5,w.y=j*.5*y+.5,p.push(w.x,w.y),g++}for(let U=0;U<r;U++){const H=T+U,q=C+U;v===!0?h.push(q,q+1,H):h.push(q+1,q,H),D+=3}l.addGroup(d,D,v===!0?1:2),d+=D}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ps(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Is extends an{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};const s=[],o=[];a(r),l(i),h(),this.setAttribute("position",new St(s,3)),this.setAttribute("normal",new St(s.slice(),3)),this.setAttribute("uv",new St(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(x){const M=new N,v=new N,T=new N;for(let w=0;w<t.length;w+=3)p(t[w+0],M),p(t[w+1],v),p(t[w+2],T),c(M,v,T,x)}function c(x,M,v,T){const w=T+1,A=[];for(let D=0;D<=w;D++){A[D]=[];const b=x.clone().lerp(v,D/w),y=M.clone().lerp(v,D/w),C=w-D;for(let U=0;U<=C;U++)U===0&&D===w?A[D][U]=b:A[D][U]=b.clone().lerp(y,U/C)}for(let D=0;D<w;D++)for(let b=0;b<2*(w-D)-1;b++){const y=Math.floor(b/2);b%2===0?(f(A[D][y+1]),f(A[D+1][y]),f(A[D][y])):(f(A[D][y+1]),f(A[D+1][y+1]),f(A[D+1][y]))}}function l(x){const M=new N;for(let v=0;v<s.length;v+=3)M.x=s[v+0],M.y=s[v+1],M.z=s[v+2],M.normalize().multiplyScalar(x),s[v+0]=M.x,s[v+1]=M.y,s[v+2]=M.z}function h(){const x=new N;for(let M=0;M<s.length;M+=3){x.x=s[M+0],x.y=s[M+1],x.z=s[M+2];const v=m(x)/2/Math.PI+.5,T=d(x)/Math.PI+.5;o.push(v,1-T)}g(),u()}function u(){for(let x=0;x<o.length;x+=6){const M=o[x+0],v=o[x+2],T=o[x+4],w=Math.max(M,v,T),A=Math.min(M,v,T);w>.9&&A<.1&&(M<.2&&(o[x+0]+=1),v<.2&&(o[x+2]+=1),T<.2&&(o[x+4]+=1))}}function f(x){s.push(x.x,x.y,x.z)}function p(x,M){const v=x*3;M.x=e[v+0],M.y=e[v+1],M.z=e[v+2]}function g(){const x=new N,M=new N,v=new N,T=new N,w=new je,A=new je,D=new je;for(let b=0,y=0;b<s.length;b+=9,y+=6){x.set(s[b+0],s[b+1],s[b+2]),M.set(s[b+3],s[b+4],s[b+5]),v.set(s[b+6],s[b+7],s[b+8]),w.set(o[y+0],o[y+1]),A.set(o[y+2],o[y+3]),D.set(o[y+4],o[y+5]),T.copy(x).add(M).add(v).divideScalar(3);const C=m(T);_(w,y+0,x,C),_(A,y+2,M,C),_(D,y+4,v,C)}}function _(x,M,v,T){T<0&&x.x===1&&(o[M]=x.x-1),v.x===0&&v.z===0&&(o[M]=T/2/Math.PI+.5)}function m(x){return Math.atan2(x.z,-x.x)}function d(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Is(e.vertices,e.indices,e.radius,e.details)}}class pc extends Is{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,r=1/i,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-i,0,-r,i,0,r,-i,0,r,i,-r,-i,0,-r,i,0,r,-i,0,r,i,0,-i,0,-r,i,0,-r,-i,0,r,i,0,r],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new pc(e.radius,e.detail)}}class mc extends Is{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new mc(e.radius,e.detail)}}class gc extends Is{constructor(e=1,t=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,r,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new gc(e.radius,e.detail)}}class Sn extends an{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,o=t/2,a=Math.floor(i),c=Math.floor(r),l=a+1,h=c+1,u=e/a,f=t/c,p=[],g=[],_=[],m=[];for(let d=0;d<h;d++){const x=d*f-o;for(let M=0;M<l;M++){const v=M*u-s;g.push(v,-x,0),_.push(0,0,1),m.push(M/a),m.push(1-d/c)}}for(let d=0;d<c;d++)for(let x=0;x<a;x++){const M=x+l*d,v=x+l*(d+1),T=x+1+l*(d+1),w=x+1+l*d;p.push(M,v,w),p.push(v,T,w)}this.setIndex(p),this.setAttribute("position",new St(g,3)),this.setAttribute("normal",new St(_,3)),this.setAttribute("uv",new St(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Sn(e.width,e.height,e.widthSegments,e.heightSegments)}}class Ds extends an{constructor(e=.5,t=1,i=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:o},i=Math.max(3,i),r=Math.max(1,r);const a=[],c=[],l=[],h=[];let u=e;const f=(t-e)/r,p=new N,g=new je;for(let _=0;_<=r;_++){for(let m=0;m<=i;m++){const d=s+m/i*o;p.x=u*Math.cos(d),p.y=u*Math.sin(d),c.push(p.x,p.y,p.z),l.push(0,0,1),g.x=(p.x/t+1)/2,g.y=(p.y/t+1)/2,h.push(g.x,g.y)}u+=f}for(let _=0;_<r;_++){const m=_*(i+1);for(let d=0;d<i;d++){const x=d+m,M=x,v=x+i+1,T=x+i+2,w=x+1;a.push(M,v,w),a.push(v,T,w)}}this.setIndex(a),this.setAttribute("position",new St(c,3)),this.setAttribute("normal",new St(l,3)),this.setAttribute("uv",new St(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ds(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Vo extends an{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const c=Math.min(o+a,Math.PI);let l=0;const h=[],u=new N,f=new N,p=[],g=[],_=[],m=[];for(let d=0;d<=i;d++){const x=[],M=d/i;let v=0;d===0&&o===0?v=.5/t:d===i&&c===Math.PI&&(v=-.5/t);for(let T=0;T<=t;T++){const w=T/t;u.x=-e*Math.cos(r+w*s)*Math.sin(o+M*a),u.y=e*Math.cos(o+M*a),u.z=e*Math.sin(r+w*s)*Math.sin(o+M*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),_.push(f.x,f.y,f.z),m.push(w+v,1-M),x.push(l++)}h.push(x)}for(let d=0;d<i;d++)for(let x=0;x<t;x++){const M=h[d][x+1],v=h[d][x],T=h[d+1][x],w=h[d+1][x+1];(d!==0||o>0)&&p.push(M,v,w),(d!==i-1||c<Math.PI)&&p.push(v,T,w)}this.setIndex(p),this.setAttribute("position",new St(g,3)),this.setAttribute("normal",new St(_,3)),this.setAttribute("uv",new St(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Vo(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Go extends an{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s},i=Math.floor(i),r=Math.floor(r);const o=[],a=[],c=[],l=[],h=new N,u=new N,f=new N;for(let p=0;p<=i;p++)for(let g=0;g<=r;g++){const _=g/r*s,m=p/i*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(_),u.y=(e+t*Math.cos(m))*Math.sin(_),u.z=t*Math.sin(m),a.push(u.x,u.y,u.z),h.x=e*Math.cos(_),h.y=e*Math.sin(_),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(g/r),l.push(p/i)}for(let p=1;p<=i;p++)for(let g=1;g<=r;g++){const _=(r+1)*p+g-1,m=(r+1)*(p-1)+g-1,d=(r+1)*(p-1)+g,x=(r+1)*p+g;o.push(_,m,x),o.push(m,d,x)}this.setIndex(o),this.setAttribute("position",new St(a,3)),this.setAttribute("normal",new St(c,3)),this.setAttribute("uv",new St(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Go(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Yh extends Gr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new $e(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=oc,this.normalScale=new je(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class _c extends Gr{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new $e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=oc,this.normalScale=new je(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.combine=Ql,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Hp extends Gr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=zd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Vp extends Gr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class $h extends Rt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new $e(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class jh extends $h{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Rt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new $e(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const ya=new lt,_u=new N,vu=new N;class Gp{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new je(512,512),this.mapType=Vn,this.map=null,this.mapPass=null,this.matrix=new lt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ko,this._frameExtents=new je(1,1),this._viewportCount=1,this._viewports=[new Tt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;_u.setFromMatrixPosition(e.matrixWorld),t.position.copy(_u),vu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(vu),t.updateMatrixWorld(),ya.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ya,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(ya)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class Zh extends Gh{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,o=i+e,a=r+t,c=r-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Wp extends Gp{constructor(){super(new Zh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Xp extends $h{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Rt.DEFAULT_UP),this.updateMatrix(),this.target=new Rt,this.shadow=new Wp}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class qp extends vn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}const xu=new lt;class Yp{constructor(e,t,i=0,r=1/0){this.ray=new cc(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new uc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return xu.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(xu),this}intersectObject(e,t=!0,i=[]){return Cl(e,this,i,t),i.sort(Mu),i}intersectObjects(e,t=!0,i=[]){for(let r=0,s=e.length;r<s;r++)Cl(e[r],this,i,t);return i.sort(Mu),i}}function Mu(n,e){return n.distance-e.distance}function Cl(n,e,t,i){let r=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(r=!1),r===!0&&i===!0){const s=n.children;for(let o=0,a=s.length;o<a;o++)Cl(s[o],e,t,!0)}}function Su(n,e,t,i){const r=$p(i);switch(t){case Lh:return n*e;case Bo:return n*e/r.components*r.byteLength;case ic:return n*e/r.components*r.byteLength;case Nh:return n*e*2/r.components*r.byteLength;case rc:return n*e*2/r.components*r.byteLength;case Uh:return n*e*3/r.components*r.byteLength;case Cn:return n*e*4/r.components*r.byteLength;case sc:return n*e*4/r.components*r.byteLength;case ao:case lo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case co:case uo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case nl:case rl:return Math.max(n,16)*Math.max(e,8)/4;case tl:case il:return Math.max(n,8)*Math.max(e,8)/2;case sl:case ol:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case al:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ll:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case cl:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case ul:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case hl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case fl:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case dl:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case pl:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case ml:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case gl:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case _l:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case vl:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case xl:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Ml:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Sl:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case yl:case El:case bl:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Tl:case wl:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Al:case Rl:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function $p(n){switch(n){case Vn:case Ch:return{byteLength:1,components:1};case vs:case Ph:case Rs:return{byteLength:2,components:1};case tc:case nc:return{byteLength:2,components:4};case Ji:case ec:case Bn:return{byteLength:4,components:1};case Ih:case Dh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Jl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Jl);function Kh(){let n=null,e=!1,t=null,i=null;function r(s,o){t(s,o),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function jp(n){const e=new WeakMap;function t(a,c){const l=a.array,h=a.usage,u=l.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,l,h),a.onUploadCallback();let p;if(l instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=n.SHORT;else if(l instanceof Uint32Array)p=n.UNSIGNED_INT;else if(l instanceof Int32Array)p=n.INT;else if(l instanceof Int8Array)p=n.BYTE;else if(l instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,c,l){const h=c.array,u=c.updateRanges;if(n.bindBuffer(l,a),u.length===0)n.bufferSubData(l,0,h);else{u.sort((p,g)=>p.start-g.start);let f=0;for(let p=1;p<u.length;p++){const g=u[f],_=u[p];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++f,u[f]=_)}u.length=f+1;for(let p=0,g=u.length;p<g;p++){const _=u[p];n.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=e.get(a);c&&(n.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:r,remove:s,update:o}}var Zp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Kp=`#ifdef USE_ALPHAHASH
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
#endif`,Jp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Qp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,em=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,tm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,nm=`#ifdef USE_AOMAP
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
#endif`,im=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,rm=`#ifdef USE_BATCHING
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
#endif`,sm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,om=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,am=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,lm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,cm=`#ifdef USE_IRIDESCENCE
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
#endif`,um=`#ifdef USE_BUMPMAP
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
#endif`,hm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,fm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,dm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,pm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,mm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,gm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,_m=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,vm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,xm=`#define PI 3.141592653589793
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
} // validated`,Mm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Sm=`vec3 transformedNormal = objectNormal;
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
#endif`,ym=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Em=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,bm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Tm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,wm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Am=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Rm=`#ifdef USE_ENVMAP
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
#endif`,Cm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Pm=`#ifdef USE_ENVMAP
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
#endif`,Im=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Dm=`#ifdef USE_ENVMAP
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
#endif`,Lm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Um=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Nm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Fm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Om=`#ifdef USE_GRADIENTMAP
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
}`,zm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Bm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,km=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Hm=`uniform bool receiveShadow;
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
#endif`,Vm=`#ifdef USE_ENVMAP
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
#endif`,Gm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Wm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Xm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,qm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ym=`PhysicalMaterial material;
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
#endif`,$m=`struct PhysicalMaterial {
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
}`,jm=`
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
#endif`,Zm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Km=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Jm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Qm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,e0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,t0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,n0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,i0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,r0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,s0=`#if defined( USE_POINTS_UV )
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
#endif`,o0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,a0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,l0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,c0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,u0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,h0=`#ifdef USE_MORPHTARGETS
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
#endif`,f0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,d0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,p0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,m0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,g0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,v0=`#ifdef USE_NORMALMAP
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
#endif`,x0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,M0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,S0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,y0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,E0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,b0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,T0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,w0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,A0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,R0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,C0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,P0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,I0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,D0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,L0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,U0=`float getShadowMask() {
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
}`,N0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,F0=`#ifdef USE_SKINNING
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
#endif`,O0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,z0=`#ifdef USE_SKINNING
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
#endif`,B0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,k0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,H0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,V0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,G0=`#ifdef USE_TRANSMISSION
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
#endif`,W0=`#ifdef USE_TRANSMISSION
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
#endif`,X0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,q0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Y0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const j0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Z0=`uniform sampler2D t2D;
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
}`,K0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,J0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Q0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,eg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tg=`#include <common>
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
}`,ng=`#if DEPTH_PACKING == 3200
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
}`,ig=`#define DISTANCE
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
}`,rg=`#define DISTANCE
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
}`,sg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,og=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ag=`uniform float scale;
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
}`,lg=`uniform vec3 diffuse;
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
}`,cg=`#include <common>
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
}`,ug=`uniform vec3 diffuse;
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
}`,hg=`#define LAMBERT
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
}`,fg=`#define LAMBERT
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
}`,dg=`#define MATCAP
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
}`,pg=`#define MATCAP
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
}`,mg=`#define NORMAL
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
}`,gg=`#define NORMAL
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
}`,_g=`#define PHONG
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
}`,vg=`#define PHONG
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
}`,xg=`#define STANDARD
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
}`,Mg=`#define STANDARD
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
}`,Sg=`#define TOON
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
}`,yg=`#define TOON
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
}`,Eg=`uniform float size;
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
}`,bg=`uniform vec3 diffuse;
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
}`,Tg=`#include <common>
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
}`,wg=`uniform vec3 color;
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
}`,Ag=`uniform float rotation;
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
}`,Rg=`uniform vec3 diffuse;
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
}`,Ye={alphahash_fragment:Zp,alphahash_pars_fragment:Kp,alphamap_fragment:Jp,alphamap_pars_fragment:Qp,alphatest_fragment:em,alphatest_pars_fragment:tm,aomap_fragment:nm,aomap_pars_fragment:im,batching_pars_vertex:rm,batching_vertex:sm,begin_vertex:om,beginnormal_vertex:am,bsdfs:lm,iridescence_fragment:cm,bumpmap_pars_fragment:um,clipping_planes_fragment:hm,clipping_planes_pars_fragment:fm,clipping_planes_pars_vertex:dm,clipping_planes_vertex:pm,color_fragment:mm,color_pars_fragment:gm,color_pars_vertex:_m,color_vertex:vm,common:xm,cube_uv_reflection_fragment:Mm,defaultnormal_vertex:Sm,displacementmap_pars_vertex:ym,displacementmap_vertex:Em,emissivemap_fragment:bm,emissivemap_pars_fragment:Tm,colorspace_fragment:wm,colorspace_pars_fragment:Am,envmap_fragment:Rm,envmap_common_pars_fragment:Cm,envmap_pars_fragment:Pm,envmap_pars_vertex:Im,envmap_physical_pars_fragment:Vm,envmap_vertex:Dm,fog_vertex:Lm,fog_pars_vertex:Um,fog_fragment:Nm,fog_pars_fragment:Fm,gradientmap_pars_fragment:Om,lightmap_pars_fragment:zm,lights_lambert_fragment:Bm,lights_lambert_pars_fragment:km,lights_pars_begin:Hm,lights_toon_fragment:Gm,lights_toon_pars_fragment:Wm,lights_phong_fragment:Xm,lights_phong_pars_fragment:qm,lights_physical_fragment:Ym,lights_physical_pars_fragment:$m,lights_fragment_begin:jm,lights_fragment_maps:Zm,lights_fragment_end:Km,logdepthbuf_fragment:Jm,logdepthbuf_pars_fragment:Qm,logdepthbuf_pars_vertex:e0,logdepthbuf_vertex:t0,map_fragment:n0,map_pars_fragment:i0,map_particle_fragment:r0,map_particle_pars_fragment:s0,metalnessmap_fragment:o0,metalnessmap_pars_fragment:a0,morphinstance_vertex:l0,morphcolor_vertex:c0,morphnormal_vertex:u0,morphtarget_pars_vertex:h0,morphtarget_vertex:f0,normal_fragment_begin:d0,normal_fragment_maps:p0,normal_pars_fragment:m0,normal_pars_vertex:g0,normal_vertex:_0,normalmap_pars_fragment:v0,clearcoat_normal_fragment_begin:x0,clearcoat_normal_fragment_maps:M0,clearcoat_pars_fragment:S0,iridescence_pars_fragment:y0,opaque_fragment:E0,packing:b0,premultiplied_alpha_fragment:T0,project_vertex:w0,dithering_fragment:A0,dithering_pars_fragment:R0,roughnessmap_fragment:C0,roughnessmap_pars_fragment:P0,shadowmap_pars_fragment:I0,shadowmap_pars_vertex:D0,shadowmap_vertex:L0,shadowmask_pars_fragment:U0,skinbase_vertex:N0,skinning_pars_vertex:F0,skinning_vertex:O0,skinnormal_vertex:z0,specularmap_fragment:B0,specularmap_pars_fragment:k0,tonemapping_fragment:H0,tonemapping_pars_fragment:V0,transmission_fragment:G0,transmission_pars_fragment:W0,uv_pars_fragment:X0,uv_pars_vertex:q0,uv_vertex:Y0,worldpos_vertex:$0,background_vert:j0,background_frag:Z0,backgroundCube_vert:K0,backgroundCube_frag:J0,cube_vert:Q0,cube_frag:eg,depth_vert:tg,depth_frag:ng,distanceRGBA_vert:ig,distanceRGBA_frag:rg,equirect_vert:sg,equirect_frag:og,linedashed_vert:ag,linedashed_frag:lg,meshbasic_vert:cg,meshbasic_frag:ug,meshlambert_vert:hg,meshlambert_frag:fg,meshmatcap_vert:dg,meshmatcap_frag:pg,meshnormal_vert:mg,meshnormal_frag:gg,meshphong_vert:_g,meshphong_frag:vg,meshphysical_vert:xg,meshphysical_frag:Mg,meshtoon_vert:Sg,meshtoon_frag:yg,points_vert:Eg,points_frag:bg,shadow_vert:Tg,shadow_frag:wg,sprite_vert:Ag,sprite_frag:Rg},he={common:{diffuse:{value:new $e(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new We}},envmap:{envMap:{value:null},envMapRotation:{value:new We},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new We}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new We}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new We},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new We},normalScale:{value:new je(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new We},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new We}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new We}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new We}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $e(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new $e(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0},uvTransform:{value:new We}},sprite:{diffuse:{value:new $e(16777215)},opacity:{value:1},center:{value:new je(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}}},Nn={basic:{uniforms:Zt([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.fog]),vertexShader:Ye.meshbasic_vert,fragmentShader:Ye.meshbasic_frag},lambert:{uniforms:Zt([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new $e(0)}}]),vertexShader:Ye.meshlambert_vert,fragmentShader:Ye.meshlambert_frag},phong:{uniforms:Zt([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new $e(0)},specular:{value:new $e(1118481)},shininess:{value:30}}]),vertexShader:Ye.meshphong_vert,fragmentShader:Ye.meshphong_frag},standard:{uniforms:Zt([he.common,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.roughnessmap,he.metalnessmap,he.fog,he.lights,{emissive:{value:new $e(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag},toon:{uniforms:Zt([he.common,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.gradientmap,he.fog,he.lights,{emissive:{value:new $e(0)}}]),vertexShader:Ye.meshtoon_vert,fragmentShader:Ye.meshtoon_frag},matcap:{uniforms:Zt([he.common,he.bumpmap,he.normalmap,he.displacementmap,he.fog,{matcap:{value:null}}]),vertexShader:Ye.meshmatcap_vert,fragmentShader:Ye.meshmatcap_frag},points:{uniforms:Zt([he.points,he.fog]),vertexShader:Ye.points_vert,fragmentShader:Ye.points_frag},dashed:{uniforms:Zt([he.common,he.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ye.linedashed_vert,fragmentShader:Ye.linedashed_frag},depth:{uniforms:Zt([he.common,he.displacementmap]),vertexShader:Ye.depth_vert,fragmentShader:Ye.depth_frag},normal:{uniforms:Zt([he.common,he.bumpmap,he.normalmap,he.displacementmap,{opacity:{value:1}}]),vertexShader:Ye.meshnormal_vert,fragmentShader:Ye.meshnormal_frag},sprite:{uniforms:Zt([he.sprite,he.fog]),vertexShader:Ye.sprite_vert,fragmentShader:Ye.sprite_frag},background:{uniforms:{uvTransform:{value:new We},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ye.background_vert,fragmentShader:Ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new We}},vertexShader:Ye.backgroundCube_vert,fragmentShader:Ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ye.cube_vert,fragmentShader:Ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ye.equirect_vert,fragmentShader:Ye.equirect_frag},distanceRGBA:{uniforms:Zt([he.common,he.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ye.distanceRGBA_vert,fragmentShader:Ye.distanceRGBA_frag},shadow:{uniforms:Zt([he.lights,he.fog,{color:{value:new $e(0)},opacity:{value:1}}]),vertexShader:Ye.shadow_vert,fragmentShader:Ye.shadow_frag}};Nn.physical={uniforms:Zt([Nn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new We},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new We},clearcoatNormalScale:{value:new je(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new We},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new We},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new We},sheen:{value:0},sheenColor:{value:new $e(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new We},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new We},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new We},transmissionSamplerSize:{value:new je},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new We},attenuationDistance:{value:0},attenuationColor:{value:new $e(0)},specularColor:{value:new $e(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new We},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new We},anisotropyVector:{value:new je},anisotropyMap:{value:null},anisotropyMapTransform:{value:new We}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag};const to={r:0,b:0,g:0},Ni=new Mn,Cg=new lt;function Pg(n,e,t,i,r,s,o){const a=new $e(0);let c=s===!0?0:1,l,h,u=null,f=0,p=null;function g(M){let v=M.isScene===!0?M.background:null;return v&&v.isTexture&&(v=(M.backgroundBlurriness>0?t:e).get(v)),v}function _(M){let v=!1;const T=g(M);T===null?d(a,c):T&&T.isColor&&(d(T,1),v=!0);const w=n.xr.getEnvironmentBlendMode();w==="additive"?i.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(M,v){const T=g(v);T&&(T.isCubeTexture||T.mapping===zo)?(h===void 0&&(h=new Dt(new Gn(1,1,1),new ai({name:"BackgroundCubeMaterial",uniforms:Or(Nn.backgroundCube.uniforms),vertexShader:Nn.backgroundCube.vertexShader,fragmentShader:Nn.backgroundCube.fragmentShader,side:sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,A,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),Ni.copy(v.backgroundRotation),Ni.x*=-1,Ni.y*=-1,Ni.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Ni.y*=-1,Ni.z*=-1),h.material.uniforms.envMap.value=T,h.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Cg.makeRotationFromEuler(Ni)),h.material.toneMapped=tt.getTransfer(T.colorSpace)!==ut,(u!==T||f!==T.version||p!==n.toneMapping)&&(h.material.needsUpdate=!0,u=T,f=T.version,p=n.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):T&&T.isTexture&&(l===void 0&&(l=new Dt(new Sn(2,2),new ai({name:"BackgroundMaterial",uniforms:Or(Nn.background.uniforms),vertexShader:Nn.background.vertexShader,fragmentShader:Nn.background.fragmentShader,side:Ri,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=T,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=tt.getTransfer(T.colorSpace)!==ut,T.matrixAutoUpdate===!0&&T.updateMatrix(),l.material.uniforms.uvTransform.value.copy(T.matrix),(u!==T||f!==T.version||p!==n.toneMapping)&&(l.material.needsUpdate=!0,u=T,f=T.version,p=n.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function d(M,v){M.getRGB(to,Vh(n)),i.buffers.color.setClear(to.r,to.g,to.b,v,o)}function x(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,v=1){a.set(M),c=v,d(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(M){c=M,d(a,c)},render:_,addToRenderList:m,dispose:x}}function Ig(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=f(null);let s=r,o=!1;function a(y,C,U,H,q){let Y=!1;const j=u(H,U,C);s!==j&&(s=j,l(s.object)),Y=p(y,H,U,q),Y&&g(y,H,U,q),q!==null&&e.update(q,n.ELEMENT_ARRAY_BUFFER),(Y||o)&&(o=!1,v(y,C,U,H),q!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(q).buffer))}function c(){return n.createVertexArray()}function l(y){return n.bindVertexArray(y)}function h(y){return n.deleteVertexArray(y)}function u(y,C,U){const H=U.wireframe===!0;let q=i[y.id];q===void 0&&(q={},i[y.id]=q);let Y=q[C.id];Y===void 0&&(Y={},q[C.id]=Y);let j=Y[H];return j===void 0&&(j=f(c()),Y[H]=j),j}function f(y){const C=[],U=[],H=[];for(let q=0;q<t;q++)C[q]=0,U[q]=0,H[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:U,attributeDivisors:H,object:y,attributes:{},index:null}}function p(y,C,U,H){const q=s.attributes,Y=C.attributes;let j=0;const Q=U.getAttributes();for(const X in Q)if(Q[X].location>=0){const me=q[X];let Te=Y[X];if(Te===void 0&&(X==="instanceMatrix"&&y.instanceMatrix&&(Te=y.instanceMatrix),X==="instanceColor"&&y.instanceColor&&(Te=y.instanceColor)),me===void 0||me.attribute!==Te||Te&&me.data!==Te.data)return!0;j++}return s.attributesNum!==j||s.index!==H}function g(y,C,U,H){const q={},Y=C.attributes;let j=0;const Q=U.getAttributes();for(const X in Q)if(Q[X].location>=0){let me=Y[X];me===void 0&&(X==="instanceMatrix"&&y.instanceMatrix&&(me=y.instanceMatrix),X==="instanceColor"&&y.instanceColor&&(me=y.instanceColor));const Te={};Te.attribute=me,me&&me.data&&(Te.data=me.data),q[X]=Te,j++}s.attributes=q,s.attributesNum=j,s.index=H}function _(){const y=s.newAttributes;for(let C=0,U=y.length;C<U;C++)y[C]=0}function m(y){d(y,0)}function d(y,C){const U=s.newAttributes,H=s.enabledAttributes,q=s.attributeDivisors;U[y]=1,H[y]===0&&(n.enableVertexAttribArray(y),H[y]=1),q[y]!==C&&(n.vertexAttribDivisor(y,C),q[y]=C)}function x(){const y=s.newAttributes,C=s.enabledAttributes;for(let U=0,H=C.length;U<H;U++)C[U]!==y[U]&&(n.disableVertexAttribArray(U),C[U]=0)}function M(y,C,U,H,q,Y,j){j===!0?n.vertexAttribIPointer(y,C,U,q,Y):n.vertexAttribPointer(y,C,U,H,q,Y)}function v(y,C,U,H){_();const q=H.attributes,Y=U.getAttributes(),j=C.defaultAttributeValues;for(const Q in Y){const X=Y[Q];if(X.location>=0){let ue=q[Q];if(ue===void 0&&(Q==="instanceMatrix"&&y.instanceMatrix&&(ue=y.instanceMatrix),Q==="instanceColor"&&y.instanceColor&&(ue=y.instanceColor)),ue!==void 0){const me=ue.normalized,Te=ue.itemSize,Xe=e.get(ue);if(Xe===void 0)continue;const ot=Xe.buffer,ft=Xe.type,Qe=Xe.bytesPerElement,K=ft===n.INT||ft===n.UNSIGNED_INT||ue.gpuType===ec;if(ue.isInterleavedBufferAttribute){const te=ue.data,xe=te.stride,ze=ue.offset;if(te.isInstancedInterleavedBuffer){for(let Ce=0;Ce<X.locationSize;Ce++)d(X.location+Ce,te.meshPerAttribute);y.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let Ce=0;Ce<X.locationSize;Ce++)m(X.location+Ce);n.bindBuffer(n.ARRAY_BUFFER,ot);for(let Ce=0;Ce<X.locationSize;Ce++)M(X.location+Ce,Te/X.locationSize,ft,me,xe*Qe,(ze+Te/X.locationSize*Ce)*Qe,K)}else{if(ue.isInstancedBufferAttribute){for(let te=0;te<X.locationSize;te++)d(X.location+te,ue.meshPerAttribute);y.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let te=0;te<X.locationSize;te++)m(X.location+te);n.bindBuffer(n.ARRAY_BUFFER,ot);for(let te=0;te<X.locationSize;te++)M(X.location+te,Te/X.locationSize,ft,me,Te*Qe,Te/X.locationSize*te*Qe,K)}}else if(j!==void 0){const me=j[Q];if(me!==void 0)switch(me.length){case 2:n.vertexAttrib2fv(X.location,me);break;case 3:n.vertexAttrib3fv(X.location,me);break;case 4:n.vertexAttrib4fv(X.location,me);break;default:n.vertexAttrib1fv(X.location,me)}}}}x()}function T(){D();for(const y in i){const C=i[y];for(const U in C){const H=C[U];for(const q in H)h(H[q].object),delete H[q];delete C[U]}delete i[y]}}function w(y){if(i[y.id]===void 0)return;const C=i[y.id];for(const U in C){const H=C[U];for(const q in H)h(H[q].object),delete H[q];delete C[U]}delete i[y.id]}function A(y){for(const C in i){const U=i[C];if(U[y.id]===void 0)continue;const H=U[y.id];for(const q in H)h(H[q].object),delete H[q];delete U[y.id]}}function D(){b(),o=!0,s!==r&&(s=r,l(s.object))}function b(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:D,resetDefaultState:b,dispose:T,releaseStatesOfGeometry:w,releaseStatesOfProgram:A,initAttributes:_,enableAttribute:m,disableUnusedAttributes:x}}function Dg(n,e,t){let i;function r(l){i=l}function s(l,h){n.drawArrays(i,l,h),t.update(h,i,1)}function o(l,h,u){u!==0&&(n.drawArraysInstanced(i,l,h,u),t.update(h,i,u))}function a(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g];t.update(p,i,1)}function c(l,h,u,f){if(u===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<l.length;g++)o(l[g],h[g],f[g]);else{p.multiDrawArraysInstancedWEBGL(i,l,0,h,0,f,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*f[_];t.update(g,i,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Lg(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const A=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(A){return!(A!==Cn&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){const D=A===Rs&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==Vn&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Bn&&!D)}function c(A){if(A==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),x=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,w=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:x,maxVaryings:M,maxFragmentUniforms:v,vertexTextures:T,maxSamples:w}}function Ug(n){const e=this;let t=null,i=0,r=!1,s=!1;const o=new _i,a=new We,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const p=u.length!==0||f||i!==0||r;return r=f,i=u.length,p},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,p){const g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,d=n.get(u);if(!r||g===null||g.length===0||s&&!m)s?h(null):l();else{const x=s?0:i,M=x*4;let v=d.clippingState||null;c.value=v,v=h(g,f,M,p);for(let T=0;T!==M;++T)v[T]=t[T];d.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,f,p,g){const _=u!==null?u.length:0;let m=null;if(_!==0){if(m=c.value,g!==!0||m===null){const d=p+_*4,x=f.matrixWorldInverse;a.getNormalMatrix(x),(m===null||m.length<d)&&(m=new Float32Array(d));for(let M=0,v=p;M!==_;++M,v+=4)o.copy(u[M]).applyMatrix4(x,a),o.normal.toArray(m,v),m[v+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function Ng(n){let e=new WeakMap;function t(o,a){return a===Ka?o.mapping=Ur:a===Ja&&(o.mapping=Nr),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===Ka||a===Ja)if(e.has(o)){const c=e.get(o).texture;return t(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new Np(c.height);return l.fromEquirectangularTexture(n,o),e.set(o,l),o.addEventListener("dispose",r),t(l.texture,o.mapping)}else return null}}return o}function r(o){const a=o.target;a.removeEventListener("dispose",r);const c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}const Mr=4,yu=[.125,.215,.35,.446,.526,.582],ki=20,Ea=new Zh,Eu=new $e;let ba=null,Ta=0,wa=0,Aa=!1;const Oi=(1+Math.sqrt(5))/2,mr=1/Oi,bu=[new N(-Oi,mr,0),new N(Oi,mr,0),new N(-mr,0,Oi),new N(mr,0,Oi),new N(0,Oi,-mr),new N(0,Oi,mr),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)],Fg=new N;class Tu{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100,s={}){const{size:o=256,position:a=Fg}=s;ba=this._renderer.getRenderTarget(),Ta=this._renderer.getActiveCubeFace(),wa=this._renderer.getActiveMipmapLevel(),Aa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,r,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ru(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Au(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ba,Ta,wa),this._renderer.xr.enabled=Aa,e.scissorTest=!1,no(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ur||e.mapping===Nr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ba=this._renderer.getRenderTarget(),Ta=this._renderer.getActiveCubeFace(),wa=this._renderer.getActiveMipmapLevel(),Aa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Rn,minFilter:Rn,generateMipmaps:!1,type:Rs,format:Cn,colorSpace:Fr,depthBuffer:!1},r=wu(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=wu(e,t,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Og(s)),this._blurMaterial=zg(s,e,t)}return r}_compileMaterial(e){const t=new Dt(this._lodPlanes[0],e);this._renderer.compile(t,Ea)}_sceneToCubeUV(e,t,i,r,s){const c=new vn(90,1,t,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,p=u.toneMapping;u.getClearColor(Eu),u.toneMapping=Ai,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(r),u.clearDepth(),u.setRenderTarget(null));const _=new on({name:"PMREM.Background",side:sn,depthWrite:!1,depthTest:!1}),m=new Dt(new Gn,_);let d=!1;const x=e.background;x?x.isColor&&(_.color.copy(x),e.background=null,d=!0):(_.color.copy(Eu),d=!0);for(let M=0;M<6;M++){const v=M%3;v===0?(c.up.set(0,l[M],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+h[M],s.y,s.z)):v===1?(c.up.set(0,0,l[M]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+h[M],s.z)):(c.up.set(0,l[M],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+h[M]));const T=this._cubeSize;no(r,v*T,M>2?T:0,T,T),u.setRenderTarget(r),d&&u.render(m,c),u.render(e,c)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=p,u.autoClear=f,e.background=x}_textureToCubeUV(e,t){const i=this._renderer,r=e.mapping===Ur||e.mapping===Nr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ru()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Au());const s=r?this._cubemapMaterial:this._equirectMaterial,o=new Dt(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;const c=this._cubeSize;no(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(o,Ea)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=bu[(r-s-1)%bu.length];this._blur(e,s-1,s,o,a)}t.autoClear=i}_blur(e,t,i,r,s){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,r,"latitudinal",s),this._halfBlur(o,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new Dt(this._lodPlanes[r],l),f=l.uniforms,p=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*ki-1),_=s/g,m=isFinite(s)?1+Math.floor(h*_):ki;m>ki&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ki}`);const d=[];let x=0;for(let A=0;A<ki;++A){const D=A/_,b=Math.exp(-D*D/2);d.push(b),A===0?x+=b:A<m&&(x+=2*b)}for(let A=0;A<d.length;A++)d[A]=d[A]/x;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=d,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:M}=this;f.dTheta.value=g,f.mipInt.value=M-i;const v=this._sizeLods[r],T=3*v*(r>M-Mr?r-M+Mr:0),w=4*(this._cubeSize-v);no(t,T,w,3*v,2*v),c.setRenderTarget(t),c.render(u,Ea)}}function Og(n){const e=[],t=[],i=[];let r=n;const s=n-Mr+1+yu.length;for(let o=0;o<s;o++){const a=Math.pow(2,r);t.push(a);let c=1/a;o>n-Mr?c=yu[o-n+Mr-1]:o===0&&(c=0),i.push(c);const l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,_=3,m=2,d=1,x=new Float32Array(_*g*p),M=new Float32Array(m*g*p),v=new Float32Array(d*g*p);for(let w=0;w<p;w++){const A=w%3*2/3-1,D=w>2?0:-1,b=[A,D,0,A+2/3,D,0,A+2/3,D+1,0,A,D,0,A+2/3,D+1,0,A,D+1,0];x.set(b,_*g*w),M.set(f,m*g*w);const y=[w,w,w,w,w,w];v.set(y,d*g*w)}const T=new an;T.setAttribute("position",new Dn(x,_)),T.setAttribute("uv",new Dn(M,m)),T.setAttribute("faceIndex",new Dn(v,d)),e.push(T),r>Mr&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function wu(n,e,t){const i=new si(n,e,t);return i.texture.mapping=zo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function no(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function zg(n,e,t){const i=new Float32Array(ki),r=new N(0,1,0);return new ai({name:"SphericalGaussianBlur",defines:{n:ki,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:vc(),fragmentShader:`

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
		`,blending:wi,depthTest:!1,depthWrite:!1})}function Au(){return new ai({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:vc(),fragmentShader:`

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
		`,blending:wi,depthTest:!1,depthWrite:!1})}function Ru(){return new ai({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:vc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:wi,depthTest:!1,depthWrite:!1})}function vc(){return`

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
	`}function Bg(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){const c=a.mapping,l=c===Ka||c===Ja,h=c===Ur||c===Nr;if(l||h){let u=e.get(a);const f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Tu(n)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{const p=a.image;return l&&p&&p.height>0||h&&p&&r(p)?(t===null&&(t=new Tu(n)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function r(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function s(a){const c=a.target;c.removeEventListener("dispose",s);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function kg(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&Es("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function Hg(n,e,t,i){const r={},s=new WeakMap;function o(u){const f=u.target;f.index!==null&&e.remove(f.index);for(const g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete r[f.id];const p=s.get(f);p&&(e.remove(p),s.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return r[f.id]===!0||(f.addEventListener("dispose",o),r[f.id]=!0,t.memory.geometries++),f}function c(u){const f=u.attributes;for(const p in f)e.update(f[p],n.ARRAY_BUFFER)}function l(u){const f=[],p=u.index,g=u.attributes.position;let _=0;if(p!==null){const x=p.array;_=p.version;for(let M=0,v=x.length;M<v;M+=3){const T=x[M+0],w=x[M+1],A=x[M+2];f.push(T,w,w,A,A,T)}}else if(g!==void 0){const x=g.array;_=g.version;for(let M=0,v=x.length/3-1;M<v;M+=3){const T=M+0,w=M+1,A=M+2;f.push(T,w,w,A,A,T)}}else return;const m=new(Oh(f)?Hh:kh)(f,1);m.version=_;const d=s.get(u);d&&e.remove(d),s.set(u,m)}function h(u){const f=s.get(u);if(f){const p=u.index;p!==null&&f.version<p.version&&l(u)}else l(u);return s.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function Vg(n,e,t){let i;function r(f){i=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function c(f,p){n.drawElements(i,p,s,f*o),t.update(p,i,1)}function l(f,p,g){g!==0&&(n.drawElementsInstanced(i,p,s,f*o,g),t.update(p,i,g))}function h(f,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,s,f,0,g);let m=0;for(let d=0;d<g;d++)m+=p[d];t.update(m,i,1)}function u(f,p,g,_){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<f.length;d++)l(f[d]/o,p[d],_[d]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,s,f,0,_,0,g);let d=0;for(let x=0;x<g;x++)d+=p[x]*_[x];t.update(d,i,1)}}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Gg(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function Wg(n,e,t){const i=new WeakMap,r=new Tt;function s(o,a,c){const l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let f=i.get(a);if(f===void 0||f.count!==u){let y=function(){D.dispose(),i.delete(a),a.removeEventListener("dispose",y)};var p=y;f!==void 0&&f.texture.dispose();const g=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,d=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],M=a.morphAttributes.color||[];let v=0;g===!0&&(v=1),_===!0&&(v=2),m===!0&&(v=3);let T=a.attributes.position.count*v,w=1;T>e.maxTextureSize&&(w=Math.ceil(T/e.maxTextureSize),T=e.maxTextureSize);const A=new Float32Array(T*w*4*u),D=new zh(A,T,w,u);D.type=Bn,D.needsUpdate=!0;const b=v*4;for(let C=0;C<u;C++){const U=d[C],H=x[C],q=M[C],Y=T*w*4*C;for(let j=0;j<U.count;j++){const Q=j*b;g===!0&&(r.fromBufferAttribute(U,j),A[Y+Q+0]=r.x,A[Y+Q+1]=r.y,A[Y+Q+2]=r.z,A[Y+Q+3]=0),_===!0&&(r.fromBufferAttribute(H,j),A[Y+Q+4]=r.x,A[Y+Q+5]=r.y,A[Y+Q+6]=r.z,A[Y+Q+7]=0),m===!0&&(r.fromBufferAttribute(q,j),A[Y+Q+8]=r.x,A[Y+Q+9]=r.y,A[Y+Q+10]=r.z,A[Y+Q+11]=q.itemSize===4?r.w:1)}}f={count:u,texture:D,size:new je(T,w)},i.set(a,f),a.addEventListener("dispose",y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let g=0;for(let m=0;m<l.length;m++)g+=l[m];const _=a.morphTargetsRelative?1:1-g;c.getUniforms().setValue(n,"morphTargetBaseInfluence",_),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:s}}function Xg(n,e,t,i){let r=new WeakMap;function s(c){const l=i.render.frame,h=c.geometry,u=e.get(c,h);if(r.get(u)!==l&&(e.update(u),r.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){const f=c.skeleton;r.get(f)!==l&&(f.update(),r.set(f,l))}return u}function o(){r=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:s,dispose:o}}const Jh=new Wt,Cu=new Ho(1,1),Qh=new zh,ef=new vp,tf=new Wh,Pu=[],Iu=[],Du=new Float32Array(16),Lu=new Float32Array(9),Uu=new Float32Array(4);function Wr(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=Pu[r];if(s===void 0&&(s=new Float32Array(r),Pu[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function Lt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Ut(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Wo(n,e){let t=Iu[e];t===void 0&&(t=new Int32Array(e),Iu[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function qg(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Yg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;n.uniform2fv(this.addr,e),Ut(t,e)}}function $g(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Lt(t,e))return;n.uniform3fv(this.addr,e),Ut(t,e)}}function jg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;n.uniform4fv(this.addr,e),Ut(t,e)}}function Zg(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Lt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Ut(t,e)}else{if(Lt(t,i))return;Uu.set(i),n.uniformMatrix2fv(this.addr,!1,Uu),Ut(t,i)}}function Kg(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Lt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Ut(t,e)}else{if(Lt(t,i))return;Lu.set(i),n.uniformMatrix3fv(this.addr,!1,Lu),Ut(t,i)}}function Jg(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Lt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Ut(t,e)}else{if(Lt(t,i))return;Du.set(i),n.uniformMatrix4fv(this.addr,!1,Du),Ut(t,i)}}function Qg(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function e_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;n.uniform2iv(this.addr,e),Ut(t,e)}}function t_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Lt(t,e))return;n.uniform3iv(this.addr,e),Ut(t,e)}}function n_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;n.uniform4iv(this.addr,e),Ut(t,e)}}function i_(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function r_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;n.uniform2uiv(this.addr,e),Ut(t,e)}}function s_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Lt(t,e))return;n.uniform3uiv(this.addr,e),Ut(t,e)}}function o_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;n.uniform4uiv(this.addr,e),Ut(t,e)}}function a_(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(Cu.compareFunction=Fh,s=Cu):s=Jh,t.setTexture2D(e||s,r)}function l_(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||ef,r)}function c_(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||tf,r)}function u_(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||Qh,r)}function h_(n){switch(n){case 5126:return qg;case 35664:return Yg;case 35665:return $g;case 35666:return jg;case 35674:return Zg;case 35675:return Kg;case 35676:return Jg;case 5124:case 35670:return Qg;case 35667:case 35671:return e_;case 35668:case 35672:return t_;case 35669:case 35673:return n_;case 5125:return i_;case 36294:return r_;case 36295:return s_;case 36296:return o_;case 35678:case 36198:case 36298:case 36306:case 35682:return a_;case 35679:case 36299:case 36307:return l_;case 35680:case 36300:case 36308:case 36293:return c_;case 36289:case 36303:case 36311:case 36292:return u_}}function f_(n,e){n.uniform1fv(this.addr,e)}function d_(n,e){const t=Wr(e,this.size,2);n.uniform2fv(this.addr,t)}function p_(n,e){const t=Wr(e,this.size,3);n.uniform3fv(this.addr,t)}function m_(n,e){const t=Wr(e,this.size,4);n.uniform4fv(this.addr,t)}function g_(n,e){const t=Wr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function __(n,e){const t=Wr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function v_(n,e){const t=Wr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function x_(n,e){n.uniform1iv(this.addr,e)}function M_(n,e){n.uniform2iv(this.addr,e)}function S_(n,e){n.uniform3iv(this.addr,e)}function y_(n,e){n.uniform4iv(this.addr,e)}function E_(n,e){n.uniform1uiv(this.addr,e)}function b_(n,e){n.uniform2uiv(this.addr,e)}function T_(n,e){n.uniform3uiv(this.addr,e)}function w_(n,e){n.uniform4uiv(this.addr,e)}function A_(n,e,t){const i=this.cache,r=e.length,s=Wo(t,r);Lt(i,s)||(n.uniform1iv(this.addr,s),Ut(i,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||Jh,s[o])}function R_(n,e,t){const i=this.cache,r=e.length,s=Wo(t,r);Lt(i,s)||(n.uniform1iv(this.addr,s),Ut(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||ef,s[o])}function C_(n,e,t){const i=this.cache,r=e.length,s=Wo(t,r);Lt(i,s)||(n.uniform1iv(this.addr,s),Ut(i,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||tf,s[o])}function P_(n,e,t){const i=this.cache,r=e.length,s=Wo(t,r);Lt(i,s)||(n.uniform1iv(this.addr,s),Ut(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||Qh,s[o])}function I_(n){switch(n){case 5126:return f_;case 35664:return d_;case 35665:return p_;case 35666:return m_;case 35674:return g_;case 35675:return __;case 35676:return v_;case 5124:case 35670:return x_;case 35667:case 35671:return M_;case 35668:case 35672:return S_;case 35669:case 35673:return y_;case 5125:return E_;case 36294:return b_;case 36295:return T_;case 36296:return w_;case 35678:case 36198:case 36298:case 36306:case 35682:return A_;case 35679:case 36299:case 36307:return R_;case 35680:case 36300:case 36308:case 36293:return C_;case 36289:case 36303:case 36311:case 36292:return P_}}class D_{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=h_(t.type)}}class L_{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=I_(t.type)}}class U_{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,t[a.id],i)}}}const Ra=/(\w+)(\])?(\[|\.)?/g;function Nu(n,e){n.seq.push(e),n.map[e.id]=e}function N_(n,e,t){const i=n.name,r=i.length;for(Ra.lastIndex=0;;){const s=Ra.exec(i),o=Ra.lastIndex;let a=s[1];const c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===r){Nu(t,l===void 0?new D_(a,n,e):new L_(a,n,e));break}else{let u=t.map[a];u===void 0&&(u=new U_(a),Nu(t,u)),t=u}}}class ho{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);N_(s,o,this)}}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){const a=t[s],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in t&&i.push(o)}return i}}function Fu(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const F_=37297;let O_=0;function z_(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}const Ou=new We;function B_(n){tt._getMatrix(Ou,tt.workingColorSpace,n);const e=`mat3( ${Ou.elements.map(t=>t.toFixed(4))} )`;switch(tt.getTransfer(n)){case So:return[e,"LinearTransferOETF"];case ut:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function zu(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+z_(n.getShaderSource(e),a)}else return s}function k_(n,e){const t=B_(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function H_(n,e){let t;switch(e){case Pd:t="Linear";break;case Id:t="Reinhard";break;case Dd:t="Cineon";break;case Ld:t="ACESFilmic";break;case Nd:t="AgX";break;case Fd:t="Neutral";break;case Ud:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const io=new N;function V_(){tt.getLuminanceCoefficients(io);const n=io.x.toFixed(4),e=io.y.toFixed(4),t=io.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function G_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ls).join(`
`)}function W_(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function X_(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),o=s.name;let a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function ls(n){return n!==""}function Bu(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function ku(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const q_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Pl(n){return n.replace(q_,$_)}const Y_=new Map;function $_(n,e){let t=Ye[e];if(t===void 0){const i=Y_.get(e);if(i!==void 0)t=Ye[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Pl(t)}const j_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Hu(n){return n.replace(j_,Z_)}function Z_(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Vu(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function K_(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Oo?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===cd?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Zn&&(e="SHADOWMAP_TYPE_VSM"),e}function J_(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Ur:case Nr:e="ENVMAP_TYPE_CUBE";break;case zo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Q_(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Nr&&(e="ENVMAP_MODE_REFRACTION"),e}function ev(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Ql:e="ENVMAP_BLENDING_MULTIPLY";break;case Rd:e="ENVMAP_BLENDING_MIX";break;case Cd:e="ENVMAP_BLENDING_ADD";break}return e}function tv(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function nv(n,e,t,i){const r=n.getContext(),s=t.defines;let o=t.vertexShader,a=t.fragmentShader;const c=K_(t),l=J_(t),h=Q_(t),u=ev(t),f=tv(t),p=G_(t),g=W_(s),_=r.createProgram();let m,d,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ls).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ls).join(`
`),d.length>0&&(d+=`
`)):(m=[Vu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ls).join(`
`),d=[Vu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ai?"#define TONE_MAPPING":"",t.toneMapping!==Ai?Ye.tonemapping_pars_fragment:"",t.toneMapping!==Ai?H_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ye.colorspace_pars_fragment,k_("linearToOutputTexel",t.outputColorSpace),V_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ls).join(`
`)),o=Pl(o),o=Bu(o,t),o=ku(o,t),a=Pl(a),a=Bu(a,t),a=ku(a,t),o=Hu(o),a=Hu(a),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",t.glslVersion===jc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===jc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);const M=x+m+o,v=x+d+a,T=Fu(r,r.VERTEX_SHADER,M),w=Fu(r,r.FRAGMENT_SHADER,v);r.attachShader(_,T),r.attachShader(_,w),t.index0AttributeName!==void 0?r.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(_,0,"position"),r.linkProgram(_);function A(C){if(n.debug.checkShaderErrors){const U=r.getProgramInfoLog(_)||"",H=r.getShaderInfoLog(T)||"",q=r.getShaderInfoLog(w)||"",Y=U.trim(),j=H.trim(),Q=q.trim();let X=!0,ue=!0;if(r.getProgramParameter(_,r.LINK_STATUS)===!1)if(X=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,_,T,w);else{const me=zu(r,T,"vertex"),Te=zu(r,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(_,r.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+Y+`
`+me+`
`+Te)}else Y!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Y):(j===""||Q==="")&&(ue=!1);ue&&(C.diagnostics={runnable:X,programLog:Y,vertexShader:{log:j,prefix:m},fragmentShader:{log:Q,prefix:d}})}r.deleteShader(T),r.deleteShader(w),D=new ho(r,_),b=X_(r,_)}let D;this.getUniforms=function(){return D===void 0&&A(this),D};let b;this.getAttributes=function(){return b===void 0&&A(this),b};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=r.getProgramParameter(_,F_)),y},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=O_++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=T,this.fragmentShader=w,this}let iv=0;class rv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new sv(e),t.set(e,i)),i}}class sv{constructor(e){this.id=iv++,this.code=e,this.usedTimes=0}}function ov(n,e,t,i,r,s,o){const a=new uc,c=new rv,l=new Set,h=[],u=r.logarithmicDepthBuffer,f=r.vertexTextures;let p=r.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(b){return l.add(b),b===0?"uv":`uv${b}`}function m(b,y,C,U,H){const q=U.fog,Y=H.geometry,j=b.isMeshStandardMaterial?U.environment:null,Q=(b.isMeshStandardMaterial?t:e).get(b.envMap||j),X=Q&&Q.mapping===zo?Q.image.height:null,ue=g[b.type];b.precision!==null&&(p=r.getMaxPrecision(b.precision),p!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",p,"instead."));const me=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,Te=me!==void 0?me.length:0;let Xe=0;Y.morphAttributes.position!==void 0&&(Xe=1),Y.morphAttributes.normal!==void 0&&(Xe=2),Y.morphAttributes.color!==void 0&&(Xe=3);let ot,ft,Qe,K;if(ue){const st=Nn[ue];ot=st.vertexShader,ft=st.fragmentShader}else ot=b.vertexShader,ft=b.fragmentShader,c.update(b),Qe=c.getVertexShaderID(b),K=c.getFragmentShaderID(b);const te=n.getRenderTarget(),xe=n.state.buffers.depth.getReversed(),ze=H.isInstancedMesh===!0,Ce=H.isBatchedMesh===!0,Je=!!b.map,Bt=!!b.matcap,P=!!Q,xt=!!b.aoMap,Ve=!!b.lightMap,Fe=!!b.bumpMap,ye=!!b.normalMap,Mt=!!b.displacementMap,Ee=!!b.emissiveMap,qe=!!b.metalnessMap,Nt=!!b.roughnessMap,wt=b.anisotropy>0,R=b.clearcoat>0,S=b.dispersion>0,B=b.iridescence>0,Z=b.sheen>0,ee=b.transmission>0,$=wt&&!!b.anisotropyMap,Re=R&&!!b.clearcoatMap,le=R&&!!b.clearcoatNormalMap,be=R&&!!b.clearcoatRoughnessMap,we=B&&!!b.iridescenceMap,se=B&&!!b.iridescenceThicknessMap,pe=Z&&!!b.sheenColorMap,Ne=Z&&!!b.sheenRoughnessMap,Ae=!!b.specularMap,fe=!!b.specularColorMap,Ge=!!b.specularIntensityMap,L=ee&&!!b.transmissionMap,oe=ee&&!!b.thicknessMap,ce=!!b.gradientMap,ve=!!b.alphaMap,ie=b.alphaTest>0,J=!!b.alphaHash,Se=!!b.extensions;let He=Ai;b.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(He=n.toneMapping);const mt={shaderID:ue,shaderType:b.type,shaderName:b.name,vertexShader:ot,fragmentShader:ft,defines:b.defines,customVertexShaderID:Qe,customFragmentShaderID:K,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:p,batching:Ce,batchingColor:Ce&&H._colorsTexture!==null,instancing:ze,instancingColor:ze&&H.instanceColor!==null,instancingMorph:ze&&H.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:te===null?n.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:Fr,alphaToCoverage:!!b.alphaToCoverage,map:Je,matcap:Bt,envMap:P,envMapMode:P&&Q.mapping,envMapCubeUVHeight:X,aoMap:xt,lightMap:Ve,bumpMap:Fe,normalMap:ye,displacementMap:f&&Mt,emissiveMap:Ee,normalMapObjectSpace:ye&&b.normalMapType===kd,normalMapTangentSpace:ye&&b.normalMapType===oc,metalnessMap:qe,roughnessMap:Nt,anisotropy:wt,anisotropyMap:$,clearcoat:R,clearcoatMap:Re,clearcoatNormalMap:le,clearcoatRoughnessMap:be,dispersion:S,iridescence:B,iridescenceMap:we,iridescenceThicknessMap:se,sheen:Z,sheenColorMap:pe,sheenRoughnessMap:Ne,specularMap:Ae,specularColorMap:fe,specularIntensityMap:Ge,transmission:ee,transmissionMap:L,thicknessMap:oe,gradientMap:ce,opaque:b.transparent===!1&&b.blending===wr&&b.alphaToCoverage===!1,alphaMap:ve,alphaTest:ie,alphaHash:J,combine:b.combine,mapUv:Je&&_(b.map.channel),aoMapUv:xt&&_(b.aoMap.channel),lightMapUv:Ve&&_(b.lightMap.channel),bumpMapUv:Fe&&_(b.bumpMap.channel),normalMapUv:ye&&_(b.normalMap.channel),displacementMapUv:Mt&&_(b.displacementMap.channel),emissiveMapUv:Ee&&_(b.emissiveMap.channel),metalnessMapUv:qe&&_(b.metalnessMap.channel),roughnessMapUv:Nt&&_(b.roughnessMap.channel),anisotropyMapUv:$&&_(b.anisotropyMap.channel),clearcoatMapUv:Re&&_(b.clearcoatMap.channel),clearcoatNormalMapUv:le&&_(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:be&&_(b.clearcoatRoughnessMap.channel),iridescenceMapUv:we&&_(b.iridescenceMap.channel),iridescenceThicknessMapUv:se&&_(b.iridescenceThicknessMap.channel),sheenColorMapUv:pe&&_(b.sheenColorMap.channel),sheenRoughnessMapUv:Ne&&_(b.sheenRoughnessMap.channel),specularMapUv:Ae&&_(b.specularMap.channel),specularColorMapUv:fe&&_(b.specularColorMap.channel),specularIntensityMapUv:Ge&&_(b.specularIntensityMap.channel),transmissionMapUv:L&&_(b.transmissionMap.channel),thicknessMapUv:oe&&_(b.thicknessMap.channel),alphaMapUv:ve&&_(b.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(ye||wt),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!Y.attributes.uv&&(Je||ve),fog:!!q,useFog:b.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:xe,skinning:H.isSkinnedMesh===!0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:Te,morphTextureStride:Xe,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:He,decodeVideoTexture:Je&&b.map.isVideoTexture===!0&&tt.getTransfer(b.map.colorSpace)===ut,decodeVideoTextureEmissive:Ee&&b.emissiveMap.isVideoTexture===!0&&tt.getTransfer(b.emissiveMap.colorSpace)===ut,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===zn,flipSided:b.side===sn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Se&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Se&&b.extensions.multiDraw===!0||Ce)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return mt.vertexUv1s=l.has(1),mt.vertexUv2s=l.has(2),mt.vertexUv3s=l.has(3),l.clear(),mt}function d(b){const y=[];if(b.shaderID?y.push(b.shaderID):(y.push(b.customVertexShaderID),y.push(b.customFragmentShaderID)),b.defines!==void 0)for(const C in b.defines)y.push(C),y.push(b.defines[C]);return b.isRawShaderMaterial===!1&&(x(y,b),M(y,b),y.push(n.outputColorSpace)),y.push(b.customProgramCacheKey),y.join()}function x(b,y){b.push(y.precision),b.push(y.outputColorSpace),b.push(y.envMapMode),b.push(y.envMapCubeUVHeight),b.push(y.mapUv),b.push(y.alphaMapUv),b.push(y.lightMapUv),b.push(y.aoMapUv),b.push(y.bumpMapUv),b.push(y.normalMapUv),b.push(y.displacementMapUv),b.push(y.emissiveMapUv),b.push(y.metalnessMapUv),b.push(y.roughnessMapUv),b.push(y.anisotropyMapUv),b.push(y.clearcoatMapUv),b.push(y.clearcoatNormalMapUv),b.push(y.clearcoatRoughnessMapUv),b.push(y.iridescenceMapUv),b.push(y.iridescenceThicknessMapUv),b.push(y.sheenColorMapUv),b.push(y.sheenRoughnessMapUv),b.push(y.specularMapUv),b.push(y.specularColorMapUv),b.push(y.specularIntensityMapUv),b.push(y.transmissionMapUv),b.push(y.thicknessMapUv),b.push(y.combine),b.push(y.fogExp2),b.push(y.sizeAttenuation),b.push(y.morphTargetsCount),b.push(y.morphAttributeCount),b.push(y.numDirLights),b.push(y.numPointLights),b.push(y.numSpotLights),b.push(y.numSpotLightMaps),b.push(y.numHemiLights),b.push(y.numRectAreaLights),b.push(y.numDirLightShadows),b.push(y.numPointLightShadows),b.push(y.numSpotLightShadows),b.push(y.numSpotLightShadowsWithMaps),b.push(y.numLightProbes),b.push(y.shadowMapType),b.push(y.toneMapping),b.push(y.numClippingPlanes),b.push(y.numClipIntersection),b.push(y.depthPacking)}function M(b,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),y.gradientMap&&a.enable(22),b.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),b.push(a.mask)}function v(b){const y=g[b.type];let C;if(y){const U=Nn[y];C=Ip.clone(U.uniforms)}else C=b.uniforms;return C}function T(b,y){let C;for(let U=0,H=h.length;U<H;U++){const q=h[U];if(q.cacheKey===y){C=q,++C.usedTimes;break}}return C===void 0&&(C=new nv(n,y,b,s),h.push(C)),C}function w(b){if(--b.usedTimes===0){const y=h.indexOf(b);h[y]=h[h.length-1],h.pop(),b.destroy()}}function A(b){c.remove(b)}function D(){c.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:v,acquireProgram:T,releaseProgram:w,releaseShaderCache:A,programs:h,dispose:D}}function av(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,c){n.get(o)[a]=c}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function lv(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Gu(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Wu(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(u,f,p,g,_,m){let d=n[e];return d===void 0?(d={id:u.id,object:u,geometry:f,material:p,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},n[e]=d):(d.id=u.id,d.object=u,d.geometry=f,d.material=p,d.groupOrder=g,d.renderOrder=u.renderOrder,d.z=_,d.group=m),e++,d}function a(u,f,p,g,_,m){const d=o(u,f,p,g,_,m);p.transmission>0?i.push(d):p.transparent===!0?r.push(d):t.push(d)}function c(u,f,p,g,_,m){const d=o(u,f,p,g,_,m);p.transmission>0?i.unshift(d):p.transparent===!0?r.unshift(d):t.unshift(d)}function l(u,f){t.length>1&&t.sort(u||lv),i.length>1&&i.sort(f||Gu),r.length>1&&r.sort(f||Gu)}function h(){for(let u=e,f=n.length;u<f;u++){const p=n[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:a,unshift:c,finish:h,sort:l}}function cv(){let n=new WeakMap;function e(i,r){const s=n.get(i);let o;return s===void 0?(o=new Wu,n.set(i,[o])):r>=s.length?(o=new Wu,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function uv(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new N,color:new $e};break;case"SpotLight":t={position:new N,direction:new N,color:new $e,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new $e,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new $e,groundColor:new $e};break;case"RectAreaLight":t={color:new $e,position:new N,halfWidth:new N,halfHeight:new N};break}return n[e.id]=t,t}}}function hv(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new je};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new je};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new je,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let fv=0;function dv(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function pv(n){const e=new uv,t=hv(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new N);const r=new N,s=new lt,o=new lt;function a(l){let h=0,u=0,f=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let p=0,g=0,_=0,m=0,d=0,x=0,M=0,v=0,T=0,w=0,A=0;l.sort(dv);for(let b=0,y=l.length;b<y;b++){const C=l[b],U=C.color,H=C.intensity,q=C.distance,Y=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=U.r*H,u+=U.g*H,f+=U.b*H;else if(C.isLightProbe){for(let j=0;j<9;j++)i.probe[j].addScaledVector(C.sh.coefficients[j],H);A++}else if(C.isDirectionalLight){const j=e.get(C);if(j.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const Q=C.shadow,X=t.get(C);X.shadowIntensity=Q.intensity,X.shadowBias=Q.bias,X.shadowNormalBias=Q.normalBias,X.shadowRadius=Q.radius,X.shadowMapSize=Q.mapSize,i.directionalShadow[p]=X,i.directionalShadowMap[p]=Y,i.directionalShadowMatrix[p]=C.shadow.matrix,x++}i.directional[p]=j,p++}else if(C.isSpotLight){const j=e.get(C);j.position.setFromMatrixPosition(C.matrixWorld),j.color.copy(U).multiplyScalar(H),j.distance=q,j.coneCos=Math.cos(C.angle),j.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),j.decay=C.decay,i.spot[_]=j;const Q=C.shadow;if(C.map&&(i.spotLightMap[T]=C.map,T++,Q.updateMatrices(C),C.castShadow&&w++),i.spotLightMatrix[_]=Q.matrix,C.castShadow){const X=t.get(C);X.shadowIntensity=Q.intensity,X.shadowBias=Q.bias,X.shadowNormalBias=Q.normalBias,X.shadowRadius=Q.radius,X.shadowMapSize=Q.mapSize,i.spotShadow[_]=X,i.spotShadowMap[_]=Y,v++}_++}else if(C.isRectAreaLight){const j=e.get(C);j.color.copy(U).multiplyScalar(H),j.halfWidth.set(C.width*.5,0,0),j.halfHeight.set(0,C.height*.5,0),i.rectArea[m]=j,m++}else if(C.isPointLight){const j=e.get(C);if(j.color.copy(C.color).multiplyScalar(C.intensity),j.distance=C.distance,j.decay=C.decay,C.castShadow){const Q=C.shadow,X=t.get(C);X.shadowIntensity=Q.intensity,X.shadowBias=Q.bias,X.shadowNormalBias=Q.normalBias,X.shadowRadius=Q.radius,X.shadowMapSize=Q.mapSize,X.shadowCameraNear=Q.camera.near,X.shadowCameraFar=Q.camera.far,i.pointShadow[g]=X,i.pointShadowMap[g]=Y,i.pointShadowMatrix[g]=C.shadow.matrix,M++}i.point[g]=j,g++}else if(C.isHemisphereLight){const j=e.get(C);j.skyColor.copy(C.color).multiplyScalar(H),j.groundColor.copy(C.groundColor).multiplyScalar(H),i.hemi[d]=j,d++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=he.LTC_FLOAT_1,i.rectAreaLTC2=he.LTC_FLOAT_2):(i.rectAreaLTC1=he.LTC_HALF_1,i.rectAreaLTC2=he.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;const D=i.hash;(D.directionalLength!==p||D.pointLength!==g||D.spotLength!==_||D.rectAreaLength!==m||D.hemiLength!==d||D.numDirectionalShadows!==x||D.numPointShadows!==M||D.numSpotShadows!==v||D.numSpotMaps!==T||D.numLightProbes!==A)&&(i.directional.length=p,i.spot.length=_,i.rectArea.length=m,i.point.length=g,i.hemi.length=d,i.directionalShadow.length=x,i.directionalShadowMap.length=x,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=x,i.pointShadowMatrix.length=M,i.spotLightMatrix.length=v+T-w,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=w,i.numLightProbes=A,D.directionalLength=p,D.pointLength=g,D.spotLength=_,D.rectAreaLength=m,D.hemiLength=d,D.numDirectionalShadows=x,D.numPointShadows=M,D.numSpotShadows=v,D.numSpotMaps=T,D.numLightProbes=A,i.version=fv++)}function c(l,h){let u=0,f=0,p=0,g=0,_=0;const m=h.matrixWorldInverse;for(let d=0,x=l.length;d<x;d++){const M=l[d];if(M.isDirectionalLight){const v=i.directional[u];v.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(m),u++}else if(M.isSpotLight){const v=i.spot[p];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(m),p++}else if(M.isRectAreaLight){const v=i.rectArea[g];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),o.identity(),s.copy(M.matrixWorld),s.premultiply(m),o.extractRotation(s),v.halfWidth.set(M.width*.5,0,0),v.halfHeight.set(0,M.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(M.isPointLight){const v=i.point[f];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),f++}else if(M.isHemisphereLight){const v=i.hemi[_];v.direction.setFromMatrixPosition(M.matrixWorld),v.direction.transformDirection(m),_++}}}return{setup:a,setupView:c,state:i}}function Xu(n){const e=new pv(n),t=[],i=[];function r(h){l.camera=h,t.length=0,i.length=0}function s(h){t.push(h)}function o(h){i.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}const l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function mv(n){let e=new WeakMap;function t(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new Xu(n),e.set(r,[a])):s>=o.length?(a=new Xu(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}const gv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,_v=`uniform sampler2D shadow_pass;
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
}`;function vv(n,e,t){let i=new ko;const r=new je,s=new je,o=new Tt,a=new Hp({depthPacking:Bd}),c=new Vp,l={},h=t.maxTextureSize,u={[Ri]:sn,[sn]:Ri,[zn]:zn},f=new ai({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new je},radius:{value:4}},vertexShader:gv,fragmentShader:_v}),p=f.clone();p.defines.HORIZONTAL_PASS=1;const g=new an;g.setAttribute("position",new Dn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Dt(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Oo;let d=this.type;this.render=function(w,A,D){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;const b=n.getRenderTarget(),y=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),U=n.state;U.setBlending(wi),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const H=d!==Zn&&this.type===Zn,q=d===Zn&&this.type!==Zn;for(let Y=0,j=w.length;Y<j;Y++){const Q=w[Y],X=Q.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;r.copy(X.mapSize);const ue=X.getFrameExtents();if(r.multiply(ue),s.copy(X.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/ue.x),r.x=s.x*ue.x,X.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/ue.y),r.y=s.y*ue.y,X.mapSize.y=s.y)),X.map===null||H===!0||q===!0){const Te=this.type!==Zn?{minFilter:pn,magFilter:pn}:{};X.map!==null&&X.map.dispose(),X.map=new si(r.x,r.y,Te),X.map.texture.name=Q.name+".shadowMap",X.camera.updateProjectionMatrix()}n.setRenderTarget(X.map),n.clear();const me=X.getViewportCount();for(let Te=0;Te<me;Te++){const Xe=X.getViewport(Te);o.set(s.x*Xe.x,s.y*Xe.y,s.x*Xe.z,s.y*Xe.w),U.viewport(o),X.updateMatrices(Q,Te),i=X.getFrustum(),v(A,D,X.camera,Q,this.type)}X.isPointLightShadow!==!0&&this.type===Zn&&x(X,D),X.needsUpdate=!1}d=this.type,m.needsUpdate=!1,n.setRenderTarget(b,y,C)};function x(w,A){const D=e.update(_);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new si(r.x,r.y)),f.uniforms.shadow_pass.value=w.map.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(A,null,D,f,_,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value=w.mapSize,p.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(A,null,D,p,_,null)}function M(w,A,D,b){let y=null;const C=D.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(C!==void 0)y=C;else if(y=D.isPointLight===!0?c:a,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){const U=y.uuid,H=A.uuid;let q=l[U];q===void 0&&(q={},l[U]=q);let Y=q[H];Y===void 0&&(Y=y.clone(),q[H]=Y,A.addEventListener("dispose",T)),y=Y}if(y.visible=A.visible,y.wireframe=A.wireframe,b===Zn?y.side=A.shadowSide!==null?A.shadowSide:A.side:y.side=A.shadowSide!==null?A.shadowSide:u[A.side],y.alphaMap=A.alphaMap,y.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,y.map=A.map,y.clipShadows=A.clipShadows,y.clippingPlanes=A.clippingPlanes,y.clipIntersection=A.clipIntersection,y.displacementMap=A.displacementMap,y.displacementScale=A.displacementScale,y.displacementBias=A.displacementBias,y.wireframeLinewidth=A.wireframeLinewidth,y.linewidth=A.linewidth,D.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const U=n.properties.get(y);U.light=D}return y}function v(w,A,D,b,y){if(w.visible===!1)return;if(w.layers.test(A.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&y===Zn)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,w.matrixWorld);const H=e.update(w),q=w.material;if(Array.isArray(q)){const Y=H.groups;for(let j=0,Q=Y.length;j<Q;j++){const X=Y[j],ue=q[X.materialIndex];if(ue&&ue.visible){const me=M(w,ue,b,y);w.onBeforeShadow(n,w,A,D,H,me,X),n.renderBufferDirect(D,null,H,me,w,X),w.onAfterShadow(n,w,A,D,H,me,X)}}}else if(q.visible){const Y=M(w,q,b,y);w.onBeforeShadow(n,w,A,D,H,Y,null),n.renderBufferDirect(D,null,H,Y,w,null),w.onAfterShadow(n,w,A,D,H,Y,null)}}const U=w.children;for(let H=0,q=U.length;H<q;H++)v(U[H],A,D,b,y)}function T(w){w.target.removeEventListener("dispose",T);for(const D in l){const b=l[D],y=w.target.uuid;y in b&&(b[y].dispose(),delete b[y])}}}const xv={[Wa]:Xa,[qa]:ja,[Ya]:Za,[Lr]:$a,[Xa]:Wa,[ja]:qa,[Za]:Ya,[$a]:Lr};function Mv(n,e){function t(){let L=!1;const oe=new Tt;let ce=null;const ve=new Tt(0,0,0,0);return{setMask:function(ie){ce!==ie&&!L&&(n.colorMask(ie,ie,ie,ie),ce=ie)},setLocked:function(ie){L=ie},setClear:function(ie,J,Se,He,mt){mt===!0&&(ie*=He,J*=He,Se*=He),oe.set(ie,J,Se,He),ve.equals(oe)===!1&&(n.clearColor(ie,J,Se,He),ve.copy(oe))},reset:function(){L=!1,ce=null,ve.set(-1,0,0,0)}}}function i(){let L=!1,oe=!1,ce=null,ve=null,ie=null;return{setReversed:function(J){if(oe!==J){const Se=e.get("EXT_clip_control");J?Se.clipControlEXT(Se.LOWER_LEFT_EXT,Se.ZERO_TO_ONE_EXT):Se.clipControlEXT(Se.LOWER_LEFT_EXT,Se.NEGATIVE_ONE_TO_ONE_EXT),oe=J;const He=ie;ie=null,this.setClear(He)}},getReversed:function(){return oe},setTest:function(J){J?te(n.DEPTH_TEST):xe(n.DEPTH_TEST)},setMask:function(J){ce!==J&&!L&&(n.depthMask(J),ce=J)},setFunc:function(J){if(oe&&(J=xv[J]),ve!==J){switch(J){case Wa:n.depthFunc(n.NEVER);break;case Xa:n.depthFunc(n.ALWAYS);break;case qa:n.depthFunc(n.LESS);break;case Lr:n.depthFunc(n.LEQUAL);break;case Ya:n.depthFunc(n.EQUAL);break;case $a:n.depthFunc(n.GEQUAL);break;case ja:n.depthFunc(n.GREATER);break;case Za:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ve=J}},setLocked:function(J){L=J},setClear:function(J){ie!==J&&(oe&&(J=1-J),n.clearDepth(J),ie=J)},reset:function(){L=!1,ce=null,ve=null,ie=null,oe=!1}}}function r(){let L=!1,oe=null,ce=null,ve=null,ie=null,J=null,Se=null,He=null,mt=null;return{setTest:function(st){L||(st?te(n.STENCIL_TEST):xe(n.STENCIL_TEST))},setMask:function(st){oe!==st&&!L&&(n.stencilMask(st),oe=st)},setFunc:function(st,Wn,Un){(ce!==st||ve!==Wn||ie!==Un)&&(n.stencilFunc(st,Wn,Un),ce=st,ve=Wn,ie=Un)},setOp:function(st,Wn,Un){(J!==st||Se!==Wn||He!==Un)&&(n.stencilOp(st,Wn,Un),J=st,Se=Wn,He=Un)},setLocked:function(st){L=st},setClear:function(st){mt!==st&&(n.clearStencil(st),mt=st)},reset:function(){L=!1,oe=null,ce=null,ve=null,ie=null,J=null,Se=null,He=null,mt=null}}}const s=new t,o=new i,a=new r,c=new WeakMap,l=new WeakMap;let h={},u={},f=new WeakMap,p=[],g=null,_=!1,m=null,d=null,x=null,M=null,v=null,T=null,w=null,A=new $e(0,0,0),D=0,b=!1,y=null,C=null,U=null,H=null,q=null;const Y=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let j=!1,Q=0;const X=n.getParameter(n.VERSION);X.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(X)[1]),j=Q>=1):X.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),j=Q>=2);let ue=null,me={};const Te=n.getParameter(n.SCISSOR_BOX),Xe=n.getParameter(n.VIEWPORT),ot=new Tt().fromArray(Te),ft=new Tt().fromArray(Xe);function Qe(L,oe,ce,ve){const ie=new Uint8Array(4),J=n.createTexture();n.bindTexture(L,J),n.texParameteri(L,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(L,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Se=0;Se<ce;Se++)L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY?n.texImage3D(oe,0,n.RGBA,1,1,ve,0,n.RGBA,n.UNSIGNED_BYTE,ie):n.texImage2D(oe+Se,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ie);return J}const K={};K[n.TEXTURE_2D]=Qe(n.TEXTURE_2D,n.TEXTURE_2D,1),K[n.TEXTURE_CUBE_MAP]=Qe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),K[n.TEXTURE_2D_ARRAY]=Qe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),K[n.TEXTURE_3D]=Qe(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),te(n.DEPTH_TEST),o.setFunc(Lr),Fe(!1),ye(Gc),te(n.CULL_FACE),xt(wi);function te(L){h[L]!==!0&&(n.enable(L),h[L]=!0)}function xe(L){h[L]!==!1&&(n.disable(L),h[L]=!1)}function ze(L,oe){return u[L]!==oe?(n.bindFramebuffer(L,oe),u[L]=oe,L===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=oe),L===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=oe),!0):!1}function Ce(L,oe){let ce=p,ve=!1;if(L){ce=f.get(oe),ce===void 0&&(ce=[],f.set(oe,ce));const ie=L.textures;if(ce.length!==ie.length||ce[0]!==n.COLOR_ATTACHMENT0){for(let J=0,Se=ie.length;J<Se;J++)ce[J]=n.COLOR_ATTACHMENT0+J;ce.length=ie.length,ve=!0}}else ce[0]!==n.BACK&&(ce[0]=n.BACK,ve=!0);ve&&n.drawBuffers(ce)}function Je(L){return g!==L?(n.useProgram(L),g=L,!0):!1}const Bt={[Bi]:n.FUNC_ADD,[hd]:n.FUNC_SUBTRACT,[fd]:n.FUNC_REVERSE_SUBTRACT};Bt[dd]=n.MIN,Bt[pd]=n.MAX;const P={[md]:n.ZERO,[gd]:n.ONE,[_d]:n.SRC_COLOR,[Va]:n.SRC_ALPHA,[Ed]:n.SRC_ALPHA_SATURATE,[Sd]:n.DST_COLOR,[xd]:n.DST_ALPHA,[vd]:n.ONE_MINUS_SRC_COLOR,[Ga]:n.ONE_MINUS_SRC_ALPHA,[yd]:n.ONE_MINUS_DST_COLOR,[Md]:n.ONE_MINUS_DST_ALPHA,[bd]:n.CONSTANT_COLOR,[Td]:n.ONE_MINUS_CONSTANT_COLOR,[wd]:n.CONSTANT_ALPHA,[Ad]:n.ONE_MINUS_CONSTANT_ALPHA};function xt(L,oe,ce,ve,ie,J,Se,He,mt,st){if(L===wi){_===!0&&(xe(n.BLEND),_=!1);return}if(_===!1&&(te(n.BLEND),_=!0),L!==ud){if(L!==m||st!==b){if((d!==Bi||v!==Bi)&&(n.blendEquation(n.FUNC_ADD),d=Bi,v=Bi),st)switch(L){case wr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Wc:n.blendFunc(n.ONE,n.ONE);break;case Xc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case qc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case wr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Wc:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Xc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case qc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}x=null,M=null,T=null,w=null,A.set(0,0,0),D=0,m=L,b=st}return}ie=ie||oe,J=J||ce,Se=Se||ve,(oe!==d||ie!==v)&&(n.blendEquationSeparate(Bt[oe],Bt[ie]),d=oe,v=ie),(ce!==x||ve!==M||J!==T||Se!==w)&&(n.blendFuncSeparate(P[ce],P[ve],P[J],P[Se]),x=ce,M=ve,T=J,w=Se),(He.equals(A)===!1||mt!==D)&&(n.blendColor(He.r,He.g,He.b,mt),A.copy(He),D=mt),m=L,b=!1}function Ve(L,oe){L.side===zn?xe(n.CULL_FACE):te(n.CULL_FACE);let ce=L.side===sn;oe&&(ce=!ce),Fe(ce),L.blending===wr&&L.transparent===!1?xt(wi):xt(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),o.setFunc(L.depthFunc),o.setTest(L.depthTest),o.setMask(L.depthWrite),s.setMask(L.colorWrite);const ve=L.stencilWrite;a.setTest(ve),ve&&(a.setMask(L.stencilWriteMask),a.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),a.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),Ee(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?te(n.SAMPLE_ALPHA_TO_COVERAGE):xe(n.SAMPLE_ALPHA_TO_COVERAGE)}function Fe(L){y!==L&&(L?n.frontFace(n.CW):n.frontFace(n.CCW),y=L)}function ye(L){L!==od?(te(n.CULL_FACE),L!==C&&(L===Gc?n.cullFace(n.BACK):L===ad?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):xe(n.CULL_FACE),C=L}function Mt(L){L!==U&&(j&&n.lineWidth(L),U=L)}function Ee(L,oe,ce){L?(te(n.POLYGON_OFFSET_FILL),(H!==oe||q!==ce)&&(n.polygonOffset(oe,ce),H=oe,q=ce)):xe(n.POLYGON_OFFSET_FILL)}function qe(L){L?te(n.SCISSOR_TEST):xe(n.SCISSOR_TEST)}function Nt(L){L===void 0&&(L=n.TEXTURE0+Y-1),ue!==L&&(n.activeTexture(L),ue=L)}function wt(L,oe,ce){ce===void 0&&(ue===null?ce=n.TEXTURE0+Y-1:ce=ue);let ve=me[ce];ve===void 0&&(ve={type:void 0,texture:void 0},me[ce]=ve),(ve.type!==L||ve.texture!==oe)&&(ue!==ce&&(n.activeTexture(ce),ue=ce),n.bindTexture(L,oe||K[L]),ve.type=L,ve.texture=oe)}function R(){const L=me[ue];L!==void 0&&L.type!==void 0&&(n.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function S(){try{n.compressedTexImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function B(){try{n.compressedTexImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Z(){try{n.texSubImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ee(){try{n.texSubImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function $(){try{n.compressedTexSubImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Re(){try{n.compressedTexSubImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function le(){try{n.texStorage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function be(){try{n.texStorage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function we(){try{n.texImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function se(){try{n.texImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function pe(L){ot.equals(L)===!1&&(n.scissor(L.x,L.y,L.z,L.w),ot.copy(L))}function Ne(L){ft.equals(L)===!1&&(n.viewport(L.x,L.y,L.z,L.w),ft.copy(L))}function Ae(L,oe){let ce=l.get(oe);ce===void 0&&(ce=new WeakMap,l.set(oe,ce));let ve=ce.get(L);ve===void 0&&(ve=n.getUniformBlockIndex(oe,L.name),ce.set(L,ve))}function fe(L,oe){const ve=l.get(oe).get(L);c.get(oe)!==ve&&(n.uniformBlockBinding(oe,ve,L.__bindingPointIndex),c.set(oe,ve))}function Ge(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},ue=null,me={},u={},f=new WeakMap,p=[],g=null,_=!1,m=null,d=null,x=null,M=null,v=null,T=null,w=null,A=new $e(0,0,0),D=0,b=!1,y=null,C=null,U=null,H=null,q=null,ot.set(0,0,n.canvas.width,n.canvas.height),ft.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:te,disable:xe,bindFramebuffer:ze,drawBuffers:Ce,useProgram:Je,setBlending:xt,setMaterial:Ve,setFlipSided:Fe,setCullFace:ye,setLineWidth:Mt,setPolygonOffset:Ee,setScissorTest:qe,activeTexture:Nt,bindTexture:wt,unbindTexture:R,compressedTexImage2D:S,compressedTexImage3D:B,texImage2D:we,texImage3D:se,updateUBOMapping:Ae,uniformBlockBinding:fe,texStorage2D:le,texStorage3D:be,texSubImage2D:Z,texSubImage3D:ee,compressedTexSubImage2D:$,compressedTexSubImage3D:Re,scissor:pe,viewport:Ne,reset:Ge}}function Sv(n,e,t,i,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new je,h=new WeakMap;let u;const f=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,S){return p?new OffscreenCanvas(R,S):Eo("canvas")}function _(R,S,B){let Z=1;const ee=wt(R);if((ee.width>B||ee.height>B)&&(Z=B/Math.max(ee.width,ee.height)),Z<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const $=Math.floor(Z*ee.width),Re=Math.floor(Z*ee.height);u===void 0&&(u=g($,Re));const le=S?g($,Re):u;return le.width=$,le.height=Re,le.getContext("2d").drawImage(R,0,0,$,Re),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+$+"x"+Re+")."),le}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),R;return R}function m(R){return R.generateMipmaps}function d(R){n.generateMipmap(R)}function x(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(R,S,B,Z,ee=!1){if(R!==null){if(n[R]!==void 0)return n[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let $=S;if(S===n.RED&&(B===n.FLOAT&&($=n.R32F),B===n.HALF_FLOAT&&($=n.R16F),B===n.UNSIGNED_BYTE&&($=n.R8)),S===n.RED_INTEGER&&(B===n.UNSIGNED_BYTE&&($=n.R8UI),B===n.UNSIGNED_SHORT&&($=n.R16UI),B===n.UNSIGNED_INT&&($=n.R32UI),B===n.BYTE&&($=n.R8I),B===n.SHORT&&($=n.R16I),B===n.INT&&($=n.R32I)),S===n.RG&&(B===n.FLOAT&&($=n.RG32F),B===n.HALF_FLOAT&&($=n.RG16F),B===n.UNSIGNED_BYTE&&($=n.RG8)),S===n.RG_INTEGER&&(B===n.UNSIGNED_BYTE&&($=n.RG8UI),B===n.UNSIGNED_SHORT&&($=n.RG16UI),B===n.UNSIGNED_INT&&($=n.RG32UI),B===n.BYTE&&($=n.RG8I),B===n.SHORT&&($=n.RG16I),B===n.INT&&($=n.RG32I)),S===n.RGB_INTEGER&&(B===n.UNSIGNED_BYTE&&($=n.RGB8UI),B===n.UNSIGNED_SHORT&&($=n.RGB16UI),B===n.UNSIGNED_INT&&($=n.RGB32UI),B===n.BYTE&&($=n.RGB8I),B===n.SHORT&&($=n.RGB16I),B===n.INT&&($=n.RGB32I)),S===n.RGBA_INTEGER&&(B===n.UNSIGNED_BYTE&&($=n.RGBA8UI),B===n.UNSIGNED_SHORT&&($=n.RGBA16UI),B===n.UNSIGNED_INT&&($=n.RGBA32UI),B===n.BYTE&&($=n.RGBA8I),B===n.SHORT&&($=n.RGBA16I),B===n.INT&&($=n.RGBA32I)),S===n.RGB&&(B===n.UNSIGNED_INT_5_9_9_9_REV&&($=n.RGB9_E5),B===n.UNSIGNED_INT_10F_11F_11F_REV&&($=n.R11F_G11F_B10F)),S===n.RGBA){const Re=ee?So:tt.getTransfer(Z);B===n.FLOAT&&($=n.RGBA32F),B===n.HALF_FLOAT&&($=n.RGBA16F),B===n.UNSIGNED_BYTE&&($=Re===ut?n.SRGB8_ALPHA8:n.RGBA8),B===n.UNSIGNED_SHORT_4_4_4_4&&($=n.RGBA4),B===n.UNSIGNED_SHORT_5_5_5_1&&($=n.RGB5_A1)}return($===n.R16F||$===n.R32F||$===n.RG16F||$===n.RG32F||$===n.RGBA16F||$===n.RGBA32F)&&e.get("EXT_color_buffer_float"),$}function v(R,S){let B;return R?S===null||S===Ji||S===xs?B=n.DEPTH24_STENCIL8:S===Bn?B=n.DEPTH32F_STENCIL8:S===vs&&(B=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Ji||S===xs?B=n.DEPTH_COMPONENT24:S===Bn?B=n.DEPTH_COMPONENT32F:S===vs&&(B=n.DEPTH_COMPONENT16),B}function T(R,S){return m(R)===!0||R.isFramebufferTexture&&R.minFilter!==pn&&R.minFilter!==Rn?Math.log2(Math.max(S.width,S.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?S.mipmaps.length:1}function w(R){const S=R.target;S.removeEventListener("dispose",w),D(S),S.isVideoTexture&&h.delete(S)}function A(R){const S=R.target;S.removeEventListener("dispose",A),y(S)}function D(R){const S=i.get(R);if(S.__webglInit===void 0)return;const B=R.source,Z=f.get(B);if(Z){const ee=Z[S.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&b(R),Object.keys(Z).length===0&&f.delete(B)}i.remove(R)}function b(R){const S=i.get(R);n.deleteTexture(S.__webglTexture);const B=R.source,Z=f.get(B);delete Z[S.__cacheKey],o.memory.textures--}function y(R){const S=i.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),i.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(S.__webglFramebuffer[Z]))for(let ee=0;ee<S.__webglFramebuffer[Z].length;ee++)n.deleteFramebuffer(S.__webglFramebuffer[Z][ee]);else n.deleteFramebuffer(S.__webglFramebuffer[Z]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[Z])}else{if(Array.isArray(S.__webglFramebuffer))for(let Z=0;Z<S.__webglFramebuffer.length;Z++)n.deleteFramebuffer(S.__webglFramebuffer[Z]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let Z=0;Z<S.__webglColorRenderbuffer.length;Z++)S.__webglColorRenderbuffer[Z]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[Z]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const B=R.textures;for(let Z=0,ee=B.length;Z<ee;Z++){const $=i.get(B[Z]);$.__webglTexture&&(n.deleteTexture($.__webglTexture),o.memory.textures--),i.remove(B[Z])}i.remove(R)}let C=0;function U(){C=0}function H(){const R=C;return R>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+r.maxTextures),C+=1,R}function q(R){const S=[];return S.push(R.wrapS),S.push(R.wrapT),S.push(R.wrapR||0),S.push(R.magFilter),S.push(R.minFilter),S.push(R.anisotropy),S.push(R.internalFormat),S.push(R.format),S.push(R.type),S.push(R.generateMipmaps),S.push(R.premultiplyAlpha),S.push(R.flipY),S.push(R.unpackAlignment),S.push(R.colorSpace),S.join()}function Y(R,S){const B=i.get(R);if(R.isVideoTexture&&qe(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&B.__version!==R.version){const Z=R.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(B,R,S);return}}else R.isExternalTexture&&(B.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,B.__webglTexture,n.TEXTURE0+S)}function j(R,S){const B=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&B.__version!==R.version){K(B,R,S);return}t.bindTexture(n.TEXTURE_2D_ARRAY,B.__webglTexture,n.TEXTURE0+S)}function Q(R,S){const B=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&B.__version!==R.version){K(B,R,S);return}t.bindTexture(n.TEXTURE_3D,B.__webglTexture,n.TEXTURE0+S)}function X(R,S){const B=i.get(R);if(R.version>0&&B.__version!==R.version){te(B,R,S);return}t.bindTexture(n.TEXTURE_CUBE_MAP,B.__webglTexture,n.TEXTURE0+S)}const ue={[Qa]:n.REPEAT,[qi]:n.CLAMP_TO_EDGE,[el]:n.MIRRORED_REPEAT},me={[pn]:n.NEAREST,[Od]:n.NEAREST_MIPMAP_NEAREST,[Fs]:n.NEAREST_MIPMAP_LINEAR,[Rn]:n.LINEAR,[Qo]:n.LINEAR_MIPMAP_NEAREST,[Yi]:n.LINEAR_MIPMAP_LINEAR},Te={[Hd]:n.NEVER,[Yd]:n.ALWAYS,[Vd]:n.LESS,[Fh]:n.LEQUAL,[Gd]:n.EQUAL,[qd]:n.GEQUAL,[Wd]:n.GREATER,[Xd]:n.NOTEQUAL};function Xe(R,S){if(S.type===Bn&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===Rn||S.magFilter===Qo||S.magFilter===Fs||S.magFilter===Yi||S.minFilter===Rn||S.minFilter===Qo||S.minFilter===Fs||S.minFilter===Yi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(R,n.TEXTURE_WRAP_S,ue[S.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,ue[S.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,ue[S.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,me[S.magFilter]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,me[S.minFilter]),S.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,Te[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===pn||S.minFilter!==Fs&&S.minFilter!==Yi||S.type===Bn&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){const B=e.get("EXT_texture_filter_anisotropic");n.texParameterf(R,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,r.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function ot(R,S){let B=!1;R.__webglInit===void 0&&(R.__webglInit=!0,S.addEventListener("dispose",w));const Z=S.source;let ee=f.get(Z);ee===void 0&&(ee={},f.set(Z,ee));const $=q(S);if($!==R.__cacheKey){ee[$]===void 0&&(ee[$]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,B=!0),ee[$].usedTimes++;const Re=ee[R.__cacheKey];Re!==void 0&&(ee[R.__cacheKey].usedTimes--,Re.usedTimes===0&&b(S)),R.__cacheKey=$,R.__webglTexture=ee[$].texture}return B}function ft(R,S,B){return Math.floor(Math.floor(R/B)/S)}function Qe(R,S,B,Z){const $=R.updateRanges;if($.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,S.width,S.height,B,Z,S.data);else{$.sort((se,pe)=>se.start-pe.start);let Re=0;for(let se=1;se<$.length;se++){const pe=$[Re],Ne=$[se],Ae=pe.start+pe.count,fe=ft(Ne.start,S.width,4),Ge=ft(pe.start,S.width,4);Ne.start<=Ae+1&&fe===Ge&&ft(Ne.start+Ne.count-1,S.width,4)===fe?pe.count=Math.max(pe.count,Ne.start+Ne.count-pe.start):(++Re,$[Re]=Ne)}$.length=Re+1;const le=n.getParameter(n.UNPACK_ROW_LENGTH),be=n.getParameter(n.UNPACK_SKIP_PIXELS),we=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,S.width);for(let se=0,pe=$.length;se<pe;se++){const Ne=$[se],Ae=Math.floor(Ne.start/4),fe=Math.ceil(Ne.count/4),Ge=Ae%S.width,L=Math.floor(Ae/S.width),oe=fe,ce=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ge),n.pixelStorei(n.UNPACK_SKIP_ROWS,L),t.texSubImage2D(n.TEXTURE_2D,0,Ge,L,oe,ce,B,Z,S.data)}R.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,le),n.pixelStorei(n.UNPACK_SKIP_PIXELS,be),n.pixelStorei(n.UNPACK_SKIP_ROWS,we)}}function K(R,S,B){let Z=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(Z=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(Z=n.TEXTURE_3D);const ee=ot(R,S),$=S.source;t.bindTexture(Z,R.__webglTexture,n.TEXTURE0+B);const Re=i.get($);if($.version!==Re.__version||ee===!0){t.activeTexture(n.TEXTURE0+B);const le=tt.getPrimaries(tt.workingColorSpace),be=S.colorSpace===Mi?null:tt.getPrimaries(S.colorSpace),we=S.colorSpace===Mi||le===be?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,we);let se=_(S.image,!1,r.maxTextureSize);se=Nt(S,se);const pe=s.convert(S.format,S.colorSpace),Ne=s.convert(S.type);let Ae=M(S.internalFormat,pe,Ne,S.colorSpace,S.isVideoTexture);Xe(Z,S);let fe;const Ge=S.mipmaps,L=S.isVideoTexture!==!0,oe=Re.__version===void 0||ee===!0,ce=$.dataReady,ve=T(S,se);if(S.isDepthTexture)Ae=v(S.format===Ss,S.type),oe&&(L?t.texStorage2D(n.TEXTURE_2D,1,Ae,se.width,se.height):t.texImage2D(n.TEXTURE_2D,0,Ae,se.width,se.height,0,pe,Ne,null));else if(S.isDataTexture)if(Ge.length>0){L&&oe&&t.texStorage2D(n.TEXTURE_2D,ve,Ae,Ge[0].width,Ge[0].height);for(let ie=0,J=Ge.length;ie<J;ie++)fe=Ge[ie],L?ce&&t.texSubImage2D(n.TEXTURE_2D,ie,0,0,fe.width,fe.height,pe,Ne,fe.data):t.texImage2D(n.TEXTURE_2D,ie,Ae,fe.width,fe.height,0,pe,Ne,fe.data);S.generateMipmaps=!1}else L?(oe&&t.texStorage2D(n.TEXTURE_2D,ve,Ae,se.width,se.height),ce&&Qe(S,se,pe,Ne)):t.texImage2D(n.TEXTURE_2D,0,Ae,se.width,se.height,0,pe,Ne,se.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){L&&oe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ve,Ae,Ge[0].width,Ge[0].height,se.depth);for(let ie=0,J=Ge.length;ie<J;ie++)if(fe=Ge[ie],S.format!==Cn)if(pe!==null)if(L){if(ce)if(S.layerUpdates.size>0){const Se=Su(fe.width,fe.height,S.format,S.type);for(const He of S.layerUpdates){const mt=fe.data.subarray(He*Se/fe.data.BYTES_PER_ELEMENT,(He+1)*Se/fe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ie,0,0,He,fe.width,fe.height,1,pe,mt)}S.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ie,0,0,0,fe.width,fe.height,se.depth,pe,fe.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ie,Ae,fe.width,fe.height,se.depth,0,fe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else L?ce&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ie,0,0,0,fe.width,fe.height,se.depth,pe,Ne,fe.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ie,Ae,fe.width,fe.height,se.depth,0,pe,Ne,fe.data)}else{L&&oe&&t.texStorage2D(n.TEXTURE_2D,ve,Ae,Ge[0].width,Ge[0].height);for(let ie=0,J=Ge.length;ie<J;ie++)fe=Ge[ie],S.format!==Cn?pe!==null?L?ce&&t.compressedTexSubImage2D(n.TEXTURE_2D,ie,0,0,fe.width,fe.height,pe,fe.data):t.compressedTexImage2D(n.TEXTURE_2D,ie,Ae,fe.width,fe.height,0,fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):L?ce&&t.texSubImage2D(n.TEXTURE_2D,ie,0,0,fe.width,fe.height,pe,Ne,fe.data):t.texImage2D(n.TEXTURE_2D,ie,Ae,fe.width,fe.height,0,pe,Ne,fe.data)}else if(S.isDataArrayTexture)if(L){if(oe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ve,Ae,se.width,se.height,se.depth),ce)if(S.layerUpdates.size>0){const ie=Su(se.width,se.height,S.format,S.type);for(const J of S.layerUpdates){const Se=se.data.subarray(J*ie/se.data.BYTES_PER_ELEMENT,(J+1)*ie/se.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,J,se.width,se.height,1,pe,Ne,Se)}S.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,pe,Ne,se.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ae,se.width,se.height,se.depth,0,pe,Ne,se.data);else if(S.isData3DTexture)L?(oe&&t.texStorage3D(n.TEXTURE_3D,ve,Ae,se.width,se.height,se.depth),ce&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,pe,Ne,se.data)):t.texImage3D(n.TEXTURE_3D,0,Ae,se.width,se.height,se.depth,0,pe,Ne,se.data);else if(S.isFramebufferTexture){if(oe)if(L)t.texStorage2D(n.TEXTURE_2D,ve,Ae,se.width,se.height);else{let ie=se.width,J=se.height;for(let Se=0;Se<ve;Se++)t.texImage2D(n.TEXTURE_2D,Se,Ae,ie,J,0,pe,Ne,null),ie>>=1,J>>=1}}else if(Ge.length>0){if(L&&oe){const ie=wt(Ge[0]);t.texStorage2D(n.TEXTURE_2D,ve,Ae,ie.width,ie.height)}for(let ie=0,J=Ge.length;ie<J;ie++)fe=Ge[ie],L?ce&&t.texSubImage2D(n.TEXTURE_2D,ie,0,0,pe,Ne,fe):t.texImage2D(n.TEXTURE_2D,ie,Ae,pe,Ne,fe);S.generateMipmaps=!1}else if(L){if(oe){const ie=wt(se);t.texStorage2D(n.TEXTURE_2D,ve,Ae,ie.width,ie.height)}ce&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,pe,Ne,se)}else t.texImage2D(n.TEXTURE_2D,0,Ae,pe,Ne,se);m(S)&&d(Z),Re.__version=$.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function te(R,S,B){if(S.image.length!==6)return;const Z=ot(R,S),ee=S.source;t.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+B);const $=i.get(ee);if(ee.version!==$.__version||Z===!0){t.activeTexture(n.TEXTURE0+B);const Re=tt.getPrimaries(tt.workingColorSpace),le=S.colorSpace===Mi?null:tt.getPrimaries(S.colorSpace),be=S.colorSpace===Mi||Re===le?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,be);const we=S.isCompressedTexture||S.image[0].isCompressedTexture,se=S.image[0]&&S.image[0].isDataTexture,pe=[];for(let J=0;J<6;J++)!we&&!se?pe[J]=_(S.image[J],!0,r.maxCubemapSize):pe[J]=se?S.image[J].image:S.image[J],pe[J]=Nt(S,pe[J]);const Ne=pe[0],Ae=s.convert(S.format,S.colorSpace),fe=s.convert(S.type),Ge=M(S.internalFormat,Ae,fe,S.colorSpace),L=S.isVideoTexture!==!0,oe=$.__version===void 0||Z===!0,ce=ee.dataReady;let ve=T(S,Ne);Xe(n.TEXTURE_CUBE_MAP,S);let ie;if(we){L&&oe&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ve,Ge,Ne.width,Ne.height);for(let J=0;J<6;J++){ie=pe[J].mipmaps;for(let Se=0;Se<ie.length;Se++){const He=ie[Se];S.format!==Cn?Ae!==null?L?ce&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,Se,0,0,He.width,He.height,Ae,He.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,Se,Ge,He.width,He.height,0,He.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):L?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,Se,0,0,He.width,He.height,Ae,fe,He.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,Se,Ge,He.width,He.height,0,Ae,fe,He.data)}}}else{if(ie=S.mipmaps,L&&oe){ie.length>0&&ve++;const J=wt(pe[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,ve,Ge,J.width,J.height)}for(let J=0;J<6;J++)if(se){L?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,pe[J].width,pe[J].height,Ae,fe,pe[J].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Ge,pe[J].width,pe[J].height,0,Ae,fe,pe[J].data);for(let Se=0;Se<ie.length;Se++){const mt=ie[Se].image[J].image;L?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,Se+1,0,0,mt.width,mt.height,Ae,fe,mt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,Se+1,Ge,mt.width,mt.height,0,Ae,fe,mt.data)}}else{L?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Ae,fe,pe[J]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Ge,Ae,fe,pe[J]);for(let Se=0;Se<ie.length;Se++){const He=ie[Se];L?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,Se+1,0,0,Ae,fe,He.image[J]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,Se+1,Ge,Ae,fe,He.image[J])}}}m(S)&&d(n.TEXTURE_CUBE_MAP),$.__version=ee.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function xe(R,S,B,Z,ee,$){const Re=s.convert(B.format,B.colorSpace),le=s.convert(B.type),be=M(B.internalFormat,Re,le,B.colorSpace),we=i.get(S),se=i.get(B);if(se.__renderTarget=S,!we.__hasExternalTextures){const pe=Math.max(1,S.width>>$),Ne=Math.max(1,S.height>>$);ee===n.TEXTURE_3D||ee===n.TEXTURE_2D_ARRAY?t.texImage3D(ee,$,be,pe,Ne,S.depth,0,Re,le,null):t.texImage2D(ee,$,be,pe,Ne,0,Re,le,null)}t.bindFramebuffer(n.FRAMEBUFFER,R),Ee(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Z,ee,se.__webglTexture,0,Mt(S)):(ee===n.TEXTURE_2D||ee>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Z,ee,se.__webglTexture,$),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ze(R,S,B){if(n.bindRenderbuffer(n.RENDERBUFFER,R),S.depthBuffer){const Z=S.depthTexture,ee=Z&&Z.isDepthTexture?Z.type:null,$=v(S.stencilBuffer,ee),Re=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,le=Mt(S);Ee(S)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,le,$,S.width,S.height):B?n.renderbufferStorageMultisample(n.RENDERBUFFER,le,$,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,$,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Re,n.RENDERBUFFER,R)}else{const Z=S.textures;for(let ee=0;ee<Z.length;ee++){const $=Z[ee],Re=s.convert($.format,$.colorSpace),le=s.convert($.type),be=M($.internalFormat,Re,le,$.colorSpace),we=Mt(S);B&&Ee(S)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,we,be,S.width,S.height):Ee(S)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,we,be,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,be,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ce(R,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,R),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Z=i.get(S.depthTexture);Z.__renderTarget=S,(!Z.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),Y(S.depthTexture,0);const ee=Z.__webglTexture,$=Mt(S);if(S.depthTexture.format===Ms)Ee(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ee,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ee,0);else if(S.depthTexture.format===Ss)Ee(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ee,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ee,0);else throw new Error("Unknown depthTexture format")}function Je(R){const S=i.get(R),B=R.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==R.depthTexture){const Z=R.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),Z){const ee=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,Z.removeEventListener("dispose",ee)};Z.addEventListener("dispose",ee),S.__depthDisposeCallback=ee}S.__boundDepthTexture=Z}if(R.depthTexture&&!S.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");const Z=R.texture.mipmaps;Z&&Z.length>0?Ce(S.__webglFramebuffer[0],R):Ce(S.__webglFramebuffer,R)}else if(B){S.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[Z]),S.__webglDepthbuffer[Z]===void 0)S.__webglDepthbuffer[Z]=n.createRenderbuffer(),ze(S.__webglDepthbuffer[Z],R,!1);else{const ee=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,$=S.__webglDepthbuffer[Z];n.bindRenderbuffer(n.RENDERBUFFER,$),n.framebufferRenderbuffer(n.FRAMEBUFFER,ee,n.RENDERBUFFER,$)}}else{const Z=R.texture.mipmaps;if(Z&&Z.length>0?t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),ze(S.__webglDepthbuffer,R,!1);else{const ee=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,$=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,$),n.framebufferRenderbuffer(n.FRAMEBUFFER,ee,n.RENDERBUFFER,$)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Bt(R,S,B){const Z=i.get(R);S!==void 0&&xe(Z.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),B!==void 0&&Je(R)}function P(R){const S=R.texture,B=i.get(R),Z=i.get(S);R.addEventListener("dispose",A);const ee=R.textures,$=R.isWebGLCubeRenderTarget===!0,Re=ee.length>1;if(Re||(Z.__webglTexture===void 0&&(Z.__webglTexture=n.createTexture()),Z.__version=S.version,o.memory.textures++),$){B.__webglFramebuffer=[];for(let le=0;le<6;le++)if(S.mipmaps&&S.mipmaps.length>0){B.__webglFramebuffer[le]=[];for(let be=0;be<S.mipmaps.length;be++)B.__webglFramebuffer[le][be]=n.createFramebuffer()}else B.__webglFramebuffer[le]=n.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){B.__webglFramebuffer=[];for(let le=0;le<S.mipmaps.length;le++)B.__webglFramebuffer[le]=n.createFramebuffer()}else B.__webglFramebuffer=n.createFramebuffer();if(Re)for(let le=0,be=ee.length;le<be;le++){const we=i.get(ee[le]);we.__webglTexture===void 0&&(we.__webglTexture=n.createTexture(),o.memory.textures++)}if(R.samples>0&&Ee(R)===!1){B.__webglMultisampledFramebuffer=n.createFramebuffer(),B.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let le=0;le<ee.length;le++){const be=ee[le];B.__webglColorRenderbuffer[le]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,B.__webglColorRenderbuffer[le]);const we=s.convert(be.format,be.colorSpace),se=s.convert(be.type),pe=M(be.internalFormat,we,se,be.colorSpace,R.isXRRenderTarget===!0),Ne=Mt(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ne,pe,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+le,n.RENDERBUFFER,B.__webglColorRenderbuffer[le])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(B.__webglDepthRenderbuffer=n.createRenderbuffer(),ze(B.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if($){t.bindTexture(n.TEXTURE_CUBE_MAP,Z.__webglTexture),Xe(n.TEXTURE_CUBE_MAP,S);for(let le=0;le<6;le++)if(S.mipmaps&&S.mipmaps.length>0)for(let be=0;be<S.mipmaps.length;be++)xe(B.__webglFramebuffer[le][be],R,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+le,be);else xe(B.__webglFramebuffer[le],R,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+le,0);m(S)&&d(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Re){for(let le=0,be=ee.length;le<be;le++){const we=ee[le],se=i.get(we);let pe=n.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(pe=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(pe,se.__webglTexture),Xe(pe,we),xe(B.__webglFramebuffer,R,we,n.COLOR_ATTACHMENT0+le,pe,0),m(we)&&d(pe)}t.unbindTexture()}else{let le=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(le=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(le,Z.__webglTexture),Xe(le,S),S.mipmaps&&S.mipmaps.length>0)for(let be=0;be<S.mipmaps.length;be++)xe(B.__webglFramebuffer[be],R,S,n.COLOR_ATTACHMENT0,le,be);else xe(B.__webglFramebuffer,R,S,n.COLOR_ATTACHMENT0,le,0);m(S)&&d(le),t.unbindTexture()}R.depthBuffer&&Je(R)}function xt(R){const S=R.textures;for(let B=0,Z=S.length;B<Z;B++){const ee=S[B];if(m(ee)){const $=x(R),Re=i.get(ee).__webglTexture;t.bindTexture($,Re),d($),t.unbindTexture()}}}const Ve=[],Fe=[];function ye(R){if(R.samples>0){if(Ee(R)===!1){const S=R.textures,B=R.width,Z=R.height;let ee=n.COLOR_BUFFER_BIT;const $=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Re=i.get(R),le=S.length>1;if(le)for(let we=0;we<S.length;we++)t.bindFramebuffer(n.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+we,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Re.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+we,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Re.__webglMultisampledFramebuffer);const be=R.texture.mipmaps;be&&be.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Re.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let we=0;we<S.length;we++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(ee|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(ee|=n.STENCIL_BUFFER_BIT)),le){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Re.__webglColorRenderbuffer[we]);const se=i.get(S[we]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,se,0)}n.blitFramebuffer(0,0,B,Z,0,0,B,Z,ee,n.NEAREST),c===!0&&(Ve.length=0,Fe.length=0,Ve.push(n.COLOR_ATTACHMENT0+we),R.depthBuffer&&R.resolveDepthBuffer===!1&&(Ve.push($),Fe.push($),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Fe)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ve))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),le)for(let we=0;we<S.length;we++){t.bindFramebuffer(n.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+we,n.RENDERBUFFER,Re.__webglColorRenderbuffer[we]);const se=i.get(S[we]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Re.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+we,n.TEXTURE_2D,se,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Re.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&c){const S=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}}function Mt(R){return Math.min(r.maxSamples,R.samples)}function Ee(R){const S=i.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function qe(R){const S=o.render.frame;h.get(R)!==S&&(h.set(R,S),R.update())}function Nt(R,S){const B=R.colorSpace,Z=R.format,ee=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||B!==Fr&&B!==Mi&&(tt.getTransfer(B)===ut?(Z!==Cn||ee!==Vn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),S}function wt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=H,this.resetTextureUnits=U,this.setTexture2D=Y,this.setTexture2DArray=j,this.setTexture3D=Q,this.setTextureCube=X,this.rebindTextures=Bt,this.setupRenderTarget=P,this.updateRenderTargetMipmap=xt,this.updateMultisampleRenderTarget=ye,this.setupDepthRenderbuffer=Je,this.setupFrameBufferTexture=xe,this.useMultisampledRTT=Ee}function yv(n,e){function t(i,r=Mi){let s;const o=tt.getTransfer(r);if(i===Vn)return n.UNSIGNED_BYTE;if(i===tc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===nc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Ih)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Dh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Ch)return n.BYTE;if(i===Ph)return n.SHORT;if(i===vs)return n.UNSIGNED_SHORT;if(i===ec)return n.INT;if(i===Ji)return n.UNSIGNED_INT;if(i===Bn)return n.FLOAT;if(i===Rs)return n.HALF_FLOAT;if(i===Lh)return n.ALPHA;if(i===Uh)return n.RGB;if(i===Cn)return n.RGBA;if(i===Ms)return n.DEPTH_COMPONENT;if(i===Ss)return n.DEPTH_STENCIL;if(i===Bo)return n.RED;if(i===ic)return n.RED_INTEGER;if(i===Nh)return n.RG;if(i===rc)return n.RG_INTEGER;if(i===sc)return n.RGBA_INTEGER;if(i===ao||i===lo||i===co||i===uo)if(o===ut)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===ao)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===lo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===co)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===uo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===ao)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===lo)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===co)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===uo)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===tl||i===nl||i===il||i===rl)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===tl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===nl)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===il)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===rl)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===sl||i===ol||i===al)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===sl||i===ol)return o===ut?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===al)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===ll||i===cl||i===ul||i===hl||i===fl||i===dl||i===pl||i===ml||i===gl||i===_l||i===vl||i===xl||i===Ml||i===Sl)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===ll)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===cl)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ul)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===hl)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===fl)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===dl)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===pl)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ml)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===gl)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===_l)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===vl)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===xl)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ml)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Sl)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===yl||i===El||i===bl)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===yl)return o===ut?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===El)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===bl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Tl||i===wl||i===Al||i===Rl)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Tl)return s.COMPRESSED_RED_RGTC1_EXT;if(i===wl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Al)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Rl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===xs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const Ev=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,bv=`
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

}`;class Tv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new qh(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new ai({vertexShader:Ev,fragmentShader:bv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Dt(new Sn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class wv extends Hr{constructor(e,t){super();const i=this;let r=null,s=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,p=null,g=null;const _=typeof XRWebGLBinding<"u",m=new Tv,d={},x=t.getContextAttributes();let M=null,v=null;const T=[],w=[],A=new je;let D=null;const b=new vn;b.viewport=new Tt;const y=new vn;y.viewport=new Tt;const C=[b,y],U=new qp;let H=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let te=T[K];return te===void 0&&(te=new Ma,T[K]=te),te.getTargetRaySpace()},this.getControllerGrip=function(K){let te=T[K];return te===void 0&&(te=new Ma,T[K]=te),te.getGripSpace()},this.getHand=function(K){let te=T[K];return te===void 0&&(te=new Ma,T[K]=te),te.getHandSpace()};function Y(K){const te=w.indexOf(K.inputSource);if(te===-1)return;const xe=T[te];xe!==void 0&&(xe.update(K.inputSource,K.frame,l||o),xe.dispatchEvent({type:K.type,data:K.inputSource}))}function j(){r.removeEventListener("select",Y),r.removeEventListener("selectstart",Y),r.removeEventListener("selectend",Y),r.removeEventListener("squeeze",Y),r.removeEventListener("squeezestart",Y),r.removeEventListener("squeezeend",Y),r.removeEventListener("end",j),r.removeEventListener("inputsourceschange",Q);for(let K=0;K<T.length;K++){const te=w[K];te!==null&&(w[K]=null,T[K].disconnect(te))}H=null,q=null,m.reset();for(const K in d)delete d[K];e.setRenderTarget(M),p=null,f=null,u=null,r=null,v=null,Qe.stop(),i.isPresenting=!1,e.setPixelRatio(D),e.setSize(A.width,A.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){s=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(K){l=K},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(K){if(r=K,r!==null){if(M=e.getRenderTarget(),r.addEventListener("select",Y),r.addEventListener("selectstart",Y),r.addEventListener("selectend",Y),r.addEventListener("squeeze",Y),r.addEventListener("squeezestart",Y),r.addEventListener("squeezeend",Y),r.addEventListener("end",j),r.addEventListener("inputsourceschange",Q),x.xrCompatible!==!0&&await t.makeXRCompatible(),D=e.getPixelRatio(),e.getSize(A),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let xe=null,ze=null,Ce=null;x.depth&&(Ce=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,xe=x.stencil?Ss:Ms,ze=x.stencil?xs:Ji);const Je={colorFormat:t.RGBA8,depthFormat:Ce,scaleFactor:s};u=this.getBinding(),f=u.createProjectionLayer(Je),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),v=new si(f.textureWidth,f.textureHeight,{format:Cn,type:Vn,depthTexture:new Ho(f.textureWidth,f.textureHeight,ze,void 0,void 0,void 0,void 0,void 0,void 0,xe),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const xe={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,xe),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),v=new si(p.framebufferWidth,p.framebufferHeight,{format:Cn,type:Vn,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(a),Qe.setContext(r),Qe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Q(K){for(let te=0;te<K.removed.length;te++){const xe=K.removed[te],ze=w.indexOf(xe);ze>=0&&(w[ze]=null,T[ze].disconnect(xe))}for(let te=0;te<K.added.length;te++){const xe=K.added[te];let ze=w.indexOf(xe);if(ze===-1){for(let Je=0;Je<T.length;Je++)if(Je>=w.length){w.push(xe),ze=Je;break}else if(w[Je]===null){w[Je]=xe,ze=Je;break}if(ze===-1)break}const Ce=T[ze];Ce&&Ce.connect(xe)}}const X=new N,ue=new N;function me(K,te,xe){X.setFromMatrixPosition(te.matrixWorld),ue.setFromMatrixPosition(xe.matrixWorld);const ze=X.distanceTo(ue),Ce=te.projectionMatrix.elements,Je=xe.projectionMatrix.elements,Bt=Ce[14]/(Ce[10]-1),P=Ce[14]/(Ce[10]+1),xt=(Ce[9]+1)/Ce[5],Ve=(Ce[9]-1)/Ce[5],Fe=(Ce[8]-1)/Ce[0],ye=(Je[8]+1)/Je[0],Mt=Bt*Fe,Ee=Bt*ye,qe=ze/(-Fe+ye),Nt=qe*-Fe;if(te.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(Nt),K.translateZ(qe),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),Ce[10]===-1)K.projectionMatrix.copy(te.projectionMatrix),K.projectionMatrixInverse.copy(te.projectionMatrixInverse);else{const wt=Bt+qe,R=P+qe,S=Mt-Nt,B=Ee+(ze-Nt),Z=xt*P/R*wt,ee=Ve*P/R*wt;K.projectionMatrix.makePerspective(S,B,Z,ee,wt,R),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function Te(K,te){te===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(te.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(r===null)return;let te=K.near,xe=K.far;m.texture!==null&&(m.depthNear>0&&(te=m.depthNear),m.depthFar>0&&(xe=m.depthFar)),U.near=y.near=b.near=te,U.far=y.far=b.far=xe,(H!==U.near||q!==U.far)&&(r.updateRenderState({depthNear:U.near,depthFar:U.far}),H=U.near,q=U.far),U.layers.mask=K.layers.mask|6,b.layers.mask=U.layers.mask&3,y.layers.mask=U.layers.mask&5;const ze=K.parent,Ce=U.cameras;Te(U,ze);for(let Je=0;Je<Ce.length;Je++)Te(Ce[Je],ze);Ce.length===2?me(U,b,y):U.projectionMatrix.copy(b.projectionMatrix),Xe(K,U,ze)};function Xe(K,te,xe){xe===null?K.matrix.copy(te.matrixWorld):(K.matrix.copy(xe.matrixWorld),K.matrix.invert(),K.matrix.multiply(te.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(te.projectionMatrix),K.projectionMatrixInverse.copy(te.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=ys*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(f===null&&p===null))return c},this.setFoveation=function(K){c=K,f!==null&&(f.fixedFoveation=K),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=K)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(U)},this.getCameraTexture=function(K){return d[K]};let ot=null;function ft(K,te){if(h=te.getViewerPose(l||o),g=te,h!==null){const xe=h.views;p!==null&&(e.setRenderTargetFramebuffer(v,p.framebuffer),e.setRenderTarget(v));let ze=!1;xe.length!==U.cameras.length&&(U.cameras.length=0,ze=!0);for(let P=0;P<xe.length;P++){const xt=xe[P];let Ve=null;if(p!==null)Ve=p.getViewport(xt);else{const ye=u.getViewSubImage(f,xt);Ve=ye.viewport,P===0&&(e.setRenderTargetTextures(v,ye.colorTexture,ye.depthStencilTexture),e.setRenderTarget(v))}let Fe=C[P];Fe===void 0&&(Fe=new vn,Fe.layers.enable(P),Fe.viewport=new Tt,C[P]=Fe),Fe.matrix.fromArray(xt.transform.matrix),Fe.matrix.decompose(Fe.position,Fe.quaternion,Fe.scale),Fe.projectionMatrix.fromArray(xt.projectionMatrix),Fe.projectionMatrixInverse.copy(Fe.projectionMatrix).invert(),Fe.viewport.set(Ve.x,Ve.y,Ve.width,Ve.height),P===0&&(U.matrix.copy(Fe.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),ze===!0&&U.cameras.push(Fe)}const Ce=r.enabledFeatures;if(Ce&&Ce.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&_){u=i.getBinding();const P=u.getDepthInformation(xe[0]);P&&P.isValid&&P.texture&&m.init(P,r.renderState)}if(Ce&&Ce.includes("camera-access")&&_){e.state.unbindTexture(),u=i.getBinding();for(let P=0;P<xe.length;P++){const xt=xe[P].camera;if(xt){let Ve=d[xt];Ve||(Ve=new qh,d[xt]=Ve);const Fe=u.getCameraImage(xt);Ve.sourceTexture=Fe}}}}for(let xe=0;xe<T.length;xe++){const ze=w[xe],Ce=T[xe];ze!==null&&Ce!==void 0&&Ce.update(ze,te,l||o)}ot&&ot(K,te),te.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:te}),g=null}const Qe=new Kh;Qe.setAnimationLoop(ft),this.setAnimationLoop=function(K){ot=K},this.dispose=function(){}}}const Fi=new Mn,Av=new lt;function Rv(n,e){function t(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function i(m,d){d.color.getRGB(m.fogColor.value,Vh(n)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function r(m,d,x,M,v){d.isMeshBasicMaterial||d.isMeshLambertMaterial?s(m,d):d.isMeshToonMaterial?(s(m,d),u(m,d)):d.isMeshPhongMaterial?(s(m,d),h(m,d)):d.isMeshStandardMaterial?(s(m,d),f(m,d),d.isMeshPhysicalMaterial&&p(m,d,v)):d.isMeshMatcapMaterial?(s(m,d),g(m,d)):d.isMeshDepthMaterial?s(m,d):d.isMeshDistanceMaterial?(s(m,d),_(m,d)):d.isMeshNormalMaterial?s(m,d):d.isLineBasicMaterial?(o(m,d),d.isLineDashedMaterial&&a(m,d)):d.isPointsMaterial?c(m,d,x,M):d.isSpriteMaterial?l(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,t(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===sn&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,t(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===sn&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,t(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,t(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);const x=e.get(d),M=x.envMap,v=x.envMapRotation;M&&(m.envMap.value=M,Fi.copy(v),Fi.x*=-1,Fi.y*=-1,Fi.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Fi.y*=-1,Fi.z*=-1),m.envMapRotation.value.setFromMatrix4(Av.makeRotationFromEuler(Fi)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,m.aoMapTransform))}function o(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform))}function a(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function c(m,d,x,M){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*x,m.scale.value=M*.5,d.map&&(m.map.value=d.map,t(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function l(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function u(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function f(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,x){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===sn&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function _(m,d){const x=e.get(d).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function Cv(n,e,t,i){let r={},s={},o=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(x,M){const v=M.program;i.uniformBlockBinding(x,v)}function l(x,M){let v=r[x.id];v===void 0&&(g(x),v=h(x),r[x.id]=v,x.addEventListener("dispose",m));const T=M.program;i.updateUBOMapping(x,T);const w=e.render.frame;s[x.id]!==w&&(f(x),s[x.id]=w)}function h(x){const M=u();x.__bindingPointIndex=M;const v=n.createBuffer(),T=x.__size,w=x.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,T,w),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,M,v),v}function u(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(x){const M=r[x.id],v=x.uniforms,T=x.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let w=0,A=v.length;w<A;w++){const D=Array.isArray(v[w])?v[w]:[v[w]];for(let b=0,y=D.length;b<y;b++){const C=D[b];if(p(C,w,b,T)===!0){const U=C.__offset,H=Array.isArray(C.value)?C.value:[C.value];let q=0;for(let Y=0;Y<H.length;Y++){const j=H[Y],Q=_(j);typeof j=="number"||typeof j=="boolean"?(C.__data[0]=j,n.bufferSubData(n.UNIFORM_BUFFER,U+q,C.__data)):j.isMatrix3?(C.__data[0]=j.elements[0],C.__data[1]=j.elements[1],C.__data[2]=j.elements[2],C.__data[3]=0,C.__data[4]=j.elements[3],C.__data[5]=j.elements[4],C.__data[6]=j.elements[5],C.__data[7]=0,C.__data[8]=j.elements[6],C.__data[9]=j.elements[7],C.__data[10]=j.elements[8],C.__data[11]=0):(j.toArray(C.__data,q),q+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,U,C.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(x,M,v,T){const w=x.value,A=M+"_"+v;if(T[A]===void 0)return typeof w=="number"||typeof w=="boolean"?T[A]=w:T[A]=w.clone(),!0;{const D=T[A];if(typeof w=="number"||typeof w=="boolean"){if(D!==w)return T[A]=w,!0}else if(D.equals(w)===!1)return D.copy(w),!0}return!1}function g(x){const M=x.uniforms;let v=0;const T=16;for(let A=0,D=M.length;A<D;A++){const b=Array.isArray(M[A])?M[A]:[M[A]];for(let y=0,C=b.length;y<C;y++){const U=b[y],H=Array.isArray(U.value)?U.value:[U.value];for(let q=0,Y=H.length;q<Y;q++){const j=H[q],Q=_(j),X=v%T,ue=X%Q.boundary,me=X+ue;v+=ue,me!==0&&T-me<Q.storage&&(v+=T-me),U.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=v,v+=Q.storage}}}const w=v%T;return w>0&&(v+=T-w),x.__size=v,x.__cache={},this}function _(x){const M={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(M.boundary=4,M.storage=4):x.isVector2?(M.boundary=8,M.storage=8):x.isVector3||x.isColor?(M.boundary=16,M.storage=12):x.isVector4?(M.boundary=16,M.storage=16):x.isMatrix3?(M.boundary=48,M.storage=48):x.isMatrix4?(M.boundary=64,M.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),M}function m(x){const M=x.target;M.removeEventListener("dispose",m);const v=o.indexOf(M.__bindingPointIndex);o.splice(v,1),n.deleteBuffer(r[M.id]),delete r[M.id],delete s[M.id]}function d(){for(const x in r)n.deleteBuffer(r[x]);o=[],r={},s={}}return{bind:c,update:l,dispose:d}}class Pv{constructor(e={}){const{canvas:t=hp(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,d=null;const x=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ai,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const v=this;let T=!1;this._outputColorSpace=tn;let w=0,A=0,D=null,b=-1,y=null;const C=new Tt,U=new Tt;let H=null;const q=new $e(0);let Y=0,j=t.width,Q=t.height,X=1,ue=null,me=null;const Te=new Tt(0,0,j,Q),Xe=new Tt(0,0,j,Q);let ot=!1;const ft=new ko;let Qe=!1,K=!1;const te=new lt,xe=new N,ze=new Tt,Ce={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Je=!1;function Bt(){return D===null?X:1}let P=i;function xt(E,F){return t.getContext(E,F)}try{const E={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Jl}`),t.addEventListener("webglcontextlost",ce,!1),t.addEventListener("webglcontextrestored",ve,!1),t.addEventListener("webglcontextcreationerror",ie,!1),P===null){const F="webgl2";if(P=xt(F,E),P===null)throw xt(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let Ve,Fe,ye,Mt,Ee,qe,Nt,wt,R,S,B,Z,ee,$,Re,le,be,we,se,pe,Ne,Ae,fe,Ge;function L(){Ve=new kg(P),Ve.init(),Ae=new yv(P,Ve),Fe=new Lg(P,Ve,e,Ae),ye=new Mv(P,Ve),Fe.reversedDepthBuffer&&f&&ye.buffers.depth.setReversed(!0),Mt=new Gg(P),Ee=new av,qe=new Sv(P,Ve,ye,Ee,Fe,Ae,Mt),Nt=new Ng(v),wt=new Bg(v),R=new jp(P),fe=new Ig(P,R),S=new Hg(P,R,Mt,fe),B=new Xg(P,S,R,Mt),se=new Wg(P,Fe,qe),le=new Ug(Ee),Z=new ov(v,Nt,wt,Ve,Fe,fe,le),ee=new Rv(v,Ee),$=new cv,Re=new mv(Ve),we=new Pg(v,Nt,wt,ye,B,p,c),be=new vv(v,B,Fe),Ge=new Cv(P,Mt,Fe,ye),pe=new Dg(P,Ve,Mt),Ne=new Vg(P,Ve,Mt),Mt.programs=Z.programs,v.capabilities=Fe,v.extensions=Ve,v.properties=Ee,v.renderLists=$,v.shadowMap=be,v.state=ye,v.info=Mt}L();const oe=new wv(v,P);this.xr=oe,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){const E=Ve.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=Ve.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(E){E!==void 0&&(X=E,this.setSize(j,Q,!1))},this.getSize=function(E){return E.set(j,Q)},this.setSize=function(E,F,V=!0){if(oe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}j=E,Q=F,t.width=Math.floor(E*X),t.height=Math.floor(F*X),V===!0&&(t.style.width=E+"px",t.style.height=F+"px"),this.setViewport(0,0,E,F)},this.getDrawingBufferSize=function(E){return E.set(j*X,Q*X).floor()},this.setDrawingBufferSize=function(E,F,V){j=E,Q=F,X=V,t.width=Math.floor(E*V),t.height=Math.floor(F*V),this.setViewport(0,0,E,F)},this.getCurrentViewport=function(E){return E.copy(C)},this.getViewport=function(E){return E.copy(Te)},this.setViewport=function(E,F,V,G){E.isVector4?Te.set(E.x,E.y,E.z,E.w):Te.set(E,F,V,G),ye.viewport(C.copy(Te).multiplyScalar(X).round())},this.getScissor=function(E){return E.copy(Xe)},this.setScissor=function(E,F,V,G){E.isVector4?Xe.set(E.x,E.y,E.z,E.w):Xe.set(E,F,V,G),ye.scissor(U.copy(Xe).multiplyScalar(X).round())},this.getScissorTest=function(){return ot},this.setScissorTest=function(E){ye.setScissorTest(ot=E)},this.setOpaqueSort=function(E){ue=E},this.setTransparentSort=function(E){me=E},this.getClearColor=function(E){return E.copy(we.getClearColor())},this.setClearColor=function(){we.setClearColor(...arguments)},this.getClearAlpha=function(){return we.getClearAlpha()},this.setClearAlpha=function(){we.setClearAlpha(...arguments)},this.clear=function(E=!0,F=!0,V=!0){let G=0;if(E){let z=!1;if(D!==null){const re=D.texture.format;z=re===sc||re===rc||re===ic}if(z){const re=D.texture.type,de=re===Vn||re===Ji||re===vs||re===xs||re===tc||re===nc,Me=we.getClearColor(),_e=we.getClearAlpha(),Ue=Me.r,Oe=Me.g,Ie=Me.b;de?(g[0]=Ue,g[1]=Oe,g[2]=Ie,g[3]=_e,P.clearBufferuiv(P.COLOR,0,g)):(_[0]=Ue,_[1]=Oe,_[2]=Ie,_[3]=_e,P.clearBufferiv(P.COLOR,0,_))}else G|=P.COLOR_BUFFER_BIT}F&&(G|=P.DEPTH_BUFFER_BIT),V&&(G|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ce,!1),t.removeEventListener("webglcontextrestored",ve,!1),t.removeEventListener("webglcontextcreationerror",ie,!1),we.dispose(),$.dispose(),Re.dispose(),Ee.dispose(),Nt.dispose(),wt.dispose(),B.dispose(),fe.dispose(),Ge.dispose(),Z.dispose(),oe.dispose(),oe.removeEventListener("sessionstart",Un),oe.removeEventListener("sessionend",wc),Ci.stop()};function ce(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function ve(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;const E=Mt.autoReset,F=be.enabled,V=be.autoUpdate,G=be.needsUpdate,z=be.type;L(),Mt.autoReset=E,be.enabled=F,be.autoUpdate=V,be.needsUpdate=G,be.type=z}function ie(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function J(E){const F=E.target;F.removeEventListener("dispose",J),Se(F)}function Se(E){He(E),Ee.remove(E)}function He(E){const F=Ee.get(E).programs;F!==void 0&&(F.forEach(function(V){Z.releaseProgram(V)}),E.isShaderMaterial&&Z.releaseShaderCache(E))}this.renderBufferDirect=function(E,F,V,G,z,re){F===null&&(F=Ce);const de=z.isMesh&&z.matrixWorld.determinant()<0,Me=Mf(E,F,V,G,z);ye.setMaterial(G,de);let _e=V.index,Ue=1;if(G.wireframe===!0){if(_e=S.getWireframeAttribute(V),_e===void 0)return;Ue=2}const Oe=V.drawRange,Ie=V.attributes.position;let Ze=Oe.start*Ue,ct=(Oe.start+Oe.count)*Ue;re!==null&&(Ze=Math.max(Ze,re.start*Ue),ct=Math.min(ct,(re.start+re.count)*Ue)),_e!==null?(Ze=Math.max(Ze,0),ct=Math.min(ct,_e.count)):Ie!=null&&(Ze=Math.max(Ze,0),ct=Math.min(ct,Ie.count));const bt=ct-Ze;if(bt<0||bt===1/0)return;fe.setup(z,G,Me,V,_e);let _t,dt=pe;if(_e!==null&&(_t=R.get(_e),dt=Ne,dt.setIndex(_t)),z.isMesh)G.wireframe===!0?(ye.setLineWidth(G.wireframeLinewidth*Bt()),dt.setMode(P.LINES)):dt.setMode(P.TRIANGLES);else if(z.isLine){let De=G.linewidth;De===void 0&&(De=1),ye.setLineWidth(De*Bt()),z.isLineSegments?dt.setMode(P.LINES):z.isLineLoop?dt.setMode(P.LINE_LOOP):dt.setMode(P.LINE_STRIP)}else z.isPoints?dt.setMode(P.POINTS):z.isSprite&&dt.setMode(P.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)Es("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),dt.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(Ve.get("WEBGL_multi_draw"))dt.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{const De=z._multiDrawStarts,yt=z._multiDrawCounts,et=z._multiDrawCount,ln=_e?R.get(_e).bytesPerElement:1,er=Ee.get(G).currentProgram.getUniforms();for(let cn=0;cn<et;cn++)er.setValue(P,"_gl_DrawID",cn),dt.render(De[cn]/ln,yt[cn])}else if(z.isInstancedMesh)dt.renderInstances(Ze,bt,z.count);else if(V.isInstancedBufferGeometry){const De=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,yt=Math.min(V.instanceCount,De);dt.renderInstances(Ze,bt,yt)}else dt.render(Ze,bt)};function mt(E,F,V){E.transparent===!0&&E.side===zn&&E.forceSinglePass===!1?(E.side=sn,E.needsUpdate=!0,Ns(E,F,V),E.side=Ri,E.needsUpdate=!0,Ns(E,F,V),E.side=zn):Ns(E,F,V)}this.compile=function(E,F,V=null){V===null&&(V=E),d=Re.get(V),d.init(F),M.push(d),V.traverseVisible(function(z){z.isLight&&z.layers.test(F.layers)&&(d.pushLight(z),z.castShadow&&d.pushShadow(z))}),E!==V&&E.traverseVisible(function(z){z.isLight&&z.layers.test(F.layers)&&(d.pushLight(z),z.castShadow&&d.pushShadow(z))}),d.setupLights();const G=new Set;return E.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;const re=z.material;if(re)if(Array.isArray(re))for(let de=0;de<re.length;de++){const Me=re[de];mt(Me,V,z),G.add(Me)}else mt(re,V,z),G.add(re)}),d=M.pop(),G},this.compileAsync=function(E,F,V=null){const G=this.compile(E,F,V);return new Promise(z=>{function re(){if(G.forEach(function(de){Ee.get(de).currentProgram.isReady()&&G.delete(de)}),G.size===0){z(E);return}setTimeout(re,10)}Ve.get("KHR_parallel_shader_compile")!==null?re():setTimeout(re,10)})};let st=null;function Wn(E){st&&st(E)}function Un(){Ci.stop()}function wc(){Ci.start()}const Ci=new Kh;Ci.setAnimationLoop(Wn),typeof self<"u"&&Ci.setContext(self),this.setAnimationLoop=function(E){st=E,oe.setAnimationLoop(E),E===null?Ci.stop():Ci.start()},oe.addEventListener("sessionstart",Un),oe.addEventListener("sessionend",wc),this.render=function(E,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),oe.enabled===!0&&oe.isPresenting===!0&&(oe.cameraAutoUpdate===!0&&oe.updateCamera(F),F=oe.getCamera()),E.isScene===!0&&E.onBeforeRender(v,E,F,D),d=Re.get(E,M.length),d.init(F),M.push(d),te.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),ft.setFromProjectionMatrix(te,kn,F.reversedDepth),K=this.localClippingEnabled,Qe=le.init(this.clippingPlanes,K),m=$.get(E,x.length),m.init(),x.push(m),oe.enabled===!0&&oe.isPresenting===!0){const re=v.xr.getDepthSensingMesh();re!==null&&jo(re,F,-1/0,v.sortObjects)}jo(E,F,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(ue,me),Je=oe.enabled===!1||oe.isPresenting===!1||oe.hasDepthSensing()===!1,Je&&we.addToRenderList(m,E),this.info.render.frame++,Qe===!0&&le.beginShadows();const V=d.state.shadowsArray;be.render(V,E,F),Qe===!0&&le.endShadows(),this.info.autoReset===!0&&this.info.reset();const G=m.opaque,z=m.transmissive;if(d.setupLights(),F.isArrayCamera){const re=F.cameras;if(z.length>0)for(let de=0,Me=re.length;de<Me;de++){const _e=re[de];Rc(G,z,E,_e)}Je&&we.render(E);for(let de=0,Me=re.length;de<Me;de++){const _e=re[de];Ac(m,E,_e,_e.viewport)}}else z.length>0&&Rc(G,z,E,F),Je&&we.render(E),Ac(m,E,F);D!==null&&A===0&&(qe.updateMultisampleRenderTarget(D),qe.updateRenderTargetMipmap(D)),E.isScene===!0&&E.onAfterRender(v,E,F),fe.resetDefaultState(),b=-1,y=null,M.pop(),M.length>0?(d=M[M.length-1],Qe===!0&&le.setGlobalState(v.clippingPlanes,d.state.camera)):d=null,x.pop(),x.length>0?m=x[x.length-1]:m=null};function jo(E,F,V,G){if(E.visible===!1)return;if(E.layers.test(F.layers)){if(E.isGroup)V=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(F);else if(E.isLight)d.pushLight(E),E.castShadow&&d.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||ft.intersectsSprite(E)){G&&ze.setFromMatrixPosition(E.matrixWorld).applyMatrix4(te);const de=B.update(E),Me=E.material;Me.visible&&m.push(E,de,Me,V,ze.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||ft.intersectsObject(E))){const de=B.update(E),Me=E.material;if(G&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),ze.copy(E.boundingSphere.center)):(de.boundingSphere===null&&de.computeBoundingSphere(),ze.copy(de.boundingSphere.center)),ze.applyMatrix4(E.matrixWorld).applyMatrix4(te)),Array.isArray(Me)){const _e=de.groups;for(let Ue=0,Oe=_e.length;Ue<Oe;Ue++){const Ie=_e[Ue],Ze=Me[Ie.materialIndex];Ze&&Ze.visible&&m.push(E,de,Ze,V,ze.z,Ie)}}else Me.visible&&m.push(E,de,Me,V,ze.z,null)}}const re=E.children;for(let de=0,Me=re.length;de<Me;de++)jo(re[de],F,V,G)}function Ac(E,F,V,G){const z=E.opaque,re=E.transmissive,de=E.transparent;d.setupLightsView(V),Qe===!0&&le.setGlobalState(v.clippingPlanes,V),G&&ye.viewport(C.copy(G)),z.length>0&&Us(z,F,V),re.length>0&&Us(re,F,V),de.length>0&&Us(de,F,V),ye.buffers.depth.setTest(!0),ye.buffers.depth.setMask(!0),ye.buffers.color.setMask(!0),ye.setPolygonOffset(!1)}function Rc(E,F,V,G){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[G.id]===void 0&&(d.state.transmissionRenderTarget[G.id]=new si(1,1,{generateMipmaps:!0,type:Ve.has("EXT_color_buffer_half_float")||Ve.has("EXT_color_buffer_float")?Rs:Vn,minFilter:Yi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:tt.workingColorSpace}));const re=d.state.transmissionRenderTarget[G.id],de=G.viewport||C;re.setSize(de.z*v.transmissionResolutionScale,de.w*v.transmissionResolutionScale);const Me=v.getRenderTarget(),_e=v.getActiveCubeFace(),Ue=v.getActiveMipmapLevel();v.setRenderTarget(re),v.getClearColor(q),Y=v.getClearAlpha(),Y<1&&v.setClearColor(16777215,.5),v.clear(),Je&&we.render(V);const Oe=v.toneMapping;v.toneMapping=Ai;const Ie=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),d.setupLightsView(G),Qe===!0&&le.setGlobalState(v.clippingPlanes,G),Us(E,V,G),qe.updateMultisampleRenderTarget(re),qe.updateRenderTargetMipmap(re),Ve.has("WEBGL_multisampled_render_to_texture")===!1){let Ze=!1;for(let ct=0,bt=F.length;ct<bt;ct++){const _t=F[ct],dt=_t.object,De=_t.geometry,yt=_t.material,et=_t.group;if(yt.side===zn&&dt.layers.test(G.layers)){const ln=yt.side;yt.side=sn,yt.needsUpdate=!0,Cc(dt,V,G,De,yt,et),yt.side=ln,yt.needsUpdate=!0,Ze=!0}}Ze===!0&&(qe.updateMultisampleRenderTarget(re),qe.updateRenderTargetMipmap(re))}v.setRenderTarget(Me,_e,Ue),v.setClearColor(q,Y),Ie!==void 0&&(G.viewport=Ie),v.toneMapping=Oe}function Us(E,F,V){const G=F.isScene===!0?F.overrideMaterial:null;for(let z=0,re=E.length;z<re;z++){const de=E[z],Me=de.object,_e=de.geometry,Ue=de.group;let Oe=de.material;Oe.allowOverride===!0&&G!==null&&(Oe=G),Me.layers.test(V.layers)&&Cc(Me,F,V,_e,Oe,Ue)}}function Cc(E,F,V,G,z,re){E.onBeforeRender(v,F,V,G,z,re),E.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),z.onBeforeRender(v,F,V,G,E,re),z.transparent===!0&&z.side===zn&&z.forceSinglePass===!1?(z.side=sn,z.needsUpdate=!0,v.renderBufferDirect(V,F,G,z,E,re),z.side=Ri,z.needsUpdate=!0,v.renderBufferDirect(V,F,G,z,E,re),z.side=zn):v.renderBufferDirect(V,F,G,z,E,re),E.onAfterRender(v,F,V,G,z,re)}function Ns(E,F,V){F.isScene!==!0&&(F=Ce);const G=Ee.get(E),z=d.state.lights,re=d.state.shadowsArray,de=z.state.version,Me=Z.getParameters(E,z.state,re,F,V),_e=Z.getProgramCacheKey(Me);let Ue=G.programs;G.environment=E.isMeshStandardMaterial?F.environment:null,G.fog=F.fog,G.envMap=(E.isMeshStandardMaterial?wt:Nt).get(E.envMap||G.environment),G.envMapRotation=G.environment!==null&&E.envMap===null?F.environmentRotation:E.envMapRotation,Ue===void 0&&(E.addEventListener("dispose",J),Ue=new Map,G.programs=Ue);let Oe=Ue.get(_e);if(Oe!==void 0){if(G.currentProgram===Oe&&G.lightsStateVersion===de)return Ic(E,Me),Oe}else Me.uniforms=Z.getUniforms(E),E.onBeforeCompile(Me,v),Oe=Z.acquireProgram(Me,_e),Ue.set(_e,Oe),G.uniforms=Me.uniforms;const Ie=G.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ie.clippingPlanes=le.uniform),Ic(E,Me),G.needsLights=yf(E),G.lightsStateVersion=de,G.needsLights&&(Ie.ambientLightColor.value=z.state.ambient,Ie.lightProbe.value=z.state.probe,Ie.directionalLights.value=z.state.directional,Ie.directionalLightShadows.value=z.state.directionalShadow,Ie.spotLights.value=z.state.spot,Ie.spotLightShadows.value=z.state.spotShadow,Ie.rectAreaLights.value=z.state.rectArea,Ie.ltc_1.value=z.state.rectAreaLTC1,Ie.ltc_2.value=z.state.rectAreaLTC2,Ie.pointLights.value=z.state.point,Ie.pointLightShadows.value=z.state.pointShadow,Ie.hemisphereLights.value=z.state.hemi,Ie.directionalShadowMap.value=z.state.directionalShadowMap,Ie.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Ie.spotShadowMap.value=z.state.spotShadowMap,Ie.spotLightMatrix.value=z.state.spotLightMatrix,Ie.spotLightMap.value=z.state.spotLightMap,Ie.pointShadowMap.value=z.state.pointShadowMap,Ie.pointShadowMatrix.value=z.state.pointShadowMatrix),G.currentProgram=Oe,G.uniformsList=null,Oe}function Pc(E){if(E.uniformsList===null){const F=E.currentProgram.getUniforms();E.uniformsList=ho.seqWithValue(F.seq,E.uniforms)}return E.uniformsList}function Ic(E,F){const V=Ee.get(E);V.outputColorSpace=F.outputColorSpace,V.batching=F.batching,V.batchingColor=F.batchingColor,V.instancing=F.instancing,V.instancingColor=F.instancingColor,V.instancingMorph=F.instancingMorph,V.skinning=F.skinning,V.morphTargets=F.morphTargets,V.morphNormals=F.morphNormals,V.morphColors=F.morphColors,V.morphTargetsCount=F.morphTargetsCount,V.numClippingPlanes=F.numClippingPlanes,V.numIntersection=F.numClipIntersection,V.vertexAlphas=F.vertexAlphas,V.vertexTangents=F.vertexTangents,V.toneMapping=F.toneMapping}function Mf(E,F,V,G,z){F.isScene!==!0&&(F=Ce),qe.resetTextureUnits();const re=F.fog,de=G.isMeshStandardMaterial?F.environment:null,Me=D===null?v.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:Fr,_e=(G.isMeshStandardMaterial?wt:Nt).get(G.envMap||de),Ue=G.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Oe=!!V.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Ie=!!V.morphAttributes.position,Ze=!!V.morphAttributes.normal,ct=!!V.morphAttributes.color;let bt=Ai;G.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(bt=v.toneMapping);const _t=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,dt=_t!==void 0?_t.length:0,De=Ee.get(G),yt=d.state.lights;if(Qe===!0&&(K===!0||E!==y)){const $t=E===y&&G.id===b;le.setState(G,E,$t)}let et=!1;G.version===De.__version?(De.needsLights&&De.lightsStateVersion!==yt.state.version||De.outputColorSpace!==Me||z.isBatchedMesh&&De.batching===!1||!z.isBatchedMesh&&De.batching===!0||z.isBatchedMesh&&De.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&De.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&De.instancing===!1||!z.isInstancedMesh&&De.instancing===!0||z.isSkinnedMesh&&De.skinning===!1||!z.isSkinnedMesh&&De.skinning===!0||z.isInstancedMesh&&De.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&De.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&De.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&De.instancingMorph===!1&&z.morphTexture!==null||De.envMap!==_e||G.fog===!0&&De.fog!==re||De.numClippingPlanes!==void 0&&(De.numClippingPlanes!==le.numPlanes||De.numIntersection!==le.numIntersection)||De.vertexAlphas!==Ue||De.vertexTangents!==Oe||De.morphTargets!==Ie||De.morphNormals!==Ze||De.morphColors!==ct||De.toneMapping!==bt||De.morphTargetsCount!==dt)&&(et=!0):(et=!0,De.__version=G.version);let ln=De.currentProgram;et===!0&&(ln=Ns(G,F,z));let er=!1,cn=!1,qr=!1;const Et=ln.getUniforms(),mn=De.uniforms;if(ye.useProgram(ln.program)&&(er=!0,cn=!0,qr=!0),G.id!==b&&(b=G.id,cn=!0),er||y!==E){ye.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Et.setValue(P,"projectionMatrix",E.projectionMatrix),Et.setValue(P,"viewMatrix",E.matrixWorldInverse);const Qt=Et.map.cameraPosition;Qt!==void 0&&Qt.setValue(P,xe.setFromMatrixPosition(E.matrixWorld)),Fe.logarithmicDepthBuffer&&Et.setValue(P,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&Et.setValue(P,"isOrthographic",E.isOrthographicCamera===!0),y!==E&&(y=E,cn=!0,qr=!0)}if(z.isSkinnedMesh){Et.setOptional(P,z,"bindMatrix"),Et.setOptional(P,z,"bindMatrixInverse");const $t=z.skeleton;$t&&($t.boneTexture===null&&$t.computeBoneTexture(),Et.setValue(P,"boneTexture",$t.boneTexture,qe))}z.isBatchedMesh&&(Et.setOptional(P,z,"batchingTexture"),Et.setValue(P,"batchingTexture",z._matricesTexture,qe),Et.setOptional(P,z,"batchingIdTexture"),Et.setValue(P,"batchingIdTexture",z._indirectTexture,qe),Et.setOptional(P,z,"batchingColorTexture"),z._colorsTexture!==null&&Et.setValue(P,"batchingColorTexture",z._colorsTexture,qe));const gn=V.morphAttributes;if((gn.position!==void 0||gn.normal!==void 0||gn.color!==void 0)&&se.update(z,V,ln),(cn||De.receiveShadow!==z.receiveShadow)&&(De.receiveShadow=z.receiveShadow,Et.setValue(P,"receiveShadow",z.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&(mn.envMap.value=_e,mn.flipEnvMap.value=_e.isCubeTexture&&_e.isRenderTargetTexture===!1?-1:1),G.isMeshStandardMaterial&&G.envMap===null&&F.environment!==null&&(mn.envMapIntensity.value=F.environmentIntensity),cn&&(Et.setValue(P,"toneMappingExposure",v.toneMappingExposure),De.needsLights&&Sf(mn,qr),re&&G.fog===!0&&ee.refreshFogUniforms(mn,re),ee.refreshMaterialUniforms(mn,G,X,Q,d.state.transmissionRenderTarget[E.id]),ho.upload(P,Pc(De),mn,qe)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(ho.upload(P,Pc(De),mn,qe),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&Et.setValue(P,"center",z.center),Et.setValue(P,"modelViewMatrix",z.modelViewMatrix),Et.setValue(P,"normalMatrix",z.normalMatrix),Et.setValue(P,"modelMatrix",z.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){const $t=G.uniformsGroups;for(let Qt=0,Zo=$t.length;Qt<Zo;Qt++){const Pi=$t[Qt];Ge.update(Pi,ln),Ge.bind(Pi,ln)}}return ln}function Sf(E,F){E.ambientLightColor.needsUpdate=F,E.lightProbe.needsUpdate=F,E.directionalLights.needsUpdate=F,E.directionalLightShadows.needsUpdate=F,E.pointLights.needsUpdate=F,E.pointLightShadows.needsUpdate=F,E.spotLights.needsUpdate=F,E.spotLightShadows.needsUpdate=F,E.rectAreaLights.needsUpdate=F,E.hemisphereLights.needsUpdate=F}function yf(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(E,F,V){const G=Ee.get(E);G.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),Ee.get(E.texture).__webglTexture=F,Ee.get(E.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:V,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,F){const V=Ee.get(E);V.__webglFramebuffer=F,V.__useDefaultFramebuffer=F===void 0};const Ef=P.createFramebuffer();this.setRenderTarget=function(E,F=0,V=0){D=E,w=F,A=V;let G=!0,z=null,re=!1,de=!1;if(E){const _e=Ee.get(E);if(_e.__useDefaultFramebuffer!==void 0)ye.bindFramebuffer(P.FRAMEBUFFER,null),G=!1;else if(_e.__webglFramebuffer===void 0)qe.setupRenderTarget(E);else if(_e.__hasExternalTextures)qe.rebindTextures(E,Ee.get(E.texture).__webglTexture,Ee.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const Ie=E.depthTexture;if(_e.__boundDepthTexture!==Ie){if(Ie!==null&&Ee.has(Ie)&&(E.width!==Ie.image.width||E.height!==Ie.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");qe.setupDepthRenderbuffer(E)}}const Ue=E.texture;(Ue.isData3DTexture||Ue.isDataArrayTexture||Ue.isCompressedArrayTexture)&&(de=!0);const Oe=Ee.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Oe[F])?z=Oe[F][V]:z=Oe[F],re=!0):E.samples>0&&qe.useMultisampledRTT(E)===!1?z=Ee.get(E).__webglMultisampledFramebuffer:Array.isArray(Oe)?z=Oe[V]:z=Oe,C.copy(E.viewport),U.copy(E.scissor),H=E.scissorTest}else C.copy(Te).multiplyScalar(X).floor(),U.copy(Xe).multiplyScalar(X).floor(),H=ot;if(V!==0&&(z=Ef),ye.bindFramebuffer(P.FRAMEBUFFER,z)&&G&&ye.drawBuffers(E,z),ye.viewport(C),ye.scissor(U),ye.setScissorTest(H),re){const _e=Ee.get(E.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+F,_e.__webglTexture,V)}else if(de){const _e=F;for(let Ue=0;Ue<E.textures.length;Ue++){const Oe=Ee.get(E.textures[Ue]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+Ue,Oe.__webglTexture,V,_e)}}else if(E!==null&&V!==0){const _e=Ee.get(E.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,_e.__webglTexture,V)}b=-1},this.readRenderTargetPixels=function(E,F,V,G,z,re,de,Me=0){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _e=Ee.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&de!==void 0&&(_e=_e[de]),_e){ye.bindFramebuffer(P.FRAMEBUFFER,_e);try{const Ue=E.textures[Me],Oe=Ue.format,Ie=Ue.type;if(!Fe.textureFormatReadable(Oe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Fe.textureTypeReadable(Ie)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=E.width-G&&V>=0&&V<=E.height-z&&(E.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Me),P.readPixels(F,V,G,z,Ae.convert(Oe),Ae.convert(Ie),re))}finally{const Ue=D!==null?Ee.get(D).__webglFramebuffer:null;ye.bindFramebuffer(P.FRAMEBUFFER,Ue)}}},this.readRenderTargetPixelsAsync=async function(E,F,V,G,z,re,de,Me=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _e=Ee.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&de!==void 0&&(_e=_e[de]),_e)if(F>=0&&F<=E.width-G&&V>=0&&V<=E.height-z){ye.bindFramebuffer(P.FRAMEBUFFER,_e);const Ue=E.textures[Me],Oe=Ue.format,Ie=Ue.type;if(!Fe.textureFormatReadable(Oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Fe.textureTypeReadable(Ie))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ze=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Ze),P.bufferData(P.PIXEL_PACK_BUFFER,re.byteLength,P.STREAM_READ),E.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Me),P.readPixels(F,V,G,z,Ae.convert(Oe),Ae.convert(Ie),0);const ct=D!==null?Ee.get(D).__webglFramebuffer:null;ye.bindFramebuffer(P.FRAMEBUFFER,ct);const bt=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await fp(P,bt,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Ze),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,re),P.deleteBuffer(Ze),P.deleteSync(bt),re}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,F=null,V=0){const G=Math.pow(2,-V),z=Math.floor(E.image.width*G),re=Math.floor(E.image.height*G),de=F!==null?F.x:0,Me=F!==null?F.y:0;qe.setTexture2D(E,0),P.copyTexSubImage2D(P.TEXTURE_2D,V,0,0,de,Me,z,re),ye.unbindTexture()};const bf=P.createFramebuffer(),Tf=P.createFramebuffer();this.copyTextureToTexture=function(E,F,V=null,G=null,z=0,re=null){re===null&&(z!==0?(Es("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),re=z,z=0):re=0);let de,Me,_e,Ue,Oe,Ie,Ze,ct,bt;const _t=E.isCompressedTexture?E.mipmaps[re]:E.image;if(V!==null)de=V.max.x-V.min.x,Me=V.max.y-V.min.y,_e=V.isBox3?V.max.z-V.min.z:1,Ue=V.min.x,Oe=V.min.y,Ie=V.isBox3?V.min.z:0;else{const gn=Math.pow(2,-z);de=Math.floor(_t.width*gn),Me=Math.floor(_t.height*gn),E.isDataArrayTexture?_e=_t.depth:E.isData3DTexture?_e=Math.floor(_t.depth*gn):_e=1,Ue=0,Oe=0,Ie=0}G!==null?(Ze=G.x,ct=G.y,bt=G.z):(Ze=0,ct=0,bt=0);const dt=Ae.convert(F.format),De=Ae.convert(F.type);let yt;F.isData3DTexture?(qe.setTexture3D(F,0),yt=P.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(qe.setTexture2DArray(F,0),yt=P.TEXTURE_2D_ARRAY):(qe.setTexture2D(F,0),yt=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,F.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,F.unpackAlignment);const et=P.getParameter(P.UNPACK_ROW_LENGTH),ln=P.getParameter(P.UNPACK_IMAGE_HEIGHT),er=P.getParameter(P.UNPACK_SKIP_PIXELS),cn=P.getParameter(P.UNPACK_SKIP_ROWS),qr=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,_t.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,_t.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Ue),P.pixelStorei(P.UNPACK_SKIP_ROWS,Oe),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Ie);const Et=E.isDataArrayTexture||E.isData3DTexture,mn=F.isDataArrayTexture||F.isData3DTexture;if(E.isDepthTexture){const gn=Ee.get(E),$t=Ee.get(F),Qt=Ee.get(gn.__renderTarget),Zo=Ee.get($t.__renderTarget);ye.bindFramebuffer(P.READ_FRAMEBUFFER,Qt.__webglFramebuffer),ye.bindFramebuffer(P.DRAW_FRAMEBUFFER,Zo.__webglFramebuffer);for(let Pi=0;Pi<_e;Pi++)Et&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ee.get(E).__webglTexture,z,Ie+Pi),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ee.get(F).__webglTexture,re,bt+Pi)),P.blitFramebuffer(Ue,Oe,de,Me,Ze,ct,de,Me,P.DEPTH_BUFFER_BIT,P.NEAREST);ye.bindFramebuffer(P.READ_FRAMEBUFFER,null),ye.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(z!==0||E.isRenderTargetTexture||Ee.has(E)){const gn=Ee.get(E),$t=Ee.get(F);ye.bindFramebuffer(P.READ_FRAMEBUFFER,bf),ye.bindFramebuffer(P.DRAW_FRAMEBUFFER,Tf);for(let Qt=0;Qt<_e;Qt++)Et?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,gn.__webglTexture,z,Ie+Qt):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,gn.__webglTexture,z),mn?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,$t.__webglTexture,re,bt+Qt):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,$t.__webglTexture,re),z!==0?P.blitFramebuffer(Ue,Oe,de,Me,Ze,ct,de,Me,P.COLOR_BUFFER_BIT,P.NEAREST):mn?P.copyTexSubImage3D(yt,re,Ze,ct,bt+Qt,Ue,Oe,de,Me):P.copyTexSubImage2D(yt,re,Ze,ct,Ue,Oe,de,Me);ye.bindFramebuffer(P.READ_FRAMEBUFFER,null),ye.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else mn?E.isDataTexture||E.isData3DTexture?P.texSubImage3D(yt,re,Ze,ct,bt,de,Me,_e,dt,De,_t.data):F.isCompressedArrayTexture?P.compressedTexSubImage3D(yt,re,Ze,ct,bt,de,Me,_e,dt,_t.data):P.texSubImage3D(yt,re,Ze,ct,bt,de,Me,_e,dt,De,_t):E.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,re,Ze,ct,de,Me,dt,De,_t.data):E.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,re,Ze,ct,_t.width,_t.height,dt,_t.data):P.texSubImage2D(P.TEXTURE_2D,re,Ze,ct,de,Me,dt,De,_t);P.pixelStorei(P.UNPACK_ROW_LENGTH,et),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,ln),P.pixelStorei(P.UNPACK_SKIP_PIXELS,er),P.pixelStorei(P.UNPACK_SKIP_ROWS,cn),P.pixelStorei(P.UNPACK_SKIP_IMAGES,qr),re===0&&F.generateMipmaps&&P.generateMipmap(yt),ye.unbindTexture()},this.initRenderTarget=function(E){Ee.get(E).__webglFramebuffer===void 0&&qe.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?qe.setTextureCube(E,0):E.isData3DTexture?qe.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?qe.setTexture2DArray(E,0):qe.setTexture2D(E,0),ye.unbindTexture()},this.resetState=function(){w=0,A=0,D=null,ye.reset(),fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return kn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=tt._getDrawingBufferColorSpace(e),t.unpackColorSpace=tt._getUnpackColorSpace()}}const Yt=new fc,Ot=new vn(41,1,.3,230),pt=new Pv({antialias:!1});document.body.append(pt.domElement);Yt.background=new $e(14145216);Yt.fog=new hc(14998212,.006);const Pn=new Xp(16769974,2.55);Pn.position.set(-32,47,-18);Pn.castShadow=!0;Object.assign(Pn.shadow.camera,{left:-48,right:48,top:48,bottom:-48,far:140});Pn.shadow.mapSize.set(2048,2048);Pn.shadow.normalBias=.045;pt.shadowMap.enabled=!0;pt.shadowMap.autoUpdate=!1;pt.shadowMap.needsUpdate=!0;pt.shadowMap.type=Oo;const Iv=new jh(15134463,10784881,1.66),Ln=new fc;Ln.background=Yt.background;Ln.fog=Yt.fog;Yt.background=null;const nf=Pn.clone();nf.castShadow=!1;Yt.add(nf,Iv);Ln.add(Pn,new jh(15134463,10784881,1.66));const Ct=new N(0,0,5);let Hn=.27,Xt=46;function In(n=0,e=1){Hn+=n,Xt=up.clamp(Xt*e,10,80),Ct.clampScalar(-35,35),Ot.position.set(Math.sin(Hn)*.73,.69,Math.cos(Hn)*.73).multiplyScalar(Xt).add(Ct),Ot.lookAt(Ct),Ot.updateMatrixWorld()}let xc=1;function rf(n=1,e=1){xc=e;const t=e<=1?ld:Oo;if(pt.shadowMap.type!==t){pt.shadowMap.type=t;const r=new Set;Ln.traverse(s=>{if(s instanceof Dt&&s.receiveShadow)for(const o of Array.isArray(s.material)?s.material:[s.material])r.add(o)});for(const s of r)s.needsUpdate=!0;Ts()}const i=[512,1024,1536,2048][e];Pn.shadow.mapSize.x!==i&&(Pn.shadow.map?.dispose(),Pn.shadow.map=null,Pn.shadow.mapSize.set(i,i),pt.shadowMap.needsUpdate=!0,To=""),pt.setPixelRatio(n),pt.setSize(innerWidth,innerHeight),Ot.aspect=innerWidth/innerHeight,Ot.updateProjectionMatrix(),In()}const es=new Yp,Dv=new _i(new N(0,1,0),0);function $i(n,e){es.setFromCamera(new je(n/innerWidth*2-1,1-e/innerHeight*2),Ot);const t=es.ray.intersectPlane(Dv,new N);for(let i=0;i<5;i++)es.ray.at((Le(t.x,t.z)-es.ray.origin.y)/es.ray.direction.y,t);return t}const bo=new si(1,1);bo.depthTexture=new Ho(1,1);let To="",Il=0,fo="";const sf=new si(1,1);sf.depthTexture=new Ho(1,1);const Xo=new fc;Xo.background=Ln.background;Xo.fog=Ln.fog;const wo=new Xh(On,xn,xn,Bo);wo.magFilter=wo.minFilter=Rn;const of=new lt,bs=new Dt(new Sn(2,2),new ai({uniforms:{vision:{value:wo},inverseVP:{value:of},img:{value:bo.texture},depth:{value:bo.depthTexture}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`uniform mat4 inverseVP;uniform sampler2D img,depth,vision;varying vec2 v;void main(){
gl_FragDepth=texture2D(depth,v).r;
vec4 world=inverseVP*vec4(v*2.-1.,gl_FragDepth*2.-1.,1.);
vec2 pos=world.xz/world.w;
float visibility=texture2D(vision,(pos+48.5)/96.).r;
if(max(abs(pos.x),abs(pos.y))>35.5)visibility*=.56;
gl_FragColor=texture2D(img,v);
gl_FragColor.rgb=mix(vec3(.009,.019,.026),gl_FragColor.rgb,visibility);
#include <colorspace_fragment>
}`}));bs.frustumCulled=!1;bs.renderOrder=-100;Yt.add(bs);function Ts(){To="",pt.shadowMap.needsUpdate=!0}function Lv(){return performance.now()<Il||fo!==[Ct.x,Ct.z,Hn,Xt].join()}function Uv(){let{width:n,height:e}=pt.domElement;const t=[Ct.x,Ct.z,Hn,Xt].join(),i=performance.now();fo&&t!==fo&&(Il=i+220),fo=t;const r=i<Il;let s=[n,e,t,r].join();if(To!=s){const a=r?sf:bo,c=r?Math.min(1,[360,440,580,720][xc]/n):1;a.setSize(Math.round(n*c),Math.round(e*c)),!r&&Ln.userData.cutaway?.()&&(pt.shadowMap.needsUpdate=!0);const l=pt.shadowMap.needsUpdate;r&&(pt.shadowMap.needsUpdate=!1),pt.setRenderTarget(a),pt.render(r?Xo:Ln,Ot),pt.setRenderTarget(null),r&&(pt.shadowMap.needsUpdate=l),bs.material.uniforms.img.value=a.texture,bs.material.uniforms.depth.value=a.depthTexture,of.multiplyMatrices(Ot.matrixWorld,Ot.projectionMatrixInverse),To=s}const o=pt.shadowMap.needsUpdate;pt.shadowMap.needsUpdate=!1,pt.render(Yt,Ot),pt.shadowMap.needsUpdate=o}const Kn=document.createElementNS("http://www.w3.org/2000/svg","svg");Kn.id="fireArc";Kn.innerHTML='<path id="fan"/><path id="axis"/><path id="tip"/>';let qu="",Yu=[],$u;function Nv(n,e,t,i,r){Kn.parentElement||document.getElementById("hud").prepend(Kn);const s=n?.mg?ne(n):[],o=s[0];if(!n||s.length<2||n.boarding!=null||s.some(C=>C.route.length||C.walk>.2)){Kn.style.display="none";return}Kn.style.display="block",Kn.classList.toggle("ready",n.setup>=yi);const a=[o.x,o.z,n.axis,o.port?.sign,t].join();($u!==e||a!==qu)&&($u=e,qu=a,Yu=Df(o,n.axis,e));const c=C=>C.x.toFixed(1)+" "+C.z.toFixed(1),l=C=>new N(C.x,Le(C.x,C.z)+.18,C.z).applyMatrix4(Ot.matrixWorldInverse),h=C=>{const U=C.clone().applyMatrix4(Ot.projectionMatrix);return{x:(U.x+1)*i/2,z:(1-U.y)*r/2}},u=l(o),f=Yu.map(l),p=-Ot.near,g=(C,U)=>C.clone().lerp(U,(p-C.z)/(U.z-C.z)),_=[u,...f],m=[];let d=_[_.length-1];for(const C of _)C.z<=p!=d.z<=p&&m.push(g(d,C)),C.z<=p&&m.push(C),d=C;if(m.length<3){Kn.style.display="none";return}const x=(C,U)=>{const H=Kn.children[C];H.getAttribute("d")!==U&&H.setAttribute("d",U)};x(0,"M"+m.map(C=>c(h(C))).join("L")+"Z");const M=f[32];if(u.z>p&&M.z>p){x(1,""),x(2,"");return}const v=h(u.z>p?g(u,M):u),T=h(M.z>p?g(u,M):M),w=W(v,T);x(1,"M"+c(v)+"L"+c(T));const A=(T.x-v.x)/(w||1),D=(T.z-v.z)/(w||1),b=(C,U)=>c({x:v.x+A*C-D*U,z:v.z+D*C+A*U}),y=Math.min(w-3,58);x(2,w<22?"":"M"+b(y-11,6)+"L"+b(y,0)+"L"+b(y-11,-6))}function Fv(n,e){const{random:t,...i}=n;return{schema:1,state:i,view:e,at:Date.now()}}function Ov(n){if(n.schema!==1||!Array.isArray(n.state?.squads)||!n.state.blocks?.length||n.view.fog.length!==9216||n.state.winner!==-1)throw new Error("Несовместимое сохранение");const e=new jl(n.state.blocks);Object.assign(e,n.state);for(const t of e.squads){t.axis??=t.men[t.gunner]?.angle??(t.team?0:Math.PI),t.morale??=1,t.regroupUntil??=0,t.strength??=t.men.filter(i=>i.hp>0).length,t.byRush??=!1,t.bounding??=!1,t.leg??=0,t.wave??=0,t.stance??=0,t.entry??=1,t.inside??=!1;for(const i of t.men)i.covering??=!1,i.fireteam??=t.men.indexOf(i)%2,i.pose??=0,i.alert??=0,i.fatigue??=0}return e}let zv;function af(){return zv??=new Promise((n,e)=>{const t=indexedDB.open("pereprava",1);t.onupgradeneeded=()=>t.result.createObjectStore("matches"),t.onsuccess=()=>n(t.result),t.onerror=()=>e(t.error),t.onblocked=()=>e(new Error("Хранилище занято"))})}async function Bv(n,e){const t=await af();await new Promise((i,r)=>{const s=t.transaction("matches","readwrite");s.oncomplete=()=>i(),s.onabort=()=>r(s.error),s.objectStore("matches").put(e,n)})}async function kv(n){const e=await af();return new Promise((t,i)=>{const r=e.transaction("matches").objectStore("matches").get(n);r.onsuccess=()=>t(r.result),r.onerror=()=>i(r.error)})}const ju=n=>document.getElementById(n);let Ca=0;function lf(n,e,t){return Bv(t,Fv(n,{x:Ct.x,z:Ct.z,yaw:Hn,zoom:Xt,selected:[...e],fog:On.slice()}))}function cf(n,e,t){const i=++Ca,r=ju("save");r&&(r.onclick=async()=>{try{await lf(n,e,"manual"),Ca===i&&(r.textContent=I("Сохранено","Saved"),cf(n,e,t))}catch{r.textContent=I("Ошибка записи","Save failed")}});for(const s of["manual","auto"]){const o=ju(s);kv(s).then(a=>{!a||Ca!==i||(o.hidden=!1,o.textContent=(s==="auto"?I("Авто","Auto"):I("Загрузить","Load"))+" · "+(a.state.player?I("ГЕР","GER"):I("США","USA"))+" "+Math.floor(a.state.time)+I(" с"," s"),o.onclick=()=>{try{t(Ov(a),a.view)}catch{o.textContent=I("Ошибка чтения","Load failed")}})}).catch(()=>{r&&(r.textContent=I("Нет доступа","Unavailable"))})}}let Ao=[];const Mc=new Map;let Dl=0,cs=0;function Hv(n,e){Dl=n,cs=e,Ao=[],Mc.clear()}function Vv(n,e){Ao.push({...n,w:e*1.35,h:e})}function uf(n,e,t){const i=t?23:14;if(!(n.x<0||n.x>Dl||n.z<0||n.z>cs-45))for(let[r,s]of[[0,0],[0,-29],[0,29],[-48,0],[48,0],[-48,-29],[48,-29],[0,-58],[-90,0],[90,0],[0,58]]){const o=n.x+r,a=n.z+s;if(!(a<i+54||a>cs-74||o<e/2||o>Dl-e/2)&&!(o<Math.min(153,cs*.22+18)+e/2&&a<cs*.22+48)&&!Ao.some(c=>Math.abs(c.x-o)<(c.w+e)/2+4&&Math.abs(c.z-a)<(c.h+i)/2+4))return Ao.push({x:o,z:a,w:e,h:i}),ae(o,a)}}function Gv(n,e,t){const i=uf(ae(e.x,e.z-13),t?107:50,!0);return i&&Mc.set(n,i),i}function Wv(n,e){return uf(n,Math.max(48,e.length*7+10),!1)}function Xv(n){return{clouds:n?Math.min(10,Math.floor(80/n)):0,fragments:n?Math.min(9,Math.floor(96/n)):0}}let fn,Ro;const Si={},Zu=new WeakSet,Pa=new WeakMap,Ku=new WeakMap,mi=new Map;let Ia=0,Da=0,Ju=-1;function qv(){if(!fn){fn=new AudioContext,Ro=fn.createGain(),Ro.connect(fn.destination);for(let n of["rifle","impact","cannon","motor","reload","stride","crash","breeze","distant"])fetch("./"+n+".wav").then(e=>e.arrayBuffer()).then(e=>fn.decodeAudioData(e)).then(e=>Si[n]=e).catch(console.warn)}fn.resume()}function Ll(n,e){const t=fn.createBufferSource(),i=fn.createGain(),r=fn.createStereoPanner();return t.buffer=n,t.loop=e,i.gain.value=0,t.connect(i).connect(r).connect(Ro),t.start(),{source:t,pan:r,gain:i}}function hf(n,e,t){const i=e.x-Ct.x,r=e.z-Ct.z,s=t/(1+Math.hypot(i,r,Xt*.25)*.075);n.gain.gain.setTargetAtTime(s,fn.currentTime,.012),n.pan.pan.value=Math.max(-1,Math.min(1,(i*Math.cos(Hn)-r*Math.sin(Hn))/Math.max(8,Xt*.43)))}function ts(n,e,t,i=10){if(!Si[n]||Ia>=i)return;const r=Ll(Si[n],!1);Ia++,r.source.onended=()=>Ia--,hf(r,e,t)}function Yv(n,e,t,i){if(!fn)return;Ro.gain.setTargetAtTime(i?0:1,fn.currentTime,.016),t<Ju&&(Da=0),Ju=t;const r=new Set;if(!i){Si.breeze&&(mi.has(-1)||mi.set(-1,Ll(Si.breeze,!0)),mi.get(-1).gain.gain.setTargetAtTime(.33,fn.currentTime,.4),r.add(-1)),t>=Da&&Si.distant&&(ts("distant",{x:-20,z:0},.5,5),Da=t+18+6*Math.sin(t));for(const s of n)if(!Zu.has(s)){if(Zu.add(s),s.age>.2)continue;const o=s.kind==="rocket"?"cannon":s.kind==="bounce"?"impact":s.kind??"rifle";ts(o,s.from,s.kind?.66:.32,s.kind?10:7),s.breakage&&ts("crash",s.from,.75)}for(const s of e)if(s.vehicle&&s.men[0].hp>0&&Si.motor){const o=s.men[0];mi.has(s.id)||mi.set(s.id,Ll(Si.motor,!0));const a=mi.get(s.id);r.add(s.id),a.source.playbackRate.value=.79+o.walk*.08,hf(a,o,.08+o.walk*.025)}else if(!s.vehicle){for(const o of s.men)if(o.hp>0){const a=Math.floor(o.phase/Math.PI);o.walk>.15&&Pa.has(o)&&Pa.get(o)!==a&&ts("stride",o,.095,3),Pa.set(o,a),o.reload>0&&o.reload>(Ku.get(o)??0)&&ts("reload",o,.35,6),Ku.set(o,o.reload)}}}for(const[s,o]of mi)r.has(s)||(o.source.stop(),mi.delete(s))}const vi=new li(new Gn,new on({color:16768914}),64);vi.frustumCulled=!1;const qo=new Dt(new Ds(4.27,4.36,72),new on({color:16766856,transparent:!0,opacity:.76}));qo.rotation.x=-Math.PI/2;qo.position.y=.21;Yt.add(vi,qo);function $v(){const n=document.createElement("canvas");n.width=n.height=64;const e=n.getContext("2d");let t=e.createRadialGradient(32,32,1,32,32,31);return t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.48,"rgba(255,255,255,.62)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,64,64),new dc(n)}const Sc=$v(),An=new li(new Sn(2.4,2.4),new on({transparent:!0,map:Sc,opacity:.87,depthWrite:!1}),100);An.frustumCulled=!1;Yt.add(An);const jv=new $e;let Ul=100;function _r(n,e,t,i,r){An.count>=Ul||(rt.quaternion.copy(Ot.quaternion),rt.position.set(n,e,t),rt.scale.setScalar(i),rt.updateMatrix(),An.setMatrixAt(An.count,rt.matrix),An.setColorAt(An.count++,jv.setHex(r)))}const Hi=new li(new Gn,new on({color:5982517}),96);Hi.frustumCulled=!1;Yt.add(Hi);const Zv=[0,1].map(()=>{const n=new Dt(new Ds(Er-.17,Er,48),new on({color:16734262,transparent:!0,depthTest:!1,depthWrite:!1}));return n.rotation.x=-Math.PI/2,n.renderOrder=8,Yt.add(n),n}),rt=new Rt;function yc(n,e,t,i,r){Yv(n,i,r,e),Hi.count=0,An.count=0;const s=Math.max(0,n.length-32);let o=0;for(let l=s;l<n.length;l++){const h=n[l].kind;(h==="impact"||h==="bounce")&&o++}const{clouds:a,fragments:c}=Xv(o);Ul=100-o*a,Qv(i,r),Zv.forEach((l,h)=>{const u=t.find(f=>f.team===h&&f.kind==="barrage");l.visible=!!u,u&&(l.material.opacity=.6+.3*Math.sin(r*8),l.position.set(u.from.x,Le(u.from.x,u.from.z)+.1,u.from.z))});for(const l of t){if(l.kind==="barrage"){const p=l.duration-l.age;p<.55&&_r(l.to.x,Le(l.to.x,l.to.z)+p*30,l.to.z,.24,16766618);continue}const h=l.age/l.duration,u=l.from.x+(l.to.x-l.from.x)*h,f=l.from.z+(l.to.z-l.from.z)*h;_r(u,Le(u,f)+2-h+.7*Math.sin(Math.PI*h),f,.165,16768132)}for(const l of i)if(l.vehicle&&l.men[0].hp<60){const h=l.men[0];for(let u=0;u<9;u++){const f=(r*.45+u/9)%1;_r(h.x+1.6*f,Le(h.x,h.z)+1.6+f*4,h.z+.28*Math.sin(u),.25+f*.55,h.hp<=0&&f<.18?16748327:3552305)}}vi.count=0;for(let l=s;l<n.length;l++){const h=n[l];let u=h.from,f=h.to;if(h.kind==="impact"||h.kind==="bounce"){Ul+=a;const _=h.age;for(let m=0;m<c;m++){const d=Math.floor(m*9/c),x=.18+(2+d*.47)*_-6*_*_;x<=0||(rt.position.set(u.x+Math.cos(d*2.4)*_*3,Le(u.x,u.z)+x,u.z+Math.sin(d*2.4)*_*3),rt.rotation.set(d+_*8,d-_*4,_*9),rt.scale.set(.12,.1,.27),rt.updateMatrix(),Hi.count<96&&Hi.setMatrixAt(Hi.count++,rt.matrix))}for(let m=0;m<a;m++){const d=a===10?m:m*2*Math.PI/a;_r(u.x+Math.cos(d)*Math.min(.25,_)*7+_,Le(u.x,u.z)+.3+_*(d+2)*.28,u.z+Math.sin(d)*Math.min(.25,_)*7,(.55+Math.sqrt(_)*1.7)*(1-_/1.2),h.age<.1?16758849:8680284)}continue}if(h.kind==="cannon"){const _=4/Math.max(1,Math.hypot(u.x-f.x,u.z-f.z));_r(u.x+(f.x-u.x)*_,Le(u.x,u.z)+2,u.z+(f.z-u.z)*_,.6-h.age*2,16760649);continue}let p=new N(u.x,Le(u.x,u.z)+(h.muzzle??1.4),u.z),g=new N(f.x,Le(f.x,f.z)+(h.chest??1),f.z);rt.position.copy(p).lerp(g,.17+h.age*4),rt.lookAt(g),rt.scale.set(.042,.042,p.distanceTo(g)*.23),rt.updateMatrix(),vi.setMatrixAt(vi.count++,rt.matrix),rt.position.copy(p).lerp(g,Math.min(1,1.3/Math.max(.01,p.distanceTo(g)))),rt.scale.setScalar(.17),rt.updateMatrix(),vi.setMatrixAt(vi.count++,rt.matrix)}Hi.instanceMatrix.needsUpdate=!0,An.instanceMatrix.needsUpdate=!0,An.instanceColor&&(An.instanceColor.needsUpdate=!0),vi.instanceMatrix.needsUpdate=!0}const Vi=new li(new Sn(2.9,2.9),new on({map:Sc,color:1904904,transparent:!0,opacity:.72,depthWrite:!1}),96);Vi.frustumCulled=!1;Yt.add(Vi);let Qu;function Kv(n){if(!(Vi.count===n.length&&Qu===n.at(-1))){Qu=n.at(-1),Vi.count=0;for(const{x:e,z:t}of n)rt.rotation.set(-Math.PI/2+Math.atan((Le(e,t-1)-Le(e,t+1))*.5),Math.atan((Le(e-1,t)-Le(e+1,t))*.5),0),rt.position.set(e,Le(e,t)+.055,t),rt.scale.set(1.15,.92,1),rt.updateMatrix(),Vi.setMatrixAt(Vi.count++,rt.matrix);Vi.instanceMatrix.needsUpdate=!0}}const Gi=new li(new Sn(1,1),new on({map:Sc,transparent:!0,color:1511689,opacity:.66,depthWrite:!1}),160),Rr=new li(new Sn(.52,.36),new on({color:3483161,opacity:.3,transparent:!0,depthWrite:!1}),640);Gi.frustumCulled=Rr.frustumCulled=!1;Yt.add(Gi,Rr);let Nl=0,po=-1;const eh=new WeakMap;function Jv(n,e){return Math.abs(n)<3.5&&Math.abs(e)<3.54?.17:Le(n,e)+.055}function th(n,e,t,i,r){const s=Math.atan((Le(n,e-1)-Le(n,e+1))*.5),o=Math.atan((Le(n+1,e)-Le(n-1,e))*.5);return rt.position.set(n,Jv(n,e),e),rt.rotation.set(s,0,o),rt.rotateY(t),rt.rotateX(-Math.PI/2),rt.scale.set(i,r,1),rt.updateMatrix(),rt.matrix}function Fl(){Nl=0,Rr.count=0,po=-1}function Qv(n,e){(e<po||po<0)&&Fl(),po=e,Gi.count=0;for(const t of n)for(const i of t.men){if(!t.vehicle&&i.hp<=0)continue;const r=t.vehicle?.kind==="light"||t.vehicle?.kind==="scout";if(Gi.count<160&&Gi.setMatrixAt(Gi.count++,th(i.x+.2,i.z+.11,i.angle,r?3.2:t.vehicle?4.1:1.08,r?4.8:t.vehicle?6.1:1.35)),!t.vehicle||i.walk<.08)continue;const s=eh.get(i);if(!s||Math.hypot(i.x-s.x,i.z-s.z)>.43){for(const o of[-1,1]){const a=i.x+Math.cos(i.angle)*o*1.12,c=i.z-Math.sin(i.angle)*o*1.12;Rr.setMatrixAt(Nl++%640,th(a,c,i.angle,t.vehicle.kind==="scout"?.45:1,1))}Rr.count=Math.min(Nl,640),Rr.instanceMatrix.needsUpdate=!0,eh.set(i,{x:i.x,z:i.z})}for(let o=0;o<3;o++){const a=(e*1.4+o/3)%1,c=i.x-1.9*Math.sin(i.angle)*Math.sign(t.vehicle.speed)+.35*o,l=i.z-1.9*Math.cos(i.angle)*Math.sign(t.vehicle.speed);_r(c,Le(c,l)+a*.8,l,.16*i.walk*(1-a),11639672)}}Gi.instanceMatrix.needsUpdate=!0}const ht=n=>document.getElementById(n);function Co(){return{heavy:I("Тяжёлый Tiger I","Tiger I heavy"),destroyer:I("ПТ-САУ M10","M10 tank destroyer"),carrier:I("БТР","Half-track"),scout:I("Бронеавтомобиль","Scout car"),light:I("Лёгкий танк","Light tank"),barrage:I("Артобстрел","Barrage"),mg:I("Пулемёт · 3","MG team · 3"),infantry:I("Стрелки","Rifles"),armor:I("Средний танк","Medium tank"),drill:I("Меткость +12%","Accuracy +12%"),replace:I("Пополнение +1","Reinforce +1"),repair:I("Ремонт","Repair"),rally:I("Снять подавление","Rally")}}const ff=["infantry","mg","scout","light","carrier","armor","heavy","destroyer","barrage","replace","repair","drill","rally"],nh=[7983871,16482405,16241034,10066312],ih=Array.from({length:7},(n,e)=>{const t=e>=5?5.95:4.4,i=new Ds(t-.15,t,64);i.rotateX(-Math.PI/2);const r=new Dt(i,new on({transparent:!0,opacity:.9,depthWrite:!1}));return r.visible=!1,Yt.add(r),r});let gi,Ol=[],La;function ex(n,e){const t=n.supply,i=t.nodes[e];return i.contested||i.owner===-1?2:i.owner===n.player?Ti(t,n.player,e)?0:3:1}function tx(n){Ct.set(n.x,0,n.z),In(),ht("hq").hidden=!0}function df(n){ht("hud").insertAdjacentHTML("beforeend",`
<button id="openHQ"></button>
<div id="sites"></div>
<section hidden id="hq">
<div class="head"><strong>${I("Штаб","HQ")}</strong><b id="limit"></b><button id="closeHQ">${I("Закрыть","Close")}</button></div>
<div id="holdings"></div><div id="income"></div><div id="queue"></div>
<div id="orders"></div>
<p id="why">${I("Удерживайте склад и переправы. Серый сектор отрезан.","Hold the depot and crossings. Gray sectors are cut off.")}</p>
<nav id="jumps"></nav>
</section>`),ht("openHQ").onclick=()=>{ht("hq").hidden=!ht("hq").hidden},ht("closeHQ").onclick=()=>ht("hq").hidden=!0;for(const e of ff){const t=document.createElement("button"),i=br[e];t.id="buy-"+e,Qn(t,Co()[e]+"<span>"+[i.men?i.men+I(" рез."," MP"):"",i.ammo?i.ammo+I(" боеп."," ammo"):"",i.fuel?i.fuel+I(" топл."," fuel"):"",i.time?i.time+I(" с"," s"):""].filter(Boolean).join(" · ")+"</span>"),t.onclick=()=>{const r=Ol.length===1?gi.squads[Ol[0]]:void 0;if(e==="barrage"){const o=$l(gi,gi.player,e);if(o){ht("why").textContent=o;return}ht("hq").hidden=!0,n();return}const s=en(gi,gi.player,e,r);ht("why").textContent=s||(e==="mg"?I("Заказ принят. Остановите двух или трёх бойцов на 1,6 с для огня очередями.","Ordered. Stop two or three crew for 1.6 s to fire bursts."):Co()[e]+(i.time?I(" — заказ принят"," ordered"):I(" — выполнено"," complete")))},ht("orders").append(t)}for(let e of[5,0,2,3,4,1]){let t=document.createElement("button");t.textContent=e===5?I("База","Base"):[I("Юг","South"),I("Сев.","North"),"W",I("Мост","Bridge"),"E"][e],t.id="go-"+e,t.onclick=()=>tx(e===5?ti[gi.player]:gi.supply.nodes[e]),ht("jumps").append(t)}}function nx(n,e,t,i){gi=n,Ol=e;const r=n.supply;if(qo.visible=!r&&!n.annihilation,ht("hud").classList.toggle("supply",!!r),ht("openHQ").hidden=ht("sites").hidden=!r,(i||!r||La!==n)&&(ht("hq").hidden=!0),La!==n&&(La=n,ht("buy-heavy").hidden=n.player!==1,ht("buy-destroyer").hidden=n.player!==0,ht("why").textContent=I("Удерживайте склад и переправы. Серый сектор отрезан.","Hold the depot and crossings. Gray sectors are cut off."),ih.forEach((u,f)=>{if(u.visible=!!r,!r)return;const p=f>=5?ti[f-5]:r.nodes[f];u.position.set(p.x,0,p.z);const g=u.geometry.attributes.position;for(let _=0;_<g.count;_++)g.setY(_,Le(p.x+g.getX(_),p.z+g.getZ(_))+(f===3?.21:.12));g.needsUpdate=!0})),!r)return;const s=n.player,o=r.teams[s],a=Mo(r,s),c=Mo(r,1-s),l=o.queue;Qn(ht("openHQ"),"<b>"+I("ШТАБ","HQ")+(l?" · "+Math.max(0,Math.ceil(l.due-n.time))+I(" с"," s"):"")+"</b><span>"+Math.floor(o.men)+I(" Р　"," M　")+Math.floor(o.ammo)+I(" Б　"," A　")+Math.floor(o.fuel)+I(" Т"," F")+"</span>"),Qn(ht("score"),"<span>"+Math.ceil(n.score[s])+"</span><small>"+I("ФЛАГИ","FLAGS")+"　"+a.flags+" / "+c.flags+"</small><span>"+Math.ceil(n.score[1-s])+"</span>");let h="";for(const u of[0,1]){const f=n.shells.find(g=>g.kind==="barrage"&&g.team===u);if(!f)continue;const p=t(f.from,.6);h+='<b class="incoming" style="left:'+p.x+"px;top:"+p.z+'px">'+(u===s?I("Залп","Salvo"):I("Обстрел","Incoming"))+" · "+Math.ceil(f.duration-f.age)+I(" с"," s")+"</b>"}if(ih.forEach((u,f)=>{const p=f>=5?ti[f-5]:r.nodes[f],g=f>=5?f-5===s?0:1:ex(n,f);u.material.color.setHex(nh[g]);const _=t({x:p.x,z:p.z+(n.player?3.1:-3.1)},.3),m=r.nodes[f],d=m?Math.floor(Math.abs(m.progress)*100):0;let x=f>=5?I("База","Base"):Of()[f];m?.contested?x+=I(" · бой"," · contested"):d>0&&d<100?x+=" "+d+"%":g===3&&(x+=" ×");const M=Wv(_,x);M&&(h+='<span style="left:'+M.x+"px;top:"+M.z+"px;color:#"+nh[g].toString(16)+'">'+x+"</span>")}),Qn(ht("sites"),h),!ht("hq").hidden){ht("limit").textContent=I("Армия ","Army ")+Sh(n,s)+" / "+Mh,ht("holdings").textContent=I("Резервы ","Manpower ")+Math.floor(o.men)+I("　 Боеприпасы ","　 Ammo ")+Math.floor(o.ammo)+I("　 Топливо ","　 Fuel ")+Math.floor(o.fuel),ht("income").textContent=I("В минуту　+","Per min　+")+Math.round(a.men*60)+I(" резервов　+"," MP　+")+Math.round(a.ammo*60)+I(" боепр.　+"," ammo　+")+Math.round(a.fuel*60)+I(" топлива"," fuel"),ht("queue").textContent=l?Co()[l.unit]+" · "+Math.max(0,Math.ceil(l.due-n.time))+I(" с"," s"):o.trained?I("Подготовка завершена","Training complete"):I("Производство свободно","Production available");for(const u of ff){const f=$l(n,s,u,e.length===1?n.squads[e[0]]:void 0),p=ht("buy-"+u);p.classList.toggle("unavailable",!!f),p.title=f||Co()[u]}}}const Zi=document.createElement("canvas");Zi.width=Zi.height=216;Zi.id="mini";const Be=Zi.getContext("2d");function ix(){document.getElementById("hud").append(Zi),Zi.onpointerdown=n=>{let e=Zi.getBoundingClientRect();Ct.set(((n.clientX-e.left)/e.width-.5)*72,0,((n.clientY-e.top)/e.height-.5)*72),In()}}function rx(n,e,t,i,r=!1,s=[]){Be.setTransform(3,0,0,3,108,108),Be.fillStyle="#4b503e",Be.fillRect(-36,-36,72,72),Be.fillStyle="#365761",Be.fillRect(-36,-3,72,6),Be.fillStyle="#938468";for(let o of[-23,0,23])Be.fillRect(o-3,-3,6,6);for(let o of n)Be.fillStyle=o.hp<=0?"#514336":o.kind==="tree"?"#252d1c":"#a49479",Be.fillRect(o.x-o.w/2,o.z-o.d/2,o.w,o.d);for(let o=-36;o<36;o+=2)for(let a=-36;a<36;a+=2){let c=On[o+48+(a+48)*96];c!=255&&(Be.fillStyle=c<60?"#111821bb":"#11182170",Be.fillRect(o,a,2,2))}if(Be.lineWidth=.64,i){for(let o of[0,1]){const a=i.nodes[o];Be.strokeStyle=o===t?"#8dbddb98":"#e0937998",Be.beginPath(),Be.moveTo(ti[o].x,ti[o].z),Be.lineTo(a.x,a.z);for(const c of i.nodes.slice(2))Be.moveTo(a.x,a.z),Be.lineTo(c.x,c.z);Be.stroke()}i.nodes.forEach((o,a)=>{Be.strokeStyle=o.owner===-1||o.contested?"#ffdf93":o.owner===t?Ti(i,t,a)?"#77dcff":"#888":"#ff7055",Be.beginPath(),Be.arc(o.x,o.z,4,0,7),Be.stroke()})}else r||(Be.strokeStyle="#ffdf93",Be.beginPath(),Be.arc(0,0,4,0,7),Be.stroke());for(let o of e){const a=Pe(o);Be.fillStyle=o.team==t?"#77dcff":"#ff7055",Be.beginPath(),Be.arc(a.x,a.z,2,0,7),Be.fill()}for(const o of[0,1]){const a=s.find(c=>c.kind==="barrage"&&c.team===o);a&&(Be.beginPath(),Be.arc(a.from.x,a.from.z,Er,0,Math.PI*2),Be.fillStyle=o===t?"#ffbb473f":"#ff462050",Be.strokeStyle=o===t?"#ffda82":"#ff5636",Be.lineWidth=1.1,Be.fill(),Be.stroke())}Be.lineWidth=.64,Be.strokeStyle="#ffffffa6",Be.beginPath();for(let[o,a]of[[0,0],[innerWidth,0],[innerWidth,innerHeight],[0,innerHeight]]){let c=$i(o,a);Be.lineTo(c.x,c.z)}Be.closePath(),Be.stroke()}function sx(n){const e=new WeakMap;return t=>{const i=Ba(t);let r=e.get(t);return(!r||r.level!==i)&&(r={level:i,data:n(t)},e.set(t,r)),r.data}}const ox=new Gn,ax=new mc(.55),lx=new N(-32,47,-18).normalize(),cx=new on({vertexColors:!0}),zl=new Dt(new an,cx);function ux(n){const e=[],t=[],i=[],r=new N,s=new N,o=new $e,a=new lt,c=new Mn;function l(u,f,p,g,_,m,d,x=0,M=ox){const v=e.length/3;a.makeRotationFromEuler(c.set(x,0,0)),o.setHex(d);const{position:T,normal:w}=M.attributes;for(let A=0;A<T.count;A++){r.fromBufferAttribute(T,A),r.set(r.x*g,r.y*_,r.z*m).applyMatrix4(a),e.push(r.x+u,r.y+f,r.z+p),s.fromBufferAttribute(w,A).applyMatrix4(a);const D=.64+.65*Math.max(0,s.dot(lx));t.push(o.r*D,o.g*D,o.b*D)}for(let A=0;A<(M.index?.count??T.count);A++)i.push(v+(M.index?.getX(A)??A))}for(const{x:u,z:f,w:p,d:g,kind:_,hp:m}of n){const d=Le(u,f);if(m<=0){_!=="tree"&&l(u,d+.12,f,p,.36,g,7365201);continue}if(_==="house"){l(u,d+1.74,f,p,4.6,g,12298634);const x=(17123+(u+60)*541+(f+60)*173)*16807%2147483647/2147483647>.45?8669491:5001296;for(const M of[-1,1]){m>130&&l(u,d+4.96,f+M*1.57,p+.65,.22,4.05,x,M*.53);for(let v=-1;v<=1;v++)l(u+v*p*.32,d+2,f+M*g/2,1,2.7,.13,4801593)}}else if(_==="tree")l(u,d+2.6,f,.45,5.4,.45,5718832),l(u,d+6,f,5,7,5,5660724,0,ax);else if(_==="wall"){const x=m>60?.94:.4;l(u,d+x/2-.12,f,p,x,g,9865843)}else l(u,d+.62,f,p,.64,.14,8941132)}l(0,.035,0,6.9,.13,7,7953732);for(const u of[-1,1])l(u*3.46,.78,0,.14,.16,7,5326136);const h=new an;h.setAttribute("position",new St(e,3)),h.setAttribute("color",new St(t,3)),h.setIndex(i),zl.geometry.dispose(),zl.geometry=h}function hx(){let n=document.createElement("canvas");n.width=n.height=256;let e=n.getContext("2d"),t=431;const i=()=>(t=t*16807%2147483647)/2147483647;for(let s=0;s<100;s++){let o=i()*6.28,a=Math.sqrt(i())*102,c=128+a*Math.sin(o),l=128+a*Math.cos(o),h=110+85*i()+.38*(128-l);for(let u=0;u<65;u++){let f=i()*6.28,p=i()*23,g=Math.floor(h+i()*64-32);e.fillStyle="rgb("+g+","+g+","+g+")",e.beginPath(),e.ellipse(c+Math.cos(f)*p,l+Math.sin(f)*p,2+i()*4,1+i()*2,f,0,7),e.fill()}}const r=new dc(n);return r.colorSpace=tn,new _c({map:r,alphaTest:.43,side:zn})}let Po=23;const it=()=>(Po=Po*16807%2147483647)/2147483647,Io=new Sn,fx=hx(),Sr=new Gn,mo=new pc(.55),vr=new Ps(.38,.55,1,7),pf=new Yh({roughness:.94,flatShading:!0});function Yo(){return{parts:new Map,groups:new Map([Sr,vr,Io,mo].map(n=>[n,[]]))}}let ii=Yo();const ns=new Rt,dx=sx(n=>(ii=Yo(),px(n),ii)),Ua=new Map,Bl=new gc(.55);function Jn(n,e,t,i,r,s,o,a,c=0,l=0,h=0){ns.position.set(t,i,r),ns.rotation.set(c,l,h),ns.scale.set(s,o,a),ns.updateMatrix(),ii.parts.has(n)||ii.parts.set(n,[]),ii.parts.get(n).push({matrix:ns.matrix.clone(),color:new $e(e)})}const nt=Jn.bind(null,Sr),Do=new as;Ln.add(Do);function px({x:n,z:e,w:t,d:i,kind:r,hp:s}){const o=ii.parts,a=ii.groups,c=a.get(Sr);Po=17123+(n+60)*541+(e+60)*173;let l=Le(n,e);if(s<=0){if(r==="tree"&&Jn(vr,4863266,n,l+.27,e,.55,.85,.54),r==="house")for(let h=0;h<16;h++)nt(7759443,n+(it()-.5)*t,l+.15,e+(it()-.5)*i,1.4,.58,.42,it(),it()*3);for(let h=0;h<(r==="house"?85:16);h++)Jn(mo,7497814,n+(it()-.5)*t,l+.15,e+(it()-.5)*i,.7,.65*it(),.65,it(),it());return}if(r==="fence"){for(let h=0;h<=t;h+=1.5)nt(6377532,n-t/2+h,Le(n-t/2+h,e)+.58,e,.13,1.25,.14);for(let h of[.36,.91])nt(8941132,n,l+h,e,t,.15,.08)}else if(r=="house"){l=lh({x:n,z:e,w:t,d:i})-.115,nt(6116679,n,l-.49,e,t,1.17,i);for(let f=0;f<12;f++)nt(f%3===0?8678736:9533785,n,l+.108,e-i/2+(f+.5)*i/12,t,.014,i/12-.025);for(const f of[-1,1]){for(const p of[-.32,0,.32])nt(12101513,n+p*t,l+.4,e+f*i/2,1.08,.13,.33);nt(5588021,n+f*(t/2-.2),l+.135,e,.47,.04,1.18)}for(const f of[-1,1])nt(9733224,n+f*t/2,l+.17,e,.18,.38,i),nt(9733224,n,l+.17,e+f*i/2,t,.38,.18);const h={start:o.get(Sr).length,end:0,cut:!1,bounds:new oi(new N(n-t/2-1.6,l-.5,e-i/2-1.6),new N(n+t/2+1.6,l+(s<=130?4.1:6),e+i/2+1.6))};c.push(h);const u=it()>.45?8669491:5001296;nt(it()>.4?12891285:10061938,n,l+1.74,e,t,4.6,i);for(let f of[-1,1]){if(s>130){nt(u,n,l+4.96,e+f*1.57,t+.65,.22,4.05,f*.53);for(let g=0;g<10;g++)nt(3747113,n,l+5.99-g*.203,e+f*(.07+g*.345),t+.72,.042,.065)}for(let g=-1;g<=1;g++)for(let _=0;_<2;_++){const m=n+g*t*.32,d=l+1.03+1.93*_,x=e+f*(i/2+.05);nt(2631977,m,d,x,.88,1.28,.12),nt(11708043,m,d-.67,x,1.19,.11,.36),nt(8550241,m,d,x,.07,1.32,.17);for(let M of[-1,1])nt(4543046,m+M*.68,d,x,.35,1.31,.1)}let p=n+f*(t/2+.035);nt(5060652,p,l+1.01,e,.12,2.19,1.22),nt(7561806,p+f*.23,l+.04,e,.64,.3,1.69),nt(6178102,p+f*.16,l+2.22,e,.49,.14,1.65);for(let g of[-1,1])nt(3223335,p,l+2.98,e+g*1.5,.11,1.15,.87),nt(12297866,p+f*.04,l+2.98,e+g*1.5,.13,1.15,.07),nt(12297866,p+f*.04,l+2.98,e+g*1.5,.13,.07,.87),nt(9668471,p+f*.04,l+2.37,e+g*1.5,.27,.1,1.1);if(s>130)for(let g=0;g<7;g++)nt(11903876,n+f*(t/2-.1),l+4+g*.29,e,.2,.32,6-g*.86)}if(s<=130){nt(4142123,n,l+4.06,e,t,.1,i),h.end=o.get(Sr).length;return}nt(8611410,n+1.9,l+5.8,e-.55,.74,2,.78),nt(4799281,n+1.9,l+6.82,e-.55,.88,.21,.88),h.end=o.get(Sr).length}else if(r=="wall"){let h=Math.ceil(Math.max(t,i));for(let u=0;u<h;u++)for(let f=0;f<(s<=60?2:4);f++){let p=u+.5-h/2+f%2*.18,g=n+(t>i?p:0),_=e+(i>t?p:0);nt([9865843,7958369,10853255][Math.floor(it()*3)],g,Le(g,_)+f*.28-.025,_,t>i?.99:.64,.29,i>t?.99:.64,0,it()*.08)}}else{let h=5+it()*3;const u=[Io,mo,vr].map(f=>{const p={start:o.get(f)?.length??0,end:0,cut:!1,bounds:new oi(new N(n-4.1,l+.4,e-4.1),new N(n+4.1,l+h+3.5,e+4.1))};return a.get(f).push(p),()=>{p.end=o.get(f).length}});Jn(vr,5718832,n,l+h*.4,e,.56,h*.95,.56,.08);for(let f=0;f<42;f++){let p=f*2.4,g=Math.sqrt(it())*2.35,_=it()*2.6-g*.76,m=n+g*Math.sin(p),d=e+g*Math.cos(p);f<12&&Jn(mo,3620900,m,l+h+_,d,1.8,1.7,1.8,p,_),f<8&&Jn(vr,5522482,n+g*.4*Math.sin(p),l+h-1.9,e+g*.4*Math.cos(p),.18,2.7,.18,.65,p),Jn(Io,[8622913,7701564,9738322,7702321,8753475][f%5],m,l+h+_,d,3.2+it(),3.7+it(),1,-.6+it()*.9,p)}for(const f of u)f();Jn(vr,5718832,n,l+.2,e,.55,.6,.55)}}function mx(){for(let n=-7;n<=7;n++)nt(7953732,0,.035,n*.48,6.9,.13,.465);for(let n of[-1,1]){nt(5326136,3.46*n,.78,0,.14,.16,7);for(let e=-3;e<=3;e+=2)nt(6639932,n*3.46,.1,e,.24,1.85,.24)}Po=714;for(let n=0;n<2400;n++){let e=it()*86-43,t=it()*80-40;if(Math.abs(e)<3||Math.abs(t)<3)continue;let i=it()*.32;Jn(Bl,n%2?8551485:6645550,e,Le(e,t),t,.12+it()*.33,i,.24)}}function Lo(n){ux(n);const{parts:e,groups:t}=Yo();function i(s){for(const[o,a]of s.parts){e.has(o)||e.set(o,[]);const c=e.get(o);for(const l of s.groups.get(o))t.get(o).push({...l,start:l.start+c.length,end:l.end+c.length});c.push(...a)}}for(const s of n)i(dx(s));for(const[s,o]of Ua)o.visible=e.has(s);const r=[];Ln.userData.cutaway=()=>{let s=!1;for(const o of r)o()&&(s=!0);return s};for(let[s,o]of e){const a=Ua.get(s),c=a&&a.instanceMatrix.count>=o.length?a:new li(s,s===Io?fx:pf,Math.ceil(o.length*1.2));c!==a&&(a&&(Do.remove(a),a.dispose()),c.castShadow=!0,c.receiveShadow=!0,Ua.set(s,c),Do.add(c)),c.count=o.length,o.forEach((h,u)=>{c.setMatrixAt(u,h.matrix),c.setColorAt(u,h.color)}),c.instanceMatrix.needsUpdate=!0,c.instanceColor.needsUpdate=!0,c.boundingSphere??=new Qi(new N,90);const l=t.get(s);if(l?.length){const h=new cc,u=new N,f=new lt().makeTranslation(0,-100,0);r.push(()=>{h.origin.copy(Ct),h.origin.y=Le(Ct.x,Ct.z)+.9,h.direction.subVectors(Ot.position,h.origin).normalize();let p=!1;for(const g of l){const _=Xt<26&&(g.bounds.containsPoint(h.origin)||!!h.intersectBox(g.bounds,u)&&h.origin.distanceTo(u)<Xt);if(_!==g.cut){g.cut=_,p=!0;for(let m=g.start;m<g.end;m++)c.setMatrixAt(m,_?f:o[m].matrix)}}return p&&(c.instanceMatrix.needsUpdate=!0),p})}}}function gx(n){let e=document.createElement("canvas");e.width=e.height=2048;let t=e.getContext("2d");t.fillStyle="#86834b",t.fillRect(0,0,2048,2048),t.translate(1024,1024),t.scale(16,16);for(let u=0;u<7e3;u++)t.fillStyle=u%2?"#32371512":"#c0ac6319",t.beginPath(),t.arc(it()*128-64,it()*128-64,it()*2.3,0,7),t.fill();for(let u of[-1,1]){t.fillStyle="#ae884e",t.fillRect(12*u,20*u,30*u,19*u);for(let f=0;f<52;f++)t.fillStyle="#71583066",t.fillRect(u*(12+f*.57),20*u,.18,19*u)}for(let u=-10;u<=10;u++){t.lineWidth=u==0?4.9:.22,t.strokeStyle=u==0?"#bc9f72":Math.abs(u)==5?"#77543799":"#b09770aa",t.beginPath();for(let f=-65;f<=65;f++)t.lineTo(u*.24+1.32*Math.sin(f*.18)+it()*.19,f);t.stroke();for(let f of[-1,1]){t.beginPath();for(let p=-50;p<50;p++)t.lineTo(p,f*(4.6+Math.sin(p*.21))+u*.168+it()*.2);t.stroke()}}for(let u of n){let f=t.createRadialGradient(u.x,u.z,0,u.x,u.z,Math.max(u.w,u.d)*.6+1.8);f.addColorStop(0,"#1f2317bb"),f.addColorStop(1,"#34362200"),t.fillStyle=f,t.fillRect(u.x-8,u.z-8,16,16)}for(let u=0;u<95;u++)t.fillStyle=u%2?"#d3dec414":"#39565e25",t.fillRect(-64,it()*5.7-2.85,128,.14);let i=t.getImageData(0,0,2048,2048),r=i.data;for(let u=0;u<r.length;u+=4){let f=Math.abs(Math.floor(u/8192)/16-64),p=Math.abs(u%8192/64-64),g=(it()-.5)*42;if(f<2.72+it()*.27&&Math.abs(p-23)>3)r[u]=68+g*.36,r[u+1]=97+g*.36,r[u+2]=95+g*.36;else for(let _=0;_<3;_++)r[u+_]+=g}t.putImageData(i,0,0);const s=new dc(e);s.colorSpace=tn,s.anisotropy=4;const o=new Sn(128,128,160,160);o.rotateX(-Math.PI/2);let a=o.attributes.position;for(let u=0;u<a.count;u++)a.setY(u,Le(a.getX(u),a.getZ(u)));o.computeVertexNormals();let c=new Dt(o,new _c({map:s}));const l=new Sn(128,128,48,48);l.rotateX(-Math.PI/2);const h=l.attributes.position;for(let u=0;u<h.count;u++)h.setY(u,Le(h.getX(u),h.getZ(u)));Xo.add(zl,new Dt(l,new on({map:s,color:15392713}))),c.receiveShadow=!0,Ln.add(c),ii=Yo(),mx();for(const[u,f]of ii.parts){const p=new li(u,pf,f.length);p.name=u===Bl?"grass":"bridge",p.castShadow=u!==Bl,p.receiveShadow=!0,f.forEach((g,_)=>{p.setMatrixAt(_,g.matrix),p.setColorAt(_,g.color)}),Do.add(p)}Lo(n)}const ro=n=>{const e=Math.max(0,Math.min(1,n));return e*e*(3-2*e)};function _x(n,e,t,i){const r=Math.min(1,n.walk/2.6),s=n.port?0:(1-ro(e/(yi*.38)))*(1-ro(n.pose-1)),o=s*r*Math.sin(n.phase),a=s*.265+o*.045,c=t-.148*s+.014*o,l=i-.055*s-.027*n.kick,h=Math.sin(a),u=Math.cos(a),f=Math.sin(Math.PI*Math.min(1,Math.max(0,n.reload/2.6)))*(1-s);function p(_,m=0){return{y:c-_*h+m*u,z:l+_*u+m*h}}function g(_){const m=_>0,d=p(m?.26:.575-.135*f,m?-.105:-.063-.095*f),x={x:m?.11:.04-.135*f,...d},M=x.x-_*.2,v=x.y-t,T=x.z-i,w=Math.hypot(M,v,T),A=M/w,D=v/w,b=T/w,y=_*(.55+.5*ro(n.pose-1)),C=-1+.55*ro(n.pose-1),U=A*y+D*C,H=y-U*A,q=C-U*D,Y=-U*b,j=Math.sqrt(Math.max(0,.343**2-w**2/4))/Math.hypot(H,q,Y),Q={x:_*.2+M/2+H*j,y:t+v/2+q*j,z:i+T/2+Y*j};return{hand:x,elbow:Q}}return{y:c,z:l,lower:a,point:p,arm:g}}function vx(n,e,t,i,r,s=0){const o=Math.min(1,Math.max(0,(t/yi-.38)/.62)),a=o*o*(3-2*o),c=i+.32*Math.sin(s)-.055*Math.cos(s),l=.083+e*(.045+.155*a),h=r-(.32*Math.cos(s)+.055*Math.sin(s))*(1-a)+.055*a,u=Math.sin(n.angle),f=Math.cos(n.angle),p=Le(n.x+l*f+h*u,n.z-l*u+h*f)-Le(n.x,n.z)-.05,g=c+a*(p+.02-c);return{x:l,y:g,z:h,opened:a}}const Ec=[new Gn,new Vo(.5,9,7),new Ps(.46,.52,1,9),new Go(.54,.023,5,26)],xx=[Ec[0],new Vo(.5,6,4),new Ps(.46,.52,1,5),new Go(.54,.023,3,16)],mf=new ko,Na=new Qi,Mx=new _c,gf=new Yh;let Tn=!1;function rh(n,e,t){return Na.center.set(n,Le(n,e)+1,e),Na.radius=t,mf.intersectsSphere(Na)}const kl=Ec.map((n,e)=>{let t=new li(n,e===3?new on:gf,2048);return t.castShadow=!1,t.frustumCulled=!1,Yt.add(t),t}),At=new Rt,is=new Rt,_f=new lt,Sx=new $e;function k(n,e,t,i,r,s,o,a,c=0,l=0){is.position.set(t,i,r),is.scale.set(s,o,a),is.rotation.set(c,0,l),is.updateMatrix();const h=kl[n];h.setMatrixAt(h.count,_f.multiplyMatrices(At.matrix,is.matrix)),h.setColorAt(h.count++,Sx.setHex(e))}function rs(n,e,t,i,r,s,o,a){const c=s-t,l=o-i,h=a-r;k(2,n,(t+s)/2,(i+o)/2,(r+a)/2,e,Math.hypot(c,l,h)+.05,e,Math.atan2(h,l),-Math.atan2(c,Math.hypot(l,h)))}function yx(n,e){mf.setFromProjectionMatrix(_f.multiplyMatrices(Ot.projectionMatrix,Ot.matrixWorldInverse)),Tn=Xt>54||Lv()||Xt>30&&xc<=1;const t=Tn&&pt.domElement.height/(Xt*.748)<16;kl.forEach((i,r)=>{i.count=0,i.geometry=(Tn?xx:Ec)[r],r!==3&&(i.material=Tn?Mx:gf)});for(const i of n)i.vehicle&&rh(i.men[0].x,i.men[0].z,5)&&Ex(i,e.includes(i.id));for(let i of n)for(let r of ne(i)){if(i.vehicle||!rh(r.x,r.z,1.65))continue;At.rotation.set(0,0,0,"XYZ"),At.position.set(r.x,(r.port?.floor??Le(r.x,r.z))+.05,r.z),At.rotation.x=r.hit>0?-.13:0,At.rotation.y=r.angle,At.updateMatrix();let s=i.team?5527894:8418375,o=i.team?3949380:4868657,a=3024159;const c=Math.min(1,r.pose),l=Math.max(0,r.pose-1),h=Math.sin(r.phase)*Math.min(1,r.walk/2.6),u=i.mg&&i.strength>=2&&r===i.men[i.gunner],f=u&&!r.port&&l>.85&&i.setup>0,p=Math.sin(Math.PI*r.reload/2.6),g=.91-.37*c-.34*l+.045*Math.abs(h),_=-.14*c-.08*l,m=.14+l*1.14+.17*Math.abs(h),d=g+.5*Math.cos(m),x=_+.5*Math.sin(m),M=u?_x(r,i.setup,d,x):void 0,v=M?.lower??(.5-.29*l)*p,T=M?0:.092*r.kick,w=M?.y??d,A=M?.z??x-T;e.includes(i.id)&&k(3,7988470,0,.035,0,1,1,1,Math.PI/2);for(const y of[-1,1]){const C=y*h,U=y===1,H=(.485-(U?.035:.36)*c)*(1-l)+.124*l,q=(.065+.19*C+(U?.24:-.08)*c)*(1-l)-.62*l,Y=(.28*C+(U?.29:-.47)*c)*(1-l)-1.04*l,j=.095+.12*Math.max(0,Math.cos(r.phase)*y)*Math.min(1,r.walk/2.6),Q=y*(.115+.09*l);rs(o,.2,y*.1,g,_,Q,H,q),rs(o,.166,Q,H,q,Q,j,Y),k(0,a,Q,j,Y+.04,.17,.165,.3,l*.38);const X=M?.arm(y),ue=U?.28:.61,me=X?.hand.x??.077,Te=X?.hand.z??x+ue*Math.cos(v)-T,Xe=X?.hand.y??d-ue*Math.sin(v)-.055,ot=X?.elbow.x??y*.3,ft=X?.elbow.y??d-.245-v*.16+.065*l,Qe=X?.elbow.z??x+(U?.04:.31);rs(s,.174,y*.2,d,x,ot,ft,Qe),rs(s,.142,ot,ft,Qe,me,Xe,Te),!t&&(k(1,11765347,me,Xe,Te,.13,.14,.15),k(0,5919029,.17*y,g+.105,_+.165,.146,.18,.09,m))}k(2,s,0,(g+d)/2,(_+x)/2,.505,.62,.37,m),t||k(2,a,0,g+.058,_,.51,.09,.39,m),k(0,o,0,d-.15*Math.cos(m)+.214*Math.sin(m),x-.15*Math.sin(m)-.214*Math.cos(m),.385,.41,.225,m);const D=d+.197-.068*l,b=x+.062+.139*l;if(k(1,11897960,-.025,D,b,.275,.37,.29),k(1,o,-.025,D+.13,b-.025,.406,.279,.413),t||k(2,o,-.025,D+.083,b,.42,.05,.445),k(0,u?3684658:5256479,.083,w-.43*Math.sin(v),A+.43*Math.cos(v),.081,.104,.87,v),M){if(!t){const y=M.point(.26,-.09);k(0,3156e3,.083,y.y,y.z,.072,.16,.065,v-.16);const{y:C,z:U}=M.point(.8,-.025);k(0,2435362,.083,C,U,.128,.095,.087,v);for(const H of[-1,1]){const q=vx(r,H,f?i.setup:0,C,U,v);rs(2501414,.035,.083+H*.032,C,U,q.x,q.y,q.z),q.opened>.5&&k(0,1514777,q.x,q.y,q.z,.076,.034,.1)}k(0,1777180,.083,M.point(.99,.09).y,M.point(.99,.09).z,.034,.097,.041,v)}k(0,2698797,.083,M.point(.45).y,M.point(.45).z,.15,.17,.48,v),k(0,6579007,-.05,M.point(.54,-.09).y,M.point(.54,-.09).z,.18,.21,.26,v),k(2,3684918,.083,M.point(.87,.022).y,M.point(.87,.022).z,.09,.54,.09,Math.PI/2+v)}k(2,2631202,.083,w+.022-.94*Math.sin(v),A+.94*Math.cos(v),.047,.48,.047,Math.PI/2+v)}for(let i of kl)if(i.count)for(const r of[i.instanceMatrix,i.instanceColor])r&&(r.clearUpdateRanges(),r.addUpdateRange(0,i.count*r.itemSize),r.needsUpdate=!0)}function Ex(n,e){const t=n.men[0],i=n.vehicle,r=t.hp<=0,s=r?3156258:n.team?10061669:5594424,o=r?2235931:3422001,a=2105117,c=t.x,l=t.z,h=Math.sin(t.angle),u=Math.cos(t.angle),f=(m,d)=>Math.atan((Le(c+m,l+d)-Le(c-m,l-d))*.5);if(At.scale.setScalar(1),At.position.set(c,Le(c,l)+.08,l),At.rotation.set(-f(h,u),t.angle,f(u,-h),"YXZ"),At.updateMatrix(),e&&!r&&k(3,9100534,0,.09,0,5.7,5.7,1,Math.PI/2),i.kind==="carrier"){const m=n.team?.33:0;k(0,o,0,.62,0,1.73,.54,4.76),k(0,s,0,.92,-.6,2.1,.38,3.8),k(0,s,0,1.03,1.78,1.73,.64,1.48,-.1),k(0,o,0,1.02,2.53,1.55,.61,.09);for(let d=-4;d<=4;d++)k(0,s,d*.16,1.04,2.59,.07,.53,.06);k(0,s,0,1.51,.94,2,.75,.19,-.36),k(0,s,0,1.39,-2.46,2.02,.92,.16,.12),k(0,o,0,1.13,-.98,1.89,.1,2.75);for(const d of[-1,1]){const x=d*1.04;k(0,s,x,1.42,-.75,.14,.95,3.55,0,d*m),k(0,o,d*.47,1.65,.99,.59,.13,.09,-.36),k(0,s,x,1.04,1.68,.56,.11,1.32),k(1,13547653,d*.79,1.31,2.31,.24,.21,.23),k(0,5654328,d*.68,1.24,-1.07,.42,.18,2.48),k(0,s,x*1.08,.96,-.84,.5,.1,3.07);for(const M of[.075,.78])k(0,a,x,M,-.85,.44,.14,2.78);if(!Tn)for(let M=0;M<13;M++)k(0,o,x,.11,-2.18+M*.22+t.phase%.22,.48,.16,.13);for(const M of[-2,-1.41,-.82,-.23,.36,1.76]){const v=M>1?.97:.66,T=M>1?.46:.39;k(2,a,x,T,M,v,.41,v,0,Math.PI/2),k(2,s,x+d*.22,T,M,v*.71,.05,v*.71,0,Math.PI/2),k(2,o,x+d*.26,T,M,.19,.07,.19,0,Math.PI/2),Tn||k(0,o,x+d*.25,T+.16*Math.cos(t.phase*2/v),M+.16*Math.sin(t.phase*2/v),.04,.07,.07)}}if(!Tn){for(const d of[-1,1]){k(0,o,1.14*d,1.55,.65,.045,.36,.15),k(0,s,1.06*d,1.89,-.75,.11,.08,3.55),k(0,o,d*.93,.93,-2.47,.15,.22,.12),k(0,8535085,d*.93,.99,-2.54,.12,.08,.05);for(let x=0;x<3;x++){const M=-1.98+x*.47;k(0,6709833,d*1.14,1.34,M,.21,.53,.42),k(0,o,d*1.26,1.33,M,.025,.54,.055),k(0,o,d*1.26,1.33,M,.025,.048,.42)}for(let x=0;x<8;x++)k(1,9932145,1.14*d,1.73,.79-x*.42,.044,.044,.044);k(0,o,d*.86,1.04,2.52,.11,.07,.29),k(2,o,d*.55,1.43,1.81,.06,1.31,.06,Math.PI/2)}k(2,o,-.94,2.69,-2.01,.028,1.93,.028),k(0,5983287,0,1.44,-2.61,1.55,.37,.31);for(const d of[-1,1])k(0,o,d*.51,1.44,-2.62,.08,.4,.34)}if(i.passenger!=null&&!r)for(let d=0;d<(i.riders??0);d++){const x=d%2?.63:-.63,M=-.31-.7*Math.floor(d/2);if(k(0,n.team?5527894:8418375,x,1.59,M,.43,.57,.45),k(1,11766377,x,1.9,M,.28,.31,.28),!Tn){const v=Math.sign(x),T=n.team?5527894:8418375;for(const w of[-1,1])k(2,T,x-v*.14,1.61,M+w*.22,.15,.43,.15,0,-v*.49),k(2,4537904,x-v*.28,1.46,M+w*.11,.17,.42,.17,0,Math.PI/2);k(0,5849902,x-v*.22,1.82,M+.16,.065,.83,.09,-.22),k(2,o,x-v*.22,2.31,M+.05,.041,.32,.041,-.22),k(2,n.team?4014654:5461559,x,1.96,M,.43,.04,.43)}k(1,n.team?4014654:5461559,x,2.01,M,.42,.27,.42)}k(0,o,0,1.92,0,.09,.83,.09),At.rotation.y=i.turret,At.updateMatrix(),k(0,o,0,2.28,.08,.21,.19,.68),k(2,o,0,2.28,.93,.075,1.06,.075,Math.PI/2),n.team&&k(0,s,0,2.18,.35,.87,.49,.08,-.24);return}if(i.kind==="scout"||i.kind==="light"){const m=i.kind==="scout",d=m?1.39:1.55,x=Math.sin(t.phase*3)*Math.min(.036,t.walk*.006);k(0,o,0,.68,0,1.52,.62,3.8),k(0,s,0,d-.34,-.16,m?1.88:2.08,.67,3.58),k(0,s,0,d-.5,1.78,m?1.88:2.08,.86,.27,-.7),k(0,s,0,d-.37,-1.92,1.77,.62,.22,.38);for(const v of[-1,1]){const T=v*(m?1:1.06);if(k(0,s,T,1.01,0,.49,.11,4.14),!m){for(const A of[.04,.87])k(0,a,T,A,0,.46,.14,3.73);if(!Tn)for(let A=0;A<17;A++)k(0,o,T,.1,-1.85+A*.22+t.phase%.22,.48,.15,.13)}const w=m?n.team?[-1.28,1.28]:[-1.51,-.47,1.38]:n.team?[-1.59,-.76,0,.76,1.59]:[-1.6,-.94,-.32,.32,.94,1.6];for(const A of w){const D=m?.94:n.team?.82:.68,b=(m?.45:.41)+x*Math.sin(A*4);if(k(2,a,T,b,A,D,.41,D,0,Math.PI/2),k(2,s,T+v*.217,b,A,D*.68,.055,D*.68,0,Math.PI/2),k(2,o,T+v*.257,b,A,.22,.08,.22,0,Math.PI/2),!Tn)for(let y=0;y<4;y++){const C=2*t.phase/D+y*Math.PI/2;k(0,o,T+v*.25,b+.21*Math.cos(C),A+.21*Math.sin(C),.04,.054,.054)}}k(1,14863509,v*.74,d-.14,1.64,.18,.18,.15),k(0,o,v*.47,d+.02,1.11,.44,.07,.29),k(0,s,v*.93,d-.16,-.74,.23,.47,.86)}for(let v=0;v<6;v++)k(0,o,0,d+.015,-1.05-v*.13,1.15,.048,.077);At.rotation.set(-f(Math.sin(i.turret),Math.cos(i.turret))+(r?.2:0),i.turret,r?.15:0,"YXZ"),At.updateMatrix(),k(2,o,0,d+.06,0,1.58,.14,1.58),k(m||!n.team?2:0,s,0,d+.43,0,1.47,.66,1.53),m?(k(2,a,0,d+.77,0,1.15,.045,1.18),k(1,s,.29,d+.84,-.15,.38,.32,.38),k(0,o,0,d+.94,.37,.11,.14,.95)):(k(2,o,.26,d+.79,-.26,.62,.11,.62),k(2,s,.26,d+.89,-.26,.58,.11,.58),k(0,s,0,d+.43,-.69,1.18,.54,.42)),k(2,o,-.56,d+1.24,-.39,.027,1.65,.027),k(0,o,0,d+.43,.75,.66,.42,.26);const M=n.team?1.29:1.67;k(2,s,0,d+.43,.78+M/2-i.recoil,.13,M,.13,Math.PI/2),k(2,o,0,d+.43,.78+M-i.recoil,.15,.22,.15,Math.PI/2);return}const p=i.kind==="heavy",g=i.kind==="destroyer";p&&(At.scale.set(1.16,1.08,1.14),At.updateMatrix()),k(0,o,0,.78,0,2,.85,4.8),k(0,s,0,1.23,-.12,2.56,.68,4.47),k(0,s,0,1.13,2.14,2.48,.94,.35,-.62);for(let m of[-1,1]){let d=m*1.19;for(let M of[.08,.94])k(0,a,d,M,0,.54,.15,4.5);let x=n.team?8:6;for(let M=0;M<x;M++){const v=-1.69+3.38*M/(x-1),T=p?.79:n.team?.48:.64;p&&(d=m*(M%2?1.25:1.13)),k(2,a,d,.43,v,T,.5,T,0,Math.PI/2),k(2,s,d+m*.26,.43,v,T*.76,.05,T*.76,0,Math.PI/2),k(2,o,d+m*.29,.43,v,.19,.06,.19,0,Math.PI/2)}for(let M of[-1,1])k(2,a,d,.54,2.16*M,.97,.53,.97,0,Math.PI/2),k(2,s,d+.26*m,.54,2.16*M,.74,.07,.74,0,Math.PI/2);if(!Tn)for(let M=0;M<20;M++){let v=M*.22+(t.phase%.22+.22)%.22-2.2;k(0,o,d,.16,v,.59,.18,.132)}if(k(0,s,d,1.08,0,.66,.12,5.04),k(1,13942937,m*.93,1.43,2.18,.21,.21,.16),k(0,o,m*.97,1.64,-1.85,.42,.3,.59),p){k(2,o,.64*m,1.26,-2.46,.36,.95,.36),k(2,s,.64*m,1.76,-2.46,.41,.07,.41),k(0,s,m*1.49,1.06,0,.18,.32,4.52);for(let M=0;M<6;M++)k(0,o,m*1.59,1.06,-1.86+.74*M,.04,.25,.042)}else if(n.team)for(let M=0;M<4;M++)k(0,s,m*1.54,1,-1.58+M*1.03,.08,.95,1)}for(let m=0;m<8;m++)k(0,o,0,1.58,-1.19-m*.14,1.44,.045,.076);if(t.hp<70&&k(1,1644826,-.62,1.63,-1.52,.84,.15,.8),At.rotation.y=i.turret,At.rotation.x=-f(Math.sin(i.turret),Math.cos(i.turret))+(r?.18:0),At.rotation.z=r?.16:0,At.updateMatrix(),k(2,o,0,1.66,0,1.92,.23,1.92),g){k(2,a,0,1.79,0,1.84,.08,1.88),k(0,s,0,2.1,.88,1.9,.84,.22,-.26),k(0,o,0,2,1.08,.88,.71,.45,-.14);for(const m of[-1,1])k(0,s,m*.94,2.08,-.07,.16,.83,1.93,0,m*.27),k(0,s,m*.54,2.15,-1.08,.92,.69,.48),k(0,o,m*.55,2.5,-1.09,.8,.05,.39),r||(k(1,4474930,m*.48,2.11,-.18,.53,.6,.45),k(1,11305823,m*.48,2.43,-.15,.29,.33,.3),k(1,4343857,m*.48,2.57,-.15,.41,.28,.43));k(0,o,0,2.16,.35-i.recoil,.38,.41,1.26),k(2,o,-.65,2.77,-1,.06,.61,.06),k(0,o,-.65,3.05,-.7,.12,.14,1.28),k(0,s,-.78,3.04,-.99,.24,.23,.32)}else if(p){k(2,s,0,2.07,0,2.12,.95,2.19),k(0,s,0,2.05,-1.1,1.88,.72,.57),k(0,o,0,2.44,-1.1,1.9,.045,.55),k(2,o,.48,2.6,-.42,.77,.24,.77),k(2,s,.48,2.76,-.42,.81,.11,.81),k(2,s,-.42,2.58,.04,.59,.08,.59),k(0,s,0,2.04,.93,1.66,.81,.45);for(let m of[-1,1])for(let d=-1;d<=1;d++)k(0,o,m*1.04,2.13,d*.24,.14,.55,.18);k(2,o,0,2,1.21,.49,.45,.49,Math.PI/2),k(2,o,0,2,4.5-i.recoil,.31,.43,.31,Math.PI/2)}else k(n.team?0:2,s,0,2,-.02,1.92,.85,2.19),k(0,s,0,2.02,-1.04,1.5,.69,.55),k(2,o,.48,2.44,-.31,.76,.2,.76),k(2,s,.48,2.58,-.31,.8,.12,.8),k(2,o,-.45,2.44,-.15,.57,.08,.57),k(2,o,-.79,3.01,-.73,.026,1.8,.026),k(0,o,0,2.01,1.02,.97,.6,.32);let _=p?3.72:g?3.68:n.team?3.24:2.76;k(2,s,0,2,1+_/2-i.recoil,.18,_,.18,Math.PI/2),k(2,o,0,2,1+_-i.recoil,.23,.24,.23,Math.PI/2),k(2,1447446,0,2,1.13+_-i.recoil,.14,.03,.14,Math.PI/2),At.scale.setScalar(1)}function bx(n){let e=new Map,t=!1;const i=pt.domElement;i.onpointerdown=r=>{i.setPointerCapture(r.pointerId),e.set(r.pointerId,r),t=e.size>1},i.onpointermove=r=>{let s=e.get(r.pointerId);if(!s)return;const o=[...e.values()].find(a=>a!==s);if(o){let a=o.clientX,c=o.clientY,l=u=>Math.atan2(u.clientY-c,u.clientX-a),h=u=>Math.max(10,Math.hypot(u.clientY-c,u.clientX-a));In(l(r)-l(s),h(s)/h(r))}else{if(!t&&Math.hypot(r.clientX-s.clientX,r.clientY-s.clientY)<7)return;t=!0,Ct.add($i(s.clientX,s.clientY).sub($i(r.clientX,r.clientY))),In()}e.set(r.pointerId,r)},i.onpointerup=r=>{!t&&e.has(r.pointerId)&&n(r.clientX,r.clientY),e.delete(r.pointerId)},i.onpointercancel=r=>{e.delete(r.pointerId),t=!0},i.onwheel=r=>In(0,Math.exp(r.deltaY*.001)),i.oncontextmenu=r=>r.preventDefault(),onresize=()=>rf(),onkeydown=r=>{(r.key=="q"||r.key=="e")&&In(r.key=="q"?-.15:.15)}}const ws=new nd;let vt=-1,qt=!1,Uo=!0,$o=!1,gt=ch(),No=0;gx(gt);let O=new jl(gt,0,1,Math.random,!0),ke=[0],at=!0,Ki=!1,yr=!1,zr=4,xr=!1;document.body.insertAdjacentHTML("beforeend",'<div id="hud"><div id="tags"></div><div id="score"></div><div id="fps"></div><button id="pause">II</button><div id="hint"></div><div id="cards"></div><button id="lessonTarget" hidden></button><div id="actions"><div id="maneuvers"><button id="turn" hidden></button><button id="bounds" hidden></button><button id="house" hidden></button><button id="stance" hidden></button><button id="bomb" hidden>По цели</button></div><button id="repair" hidden>Ремонт</button><button id="reverse" hidden>Назад</button><button id="group">Группа</button><button id="stop">Стоп</button><button id="back">Отход</button></div><section id="menu"></section></div>');const ge=n=>document.getElementById(n),Hl=ge("menu");ix();df(xf);const us=n=>n.vehicle?dn(n.team,n.vehicle.kind).name:n.mg?I("ПЛ","MG")+(n.id-4):n.id<4?[I("А","A"),I("Б","B")][n.id%2]:I("П","R")+(n.id-4);let Fo=15;function bc(){xr&&O.winner<0&&lf(O,ke,"auto").catch(()=>{nn=I("Автосохранение недоступно","Autosave unavailable"),Vt=O.time+3})}function Xr(){vt=-1,qt=!1,Uo=!0;for(const[i,r]of[["bomb",I("По цели","Fire here")],["repair",I("Ремонт","Repair")],["reverse",I("Назад","Reverse")],["group",I("Группа","Group")],["stop",I("Стоп","Stop")],["back",I("Отход","Retreat")]])ge(i).textContent=r;at=!0,Hl.hidden=!1,Hl.innerHTML=`<small>${I("РУБЕЖ 1944 · НОРМАНДИЯ","RUBEZH 1944 · NORMANDY")}</small><h1>${O.winner<0?I("Переправа","Crossing"):O.winner===2?I("Ничья","Draw"):O.winner==O.player?I("Победа","Victory"):I("Поражение","Defeat")}</h1><p id="brief">${O.winner<0?I("Займите круг у моста. Удерживайте его 90 секунд или уничтожьте врага. Нажмите на стену, чтобы укрыться.","Hold the bridge for 90 seconds or eliminate the enemy. Tap a wall to take cover."):Math.floor(O.time)+I(" с боя · Выжило "," s · Survivors ")+O.squads.filter(i=>i.team===O.player&&!i.vehicle).flatMap(i=>i.men).filter(i=>i.hp>0).length+(O.supply?I(" бойцов · Захватов "," · Captures ")+O.supply.teams[O.player].captured:I(" из 10"," of 10"))}</p>${wf(O)}
<div><select id="mode"><option>${I("Пехота и танки","Combined arms")}</option><option>${I("Только пехота","Infantry")}</option><option>${I("Снабжение","Supply lines")}</option><option>${I("Уничтожение","Annihilation")}</option><option>${I("Обучение","Training")}</option><option>${I("Прорыв","Breakthrough")}</option></select><select id="side"><option>${I("США","USA")}</option><option>${I("Германия","Germany")}</option></select><select id="level"><option>${I("Новичок","Rookie")}</option><option>${I("Тактик","Tactician")}</option><option>${I("Ветеран","Veteran")}</option></select></div>
<div><button id="language"></button><button id="mute">${yr?I("Без звука","Muted"):I("Звук вкл.","Sound on")}</button><select id="quality"><option>${I("Низкое","Low")}</option><option>${I("Среднее","Medium")}</option><option>${I("Высокое","High")}</option><option>${I("Ультра","Ultra")}</option><option>${I("Авто","Auto")}</option></select></div>
<div>${xr&&O.winner<0?'<button id="resume">'+I("Продолжить","Resume")+"</button>":""}<button class="gold" id="new">${xr?I("Новый бой","New match"):I("Начать бой","Start battle")}</button></div>
<div id="saves">${xr&&O.winner<0?'<button id="save">'+I("Сохранить","Save")+"</button>":""}<button hidden id="manual"></button><button hidden id="auto"></button></div>`,ge("language").textContent=Cr?"Русский":"English",ge("language").onclick=()=>{const i=["mode","side","level"],r=i.map(s=>ge(s).selectedIndex);oh(!Cr);for(const s of["openHQ","sites","hq"])ge(s).remove();df(xf),Xr(),i.forEach((s,o)=>ge(s).selectedIndex=r[o]),ge("mode").dispatchEvent(new Event("change"))},cf(O,ke,(i,r)=>{O=i,gt=O.blocks,No=O.revision,Lo(gt),Ts(),Fl(),ge("cards").replaceChildren(),rn=void 0,On.set(r.fog),Br=-1,ms=0,ke=r.selected,xr=!0,Ki=Jt=zt=!1,Vt=0,ge("group").className="",Ct.set(r.x,0,r.z),In(r.yaw-Hn,r.zoom/Xt),Fo=O.time+15,Fa()});for(let[i,r]of[["side",O.player],["mode",O.breakthrough?5:O.tutorial>=0?4:O.annihilation?3:O.supply?2:O.mechanized?0:1],["level",O.level],["quality",zr]])ge(i).selectedIndex=r;const n=ge("mode"),e=ge("brief").textContent;function t(){O.winner<0&&(ge("brief").textContent=n.selectedIndex===5?I("Снабжение с M10 против Tiger I. США — бейте в борт с дистанции. Германия — держите лоб к противнику. Удерживайте переправы и склад.","Supply lines with M10 vs Tiger I. USA — flank at range. Germany — face the enemy. Hold crossings and your depot."):n.selectedIndex===4?I("Освойте стрельбу с колена и перебежки к стене. Когда будете готовы, отправьте отряд к мосту.","Practice kneeling and bounding to cover. When ready, send your squad to the bridge."):n.selectedIndex===3?I("Уничтожьте все вражеские подразделения. Противник будет искать ваши войска у переправ и на обоих берегах.","Eliminate every enemy unit. Patrols will search both banks and the crossings."):n.selectedIndex===2?I("Захватите переправы и удерживайте свой склад. Перевес по связанным флагам снимает очки противника. Заказывайте войска в штабе.","Hold your depot and capture crossings. More connected flags drain enemy points. Order units at HQ."):e)}n.onchange=t,t(),ge("mute").onclick=()=>{yr=!yr,ge("mute").textContent=yr?I("Без звука","Muted"):I("Звук вкл.","Sound on")},ge("quality").onchange=()=>{zr=ge("quality").selectedIndex,Ls()},ge("new").onclick=()=>{Fl(),gt=ch(),Vt=0,Lo(gt),Ts(),No=0,O=new jl(gt,ge("side").selectedIndex,ge("level").selectedIndex,Math.random,![1,4].includes(n.selectedIndex),n.selectedIndex===2,n.selectedIndex===5),O.annihilation=n.selectedIndex===3,O.tutorial=n.selectedIndex===4?0:-1,O.tutorial>=0&&(O.level=0),Fo=15,ge("cards").replaceChildren(),rn=void 0,On.fill(0),Br=-1,ms=0,ke=[O.player*2],xr=!0,Ki=!1,Vt=0,Jt=zt=!1,ge("group").className="",Ct.set(0,0,O.player?-11:11),In(.27+Math.PI*O.player-Hn,46/Xt),Fa()},ge("resume")&&(ge("resume").onclick=Fa)}let As=innerWidth,ji=innerHeight;function Ls(){As=innerWidth,ji=innerHeight;const n=zr===4?ws.level:zr;rf(td(n,innerWidth,innerHeight,devicePixelRatio),n),Uo=!0,ws.reset()}function Fa(){$o||(ws.reset(),go=0,_o=performance.now(),ps=performance.now(),yr||qv(),Hl.hidden=!0,at=!1)}function vf(n){vt=-1,qt=!1,O.tutorial===0&&(O.tutorial=1,O.trainee=n.id),Jt=zt=!1,Ki?ke.includes(n.id)&&ke.length>1?ke=ke.filter(e=>e!=n.id):ke.includes(n.id)||ke.push(n.id):ke=[n.id]}const Tx=new N;function Ei(n,e=0){let t=Tx.set(n.x,Le(n.x,n.z)+e,n.z).project(Ot);return ae((t.x+1)*As/2,(1-t.y)*ji/2)}let ei=[],rn,Br=-1,Oa=0,sh;function wx(){const n=O.side(O.player);O.time>=Br&&(sd(n,gt),wo.needsUpdate=!0,Br=O.time+.3),ei=[...n,...O.contacts(O.player)],ke=[...new Set(ke.map(h=>O.squads[h].carrier??h))].filter(h=>ne(O.squads[h]).length),!ke.length&&n.length&&(ke=[n[0].id],Jt=zt=!1),(O.time>=Oa||sh!==gt||O.time<Oa-.1)&&(rx(gt,ei,O.player,O.supply,O.annihilation,O.shells),Oa=O.time+.1,sh=gt),Hv(As,ji);for(const h of ei)if(h.vehicle){const u=Pe(h);Vv(Ei(u,1.2),Math.min(160,ji*3.1/Xt))}Qn(ge("tags"),ei.map(h=>{const u=Gv(h.id,Ei(Pe(h),h.inside?6.5:h.vehicle?3.3:2.25),!!h.vehicle);return u?`<div class="tag ${h.team!=O.player?"enemy":ke.includes(h.id)?"sel":""}" style="left:${u.x}px;top:${u.z+13}px">${us(h)}　${h.vehicle?Math.ceil(h.men[0].hp)+"%":ne(h).length}</div>`:""}).join("")+(rn?'<div class="tag" style="left:'+Ei(rn).x+"px;top:"+Ei(rn).z+'px">⌖</div>':""));let e=[I("США","USA"),I("ГЕР","GER")];O.annihilation?Qn(ge("score"),"<span>"+e[O.player]+"　"+n.length+"</span><small>"+I("ОТРЯДЫ","UNITS")+"</small><span>"+e[1-O.player]+"　"+O.side(1-O.player).length+"</span>"):O.supply||Qn(ge("score"),`<span>${e[O.player]}　${Math.ceil(O.score[O.player])}</span><small>${I("МОСТ","BRIDGE")}　${O.zone==0?"◇":e[O.zone>0?0:1]+" "+Math.round(Math.abs(O.zone)*100)+"%"}</small><span>${Math.ceil(O.score[1-O.player])}　${e[1-O.player]}</span>`);const t=ei.filter(h=>h.team!==O.player).flatMap(ne);for(let h of n){let u="s"+h.id;if(!ge(u)){let m=document.createElement("button");m.id=u,ge("cards").append(m),m.onclick=()=>{if(!at){if(ke.includes(h.id)&&!Ki){let d=Pe(h);Ct.set(d.x,0,d.z),In()}vf(h)}}}let f=ge(u),p=h.vehicle?[]:ne(h).map(m=>_s(m,(t.length?t.reduce((d,x)=>W(d,m)<=W(x,m)?d:x):void 0)??ae(m.x,m.z+(h.team?5:-5)),gt)),g=p.filter(Boolean).length,_=p.filter(m=>m>=.5).length;if(f.classList.toggle("active",ke.includes(h.id)),h.vehicle){const m=h.vehicle;Qn(f,us(h)+(m.passenger!=null?" + "+us(O.squads[m.passenger]):"")+" · "+(m.repair?I("Ремонт","Repair"):m.tracks?I("Ходовая","Tracks"):m.engine?I("Мотор","Engine"):m.gun?I("Башня","Turret"):Math.ceil(h.men[0].hp)+"%")+'<i style="background:linear-gradient(90deg,#91caa2 '+h.men[0].hp+'%,#454b47 0)"></i>');continue}Qn(f,us(h)+"　"+ne(h).length+"/"+h.men.length+"　"+(h.house!=null?h.inside?I("В доме","Inside"):I("К дому","Entering"):h.boarding!=null?I("Посадка","Boarding"):h.stress>.5?I("Подавлен","Pinned"):h.mg?ne(h).length<2?I("Один","Solo"):h.setup>=yi?I("Готов","Ready"):h.setup>0?I("Установка","Setup"):I("Перенос","Packed"):h.bounding?I("Рывок","Bound"):h.morale<.38?I("Дух низок","Shaken"):g?_?I("Тяж. ","Hard ")+_+(g>_?" + "+(g-_):""):I("Лёгк. ","Light ")+g:ne(h).some(m=>m.fatigue>.6)?I("Усталость","Tired"):I("Стрелки","Rifles"))+'<i style="background:linear-gradient(90deg,#91caa2 '+ne(h).reduce((m,d)=>m+d.hp,0)/h.men.length+'%,#454b47 0)"></i><small class="spirit">'+I("Дух ","Morale ")+Math.round(h.morale*100)+"%　"+I("Опыт ","XP ")+h.xp+(vo(h)?" · "+["","I","II"][vo(h)]:"")+"</small>")}for(let h of[...ge("cards").children])n.some(u=>"s"+u.id==h.id)||h.remove();const i=ke.length===1?O.squads[ke[0]]:void 0,r=ge("turn");r.hidden=!i?.mg||ne(i).length<2||i.boarding!=null||i.house!=null&&!i.inside,(r.hidden||i?.id!==vt)&&(vt=-1),r.hidden||(r.textContent=vt>=0?I("Отмена","Cancel"):I("Сектор","Arc")),r.classList.toggle("active",vt>=0),Nv(r.hidden?void 0:i,gt,O.revision,As,ji);const s=ge("stance"),o=ge("house");o.hidden=!i||!!i.vehicle||i.boarding!=null||!i.inside&&i.house==null&&!Ah(O,i),!o.hidden&&i&&(o.textContent=i.inside?I("Выйти","Leave"):i.house!=null?I("Отмена","Cancel"):I("Занять дом","Garrison")),s.hidden=i?.house!=null||!i||!!i.vehicle||i.boarding!=null,!s.hidden&&i&&(s.textContent=[I("Поза · авто","Pose · auto"),I("С колена","Kneel"),I("Лёжа ","Prone ")+ne(i).filter(h=>h.pose>1.8).length+"/"+ne(i).length][i.stance],s.classList.toggle("active",i.stance>0));const a=ge("bounds");a.hidden=s.hidden||!i||ne(i).length<2,!a.hidden&&i&&(a.textContent=i.bounding?I("Вместе","Together"):i.byRush?I("Отменить","Cancel"):I("Перебежки","Bound"),a.classList.toggle("active",i.byRush||i.bounding));const c=i?.vehicle?.kind==="carrier"||i&&!i.vehicle&&n.some(h=>h.vehicle?.kind==="carrier"&&h.vehicle.passenger==null);ge("bomb").hidden=i?.house!=null||!i?.vehicle&&!c;const l=c?i?.vehicle?.passenger!=null?I("Высадить","Unload"):i?.boarding!=null?I("Отмена","Cancel"):I("Посадка","Board"):I("По цели","Fire here");ge("bomb").textContent!==l&&(ge("bomb").textContent=l),ge("bomb").classList.toggle("ride",!!c&&!i?.vehicle),ge("bomb").classList.toggle("active",zt||!!i?.vehicle?.aim),ge("repair").hidden=ge("reverse").hidden=!i?.vehicle,ge("repair").classList.toggle("active",!!i?.vehicle?.repair),ge("reverse").classList.toggle("active",Jt&&!!i?.vehicle),ge("hint").hidden=!!O.supply||at||O.time>5||ji<450||!!i?.vehicle,ge("hint").textContent=I("Касание — приказ　·　Сдвиг — камера　·　Два пальца — масштаб и поворот","Tap to order　·　Drag to pan　·　Pinch and twist to zoom and rotate")}let Jt=!1,zt=!1,nn="",Vt=0;ge("turn").onclick=()=>{at||(qt=zt=Jt=!1,vt=vt<0?ke[0]:-1,Vt=0)};function xf(){vt=-1,qt=!0,zt=Jt=!1}ge("bomb").onclick=()=>{vt=-1,qt=!1;const n=O.squads[ke[0]];if(!(!n||at)){if(!n.vehicle||n.vehicle.kind==="carrier"){zt=Jt=!1;const e=O.side(O.player).sort((i,r)=>W(Pe(i),Pe(n))-W(Pe(r),Pe(n))),t=n.vehicle?n:e.find(i=>i.vehicle?.kind==="carrier"&&i.vehicle.passenger==null);if(!t)return;if(n.boarding!=null){n.boarding=void 0;for(const i of ne(n))i.route=[];nn=I("Посадка отменена","Boarding cancelled")}else if(t.vehicle.passenger!=null){const i=t.vehicle.passenger;nn=Yl(O,t),nn||(ke=[i],nn=I("Отряд высажен","Squad deployed"))}else{const i=n.vehicle?e.find(r=>!r.vehicle&&r.boarding==null&&r.house==null):n;nn=i?vh(O,t,i)||I("К машине · ","Boarding · ")+us(i):I("Нет свободного отряда","No available squad")}Vt=O.time+2.5;return}zt=!zt,Jt=!1}};ge("repair").onclick=()=>{vt=-1,qt=!1;const n=O.squads[ke[0]];if(!(at||!n?.vehicle)){if(O.supply&&!n.vehicle.repair){const e=en(O,O.player,"repair",n);e&&(nn=e,Vt=O.time+2);return}n.vehicle.aim=void 0,n.vehicle.repair=!n.vehicle.repair,n.men[0].route=[],Jt=zt=!1}};ge("reverse").onclick=()=>{vt=-1,qt=!1,zt=!1,Jt=!Jt};bx((n,e)=>{if(at)return;if(vt>=0){const r=O.squads[vt];if(vt=-1,za(r,$i(n,e))){ri(r);for(const s of ne(r))s.route=[];r.goal=Pe(r),r.target=-1,rn=void 0}else nn=r.inside?I("Выберите направление перед окном","Choose a direction in front of the window"):I("Укажите точку дальше от расчёта","Tap farther from the crew"),Vt=O.time+2;return}if(qt){const r=$i(n,e);vt=-1,qt=!1,nn=en(O,O.player,"barrage",void 0,ae(r.x,r.z))||I("Батарея открывает огонь","Battery firing"),Vt=O.time+2;return}if(zt&&ke.length===1&&O.squads[ke[0]].vehicle){const r=O.squads[ke[0]];zt=!1,Wf(r,$i(n,e),gt)?rn=r.vehicle.aim:(nn=I("Вне дальности орудия","Target out of range"),Vt=O.time+2);return}let t=ei.find(r=>{let s=Mc.get(r.id);return s&&Math.abs(s.x-n)<(r.vehicle?43:25)&&Math.abs(s.z-e)<17})??ei.find(r=>[Ei(Pe(r),r.vehicle?3.6:2.6),...ne(r).map(s=>Ei(s,1))].some(s=>W(ae(n,e),s)<22));if(t?.team===O.player){vf(t);return}let i=$i(n,e);if(!(Math.max(Math.abs(i.x),Math.abs(i.z))>35)){if(!t&&ke.length===1){const r=O.squads[ke[0]],s=gt.find(o=>o.kind==="house"&&o.hp>0&&kr(i,o));if(s&&!r.vehicle&&r.house==null){nn=Kl(O,r,s)||I("К боковому входу","Moving to doorway"),rn=r.goal,Vt=O.time+2;return}}for(let[r,s]of ke.entries()){let o=O.squads[s];if(t){if(o.vehicle&&(o.vehicle.repair=!1,o.vehicle.aim=void 0),ri(o),o.target=t.id,o.mg&&!t.vehicle&&ne(o).length>=2){const a=ne(o)[0],c=ne(t).find(l=>W(a,l)<Xl.range&&It(a,l,gt));if(c&&za(o,c)){ne(o).forEach(l=>l.route=[]),o.goal=Pe(o);continue}}W(Pe(o),Pe(t))<(o.vehicle?dn(o.team,o.vehicle.kind).range-.5:t.vehicle?8:16)?ne(o).forEach(a=>a.route=[]):(Kt(o,Pe(t),gt),o.target=t.id)}else{if(O.tutorial<=1&&O.tutorial>=0){const a=O.player?-1:1;o.byRush&&W(i,ae(-6*a,6*a))<3.8?(O.tutorial=1,O.lesson=2,O.trainee=o.id):O.tutorial=2}Vt=0,rn=ae(i.x,i.z),Kt(o,ae(i.x+3*r,i.z),gt,o.byRush),o.vehicle&&(o.vehicle.reverse=Jt)}}Jt=zt=!1}});ge("house").onclick=()=>{vt=-1;const n=O.squads[ke[0]];if(at||!n||n.vehicle||ke.length!==1)return;if(n.house!=null){Dr(n,gt);return}const e=Ah(O,n);e&&(nn=Kl(O,n,e)||I("К боковому входу","Moving to doorway"),Vt=O.time+2,rn=n.goal)};ge("bounds").onclick=()=>{const n=O.squads[ke[0]];if(!(at||!n||n.vehicle||ke.length!==1)){if(vt=-1,qt=!1,n.bounding){ri(n);return}n.byRush=!n.byRush,n.byRush||(Vt=0),n.byRush&&O.tutorial<0&&(nn=I("Укажите цель перебежек","Tap a destination"),Vt=O.time+2)}};ge("stance").onclick=()=>{vt=-1;const n=O.squads[ke[0]];at||!n||n.vehicle||ke.length!==1||(n.stance=(n.stance+1)%3)};ge("group").onclick=()=>{vt=-1,qt=!1,at||(Ki=!Ki,ge("group").classList.toggle("active",Ki))};ge("stop").onclick=()=>{if(qt||vt>=0){vt=-1,qt=!1;return}if(!at)for(let n of ke){rn=void 0,O.squads[n].inside||Dr(O.squads[n],gt),ri(O.squads[n]),O.squads[n].boarding=void 0,O.squads[n].target=-1,zt=Jt=!1;const e=O.squads[n].vehicle;e&&(e.aim=void 0,e.repair=!1),ne(O.squads[n]).forEach(t=>t.route=[])}};ge("back").onclick=()=>{if(vt=-1,qt=!1,!at)for(let n of ke)Kt(O.squads[n],ae(n%2*4,O.player?-25:25),gt)};ge("pause").onclick=()=>{at||Xr()};function Tc(){at||(yc([],!0,[],[],O.time),bc(),Xr())}document.addEventListener("visibilitychange",()=>{document.hidden&&Tc()});document.addEventListener("freeze",Tc);window.addEventListener("pagehide",Tc);pt.domElement.addEventListener("webglcontextlost",n=>{n.preventDefault(),$o=!0,at||(bc(),Xr()),yc([],!0,[],[],O.time)});pt.domElement.addEventListener("webglcontextrestored",()=>{$o=!1,Ts(),Br=-1,Ls()});onresize=Ls;Ls();Xr();let ps=performance.now(),ms=0,go=0,_o=ps;function Ax(){const n=ge("lessonTarget");n.hidden=!0;const e=ge("hint");if(e.classList.toggle("practice",O.tutorial>=0),at||O.tutorial<0)return;e.hidden=!1;const t=O.squads[ke[0]],i=O.player?-1:1;if(O.tutorial===1&&t){if(t.house!=null)e.textContent=I("Выйдите из дома, чтобы продолжить","Leave the house to continue");else if(ke.length!==1||ne(t).length<2)e.textContent=I("Выберите один полный отряд","Select one full squad");else{const r=ae(-6*i,6*i);t.id!==O.trainee&&(O.trainee=t.id,O.lesson=0),O.lesson===0&&t.stance===1&&(O.lesson=1),O.lesson===2&&W(Pe(t),r)<2.7&&!t.bounding&&(O.lesson=3);const s=O.lesson===3?4:O.lesson===2?3:t.byRush?2:O.lesson?1:0;if(e.textContent=[I("2 / 6　Нажмите «Поза · авто», чтобы встать на колено","2 / 6　Tap Pose · auto to kneel"),I("3 / 6　Нажмите «Перебежки»","3 / 6　Tap Bound"),I("4 / 6　Нажмите метку «Стена»","4 / 6　Tap Wall"),I("4 / 6　Одна группа бежит, вторая прикрывает","4 / 6　One team moves, the other covers"),I("5 / 6　За стеной есть защита. Нажмите «Мост»","5 / 6　The wall protects you. Tap Bridge")][s],O.lesson===2&&!t.bounding&&W(Pe(t),r)>=2.7&&(O.lesson=1),s===2||s===4){const o=s===2?r:ae(0,0),a=Ei(o,.6);n.hidden=!1,n.classList.toggle("wallTarget",s===2),n.textContent=s===2?I("Стена","Wall"):I("Мост","Bridge"),n.style.left=Math.max(50,Math.min(As-76,a.x+(s===2?84:0)))+"px",n.style.top=Math.max(119,Math.min(ji-184,a.z))+"px",n.onclick=()=>{at||(Kt(t,o,gt,s===2),rn=o,s===2?O.lesson=2:O.tutorial=2,Ct.set(o.x,0,o.z+4*i),In())}}}return}e.textContent=O.tutorial===0?I("1 / 6　Выберите карточку стрелков","1 / 6　Tap a rifle squad card"):O.tutorial===2?I("6 / 6　Войдите в круг у моста","6 / 6　Enter the bridge circle"):I("Удерживайте мост. Подведите второй отряд.","Hold the bridge. Bring up your second squad.")}const zi=new URLSearchParams(location.search).has("profile"),Vl=[];zi&&Object.assign(window,{frameCosts:Vl});function Gl(n){if($o||at&&!Uo){requestAnimationFrame(Gl);return}const e=zi?performance.now():0;for(Uo=!1,!at&&zr===4&&ws.sample(n-ps)&&Ls(),at||(ms+=Math.max(0,Math.min(.5,(n-ps)/1e3))),ps=n;ms>=.05;)O.step(),ms-=.05;!at&&O.time>=Fo&&(Fo=O.time+15,bc()),O.winner>=0&&!at&&Xr(),rn&&!ke.some(l=>O.squads[l].vehicle?.aim||ne(O.squads[l]).some(h=>h.route.length))&&(rn=void 0);const t=zi?performance.now():0;let i=-1;O.revision!==No&&(Lo(gt),Ts(),No=O.revision,zi&&(i=performance.now()-t),Br=-1),Kv(O.craters),wx(),nx(O,ke,Ei,at),Ax(),ge("hint").classList.toggle("direction",vt>=0),!at&&vt>=0?(ge("hint").hidden=!1,ge("hint").textContent=I("Коснитесь карты для поворота · 90° / 23 м","Tap terrain to face · 90° / 23 m")):!at&&(qt||zt||O.time<Vt)&&(ge("hint").hidden=!1,ge("hint").textContent=qt?I("Укажите видимую точку · Стоп для отмены","Tap visible ground · Stop to cancel"):zt?I("Укажите цель · 3–","Tap a target · 3–")+dn(O.player,O.squads[ke[0]]?.vehicle?.kind).range+I(" м"," m"):nn);const r=zi?performance.now():0,s=O.side(O.player),o=O.squads.filter(l=>l.vehicle&&!ne(l).length&&(l.team===O.player||Tr(l.men[0],s,gt))),a=o.length?[...ei,...o]:ei;yx(a,ke),yc(O.shots.filter(l=>Tr(l.from,s,gt)),yr||at,O.shells.filter(l=>l.kind==="barrage"||Tr(l.from,s,gt)),a,O.time);const c=zi?performance.now():0;Uv(),zi&&!at&&Vl.length<1e3&&Vl.push([t-e,r-t,c-r,performance.now()-c,i,O.time,n]),go++,n-_o>=1500&&(ge("fps").textContent=(go*1e3/(n-_o)).toFixed(1)+" FPS"+(zr===4?" · A"+(ws.level+1):""),go=0,_o=n),requestAnimationFrame(Gl)}requestAnimationFrame(Gl);(location.protocol==="https:"||location.hostname==="localhost")&&"serviceWorker"in navigator&&!document.querySelector('script[src*="@vite/client"]')&&navigator.serviceWorker.register("./sw.js").catch(n=>console.warn("Offline",n));
