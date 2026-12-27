// Draws the landmark of each region, and the Library, as small SVG files.
// Every drawing uses a 300 by 260 box and stands on y=250, so they share a ground.
// Run: node scripts/generate-landmarks.mjs
import { mkdirSync, writeFileSync } from 'node:fs'

const P=(d,f,x='')=>`<path d="${d}" fill="${f}" ${x}/>`,R=(x,y,w,h,f,r=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" rx="${r}"/>`,C=(x,y,r,f)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`;
const L=(d,c,w=2)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
// four-centred arch opening
const arch=(cx,w,top,bot,f)=>{const h=w/2,s=top+w*.62;return P(`M${cx-h} ${bot}V${s}C${cx-h} ${s-w*.3} ${cx-h*.5} ${top+w*.16} ${cx} ${top}C${cx+h*.5} ${top+w*.16} ${cx+h} ${s-w*.3} ${cx+h} ${s}V${bot}Z`,f)};
const dome=(cx,base,r,a,b)=>{const h=r*2.05;return P(`M${cx-r*.8} ${base}C${cx-r*1.45} ${base-h*.42} ${cx-r*.62} ${base-h*.74} ${cx} ${base-h}C${cx+r*.62} ${base-h*.74} ${cx+r*1.45} ${base-h*.42} ${cx+r*.8} ${base}Z`,a)+P(`M${cx+r*.1} ${base-h*.95}C${cx+r*.68} ${base-h*.72} ${cx+r*1.45} ${base-h*.42} ${cx+r*.8} ${base}H${cx+r*.25}C${cx+r*.85} ${base-h*.4} ${cx+r*.4} ${base-h*.7} ${cx+r*.1} ${base-h*.95}Z`,b)+R(cx-r*.86,base-3,r*1.72,7,b,2)+L(`M${cx} ${base-h}v${-r*.42}`,'#F7B21A',2.6)+C(cx,base-h-r*.46,3,'#F7B21A')};
const cren=(x,y,w,n,f,h=8)=>{const s=w/(n*2-1);return Array.from({length:n},(_,i)=>P(`M${x+i*2*s} ${y+1}v${-h*.6}l${s/2} ${-h*.4}l${s/2} ${h*.4}v${h*.6}z`,f)).join('')};
const pine=(x,b,h,a,c)=>[0,1,2].map(i=>P(`M${x} ${b-h+i*h*.2}L${x+h*(.14+i*.05)} ${b-h*.5+i*h*.2}H${x-h*(.14+i*.05)}Z`,a)+P(`M${x} ${b-h+i*h*.2}L${x+h*(.14+i*.05)} ${b-h*.5+i*h*.2}H${x}Z`,c)).join('')+R(x-2,b-h*.12,4,h*.12,'#4a2a1a');
const lit='#FFC93C';
const ART={
punjab(){let s='';const a='#E4573D',b='#C23E2C',w='#FFF0DC',v='#F3CDB4';
 for(const x of[24,276]){s+=P(`M${x-11} 250L${x-8} 78H${x+8}L${x+11} 250Z`,a)+P(`M${x} 78H${x+8}L${x+11} 250H${x}Z`,b);for(const y of[200,150,104])s+=R(x-13,y,26,6,w,2);s+=R(x-12,72,24,8,w,2)+[-7,0,7].map(d=>R(x+d-1.4,56,2.8,16,a)).join('')+R(x-11,52,22,5,w,2)+dome(x,52,9,w,v)}
 s+=dome(92,166,23,w,v)+dome(208,166,23,w,v);
 s+=R(44,166,212,84,a)+R(150,166,106,84,b,0).replace('/>',' opacity=".35"/>')+cren(44,166,212,17,w,9)+R(44,170,212,4,w);
 for(const x of[62,86,214,238]){s+=arch(x,17,188,250,w)+arch(x,12,194,250,'#5a1420')}
 s+=dome(150,124,31,w,v)+R(112,124,76,126,a)+R(150,124,38,126,b).replace('/>',' opacity=".4"/>')+cren(112,124,76,7,w,9)+R(112,128,76,4,w)+R(120,138,60,112,w)+R(124,142,52,108,a)+arch(150,46,150,250,w)+arch(150,38,157,250,'#5a1420')+arch(150,18,198,250,lit);
 for(const x of[112,188])s+=R(x-4,112,8,138,w,2)+dome(x,112,6,w,v);return s},
sindh(){let s='';const a='#D98A45',b='#B7642D',c='#F0B36B',d='#8E3B22';
 // palm
 s+=L('M36 250C40 214 34 190 44 156','#7a4526',6)+[[-34,6],[-26,-14],[-6,-24],[18,-20],[32,-4],[30,14]].map(([x,y])=>P(`M44 156Q${44+x*.5} ${156+y-10} ${44+x} ${156+y+8}Q${44+x*.4} ${156+y+4} 44 156Z`,'#1D8A5B')).join('');
 // The stupa is drawn larger than its first outline, to stand level with its neighbours.
 s+='<g transform="translate(166 250) scale(1.14 1.2) translate(-166 -250)">';
 s+=P('M64 250V214H86V190H110V168H212V190H238V214H266V250Z',a)+P('M150 168H212V190H238V214H266V250H150Z',b);
 for(const[y,x0,x1]of[[178,112,210],[200,88,236],[208,88,236],[224,66,264],[236,66,264]])s+=L(`M${x0} ${y}H${x1}`,d,1.3);
 for(let y=170,k=0;y<250;y+=8,k++)for(let x=72+(k%2)*9;x<262;x+=18)if((y>214||x>90&&x<234)&&(y>190||x>112&&x<208))s+=L(`M${x} ${y+1}v5`,d,1.1);
 s+=P('M134 250L144 168H168L178 250Z',c);for(let i=0;i<9;i++)s+=L(`M${143-i*1.1} ${174+i*9}h${26+i*2.2}`,d,1.6);
 s+=R(104,160,116,9,c,1)+P('M118 160V120C118 98 134 84 158 82C184 80 206 94 206 118V160Z',a)+P('M158 82C184 80 206 94 206 118V160H166C178 134 176 100 158 82Z',b)+P('M132 92L146 74L158 84L170 70L186 90Z',c);
 for(const y of[108,122,136,150])s+=L(`M118 ${y}H206`,d,1.3);s+='<g data-door="">'+arch(162,20,128,160,d)+'</g></g>';return s},
balochistan(){let s='';const a='#F2791F',b='#C9520F',k='#2B0E08',c='#FFE3C2',g='#1E7A55';
 s+=pine(24,250,120,g,'#155c40')+pine(280,250,104,g,'#155c40');
 s+=R(46,226,208,24,'#B9A08C')+R(46,226,208,5,c);
 s+=P('M34 118L58 88H242L266 118Z',k)+P('M108 96L150 46L192 96Z',k)+P('M120 92L150 57L180 92Z',a)+C(150,79,7,lit)+L('M150 46v-14',k,3)+C(150,30,3.5,lit);
 s+=R(52,118,196,108,b)+R(60,124,180,44,'#7a2b0c')+R(60,178,180,48,'#7a2b0c');
 for(let i=0;i<7;i++){const x=70+i*26.6;if(i===3)continue;s+=R(x-7,132,14,30,lit,1)+R(x-7,188,14,38,i%2?lit:c,1)+L(`M${x} 132v30M${x-7} 147h14M${x} 188v38`,b,1.5)}
 s+=R(44,168,212,10,a)+R(44,114,212,8,a);for(let i=0;i<9;i++)s+=R(48+i*24.8,120,5,106,a);
 for(let x=54;x<248;x+=7)s+=R(x,156,2,12,a);s+=R(52,154,196,3,c)
 s+=R(132,118,36,108,b)+arch(150,26,128,166,lit)+arch(150,28,182,226,k)+arch(150,20,190,226,lit);
 s+=[0,1,2,3].map(i=>R(128-i*5,226+i*6,44+i*10,6,i%2?'#d8c4b0':c)).join('');return s},
kp(){let s='';const a='#F2B84B',b='#D08A2B',m='#C9187F',t='#12B5C0',d='#5a0f43';
 for(const[x,o]of[[56,0],[244,1]]){s+=P(`M${x-40} 250L${x-31} 104H${x+31}L${x+40} 250Z`,a)+P(`M${x} 104H${x+31}L${x+40} 250H${x+4}Z`,b)+R(x-36,96,72,10,m,2)+cren(x-34,96,68,6,a,14);for(const y of[136,182,222])s+=R(x-35-(y-136)*.06,y,70+(y-136)*.12,5,m);s+=arch(x,12,148,174,d)+arch(x-18,8,194,212,d)+arch(x+18,8,194,212,d)+R(x-13,62,26,20,a)+R(x,62,13,20,b)+R(x-16,58,32,6,t,2)+dome(x,58,11,t,'#0a7c88')}
 s+=R(90,122,120,128,a)+R(150,122,60,128,b).replace('/>',' opacity=".55"/>')+R(86,114,128,10,m,2)+cren(88,114,124,10,a,13);
 s+=R(98,130,104,14,t);for(let i=0;i<7;i++)s+=P(`M${100+i*15} 137l5-5 5 5-5 5z`,i%2?m:'#fff');
 s+=arch(150,84,152,250,'#fff')+arch(150,74,160,250,m)+arch(150,64,168,250,'#2a0a2a')+P('M118 250L150 206L182 250Z',lit).replace('/>',' opacity=".85"/>');return s},
gb(){let s='';const r='#6A55B8',r2='#4B3897',w='#F7F3FF',v='#CFC3EE',k='#4a2a1a',sk='#7FC4F5';
 s+=P('M0 214L70 84L108 134L168 34L226 122L252 92L300 180V250H0Z',sk)+P('M168 34L226 122L252 92L300 180V250H190Z','#5AA6E0')+P('M168 34L146 71L160 66L170 82L182 64L196 76Z','#fff')+P('M70 84L54 114L68 106L78 116L88 107Z','#fff');
 s+=P('M22 250L52 196L96 186L120 172L212 168L248 190L284 250Z',r)+P('M168 170L212 168L248 190L284 250H190Z',r2)+L('M70 250L96 206M130 250L142 200M214 250L204 204',r2,3);
 s+=R(84,128,60,62,w)+R(144,112,72,64,w)+R(180,112,36,64,v)+R(108,96,52,40,w)+R(136,96,24,40,v)+R(206,136,34,48,v);
 for(const[x,y,W]of[[80,122,68],[140,106,80],[104,90,60],[202,130,42]])s+=R(x,y,W,7,k,1);
 for(let x=84;x<214;x+=10)s+=R(x,x<144?129:113,3,4,k);
 // bay windows
 s+=R(90,146,26,24,k,1)+[92,101,110].map(x=>R(x,150,4.5,13,lit)).join('')+P('M88 146h30l-4-7h-22z','#6d4127')+R(156,128,32,26,k,1)+[159,168,177].map(x=>R(x,132,6,15,lit)).join('')+P('M153 128h38l-5-8h-28z','#6d4127')+[122,196].map((x,i)=>arch(x+2,11,i?150:146,i?168:166,k)).join('')+R(118,106,9,12,lit)+R(140,106,9,12,lit)+R(216,150,9,12,lit);
 for(const y of[176,186])s+=L(`M86 ${y}H142`,'#a68b6d',2);return s},
ajk(){let s='';const a='#C2527F',b='#8E2F5E',c='#F0B9C4',d='#4A1031',g='#D9A441',f='#2C7A5C';
 s+=P('M0 206C50 150 90 176 132 146C180 112 220 156 300 128V250H0Z','#5a2a55')+pine(28,250,112,f,'#1f5c45')+pine(60,250,78,f,'#1f5c45')+pine(270,250,122,f,'#1f5c45');
 s+=P('M84 250V104L98 92H202L216 104V250Z',a)+P('M150 92H202L216 104V250H150Z',b);
 s+=P('M92 92L108 74L122 84L140 62L160 80L178 66L196 92Z',c);
 for(let y=112,k=0;y<244;y+=14,k++){s+=L(`M84 ${y}H216`,d,1.1);for(let x=94+(k%2)*11;x<214;x+=22)s+=L(`M${x} ${y}v13`,d,1.1)}
 s+=P('M108 236V146L150 100L192 146V236Z',c)+P('M116 236V150L150 112L184 150V236Z',b);
 // trefoil doorway
 s+=P('M126 236V176C116 170 118 156 130 156C130 138 170 138 170 156C182 156 184 170 174 176V236Z',g)+P('M133 236V174C125 170 126 162 136 162C137 148 163 148 164 162C174 162 175 170 167 174V236Z',d)+P('M138 236V186q12-20 24 0V236Z',lit).replace('/>',' opacity=".9"/>');
 s+=[0,1,2].map(i=>R(100-i*9,236+i*5,100+i*18,5,i%2?c:g)).join('');return s},
islamabad(){let s='';const w='#FFFFFF',v='#BFD0FA',m='#7FA3F2',d='#1648C4',k='#0B2370';
 s+=P('M0 214C46 150 84 184 120 146C168 112 226 142 300 186V250H0Z','#2F9C7A').replace('/>',' opacity=".85"/>');
 const mn=(x,t,z)=>P(`M${x-5*z} 250L${x-4*z} ${t+30}L${x} ${t}L${x+4*z} ${t+30}L${x+5*z} 250Z`,w)+P(`M${x} ${t}L${x+4*z} ${t+30}L${x+5*z} 250H${x}Z`,m)+R(x-6.5*z,t+44,13*z,5,v,1)+L(`M${x} ${t}v-9`,lit,2);
 s+=mn(86,52,.8)+mn(214,52,.8);
 s+=P('M150 88L246 236H54Z',v)+P('M150 88L54 236L104 236L142 132Z',w)+P('M150 88L246 236L196 236L158 132Z',m)+P('M150 120L200 236H100Z',d)+[112,122,132,142,158,168,178,188].map(x=>L(`M150 122L${x} 236`,v,1.8)).join('')+P('M150 166L176 236H124Z',lit)+L('M150 166V236M138 200L134 236M162 200L166 236',k,2);
 s+=L('M150 88V74',lit,2.6)+P('M150 62a7 7 0 1 0 5 12a8.500 8.500 0 0 1-5-12z',lit);
 s+=R(36,236,228,7,w,1)+R(24,243,252,7,v,1)+mn(34,26,1.15)+mn(266,26,1.15);return s},
library(){let s='';const w='#FFFDF6',v='#E3E8D8',k='#0B3A29';const X=x=>8+x*.158,Y=y=>250-(548-y)*.36;
 const W=[[188,244],[443,505],[541,608],[825,895],[921,991],[1213,1286],[1317,1388],[1613,1684]];
 s+=R(X(130),Y(206),X(1716)-X(130),250-Y(206),w)+R(X(152),Y(70),X(1724)-X(152),Y(180)-Y(70),w);
 // Light from the left: a shaded right side, wall panels, and shadows under the roof and canopy.
 const sh=(x,y,w,h,o)=>R(x,y,w,h,'#5B7F74').replace('/>',` opacity="${o}"/>`);
 s+=sh(X(1130),Y(70),X(1724)-X(1130),Y(180)-Y(70),.2)+sh(X(1130),Y(206),X(1716)-X(1130),250-Y(206),.2)+sh(X(1500),Y(70),X(1724)-X(1500),Y(180)-Y(70),.16)+sh(X(1500),Y(206),X(1716)-X(1500),250-Y(206),.16);
 for(const x of[330,680,1100,1460])s+=L(`M${X(x)} ${Y(74)}V${Y(172)}M${X(x)} ${Y(212)}V250`,'#C9D3C2',.9);
 s+=sh(X(152),Y(70),X(1724)-X(152),3,.3)+sh(X(130),Y(207),X(1716)-X(130),7,.42);
 const cx=X(894),rx=584*.158,ry=183*.36;s+=P(`M${cx-rx-5} 250A${rx+5} ${ry+5} 0 0 1 ${cx+rx+5} 250Z`,'#C3D0C0')+P(`M${cx-rx} 250A${rx} ${ry} 0 0 1 ${cx+rx} 250Z`,k);
 s+='<g data-lit="">';const col=['#F7B21A','#F0614F','#7FA3F2','#C9187F','#fff','#12B5C0','#F2791F'];for(let i=0;i<15;i++){const x=cx-rx+8+i*11.3,t=Math.sqrt(Math.max(0,1-((x+4.5-cx)/rx)**2))*ry-5-(i*5%3)*4;if(t>4)s+=R(x,250-t,9,t,col[i%7])}s+='</g>';
 for(const[a,b]of W)s+=R(X(a),Y(112),X(b)-X(a),18,lit)+R(X(a)-1,Y(238),X(b)-X(a),24,lit);
 s+=R(X(22),Y(178),X(1784)-X(22),11,v)+R(X(22),Y(178)+8,X(1784)-X(22),3,'#A9BBAC');for(const[a,b]of W){const c=X((a+b)/2);s+=R(c-10,Y(163),20,16,w,1)+P(`M${c-7} ${Y(209)}a7 9 0 0 1 14 0z`,'#a9bea6')}
 s+=`<text x="150" y="${Y(338)}" text-anchor="middle" font-family="Georgia,serif" font-weight="700" font-size="10.500" fill="${k}">NATIONAL LIBRARY OF PAKISTAN</text>`;return s}};

const names = { punjab: 'punjab', sindh: 'sindh', balochistan: 'balochistan', kp: 'khyber-pakhtunkhwa', gb: 'gilgit-baltistan', ajk: 'azad-jammu-kashmir', islamabad: 'islamabad', library: 'library' }
const out = new URL('../frontend/public/images/landmarks/', import.meta.url)
mkdirSync(out, { recursive: true })
const dim = (hex) => '#' + [[1, .36, 6], [3, .46, 12], [5, .54, 20]].map(([at, share, lift]) => Math.round(parseInt(hex.slice(at, at + 2), 16) * share + lift).toString(16).padStart(2, '0')).join('')
/** The same drawing after dark: walls take the colour of the night, while lamps, sign and shelves stay bright. */
function night(art) {
  return art
    .replace(/(<g data-door="">.*?fill=")#[0-9a-f]{6}/is, `$1${lit}`)
    .split(/(<g data-lit="">.*?<\/g>)/s)
    .map((part) => part.startsWith('<g data-lit') ? part : part
      .replace(/(<text[^>]*fill=")#[0-9a-f]{6}/gi, '$1#ffe9b0')
      .replace(/(fill|stroke)="(#[0-9a-f]{6}|#fff)"/gi, (whole, kind, colour) => {
        const full = colour.length === 4 ? '#ffffff' : colour
        return [lit.toLowerCase(), '#f7b21a', '#ffe9b0'].includes(full.toLowerCase()) ? whole : `${kind}="${dim(full)}"`
      }))
    .join('')
}
const save = (name, art) => writeFileSync(new URL(`${name}.svg`, out), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 260">${art}</svg>\n`)
for (const [key, name] of Object.entries(names)) {
  const art = ART[key]()
  save(name, art)
  save(name + '-night', night(art))
}
