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
function hair(f,k){
  const st=STY[k],h=f.h,dx=h[0]-f.s[0],dy=h[1]-f.s[1],L=Math.hypot(dx,dy)||1,ux=dx/L,uy=dy/L;
  let px=-uy,py=ux;if(py>0||(Math.abs(py)<.2&&px>0)){px=-px;py=-py}
  const cap=`<circle cx="${r1(h[0]+ux*2.6)}" cy="${r1(h[1]+uy*2.6)}" r="9.6" fill="${st.hair}"/>`;
  if(k!=='A')return{back:'',front:cap};
  const top=[h[0]+px*5+ux*2,h[1]+py*5+uy*2],end=[h[0]-ux*20+px*11,h[1]-uy*20+py*11];
  return{back:`<g fill="${st.hair}" stroke="${st.hair}" stroke-width="2">${seg(top,end,15,8)}</g>`,front:cap};
}
function fig(f,k){
  if(!f)return'';const s=STY[k],b=body(f,k);
  const head=`<circle cx="${f.h[0]}" cy="${f.h[1]}" r="10"/>`;
  const hr=hair(f,k);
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
P({id:'misionero',n:'Misionero',c:'Clásicas',r:[5,2,1],t:['principiantes'],sc:'bed',A:MIS_A,B:MIS_B,
 d:'Ella tumbada boca arriba y él encima, cara a cara. La postura más íntima: contacto visual, besos y abrazos.',tip:'Si ella sube las rodillas o le rodea con las piernas, cambia el ángulo y la sensación.'}),
P({id:'cojin',n:'Misionero con cojín',c:'Clásicas',r:[5,3,1],t:['más placer para ella','principiantes'],sc:'bed',cushion:[78,88],
 A:{h:[34,88],s:[50,90],p:[96,82],l:[[118,64],[140,86]],l2:[[112,66],[132,88]],a:[[62,78],[80,70]]},
 B:{h:[44,64],s:[58,69],p:[104,73],l:[[132,92],[168,94]],l2:[[128,91],[164,96]],a:[[54,84],[50,93]]},
 d:'Como el misionero, pero con un cojín bajo las caderas de ella. Facilita estimular la pared anterior de la vagina.',tip:'Prueba con un cojín firme o doblado: la altura ideal cambia según la pareja.'}),
P({id:'cintura',n:'Misionero con piernas en su cintura',c:'Clásicas',r:[5,3,2],t:[],sc:'bed',
 A:{h:[36,86],s:[52,89],p:[96,90],l:[[116,64],[100,62]],l2:[[112,66],[96,66]],a:[[60,72],[70,62]]},B:MIS_B,
 d:'Ella rodea la cintura de él con las piernas y le atrae hacia sí. Más cercanía y más profundidad.',tip:'Ella puede marcar el ritmo apretando o aflojando las piernas.'}),
P({id:'piernas-juntas',n:'Misionero con piernas juntas',c:'Clásicas',r:[4,4,1],t:['más placer para ella','si hay dolor'],sc:'bed',
 A:{h:[36,86],s:[52,89],p:[96,90],l:[[132,91],[168,93]],l2:[[130,93],[164,95]],a:[[62,78],[80,72]]},
 B:{h:[42,68],s:[56,73],p:[102,80],l:[[134,86],[170,90]],l2:[[130,88],[166,92]],a:[[52,86],[48,95]]},
 d:'Ella estira las piernas juntas y él coloca las suyas por fuera. La penetración es menos profunda y hay más roce.',tip:'Muy buena si la penetración profunda molesta. Ella puede apretar los muslos para intensificar la sensación.'}),
P({id:'cat',n:'Alineación coital',c:'Clásicas',r:[5,5,2],t:['más placer para ella'],sc:'bed',
 A:{h:[36,86],s:[52,89],p:[96,90],l:[[124,88],[156,92]],l2:[[120,90],[152,94]],a:[[64,78],[84,74]]},
 B:{h:[36,68],s:[50,72],p:[96,79],l:[[128,88],[166,92]],l2:[[126,90],[162,95]],a:[[40,82],[30,90]]},
 d:'Variante del misionero en la que él se desplaza un poco hacia arriba y el movimiento es un balanceo suave en lugar de empujar. La base roza el clítoris todo el rato.',tip:'Ritmo lento y constante, sin separarse: de las mejores para que ella llegue al orgasmo con penetración.'}),
P({id:'v',n:'Piernas en V',c:'Clásicas',r:[3,3,3],t:[],sc:'bed',
 A:{h:[30,90],s:[44,92],p:[92,90],l:[[114,62],[128,36]],l2:[[106,62],[114,34]],a:[[56,82],[66,92]]},
 B:{h:[124,22],s:[122,38],p:[112,80],l:[[120,99],[156,99]],l2:[[116,99],[152,100]],a:[[126,36],[128,34]],a2:[[116,38],[114,34]]},
 d:'Ella boca arriba con las piernas levantadas y abiertas en V; él de rodillas, sujetándole los tobillos.',tip:'Requiere algo de flexibilidad. Si cansa, ella puede apoyar las piernas en sus hombros.'}),
P({id:'yunque',n:'El yunque',c:'Clásicas',r:[3,3,3],t:[],sc:'bed',
 A:{h:[30,90],s:[44,92],p:[90,90],l:[[86,60],[108,48]],l2:[[82,62],[104,52]],a:[[56,84],[68,90]]},
 B:{h:[56,56],s:[70,62],p:[112,76],l:[[132,98],[168,99]],l2:[[128,99],[164,100]],a:[[66,80],[60,94]]},
 d:'Ella lleva las rodillas hacia el pecho y él se coloca encima. Ángulo muy profundo.',tip:'Solo si a ella le resulta cómoda: con dolor profundo, mejor el misionero con piernas juntas.'}),
P({id:'hombros',n:'Piernas en los hombros',c:'Clásicas',r:[3,2,3],t:[],sc:'bed',
 A:{h:[30,88],s:[44,90],p:[94,88],l:[[110,66],[122,44]],l2:[[114,68],[126,46]],a:[[52,80],[60,90]]},
 B:{h:[118,22],s:[116,38],p:[110,80],l:[[118,99],[154,99]],l2:[[114,99],[150,100]],a:[[124,48],[124,46]]},
 d:'Ella boca arriba con las piernas apoyadas en los hombros de él, que está de rodillas. Penetración muy profunda.',tip:'Si molesta, ella puede bajar una pierna: así se reduce la profundidad.'}),
/* --- Ella al mando --- */
P({id:'amazona',n:'Ella encima (amazona)',c:'Ella al mando',r:[4,5,2],t:['más placer para ella','principiantes'],sc:'bed',B:LIE_B,
 A:{h:[100,26],s:[100,42],p:[102,82],l:[[124,94],[104,98]],l2:[[120,96],[100,100]],a:[[92,60],[82,82]]},
 d:'Él tumbado boca arriba y ella sentada encima, de rodillas. Ella controla el ritmo, la profundidad y el ángulo.',tip:'Mover las caderas en círculos o adelante y atrás, en lugar de arriba y abajo, aumenta el roce en el clítoris.'}),
P({id:'cuclillas',n:'Amazona en cuclillas',c:'Ella al mando',r:[3,4,4],t:[],sc:'bed',B:LIE_B,
 A:{h:[102,28],s:[102,44],p:[102,80],l:[[124,72],[120,96]],l2:[[82,72],[86,96]],a:[[118,60],[124,72]],a2:[[86,60],[80,72]]},
 d:'Como la amazona, pero ella apoyada en los pies, en cuclillas. Movimiento de arriba abajo, más intenso.',tip:'Cansa los muslos: alternad con la amazona de rodillas. Él puede ayudar sujetándola por las caderas.'}),
P({id:'reclinada',n:'Amazona reclinada',c:'Ella al mando',r:[3,4,3],t:['más placer para ella'],sc:'bed',B:LIE_B,
 A:{h:[124,34],s:[114,48],p:[100,82],l:[[80,94],[98,99]],l2:[[84,96],[102,100]],a:[[126,66],[136,90]],a2:[[120,66],[128,90]]},
 d:'Ella encima de rodillas, inclinada hacia atrás y apoyada en las manos. Cambia el ángulo hacia la pared anterior de la vagina.',tip:'Él tiene las manos libres para acariciar el clítoris: una combinación muy potente.'}),
P({id:'inclinada',n:'Ella encima, pecho con pecho',c:'Ella al mando',r:[5,4,1],t:['si hay dolor','más placer para ella'],sc:'bed',
 B:{h:[36,90],s:[52,91],p:[100,92],l:[[134,93],[170,94]],l2:[[132,95],[166,96]],a:[[70,78],[90,72]]},
 A:{h:[44,72],s:[58,76],p:[102,80],l:[[124,94],[146,96]],l2:[[120,96],[142,98]],a:[[48,86],[40,92]]},
 d:'Ella encima pero tumbada sobre él, pecho con pecho. Muy íntima y con penetración poco profunda.',tip:'Ideal si la penetración profunda molesta. Ella puede frotarse contra él a su ritmo.'}),
P({id:'invertida',n:'Vaquera invertida',c:'Ella al mando',r:[2,3,3],t:[],sc:'bed',
 B:{h:[36,90],s:[52,91],p:[100,92],l:[[134,93],[170,94]],l2:[[132,95],[166,96]],a:[[66,82],[80,86]]},
 A:{h:[114,30],s:[110,45],p:[100,82],l:[[78,94],[98,99]],l2:[[82,96],[102,100]],a:[[118,64],[130,88]]},
 d:'Ella encima de rodillas, de espaldas a él, mirando hacia sus pies.',tip:'Inclinarse hacia delante apoyando las manos en sus piernas cambia mucho el ángulo. Id despacio: es fácil salirse.'}),
P({id:'estirados',n:'Ella encima, tumbada de espaldas',c:'Ella al mando',r:[4,3,3],t:[],sc:'bed',
 B:{h:[34,90],s:[48,91],p:[96,92],l:[[130,93],[166,94]],l2:[[128,95],[162,96]],a:[[66,80],[84,74]]},
 A:{h:[44,70],s:[58,73],p:[100,77],l:[[134,80],[170,82]],l2:[[132,82],[168,84]],a:[[70,62],[80,74]]},bFront:false,
 d:'Él boca arriba y ella tumbada encima también boca arriba, espalda con pecho.',tip:'Él puede abrazarla y acariciarle todo el cuerpo y el clítoris. Movimientos pequeños y lentos.'}),
/* --- De lado --- */
P({id:'cucharita',n:'Cucharita',c:'De lado',r:[5,3,1],t:['para la regla','embarazo','si hay dolor','principiantes'],sc:'top',
 A:{h:[40,58],s:[54,61],p:[100,64],l:[[126,52],[150,68]],l2:[[122,56],[146,72]],a:[[46,72],[40,78]]},
 B:{h:[34,78],s:[48,82],p:[96,86],l:[[122,78],[146,94]],l2:[[118,82],[142,98]],a:[[72,70],[92,60]]},
 d:'Los dos tumbados de lado, él detrás. Relajada, íntima y sin peso encima.',tip:'Él tiene las manos libres para acariciarle el clítoris y el pecho. Perfecta para mañanas perezosas.'}),
P({id:'cucharita-pierna',n:'Cucharita con pierna arriba',c:'De lado',r:[4,4,2],t:['más placer para ella'],sc:'top',
 A:{h:[40,58],s:[54,61],p:[100,64],l:[[126,60],[150,72]],l2:[[124,42],[150,32]],a:[[46,72],[40,78]]},
 B:{h:[34,78],s:[48,82],p:[96,86],l:[[122,80],[146,96]],l2:[[118,84],[142,100]],a:[[80,58],[118,44]]},
 d:'Como la cucharita, pero ella levanta la pierna de arriba y él se la sujeta. Más profundidad y mejor acceso al clítoris.',tip:'Ella puede apoyar la pierna en la de él para no cansarse.'}),
P({id:'lado-frente',n:'De lado, cara a cara',c:'De lado',r:[5,3,2],t:['embarazo','si hay dolor'],sc:'top',
 A:{h:[38,54],s:[54,57],p:[100,60],l:[[128,72],[154,84]],l2:[[126,56],[156,58]],a:[[70,66],[86,72]]},
 B:{h:[38,88],s:[54,85],p:[100,81],l:[[128,76],[158,74]],l2:[[126,84],[156,92]],a:[[70,74],[84,66]]},
 d:'Tumbados de lado, mirándoos, con una pierna de ella por encima de la cadera de él.',tip:'Muy buena para besarse y hablar. Movimiento suave: ideal para días tranquilos.'}),
P({id:'tijera',n:'Tijera',c:'De lado',r:[3,4,3],t:[],sc:'top',
 A:{h:[28,54],s:[42,58],p:[92,66],l:[[120,82],[146,96]],l2:[[118,74],[148,80]],a:[[42,72],[34,80]]},
 B:{h:[172,92],s:[158,88],p:[108,76],l:[[80,62],[54,50]],l2:[[82,68],[52,64]],a:[[160,76],[168,68]]},
 d:'Tumbados en direcciones opuestas, con las piernas entrelazadas como unas tijeras.',tip:'Permite frotarse mucho y es muy distinta a las demás.'}),
/* --- Desde atrás --- */
P({id:'perrito',n:'Desde atrás (a cuatro patas)',c:'Desde atrás',r:[2,2,2],t:[],sc:'bed',
 A:{h:[38,62],s:[52,72],p:[100,72],l:[[104,98],[140,99]],l2:[[100,98],[136,100]],a:[[46,86],[42,98]]},
 B:{h:[124,22],s:[122,38],p:[118,74],l:[[124,98],[160,99]],l2:[[120,98],[156,100]],a:[[114,54],[104,70]]},
 d:'Ella a cuatro patas y él detrás, de rodillas. Penetración profunda.',tip:'Si él añade la mano en el clítoris, o ella usa un juguete, es de las favoritas.'}),
P({id:'pecho-abajo',n:'Desde atrás, pecho en la cama',c:'Desde atrás',r:[2,3,2],t:['más placer para ella'],sc:'bed',
 A:{h:[34,92],s:[48,90],p:[100,68],l:[[104,98],[140,99]],l2:[[100,98],[136,100]],a:[[40,82],[30,92]]},
 B:{h:[124,22],s:[122,38],p:[118,72],l:[[124,98],[160,99]],l2:[[120,98],[156,100]],a:[[112,52],[102,66]]},
 d:'Como desde atrás, pero ella apoya el pecho y los brazos en la cama con las caderas elevadas. El ángulo estimula la pared anterior.',tip:'Un cojín bajo el pecho la hace más cómoda.'}),
P({id:'tumbada',n:'Tumbada boca abajo',c:'Desde atrás',r:[3,3,1],t:['si hay dolor'],sc:'bed',
 A:{h:[32,90],s:[46,93],p:[96,94],l:[[130,95],[166,95]],l2:[[128,97],[162,97]],a:[[38,84],[28,92]]},
 B:{h:[52,74],s:[66,79],p:[112,85],l:[[142,95],[178,96]],l2:[[140,97],[174,98]],a:[[60,90],[56,98]]},
 d:'Ella tumbada boca abajo con las piernas juntas y él encima. Más presión y menos profundidad.',tip:'Un cojín bajo las caderas de ella permite frotarse contra él y estimular el clítoris.'}),
P({id:'rodillas',n:'De rodillas, él detrás',c:'Desde atrás',r:[4,3,2],t:[],sc:'bed',
 A:{h:[86,24],s:[88,40],p:[90,76],l:[[92,99],[60,99]],l2:[[88,99],[58,100]],a:[[80,58],[78,72]]},
 B:{h:[110,22],s:[106,38],p:[104,76],l:[[112,99],[144,99]],l2:[[108,99],[140,100]],a:[[94,54],[84,52]]},
 d:'Los dos de rodillas, ella delante y él detrás, con los cuerpos pegados.',tip:'Muy sensual: él puede besarle el cuello y acariciarla por delante a la vez.'}),
P({id:'tortuga',n:'La tortuga',c:'Desde atrás',r:[3,2,2],t:[],sc:'bed',
 A:{h:[38,90],s:[52,88],p:[84,80],l:[[86,99],[60,99]],l2:[[82,99],[58,100]],a:[[44,98],[30,98]]},
 B:{h:[104,22],s:[102,38],p:[98,74],l:[[108,99],[142,99]],l2:[[104,99],[138,100]],a:[[94,56],[88,74]]},
 d:'Ella de rodillas, recogida sobre sí misma con el pecho cerca de los muslos; él de rodillas detrás.',tip:'Ella queda muy relajada. Que él la abrace por las caderas para mantener el ritmo.'}),
P({id:'borde-atras',n:'Desde atrás al borde de la cama',c:'Desde atrás',r:[2,3,2],t:[],sc:'edge',
 A:{h:[26,64],s:[40,72],p:[100,72],l:[[108,94],[124,96]],l2:[[104,94],[120,97]],a:[[32,86],[28,94]]},
 B:{h:[136,26],s:[134,42],p:[126,78],l:[[134,104],[140,128]],l2:[[130,104],[132,128]],a:[[118,58],[106,70]]},
 d:'Ella a cuatro patas en el borde de la cama y él de pie en el suelo, detrás.',tip:'Muy cómoda para él y fácil de mantener. Ella puede bajar el pecho para cambiar el ángulo.'}),
/* --- Sentados --- */
P({id:'loto',n:'Loto',c:'Sentados',r:[5,3,3],t:[],sc:'floor',
 B:{h:[84,40],s:[86,56],p:[92,96],l:[[124,100],[104,106]],l2:[[118,102],[98,108]],a:[[102,66],[114,58]]},
 A:{h:[112,36],s:[110,52],p:[106,88],l:[[82,86],[70,72]],l2:[[86,90],[74,78]],a:[[98,48],[86,56]]},
 d:'Él sentado con las piernas cruzadas y ella sentada encima, de frente, rodeándole con las piernas.',tip:'Más que entrar y salir, mecerse juntos. Mucho abrazo, mucho beso y mucha conexión.'}),
P({id:'silla',n:'En la silla',c:'Sentados',r:[4,4,2],t:[],sc:'chair',
 B:{h:[92,26],s:[94,42],p:[100,78],l:[[130,80],[132,112]],l2:[[126,82],[128,114]],a:[[106,56],[116,48]]},
 A:{h:[120,24],s:[118,40],p:[112,72],l:[[88,76],[84,104]],l2:[[92,78],[88,106]],a:[[104,40],[96,36]]},
 d:'Él sentado en una silla sin brazos y ella encima, de frente, con los pies en el suelo.',tip:'Una silla firme y estable es clave. También funciona en el borde del sofá.'}),
P({id:'silla-espaldas',n:'En la silla, de espaldas',c:'Sentados',r:[3,4,2],t:['más placer para ella'],sc:'chair',
 B:{h:[92,26],s:[94,42],p:[100,78],l:[[130,80],[132,112]],l2:[[126,82],[128,114]],a:[[104,60],[110,66]]},
 A:{h:[116,24],s:[112,40],p:[108,74],l:[[136,82],[140,112]],l2:[[132,84],[134,114]],a:[[124,58],[132,80]]},
 d:'Él sentado y ella sentada encima de espaldas a él, con los pies en el suelo y las manos en sus rodillas.',tip:'Él puede acariciarle el pecho y el clítoris. Ella sube y baja apoyándose en las piernas.'}),
P({id:'banera',n:'En la bañera',c:'Sentados',r:[5,2,2],t:['para la regla'],sc:'tub',tub:1,
 B:{h:[74,42],s:[78,58],p:[90,98],l:[[124,94],[150,100]],l2:[[120,96],[146,102]],a:[[96,66],[108,60]]},
 A:{h:[110,38],s:[106,54],p:[104,92],l:[[80,88],[66,96]],l2:[[84,90],[70,98]],a:[[94,52],[84,58]]},
 d:'Los dos sentados en la bañera, ella sobre él y de frente. Relajante y muy íntima.',tip:'El agua quita lubricación: usad lubricante de silicona, que no se va con el agua.'}),
/* --- De pie --- */
P({id:'de-pie',n:'De pie, cara a cara',c:'De pie',r:[4,2,4],t:[],sc:'floor',
 A:{h:[88,30],s:[90,46],p:[92,84],l:[[92,106],[92,128]],l2:[[112,90],[110,110]],a:[[102,52],[114,44]]},
 B:{h:[120,28],s:[118,44],p:[114,84],l:[[116,106],[118,128]],l2:[[112,106],[112,128]],a:[[106,64],[96,82]]},
 d:'Los dos de pie, frente a frente, con una pierna de ella levantada alrededor de él.',tip:'Apoyarse en una pared ayuda mucho. La diferencia de altura se compensa con un escalón.'}),
P({id:'pared-frente',n:'Contra la pared, cara a cara',c:'De pie',r:[4,3,3],t:[],sc:'wall',
 A:{h:[40,30],s:[40,46],p:[42,84],l:[[42,106],[40,128]],l2:[[64,84],[70,104]],a:[[54,50],[64,44]]},
 B:{h:[72,28],s:[70,44],p:[66,84],l:[[70,106],[74,128]],l2:[[66,106],[66,128]],a:[[62,70],[64,86]]},
 d:'Ella con la espalda apoyada en la pared y una pierna levantada; él de pie frente a ella, sujetándole la pierna.',tip:'La pared da estabilidad. Ideal para un momento de pasión espontáneo.'}),
P({id:'pared',n:'De pie, desde atrás',c:'De pie',r:[2,2,3],t:[],sc:'wall',
 A:{h:[34,52],s:[46,58],p:[76,82],l:[[76,106],[74,128]],l2:[[80,106],[80,128]],a:[[30,58],[20,50]]},
 B:{h:[100,30],s:[98,46],p:[90,84],l:[[96,106],[100,128]],l2:[[92,106],[94,128]],a:[[86,64],[76,74]]},
 d:'Ella de pie, inclinada hacia delante y apoyada en la pared o un mueble; él detrás.',tip:'Perfecta para la ducha o para un momento con prisa. La mano de él puede ir al clítoris.'}),
P({id:'en-brazos',n:'Él la levanta en brazos',c:'De pie',r:[5,2,5],t:[],sc:'floor',
 B:{h:[94,30],s:[98,46],p:[98,84],l:[[100,106],[100,128]],l2:[[96,106],[94,128]],a:[[110,68],[120,82]]},
 A:{h:[120,28],s:[116,44],p:[110,80],l:[[84,86],[80,102]],l2:[[88,88],[84,104]],a:[[106,38],[96,40]]},
 d:'Él de pie la sostiene en brazos y ella le rodea la cintura con las piernas y el cuello con los brazos.',tip:'Exige fuerza: mejor apoyar la espalda de ella en una pared y hacerlo en ratos cortos.'}),
P({id:'ducha',n:'En la ducha',c:'De pie',r:[3,2,3],t:['para la regla'],sc:'shower',
 A:{h:[34,52],s:[46,58],p:[76,82],l:[[76,106],[74,128]],l2:[[80,106],[80,128]],a:[[30,58],[20,50]]},
 B:{h:[100,30],s:[98,46],p:[90,84],l:[[96,106],[100,128]],l2:[[92,106],[94,128]],a:[[94,66],[84,60]]},
 d:'Ella apoyada en la pared de la ducha y él detrás. Muy práctica con la regla.',tip:'Una alfombrilla antideslizante es la mejor inversión. Usad lubricante de silicona.'}),
/* --- Muebles --- */
P({id:'borde',n:'Al borde de la cama',c:'Muebles',r:[3,3,2],t:['embarazo'],sc:'edge',
 A:{h:[30,82],s:[44,84],p:[112,86],l:[[128,68],[138,50]],l2:[[132,70],[146,54]],a:[[54,76],[66,82]]},
 B:{h:[148,24],s:[146,40],p:[140,80],l:[[146,104],[150,128]],l2:[[142,104],[144,128]],a:[[138,58],[134,62]]},
 d:'Ella boca arriba con las caderas en el borde de la cama y él de pie en el suelo.',tip:'Muy cómoda para él y fácil de combinar con estimulación del clítoris con la mano.'}),
P({id:'borde-cintura',n:'Al borde, piernas en su cintura',c:'Muebles',r:[4,3,2],t:[],sc:'edge',
 A:{h:[30,82],s:[44,84],p:[112,86],l:[[134,80],[150,92]],l2:[[130,82],[146,96]],a:[[54,76],[66,82]]},
 B:{h:[148,24],s:[146,40],p:[140,80],l:[[146,104],[150,128]],l2:[[142,104],[144,128]],a:[[134,58],[122,80]]},
 d:'Como al borde de la cama, pero ella rodea la cintura de él con las piernas.',tip:'Más cercanía: ella puede atraerle hacia sí con las piernas.'}),
P({id:'mariposa',n:'La mariposa',c:'Muebles',r:[3,3,3],t:[],sc:'edge',
 A:{h:[30,82],s:[44,84],p:[112,86],l:[[128,62],[146,42]],l2:[[132,64],[150,46]],a:[[54,76],[66,82]]},
 B:{h:[154,22],s:[152,38],p:[144,80],l:[[150,104],[154,128]],l2:[[146,104],[148,128]],a:[[154,48],[150,42]]},
 d:'Ella al borde de la cama con las piernas apoyadas en los hombros de él, que está de pie.',tip:'Ángulo muy intenso. Un cojín bajo las caderas de ella ayuda a ajustar la altura.'}),
P({id:'mesa',n:'Sobre la mesa',c:'Muebles',r:[4,3,2],t:[],sc:'table',
 A:{h:[82,34],s:[90,48],p:[112,78],l:[[132,74],[146,90]],l2:[[128,76],[142,94]],a:[[84,66],[82,80]]},
 B:{h:[144,28],s:[142,44],p:[138,82],l:[[146,106],[150,128]],l2:[[140,106],[142,128]],a:[[130,62],[120,74]]},
 d:'Ella sentada en el borde de una mesa o encimera, reclinada hacia atrás, y él de pie frente a ella.',tip:'Comprobad que la mesa aguanta el peso. Ella puede rodearle con las piernas.'}),
P({id:'sofa',n:'En el sofá, desde atrás',c:'Muebles',r:[3,3,2],t:[],sc:'sofa',
 A:{h:[30,36],s:[40,48],p:[68,70],l:[[72,90],[98,90]],l2:[[68,92],[94,92]],a:[[26,50],[20,44]]},
 B:{h:[100,22],s:[98,38],p:[90,76],l:[[100,102],[106,128]],l2:[[96,104],[100,128]],a:[[84,56],[72,66]]},
 d:'Ella de rodillas en el sofá, apoyada en el respaldo, y él detrás, de pie.',tip:'El respaldo da apoyo a ella y la altura suele cuadrar perfecta.'}),
/* --- Atrevidas --- */
P({id:'puente',n:'El puente',c:'Atrevidas',r:[3,3,4],t:[],sc:'bed',
 A:{h:[32,92],s:[48,92],p:[96,68],l:[[118,76],[126,98]],l2:[[114,78],[120,99]],a:[[40,98],[56,100]]},
 B:{h:[146,24],s:[144,40],p:[138,76],l:[[146,99],[178,99]],l2:[[142,99],[174,100]],a:[[126,56],[106,64]]},
 d:'Ella apoya los hombros y los pies y eleva la cadera; él de rodillas, sujetándola por las caderas.',tip:'Exige fuerza en las piernas: mejor en ratos cortos y alternando con otra postura.'}),
P({id:'carretilla',n:'Carretilla',c:'Atrevidas',r:[1,1,5],t:[],sc:'floor',
 A:{h:[26,104],s:[40,102],p:[98,82],l:[[120,78],[138,72]],l2:[[118,80],[136,76]],a:[[36,114],[34,128]]},
 B:{h:[158,28],s:[156,44],p:[148,82],l:[[152,106],[156,128]],l2:[[148,106],[150,128]],a:[[144,62],[126,76]]},
 d:'Ella apoyada en las manos en el suelo y él de pie sujetándole las piernas, como en el juego de la carretilla.',tip:'Más para reírse y probar que para aguantar mucho rato. Hacedlo sobre una alfombra.'}),
P({id:'de-pie-inclinada',n:'De pie, ella inclinada',c:'Atrevidas',r:[2,2,3],t:[],sc:'floor',
 A:{h:[40,96],s:[48,84],p:[82,72],l:[[82,100],[80,128]],l2:[[86,100],[86,128]],a:[[46,104],[48,124]]},
 B:{h:[104,30],s:[102,46],p:[96,82],l:[[100,106],[104,128]],l2:[[96,106],[98,128]],a:[[94,60],[84,70]]},
 d:'Ella de pie, doblada hacia delante con las manos en el suelo o en las rodillas, y él detrás.',tip:'Ella puede doblar un poco las rodillas para estar más cómoda y regular la altura.'}),
/* --- Oral --- */
P({id:'oral-ella',n:'Sexo oral para ella',c:'Oral',r:[4,5,1],t:['más placer para ella','principiantes'],sc:'bed',
 A:{h:[30,88],s:[44,90],p:[90,90],l:[[110,70],[124,92]],l2:[[116,72],[132,94]],a:[[54,80],[64,86]]},
 B:{h:[112,84],s:[126,88],p:[166,92],l:[[182,95],[196,95]],l2:[[180,97],[194,97]],a:[[118,96],[108,94]]},
 d:'Ella tumbada boca arriba con las rodillas flexionadas y él entre sus piernas. Una de las formas más fiables de llegar al orgasmo.',tip:'Un cojín bajo las caderas de ella hace la postura más cómoda. Ritmo constante cuando algo funciona.'}),
P({id:'trono',n:'Ella sentada, él de rodillas',c:'Oral',r:[4,5,1],t:['más placer para ella'],sc:'edge',
 A:{h:[90,30],s:[92,46],p:[100,86],l:[[124,88],[128,112]],l2:[[120,90],[122,114]],a:[[84,66],[86,88]]},
 B:{h:[132,72],s:[142,82],p:[158,104],l:[[150,126],[178,128]],l2:[[154,126],[182,128]],a:[[134,96],[124,92]]},
 d:'Ella sentada en el borde de la cama o del sofá y él de rodillas en el suelo, frente a ella.',tip:'Ella puede recostarse hacia atrás sobre los codos para relajarse del todo.'}),
P({id:'sobre-el',n:'Ella sobre él (oral)',c:'Oral',r:[3,5,2],t:['más placer para ella'],sc:'bed',
 B:{h:[150,90],s:[136,91],p:[88,92],l:[[54,93],[18,94]],l2:[[56,95],[22,96]],a:[[124,80],[116,72]]},
 A:{h:[150,26],s:[150,42],p:[150,78],l:[[130,96],[112,98]],l2:[[170,96],[188,98]],a:[[140,58],[124,48]]},
 d:'Él tumbado boca arriba y ella de rodillas sobre su cara, mirando hacia el cabecero o hacia sus pies.',tip:'Ella controla la presión y el ritmo. Puede apoyarse en el cabecero.'}),
P({id:'oral-el',n:'Sexo oral para él',c:'Oral',r:[3,1,1],t:[],sc:'bed',
 B:{h:[30,90],s:[44,91],p:[92,92],l:[[126,92],[162,94]],l2:[[124,94],[158,96]],a:[[56,82],[64,88]]},
 A:{h:[96,68],s:[110,66],p:[130,80],l:[[132,99],[164,99]],l2:[[128,99],[160,100]],a:[[104,82],[100,90]]},
 d:'Él tumbado boca arriba y ella de rodillas a su lado o entre sus piernas.',tip:'Ella marca el ritmo. Usar la mano a la vez ayuda y descansa.'}),
P({id:'oral-el-pie',n:'Oral para él, de pie',c:'Oral',r:[3,1,2],t:[],sc:'floor',
 B:{h:[132,28],s:[130,44],p:[126,82],l:[[130,106],[134,128]],l2:[[126,106],[126,128]],a:[[118,62],[112,74]]},
 A:{h:[108,80],s:[98,92],p:[86,108],l:[[96,128],[66,128]],l2:[[92,128],[62,129]],a:[[106,106],[116,96]]},
 d:'Él de pie y ella de rodillas frente a él, sobre un cojín.',tip:'Un cojín bajo las rodillas de ella es imprescindible. Ella marca el ritmo.'}),
P({id:'69',n:'69',c:'Oral',r:[3,4,2],t:[],sc:'top',
 A:{h:[38,56],s:[52,58],p:[98,62],l:[[126,58],[154,60]],l2:[[124,64],[152,68]],a:[[48,70],[40,74]]},
 B:{h:[162,84],s:[148,82],p:[102,78],l:[[74,82],[46,80]],l2:[[76,76],[48,74]],a:[[152,68],[160,64]]},
 d:'Los dos a la vez, en direcciones opuestas. Uno encima del otro o ambos de lado.',tip:'De lado es más cómodo y nadie carga peso. Si cuesta concentrarse en las dos cosas, turnaos.'})
];
M.POS_TAGS=['más placer para ella','principiantes','para la regla','embarazo','si hay dolor'];
})(window.MAREA);
