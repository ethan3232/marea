/* Marea · catálogo de posturas (él y ella) y dibujante de siluetas. Texto original. */
(function(M){
/* ---------- dibujante ---------- */
const STY={
  A:{fill:'#ff7f9c',far:'#f0607f',line:'#c8284e',hair:'#7a2440',sh:16,wa:11,hp:20},   /* ella */
  B:{fill:'#5f8ef5',far:'#4a76e0',line:'#2347a8',hair:'#1d2f66',sh:22,wa:16,hp:16}    /* él */
};
const r1=n=>Math.round(n*10)/10;
function seg(a,b,wa,wb){
  const dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy)||1,nx=-dy/L,ny=dx/L;
  return`<path d="M${r1(a[0]+nx*wa/2)} ${r1(a[1]+ny*wa/2)}L${r1(b[0]+nx*wb/2)} ${r1(b[1]+ny*wb/2)}L${r1(b[0]-nx*wb/2)} ${r1(b[1]-ny*wb/2)}L${r1(a[0]-nx*wa/2)} ${r1(a[1]-ny*wa/2)}Z"/><circle cx="${r1(a[0])}" cy="${r1(a[1])}" r="${r1(wa/2)}"/><circle cx="${r1(b[0])}" cy="${r1(b[1])}" r="${r1(wb/2)}"/>`;
}
const mid=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];
function body(f,k){
  const s=STY[k],w=mid(f.s,f.p,.55);
  const torso=seg(f.s,w,s.sh,s.wa)+seg(w,f.p,s.wa,s.hp);
  const leg=l=>seg(f.p,l[0],k==='A'?12.5:13,8.5)+seg(l[0],l[1],8,5.5);
  const arm=a=>seg(f.s,a[0],k==='A'?6.5:8,6)+seg(a[0],a[1],6,4.5);
  const neck=seg(f.s,mid(f.s,f.h,.6),6,6);
  return{far:(f.l2?leg(f.l2):'')+(f.a2?arm(f.a2):''),near:torso+neck+leg(f.l)+(f.a?arm(f.a):'')};
}
/* Poses por ángulos con proporciones fijas (0° = derecha, 90° = abajo, -90° = arriba).
   x: cadera; y: altura de la cadera o g: altura del punto más bajo (apoyo en cama o suelo). */
const LEN={A:{torso:36,neck:14,thigh:28,shin:26,up:15,fore:14},B:{torso:40,neck:15,thigh:30,shin:28,up:17,fore:15}};
const rad=d=>d*Math.PI/180,go=(o,d,l)=>[o[0]+Math.cos(rad(d))*l,o[1]+Math.sin(rad(d))*l];
function build(q,k){
  if(q.h)return q;const L=LEN[k],p=[q.x,0],s=go(p,q.t,L.torso),h=go(s,q.n??q.t,L.neck);
  const leg=l=>{if(!l)return null;const kn=go(p,l[0],L.thigh);return[kn,go(kn,l[1],L.shin)]};
  const arm=a=>{if(!a)return null;const e=go(s,a[0],L.up);return[e,go(e,a[1],L.fore)]};
  const f={h,s,p,l:leg(q.l),l2:leg(q.l2),a:arm(q.a),a2:arm(q.a2)};
  const dy=q.y!=null?q.y:q.g-Math.max(...[f.h,f.s,f.p,...(f.l||[]),...(f.l2||[])].map(v=>v[1]));
  const sh=v=>v&&[v[0],v[1]+dy];
  return{h:sh(f.h),s:sh(f.s),p:sh(f.p),l:f.l&&f.l.map(sh),l2:f.l2&&f.l2.map(sh),a:f.a&&f.a.map(sh),a2:f.a2&&f.a2.map(sh)};
}
function fig(f0,k){
  if(!f0)return'';const f=build(f0,k),s=STY[k],b=body(f,k);
  const head=`<circle cx="${r1(f.h[0])}" cy="${r1(f.h[1])}" r="10"/>`;
  const hr={back:'',front:''};
  return`<g><g fill="${s.line}" stroke="${s.line}" stroke-width="3" stroke-linejoin="round">${b.far}</g><g fill="${s.far}">${b.far}</g>
<g fill="${s.line}" stroke="${s.line}" stroke-width="3" stroke-linejoin="round">${b.near}</g><g fill="${s.fill}">${b.near}</g>${hr.back}
<g fill="${s.line}" stroke="${s.line}" stroke-width="3">${head}</g><g fill="${s.fill}">${head}</g>${hr.front}</g>`;
}
const SC={
 bed:'<rect x="2" y="60" width="9" height="62" rx="4" fill="#c99a7a"/><rect x="8" y="98" width="188" height="16" rx="7" fill="#fff"/><rect x="8" y="110" width="188" height="6" rx="3" fill="#e9d6dc"/><rect x="12" y="122" width="6" height="10" fill="#c99a7a"/><rect x="186" y="116" width="6" height="16" fill="#c99a7a"/><rect x="14" y="88" width="34" height="13" rx="6" fill="#f3e6ff"/>',
 top:'<rect x="8" y="22" width="186" height="98" rx="14" fill="#fff"/><rect x="8" y="22" width="186" height="98" rx="14" fill="none" stroke="#e9d6dc" stroke-width="3"/><rect x="14" y="40" width="20" height="62" rx="8" fill="#f3e6ff"/>',
 floor:'<ellipse cx="100" cy="129" rx="90" ry="4" fill="#00000014"/><rect x="0" y="128" width="200" height="6" fill="#ead7dd"/>',
 chair:'<rect x="0" y="128" width="200" height="6" fill="#ead7dd"/><rect x="80" y="80" width="54" height="8" rx="3" fill="#b07d5c"/><rect x="83" y="86" width="5" height="42" fill="#b07d5c"/><rect x="126" y="86" width="5" height="42" fill="#b07d5c"/><rect x="79" y="26" width="7" height="60" rx="3" fill="#b07d5c"/>',
 edge:'<rect x="0" y="128" width="200" height="6" fill="#ead7dd"/><rect x="2" y="66" width="9" height="62" rx="4" fill="#c99a7a"/><rect x="8" y="94" width="118" height="16" rx="7" fill="#fff"/><rect x="8" y="106" width="118" height="6" rx="3" fill="#e9d6dc"/><rect x="14" y="112" width="6" height="16" fill="#c99a7a"/><rect x="116" y="112" width="6" height="16" fill="#c99a7a"/><rect x="14" y="84" width="30" height="12" rx="6" fill="#f3e6ff"/>',
 wall:'<rect x="0" y="4" width="14" height="124" fill="#ead7dd"/><rect x="0" y="128" width="200" height="6" fill="#ead7dd"/>',
 shower:'<rect x="0" y="4" width="14" height="124" fill="#d7ecff"/><rect x="0" y="128" width="200" height="6" fill="#d7ecff"/><rect x="56" y="2" width="44" height="7" rx="3" fill="#7fb6f0"/>'+[62,70,78,86,94,66,82,90].map((x,i)=>`<line x1="${x}" y1="${12+i%3*9}" x2="${x-2}" y2="${19+i%3*9}" stroke="#7fb6f0" stroke-width="2.5" stroke-linecap="round"/>`).join(''),
 table:'<rect x="0" y="128" width="200" height="6" fill="#ead7dd"/><rect x="6" y="84" width="120" height="9" rx="3" fill="#b07d5c"/><rect x="12" y="92" width="6" height="36" fill="#b07d5c"/><rect x="114" y="92" width="6" height="36" fill="#b07d5c"/>',
 sofa:'<rect x="0" y="128" width="200" height="6" fill="#ead7dd"/><rect x="6" y="40" width="20" height="74" rx="8" fill="#c6b5ff"/><rect x="6" y="88" width="104" height="26" rx="9" fill="#b39dff"/><rect x="12" y="114" width="6" height="14" fill="#8a6fe0"/><rect x="98" y="114" width="6" height="14" fill="#8a6fe0"/>',
 tub:'<rect x="0" y="128" width="200" height="6" fill="#d7ecff"/><path d="M30 86h140v22a20 20 0 0 1-20 20H50a20 20 0 0 1-20-20z" fill="#fff" stroke="#bcd8f5" stroke-width="3"/><rect x="34" y="92" width="132" height="8" rx="4" fill="#9fd0ff" opacity=".7"/>'
};
M.posSvg=function(x){
  const cu=x.cushion?`<rect x="${x.cushion[0]}" y="${x.cushion[1]}" width="32" height="13" rx="6" fill="#ffd166" stroke="#e0a93a" stroke-width="2"/>`:'';
  const over=x.tub?`<path d="M30 100h140v8a20 20 0 0 1-20 20H50a20 20 0 0 1-20-20z" fill="#fff" stroke="#bcd8f5" stroke-width="3"/>`:'';
  const order=x.bFront?fig(x.A,'A')+fig(x.B,'B'):fig(x.B,'B')+fig(x.A,'A');
  return`<svg viewBox="0 0 200 134" aria-hidden="true"><rect width="200" height="134" fill="#fff4f6"/>${SC[x.sc]||''}${cu}${order}${over}</svg>`;
};
M.POS_LEGEND='Ella en rosa, él en azul.';

/* ---------- posturas ---------- */
const P=(o)=>o;
const MIS_A={h:[36,86],s:[52,89],p:[96,90],l:[[118,70],[140,90]],l2:[[112,72],[132,92]],a:[[62,76],[80,70]]};
const MIS_B={h:[44,68],s:[58,73],p:[104,79],l:[[132,92],[168,94]],l2:[[128,91],[164,96]],a:[[54,86],[50,95]]};
const LIE_B={h:[36,90],s:[52,91],p:[100,92],l:[[134,93],[170,94]],l2:[[132,95],[166,96]],a:[[66,80],[84,76]]};
const STAND=(x,dir)=>({h:[x+dir*2,30],s:[x,46],p:[x-dir*2,84],l:[[x,106],[x+dir*2,128]],l2:[[x-dir*4,106],[x-dir*4,128]]});
M.POS=[
/* --- Clásicas --- */
P({id:'misionero',n:'Misionero',c:'Clásicas',r:[5,2,1],t:['principiantes'],A:{x:100,g:93,t:180,l:[-55,60],l2:[-48,55],a:[-60,-20]},B:{x:108,g:96,t:196,l:[24,0],l2:[30,2],a:[105,95]},sc:'bed',
 d:'Ella tumbada boca arriba y él encima, cara a cara. La postura más íntima: contacto visual, besos y abrazos.',tip:'Si ella sube las rodillas o le rodea con las piernas, cambia el ángulo y la sensación.'}),
P({id:'cojin',n:'Misionero con cojín',c:'Clásicas',r:[5,3,1],t:['más placer para ella','principiantes'],A:{x:98,y:84,t:172,l:[-60,60],l2:[-52,55],a:[-60,-20]},B:{x:106,g:96,t:200,l:[24,0],l2:[30,2],a:[105,95]},sc:'bed',cushion:[78,88],
 d:'Como el misionero, pero con un cojín bajo las caderas de ella. Facilita estimular la pared anterior de la vagina.',tip:'Prueba con un cojín firme o doblado: la altura ideal cambia según la pareja.'}),
P({id:'cintura',n:'Misionero con piernas en su cintura',c:'Clásicas',r:[5,3,2],t:[],A:{x:100,g:93,t:180,l:[-62,-170],l2:[-56,-165],a:[-80,-40]},B:{x:108,g:96,t:196,l:[24,0],l2:[30,2],a:[105,95]},sc:'bed',
 d:'Ella rodea la cintura de él con las piernas y le atrae hacia sí. Más cercanía y más profundidad.',tip:'Ella puede marcar el ritmo apretando o aflojando las piernas.'}),
P({id:'piernas-juntas',n:'Misionero con piernas juntas',c:'Clásicas',r:[4,4,1],t:['más placer para ella','si hay dolor'],A:{x:100,g:93,t:180,l:[0,0],l2:[2,0],a:[-60,-20]},B:{x:104,g:94,t:192,l:[6,0],l2:[10,0],a:[140,70]},sc:'bed',
 d:'Ella estira las piernas juntas y él coloca las suyas por fuera. La penetración es menos profunda y hay más roce.',tip:'Muy buena si la penetración profunda molesta. Ella puede apretar los muslos para intensificar la sensación.'}),
P({id:'cat',n:'Alineación coital',c:'Clásicas',r:[5,5,2],t:['más placer para ella'],A:{x:100,g:93,t:180,l:[-12,6],l2:[-6,8],a:[-60,-25]},B:{x:94,g:94,t:188,l:[6,0],l2:[10,2],a:[150,80]},sc:'bed',
 d:'Variante del misionero en la que él se desplaza un poco hacia arriba y el movimiento es un balanceo suave en lugar de empujar. La base roza el clítoris todo el rato.',tip:'Ritmo lento y constante, sin separarse: de las mejores para que ella llegue al orgasmo con penetración.'}),
P({id:'v',n:'Piernas en V',c:'Clásicas',r:[3,3,3],t:[],A:{x:92,g:93,t:180,l:[-72,-72],l2:[-60,-60],a:[-60,-20]},B:{x:116,g:97,t:-95,l:[95,0],l2:[100,2],a:[170,200],a2:[180,210]},sc:'bed',
 d:'Ella boca arriba con las piernas levantadas y abiertas en V; él de rodillas, sujetándole los tobillos.',tip:'Requiere algo de flexibilidad. Si cansa, ella puede apoyar las piernas en sus hombros.'}),
P({id:'yunque',n:'El yunque',c:'Clásicas',r:[3,3,3],t:[],A:{x:92,g:93,t:180,l:[-125,-15],l2:[-118,-10],a:[-60,-30]},B:{x:114,g:96,t:205,l:[32,0],l2:[36,2],a:[110,100]},sc:'bed',
 d:'Ella lleva las rodillas hacia el pecho y él se coloca encima. Ángulo muy profundo.',tip:'Solo si a ella le resulta cómoda: con dolor profundo, mejor el misionero con piernas juntas.'}),
P({id:'hombros',n:'Piernas en los hombros',c:'Clásicas',r:[3,2,3],t:[],A:{x:92,g:93,t:180,l:[-52,-52],l2:[-46,-46],a:[-60,-20]},B:{x:118,g:97,t:-90,l:[92,0],l2:[96,2],a:[160,200]},sc:'bed',
 d:'Ella boca arriba con las piernas apoyadas en los hombros de él, que está de rodillas. Penetración muy profunda.',tip:'Si molesta, ella puede bajar una pierna: así se reduce la profundidad.'}),
/* --- Ella al mando --- */
P({id:'amazona',n:'Ella encima (amazona)',c:'Ella al mando',r:[4,5,2],t:['más placer para ella','principiantes'],A:{x:102,g:96,t:-88,l:[40,175],l2:[46,180],a:[115,150]},B:{x:100,g:93,t:180,l:[0,0],l2:[3,0],a:[-30,-10]},sc:'bed',
 d:'Él tumbado boca arriba y ella sentada encima, de rodillas. Ella controla el ritmo, la profundidad y el ángulo.',tip:'Mover las caderas en círculos o adelante y atrás, en lugar de arriba y abajo, aumenta el roce en el clítoris.'}),
P({id:'cuclillas',n:'Amazona en cuclillas',c:'Ella al mando',r:[3,4,4],t:[],A:{x:102,g:95,t:-90,l:[-25,100],l2:[205,80],a:[40,70],a2:[140,110]},B:{x:100,g:93,t:180,l:[0,0],l2:[3,0],a:[-30,-10]},sc:'bed',
 d:'Como la amazona, pero ella apoyada en los pies, en cuclillas. Movimiento de arriba abajo, más intenso.',tip:'Cansa los muslos: alternad con la amazona de rodillas. Él puede ayudar sujetándola por las caderas.'}),
P({id:'reclinada',n:'Amazona reclinada',c:'Ella al mando',r:[3,4,3],t:['más placer para ella'],A:{x:100,g:96,t:-60,l:[150,5],l2:[145,0],a:[50,85]},B:{x:100,g:93,t:180,l:[0,0],l2:[3,0],a:[-30,-10]},sc:'bed',
 d:'Ella encima de rodillas, inclinada hacia atrás y apoyada en las manos. Cambia el ángulo hacia la pared anterior de la vagina.',tip:'Él tiene las manos libres para acariciar el clítoris: una combinación muy potente.'}),
P({id:'inclinada',n:'Ella encima, pecho con pecho',c:'Ella al mando',r:[5,4,1],t:['si hay dolor','más placer para ella'],A:{x:102,g:94,t:188,l:[30,175],l2:[36,180],a:[110,100]},B:{x:100,g:93,t:180,l:[0,0],l2:[3,0],a:[-20,-10]},sc:'bed',
 d:'Ella encima pero tumbada sobre él, pecho con pecho. Muy íntima y con penetración poco profunda.',tip:'Ideal si la penetración profunda molesta. Ella puede frotarse contra él a su ritmo.'}),
P({id:'invertida',n:'Vaquera invertida',c:'Ella al mando',r:[2,3,3],t:[],A:{x:100,g:96,t:-65,l:[140,5],l2:[135,0],a:[40,70]},B:{x:100,g:93,t:180,l:[0,0],l2:[3,0],a:[-30,-10]},sc:'bed',
 d:'Ella encima de rodillas, de espaldas a él, mirando hacia sus pies.',tip:'Inclinarse hacia delante apoyando las manos en sus piernas cambia mucho el ángulo. Id despacio: es fácil salirse.'}),
P({id:'estirados',n:'Ella encima, tumbada de espaldas',c:'Ella al mando',r:[4,3,3],t:[],A:{x:100,y:80,t:180,l:[2,0],l2:[5,0],a:[60,20]},B:{x:96,g:93,t:180,l:[0,0],l2:[3,0],a:[-30,-10]},sc:'bed',bFront:false,
 d:'Él boca arriba y ella tumbada encima también boca arriba, espalda con pecho.',tip:'Él puede abrazarla y acariciarle todo el cuerpo y el clítoris. Movimientos pequeños y lentos.'}),
/* --- De lado --- */
P({id:'cucharita',n:'Cucharita',c:'De lado',r:[5,3,1],t:['para la regla','embarazo','si hay dolor','principiantes'],A:{x:100,y:62,t:180,l:[-22,32],l2:[-16,36],a:[150,100]},B:{x:96,y:84,t:182,l:[-22,32],l2:[-16,36],a:[-35,-10]},sc:'top',
 d:'Los dos tumbados de lado, él detrás. Relajada, íntima y sin peso encima.',tip:'Él tiene las manos libres para acariciarle el clítoris y el pecho. Perfecta para mañanas perezosas.'}),
P({id:'cucharita-pierna',n:'Cucharita con pierna arriba',c:'De lado',r:[4,4,2],t:['más placer para ella'],A:{x:100,y:62,t:180,l:[-22,32],l2:[-45,-10],a:[150,100]},B:{x:96,y:84,t:182,l:[-22,32],l2:[-16,36],a:[-40,-30]},sc:'top',
 d:'Como la cucharita, pero ella levanta la pierna de arriba y él se la sujeta. Más profundidad y mejor acceso al clítoris.',tip:'Ella puede apoyar la pierna en la de él para no cansarse.'}),
P({id:'lado-frente',n:'De lado, cara a cara',c:'De lado',r:[5,3,2],t:['embarazo','si hay dolor'],A:{x:100,y:58,t:180,l:[30,10],l2:[3,0],a:[60,30]},B:{x:100,y:84,t:180,l:[-8,0],l2:[10,5],a:[-70,-20]},sc:'top',
 d:'Tumbados de lado, mirándoos, con una pierna de ella por encima de la cadera de él.',tip:'Muy buena para besarse y hablar. Movimiento suave: ideal para días tranquilos.'}),
P({id:'tijera',n:'Tijera',c:'De lado',r:[3,4,3],t:[],A:{x:94,y:66,t:192,l:[30,30],l2:[15,10],a:[150,120]},B:{x:108,y:76,t:12,l:[210,210],l2:[195,190],a:[-30,-60]},sc:'top',
 d:'Tumbados en direcciones opuestas, con las piernas entrelazadas como unas tijeras.',tip:'Permite frotarse mucho y es muy distinta a las demás.'}),
/* --- Desde atrás --- */
P({id:'perrito',n:'Desde atrás (a cuatro patas)',c:'Desde atrás',r:[2,2,2],t:[],A:{x:100,g:97,t:180,l:[92,0],l2:[96,2],a:[95,92]},B:{x:122,g:97,t:-92,l:[92,0],l2:[96,2],a:[125,165]},sc:'bed',
 d:'Ella a cuatro patas y él detrás, de rodillas. Penetración profunda.',tip:'Si él añade la mano en el clítoris, o ella usa un juguete, es de las favoritas.'}),
P({id:'pecho-abajo',n:'Desde atrás, pecho en la cama',c:'Desde atrás',r:[2,3,2],t:['más placer para ella'],A:{x:100,g:97,t:152,l:[92,0],l2:[96,2],a:[170,180]},B:{x:122,g:97,t:-92,l:[92,0],l2:[96,2],a:[125,165]},sc:'bed',
 d:'Como desde atrás, pero ella apoya el pecho y los brazos en la cama con las caderas elevadas. El ángulo estimula la pared anterior.',tip:'Un cojín bajo el pecho la hace más cómoda.'}),
P({id:'tumbada',n:'Tumbada boca abajo',c:'Desde atrás',r:[3,3,1],t:['si hay dolor'],A:{x:96,g:93,t:180,l:[0,0],l2:[2,0],a:[200,170]},B:{x:110,g:94,t:190,l:[5,0],l2:[8,0],a:[140,70]},sc:'bed',
 d:'Ella tumbada boca abajo con las piernas juntas y él encima. Más presión y menos profundidad.',tip:'Un cojín bajo las caderas de ella permite frotarse contra él y estimular el clítoris.'}),
P({id:'rodillas',n:'De rodillas, él detrás',c:'Desde atrás',r:[4,3,2],t:[],A:{x:90,g:97,t:-90,l:[90,0],l2:[93,2],a:[100,150]},B:{x:104,g:97,t:-93,l:[90,0],l2:[93,2],a:[125,175]},sc:'bed',
 d:'Los dos de rodillas, ella delante y él detrás, con los cuerpos pegados.',tip:'Muy sensual: él puede besarle el cuello y acariciarla por delante a la vez.'}),
P({id:'tortuga',n:'La tortuga',c:'Desde atrás',r:[3,2,2],t:[],A:{x:84,g:97,t:158,l:[90,0],l2:[93,2],a:[165,180]},B:{x:104,g:97,t:-96,l:[90,0],l2:[93,2],a:[115,160]},sc:'bed',
 d:'Ella de rodillas, recogida sobre sí misma con el pecho cerca de los muslos; él de rodillas detrás.',tip:'Ella queda muy relajada. Que él la abrace por las caderas para mantener el ritmo.'}),
P({id:'borde-atras',n:'Desde atrás al borde de la cama',c:'Desde atrás',r:[2,3,2],t:[],A:{x:104,g:94,t:180,l:[92,0],l2:[96,2],a:[95,92]},B:{x:134,g:127,t:-95,l:[92,90],l2:[96,92],a:[125,165]},sc:'edge',
 d:'Ella a cuatro patas en el borde de la cama y él de pie en el suelo, detrás.',tip:'Muy cómoda para él y fácil de mantener. Ella puede bajar el pecho para cambiar el ángulo.'}),
/* --- Sentados --- */
P({id:'loto',n:'Loto',c:'Sentados',r:[5,3,3],t:[],A:{x:110,y:104,t:-95,l:[185,112],l2:[178,106],a:[195,165]},B:{x:92,g:122,t:-95,l:[10,170],l2:[15,175],a:[15,-15]},sc:'floor',
 d:'Él sentado con las piernas cruzadas y ella sentada encima, de frente, rodeándole con las piernas.',tip:'Más que entrar y salir, mecerse juntos. Mucho abrazo, mucho beso y mucha conexión.'}),
P({id:'silla',n:'En la silla',c:'Sentados',r:[4,4,2],t:[],A:{x:114,y:72,t:-85,l:[188,100],l2:[184,96],a:[205,180]},B:{x:100,y:78,t:-95,l:[2,90],l2:[5,92],a:[-15,-30]},sc:'chair',
 d:'Él sentado en una silla sin brazos y ella encima, de frente, con los pies en el suelo.',tip:'Una silla firme y estable es clave. También funciona en el borde del sofá.'}),
P({id:'silla-espaldas',n:'En la silla, de espaldas',c:'Sentados',r:[3,4,2],t:['más placer para ella'],A:{x:110,y:72,t:-92,l:[2,92],l2:[5,94],a:[60,80]},B:{x:98,y:78,t:-95,l:[2,90],l2:[5,92],a:[15,30]},sc:'chair',
 d:'Él sentado y ella sentada encima de espaldas a él, con los pies en el suelo y las manos en sus rodillas.',tip:'Él puede acariciarle el pecho y el clítoris. Ella sube y baja apoyándose en las piernas.'}),
P({id:'banera',n:'En la bañera',c:'Sentados',r:[5,2,2],t:['para la regla'],A:{x:106,y:94,t:-80,l:[195,140],l2:[190,135],a:[205,180]},B:{x:86,y:100,t:-112,l:[-10,10],l2:[-5,15],a:[-10,0]},sc:'tub',tub:1,
 d:'Los dos sentados en la bañera, ella sobre él y de frente. Relajante y muy íntima.',tip:'El agua quita lubricación: usad lubricante de silicona, que no se va con el agua.'}),
/* --- De pie --- */
P({id:'de-pie',n:'De pie, cara a cara',c:'De pie',r:[4,2,4],t:[],A:{x:92,g:127,t:-90,l:[90,90],l2:[30,100],a:[-25,0]},B:{x:114,g:127,t:-92,l:[92,90],l2:[88,90],a:[120,165]},sc:'floor',
 d:'Los dos de pie, frente a frente, con una pierna de ella levantada alrededor de él.',tip:'Apoyarse en una pared ayuda mucho. La diferencia de altura se compensa con un escalón.'}),
P({id:'pared-frente',n:'Contra la pared, cara a cara',c:'De pie',r:[4,3,3],t:[],A:{x:34,g:127,t:-90,l:[90,90],l2:[20,100],a:[-30,-10]},B:{x:64,g:127,t:-95,l:[92,90],l2:[88,90],a:[125,175]},sc:'wall',
 d:'Ella con la espalda apoyada en la pared y una pierna levantada; él de pie frente a ella, sujetándole la pierna.',tip:'La pared da estabilidad. Ideal para un momento de pasión espontáneo.'}),
P({id:'pared',n:'De pie, desde atrás',c:'De pie',r:[2,2,3],t:[],A:{x:70,g:127,t:205,l:[90,90],l2:[95,92],a:[190,205]},B:{x:90,g:127,t:-96,l:[92,90],l2:[88,90],a:[120,165]},sc:'wall',
 d:'Ella de pie, inclinada hacia delante y apoyada en la pared o un mueble; él detrás.',tip:'Perfecta para la ducha o para un momento con prisa. La mano de él puede ir al clítoris.'}),
P({id:'en-brazos',n:'Él la levanta en brazos',c:'De pie',r:[5,2,5],t:[],A:{x:112,y:80,t:-84,l:[192,120],l2:[186,115],a:[200,180]},B:{x:100,g:127,t:-90,l:[92,90],l2:[88,90],a:[50,-10]},sc:'floor',
 d:'Él de pie la sostiene en brazos y ella le rodea la cintura con las piernas y el cuello con los brazos.',tip:'Exige fuerza: mejor apoyar la espalda de ella en una pared y hacerlo en ratos cortos.'}),
P({id:'ducha',n:'En la ducha',c:'De pie',r:[3,2,3],t:['para la regla'],A:{x:70,g:127,t:205,l:[90,90],l2:[95,92],a:[190,205]},B:{x:90,g:127,t:-96,l:[92,90],l2:[88,90],a:[120,165]},sc:'shower',
 d:'Ella apoyada en la pared de la ducha y él detrás. Muy práctica con la regla.',tip:'Una alfombrilla antideslizante es la mejor inversión. Usad lubricante de silicona.'}),
/* --- Muebles --- */
P({id:'borde',n:'Al borde de la cama',c:'Muebles',r:[3,3,2],t:['embarazo'],A:{x:116,y:88,t:180,l:[-58,-58],l2:[-52,-52],a:[-60,-20]},B:{x:140,g:127,t:-93,l:[92,90],l2:[88,90],a:[150,190]},sc:'edge',
 d:'Ella boca arriba con las caderas en el borde de la cama y él de pie en el suelo.',tip:'Muy cómoda para él y fácil de combinar con estimulación del clítoris con la mano.'}),
P({id:'borde-cintura',n:'Al borde, piernas en su cintura',c:'Muebles',r:[4,3,2],t:[],A:{x:116,y:88,t:180,l:[-15,60],l2:[-8,65],a:[-60,-20]},B:{x:140,g:127,t:-93,l:[92,90],l2:[88,90],a:[120,160]},sc:'edge',
 d:'Como al borde de la cama, pero ella rodea la cintura de él con las piernas.',tip:'Más cercanía: ella puede atraerle hacia sí con las piernas.'}),
P({id:'mariposa',n:'La mariposa',c:'Muebles',r:[3,3,3],t:[],A:{x:116,y:88,t:180,l:[-42,-42],l2:[-38,-38],a:[-60,-20]},B:{x:146,g:127,t:-93,l:[92,90],l2:[88,90],a:[150,205]},sc:'edge',
 d:'Ella al borde de la cama con las piernas apoyadas en los hombros de él, que está de pie.',tip:'Ángulo muy intenso. Un cojín bajo las caderas de ella ayuda a ajustar la altura.'}),
P({id:'mesa',n:'Sobre la mesa',c:'Muebles',r:[4,3,2],t:[],A:{x:118,y:79,t:235,l:[-10,62],l2:[-4,68],a:[150,100]},B:{x:146,g:127,t:-93,l:[92,90],l2:[88,90],a:[120,165]},sc:'table',
 d:'Ella sentada en el borde de una mesa o encimera, reclinada hacia atrás, y él de pie frente a ella.',tip:'Comprobad que la mesa aguanta el peso. Ella puede rodearle con las piernas.'}),
P({id:'sofa',n:'En el sofá, desde atrás',c:'Muebles',r:[3,3,2],t:[],A:{x:70,g:87,t:235,l:[90,0],l2:[93,2],a:[200,225]},B:{x:92,g:127,t:-96,l:[95,90],l2:[88,90],a:[165,170]},sc:'sofa',
 d:'Ella de rodillas en el sofá, apoyada en el respaldo, y él detrás, de pie.',tip:'El respaldo da apoyo a ella y la altura suele cuadrar perfecta.'}),
/* --- Atrevidas --- */
P({id:'puente',n:'El puente',c:'Atrevidas',r:[3,3,4],t:[],A:{x:96,y:66,t:157,l:[25,100],l2:[20,95],a:[0,0]},B:{x:134,g:97,t:-96,l:[90,0],l2:[93,2],a:[140,175]},sc:'bed',
 d:'Ella apoya los hombros y los pies y eleva la cadera; él de rodillas, sujetándola por las caderas.',tip:'Exige fuerza en las piernas: mejor en ratos cortos y alternando con otra postura.'}),
P({id:'carretilla',n:'Carretilla',c:'Atrevidas',r:[1,1,5],t:[],A:{x:96,y:84,t:162,l:[-8,-12],l2:[-3,-8],a:[100,90]},B:{x:150,g:127,t:-95,l:[92,90],l2:[88,90],a:[140,175]},sc:'floor',
 d:'Ella apoyada en las manos en el suelo y él de pie sujetándole las piernas, como en el juego de la carretilla.',tip:'Más para reírse y probar que para aguantar mucho rato. Hacedlo sobre una alfombra.'}),
P({id:'de-pie-inclinada',n:'De pie, ella inclinada',c:'Atrevidas',r:[2,2,3],t:[],A:{x:82,g:127,t:160,l:[90,90],l2:[94,92],a:[95,90]},B:{x:98,g:127,t:-96,l:[92,90],l2:[88,90],a:[120,165]},sc:'floor',
 d:'Ella de pie, doblada hacia delante con las manos en el suelo o en las rodillas, y él detrás.',tip:'Ella puede doblar un poco las rodillas para estar más cómoda y regular la altura.'}),
/* --- Oral --- */
P({id:'oral-ella',n:'Sexo oral para ella',c:'Oral',r:[4,5,1],t:['más placer para ella','principiantes'],A:{x:90,g:93,t:180,l:[-50,60],l2:[-44,55],a:[-60,-20]},B:{x:150,g:94,t:182,l:[0,0],l2:[3,0],a:[165,175]},sc:'bed',
 d:'Ella tumbada boca arriba con las rodillas flexionadas y él entre sus piernas. Una de las formas más fiables de llegar al orgasmo.',tip:'Un cojín bajo las caderas de ella hace la postura más cómoda. Ritmo constante cuando algo funciona.'}),
P({id:'trono',n:'Ella sentada, él de rodillas',c:'Oral',r:[4,5,1],t:['más placer para ella'],A:{x:104,y:86,t:-100,l:[0,90],l2:[5,92],a:[115,100]},B:{x:158,g:127,t:-120,l:[90,0],l2:[93,2],a:[200,180]},sc:'edge',
 d:'Ella sentada en el borde de la cama o del sofá y él de rodillas en el suelo, frente a ella.',tip:'Ella puede recostarse hacia atrás sobre los codos para relajarse del todo.'}),
P({id:'sobre-el',n:'Ella sobre él (oral)',c:'Oral',r:[3,5,2],t:['más placer para ella'],A:{x:58,g:96,t:-88,l:[70,10],l2:[110,170],a:[60,40]},B:{x:112,g:93,t:180,l:[0,0],l2:[3,0],a:[-40,-60]},sc:'bed',
 d:'Él tumbado boca arriba y ella de rodillas sobre su cara, mirando hacia el cabecero o hacia sus pies.',tip:'Ella controla la presión y el ritmo. Puede apoyarse en el cabecero.'}),
P({id:'oral-el',n:'Sexo oral para él',c:'Oral',r:[3,1,1],t:[],A:{x:132,g:96,t:205,l:[90,0],l2:[93,2],a:[150,120]},B:{x:96,g:93,t:180,l:[0,0],l2:[3,0],a:[-30,-10]},sc:'bed',
 d:'Él tumbado boca arriba y ella de rodillas a su lado o entre sus piernas.',tip:'Ella marca el ritmo. Usar la mano a la vez ayuda y descansa.'}),
P({id:'oral-el-pie',n:'Oral para él, de pie',c:'Oral',r:[3,1,2],t:[],A:{x:100,g:127,t:-72,l:[90,180],l2:[93,182],a:[40,-10]},B:{x:130,g:127,t:-93,l:[92,90],l2:[88,90],a:[110,100]},sc:'floor',
 d:'Él de pie y ella de rodillas frente a él, sobre un cojín.',tip:'Un cojín bajo las rodillas de ella es imprescindible. Ella marca el ritmo.'}),
P({id:'69',n:'69',c:'Oral',r:[3,4,2],t:[],A:{x:100,y:60,t:180,l:[0,0],l2:[3,0],a:[60,20]},B:{x:100,y:80,t:0,l:[180,180],l2:[177,180],a:[120,160]},sc:'top',
 d:'Los dos a la vez, en direcciones opuestas. Uno encima del otro o ambos de lado.',tip:'De lado es más cómodo y nadie carga peso. Si cuesta concentrarse en las dos cosas, turnaos.'}),
/* --- Nuevas --- */
P({id:'encima-sentado',n:'Ella encima, él sentado',c:'Ella al mando',r:[5,4,2],t:['más placer para ella'],sc:'bed',
 A:{x:100,g:96,t:-92,l:[150,5],l2:[145,0],a:[200,170]},B:{x:82,g:95,t:-108,l:[0,0],l2:[3,0],a:[20,0]},
 d:'Él sentado en la cama con las piernas estiradas y ella encima, de rodillas y de frente, abrazados.',tip:'Muy íntima: os podéis besar y mirar. Ella marca el ritmo con las caderas.'}),
P({id:'mecedora',n:'La mecedora',c:'Sentados',r:[5,3,2],t:[],sc:'bed',
 A:{x:106,y:84,t:-88,l:[190,110],l2:[184,105],a:[205,170]},B:{x:90,g:95,t:-112,l:[-20,40],l2:[-15,45],a:[15,-10]},
 d:'Él sentado con las rodillas un poco flexionadas y ella sentada encima de frente, con las piernas alrededor de su cintura. Os mecéis juntos.',tip:'El movimiento es de vaivén, no de entrar y salir: lento y muy cercano.'}),
P({id:'una-pierna',n:'Una pierna en su hombro',c:'Clásicas',r:[4,4,2],t:['más placer para ella'],sc:'bed',
 A:{x:92,g:93,t:180,l:[-52,-52],l2:[-10,10],a:[-60,-20]},B:{x:116,g:97,t:-100,l:[92,0],l2:[96,2],a:[135,175]},
 d:'Ella boca arriba con una pierna apoyada en el hombro de él y la otra estirada; él de rodillas.',tip:'Menos intensa que las dos piernas en los hombros y con un ángulo muy placentero para ella.'}),
P({id:'pretzel',n:'El pretzel',c:'De lado',r:[4,4,3],t:[],sc:'bed',
 A:{x:96,g:93,t:180,l:[-40,45],l2:[2,0],a:[-60,-30]},B:{x:118,g:97,t:-100,l:[92,0],l2:[96,2],a:[125,165]},
 d:'Ella tumbada de lado con la pierna de abajo estirada y la de arriba flexionada; él de rodillas a horcajadas sobre la pierna estirada.',tip:'Permite mirarse a la cara y un ángulo distinto a todo lo demás.'}),
P({id:'rodillas-frente',n:'De rodillas, cara a cara',c:'Sentados',r:[5,3,2],t:[],sc:'bed',
 A:{x:92,g:97,t:-90,l:[90,180],l2:[93,182],a:[-15,10]},B:{x:110,g:97,t:-90,l:[90,0],l2:[93,2],a:[165,190]},
 d:'Los dos de rodillas en la cama, frente a frente y abrazados.',tip:'Ideal para empezar: mucho beso y caricia antes de pasar a otra postura.'}),
P({id:'sofa-encima',n:'En el sofá, ella encima',c:'Muebles',r:[5,4,2],t:['más placer para ella'],sc:'sofa',
 A:{x:72,y:74,t:-86,l:[150,10],l2:[145,5],a:[200,175]},B:{x:52,y:82,t:-104,l:[0,90],l2:[5,92],a:[15,0]},
 d:'Él sentado en el sofá y ella encima, de rodillas sobre el asiento y de frente.',tip:'El respaldo sujeta a él y ella puede agarrarse a él para moverse.'}),
/* --- Más oral --- */
P({id:'oral-ella-borde',n:'Oral para ella, al borde de la cama',c:'Oral',r:[4,5,1],t:['más placer para ella','principiantes'],sc:'edge',
 A:{x:114,y:88,t:180,l:[-35,70],l2:[-30,75],a:[-60,-20]},B:{x:156,g:127,t:-140,l:[90,0],l2:[93,2],a:[170,200]},
 d:'Ella tumbada boca arriba con las caderas en el borde de la cama y él de rodillas en el suelo.',tip:'Muy cómoda para él, que no tiene que forzar el cuello. Un cojín bajo las rodillas de él ayuda.'}),
P({id:'oral-ella-pie',n:'Oral para ella, de pie',c:'Oral',r:[3,4,2],t:[],sc:'wall',
 A:{x:36,g:127,t:-90,l:[90,90],l2:[94,92],a:[80,95]},B:{x:88,g:127,t:-128,l:[90,0],l2:[93,2],a:[150,170]},
 d:'Ella de pie, con la espalda apoyada en la pared, y él de rodillas frente a ella.',tip:'Ella puede abrir un poco las piernas o subir un pie a un taburete para estar más cómoda.'}),
P({id:'oral-ella-pierna',n:'Oral para ella, pierna en su hombro',c:'Oral',r:[4,5,3],t:['más placer para ella'],sc:'wall',
 A:{x:36,g:127,t:-90,l:[90,90],l2:[-5,55],a:[80,95]},B:{x:88,g:127,t:-128,l:[90,0],l2:[93,2],a:[150,170]},
 d:'Como la anterior, pero ella apoya una pierna en el hombro de él.',tip:'La pared es clave para que ella no pierda el equilibrio.'}),
P({id:'oral-ella-cojin',n:'Oral para ella, con cojín',c:'Oral',r:[4,5,1],t:['más placer para ella','principiantes'],sc:'bed',cushion:[76,86],
 A:{x:92,y:84,t:176,l:[-35,40],l2:[-30,45],a:[-60,-20]},B:{x:150,g:94,t:182,l:[0,0],l2:[3,0],a:[200,165]},
 d:'Ella boca arriba con un cojín bajo las caderas y las piernas apoyadas sobre la espalda de él.',tip:'El cojín eleva la zona y facilita el ángulo. Ella puede guiarle con las manos.'}),
P({id:'oral-ella-sofa',n:'Oral para ella, en el sofá',c:'Oral',r:[4,5,1],t:['más placer para ella'],sc:'sofa',
 A:{x:58,y:84,t:-125,l:[-5,90],l2:[5,95],a:[150,100]},B:{x:114,g:127,t:-135,l:[90,0],l2:[93,2],a:[170,190]},
 d:'Ella sentada en el sofá, recostada hacia atrás, y él de rodillas en el suelo frente a ella.',tip:'Ella puede subir los pies al sofá para estar aún más relajada.'}),
P({id:'oral-el-silla',n:'Oral para él, sentado',c:'Oral',r:[3,1,1],t:[],sc:'chair',
 B:{x:100,y:78,t:-95,l:[2,90],l2:[8,92],a:[100,80]},A:{x:152,g:127,t:-145,l:[90,0],l2:[93,2],a:[165,150]},
 d:'Él sentado en una silla o en el borde de la cama y ella de rodillas frente a él.',tip:'Un cojín bajo las rodillas de ella. Él puede acariciarle el pelo y la espalda.'}),
P({id:'oral-el-borde',n:'Oral para él, ella sentada',c:'Oral',r:[3,1,1],t:[],sc:'edge',
 B:{x:150,g:127,t:-90,l:[92,90],l2:[88,90],a:[110,100]},A:{x:108,y:88,t:-55,l:[0,90],l2:[5,92],a:[20,-10]},
 d:'Él de pie y ella sentada en el borde de la cama, inclinada hacia él.',tip:'Así ella no tiene que estar de rodillas y puede marcar el ritmo cómodamente.'}),
P({id:'oral-el-lado',n:'Oral para él, de lado',c:'Oral',r:[3,1,1],t:['si hay dolor'],sc:'top',
 B:{x:96,y:80,t:180,l:[0,0],l2:[3,0],a:[-60,-20]},A:{x:134,y:56,t:150,l:[-35,40],l2:[-30,45],a:[110,90]},
 d:'Él tumbado boca arriba y ella tumbada de lado junto a él, apoyada en un codo.',tip:'La postura más relajada para ella: ningún peso sobre las rodillas.'}),
P({id:'69-lado',n:'69 de lado',c:'Oral',r:[4,4,1],t:['principiantes'],sc:'top',
 A:{x:100,y:58,t:180,l:[-20,30],l2:[-12,25],a:[60,20]},B:{x:100,y:82,t:0,l:[200,150],l2:[192,155],a:[120,160]},
 d:'Los dos tumbados de lado, en direcciones opuestas, cada uno con la cabeza a la altura de las caderas del otro.',tip:'Nadie carga peso y se puede usar la pierna del otro como almohada.'}),
];
M.POS_TAGS=['más placer para ella','principiantes','para la regla','embarazo','si hay dolor'];
})(window.MAREA);
