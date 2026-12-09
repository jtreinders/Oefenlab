/* Alleen Scheidingsmethoden: macro-opstellingen. De signalen voor het
   deeltjesbeeld, de ruimteweergave en de genummerde vragen blijven gelijk. */
{
  const glas = '#d9edf5', rand = '#426176', licht = '#faffff', metaal = '#768898';
  const peil = t => Math.max(0, Math.min(1, t || 0));
  const pad = (d, vulling='none', lijn=rand, dikte=2) =>
    `<path d="${d}" fill="${vulling}" stroke="${lijn}" stroke-width="${dikte}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const werkbank = () => `<path d="M12 275H324L338 285H0Z" fill="#e2e8ec"/><path d="M0 285H338V291H0Z" fill="#c6d3db"/>`;
  const statiefScheid = (x, y=28) =>
    `<ellipse cx="${x+6}" cy="280" rx="33" ry="5" fill="#b3c2ca" opacity=".55"/>
    <rect x="${x-23}" y="267" width="56" height="13" rx="4" fill="${metaal}" stroke="#475969"/>
    <rect x="${x-3}" y="${y}" width="7" height="${269-y}" rx="3.5" fill="#c4d2da" stroke="#516878" />
    ${pad(`M${x-1} ${y+4}V265`, 'none', '#eff6f8', 1)}`;
  const klem = (x1,y1,x2,y2) =>
    `${pad(`M${x1} ${y1}L${x2} ${y2}`, 'none', '#526b7a', 8)}
    ${pad(`M${x1} ${y1-1}L${x2} ${y2-1}`, 'none', '#adbfca', 3)}
    <circle cx="${x1}" cy="${y1}" r="5" fill="#536976" stroke="#eef5f8"/>`;
  const leider = (d,x,y,tekst,anker) => pad(d,'none','#526879',1.25)+lbl(x,y,tekst,anker);
  const druppel = (x,y,kleur,maat=3.5) =>
    `<path d="M${x} ${y-maat*1.65}q${maat*1.85} ${maat*2.35} 0 ${maat*2.55}q${-maat*1.85} -.2 0 ${-maat*2.55}Z" fill="${kleur}" stroke="#578ca9" stroke-width=".8"/>`;

  Object.assign(APP,{
    filtreren(o={}) {
      const t=peil(o.t), N=o.nums, mengsel=o.liq||'#d8c6a7', filtraat=o.filt||'#bcddeb', residu=o.res||'#ad8e61';
      const bodem=269, niveau=bodem-64*t, links=111+Math.max(0,251-Math.max(niveau,215))*11/36, rechts=294-links;
      const trechter='M77 67L138 137V174Q147 178 156 174V137L217 67';
      const opvang='M122 187V215L109 251Q105 273 120 274H174Q189 273 185 251L172 215V187';
      const markeringen=[228,238,248,258].map((y,i)=>pad(`M${128-i*2} ${y}h${i%2?7:4}`,'none','#638096',1.3)).join('');
      return `<svg viewBox="0 14 338 280" role="img" ${ruimteSpec('filtreren',o)} data-proefbeeld="filtreren" aria-label="Filtreeropstelling met filterpapier, trechter en opvangkolf">
        ${werkbank()}${statiefScheid(47,32)}${klem(47,117,129,117)}
        <ellipse cx="145" cy="117" rx="27" ry="7" fill="none" stroke="#607481" stroke-width="4"/>
        ${pad(trechter,glas)}<ellipse cx="147" cy="67" rx="70" ry="12" fill="#e5f4f9" stroke="${rand}" stroke-width="2"/>
        ${pad('M85 67Q147 54 209 67L150 133H144Z','#f4e9d2','#ad9b7d',1.55)}
        <ellipse cx="147" cy="67" rx="60" ry="8" fill="#fffaf0" stroke="#ad9b7d" stroke-width="1.2"/>
        ${pad('M90 73L145 131M204 73L149 131','none','#dacbae',1.2)}
        ${t<1?pad(`M${99+41*t} ${76+42*t}Q147 ${70+47*t} ${195-41*t} ${76+42*t}L149 129H145Z`,mengsel,'none'):''}
        ${t>0&&residu!=='rgba(0,0,0,0)'?`<g data-fase="residu">${pad('M128 111Q144 104 166 111L150 130H144Z',residu,'none')}
          ${[[142,115],[148,112],[153,119],[146,124],[138,112],[158,112]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1.5" fill="#60492f" opacity=".5"/>`).join('')}</g>`:''}
        ${pad('M80 71L140 137V171M213 72L154 138','none',licht,2)}
        ${pad('M136 123Q147 129 158 123','none','#607481',3)}
        ${pad(opvang,'#f3f9fc')}<ellipse cx="147" cy="187" rx="25" ry="5" fill="#e5f4f9" stroke="${rand}" stroke-width="1.7"/>
        ${t>0?`<g data-fase="filtraat">${pad(`M${links} ${niveau}Q147 ${niveau-4} ${rechts} ${niveau}L182 259Q182 270 173 270H121Q112 270 112 259Z`,filtraat,'none')}${pad(`M${links} ${niveau}Q147 ${niveau+4} ${rechts} ${niveau}`,'none','#608ba3',1)}</g>`:''}
        ${pad('M126 193V214L114 249M178 253Q180 266 172 267','none',licht,2.7)}${markeringen}
        ${t>0&&t<1?druppel(147,179+(t*6%1)*Math.max(7,niveau-188),filtraat):''}
        ${o.labels&&!N?leider('M218 53H204L187 63',222,57,'filterpapier')+leider('M224 105H187L158 114',228,109,'residu')+leider('M224 149H177L156 155',228,153,'trechter')+leider('M219 242H186L171 249',223,246,'filtraat'):''}
        ${N?numTag(211,55,N[0])+numTag(172,109,N[1])+numTag(162,248,N[2])+numTag(182,149,N[3]):''}
      </svg>`;
    },
    destilleren(o={}) {
      const t=peil(o.t), N=o.nums, temp=o.temp, koel='#bee2f0', uit='#b7dbea';
      const kolf='M68 106V130C68 139 42 150 41 181C40 206 57 225 80 225C103 225 120 204 119 181C118 150 92 139 92 130V106';
      const padVanDamp='M88 96L273 163Q279 165 279 176V189';
      const opvang='M266 189V219L251 259Q247 275 260 275H298Q311 275 307 259L292 219V189';
      const niveau=271-38*t, linker=253+(270-niveau)*.31, rechter=558-linker;
      const cel=199+10*t;
      return `<svg viewBox="0 15 338 279" role="img" ${ruimteSpec('destilleren',o)} data-proefbeeld="destilleren" aria-label="Destilleeropstelling met verwarmde kolf, thermometer, waterkoeler en opvangkolf">
        ${werkbank()}${statiefScheid(27,59)}${statiefScheid(227,151)}
        ${klem(27,119,70,119)}${klem(227,159,232,140)}
        <rect x="44" y="249" width="72" height="28" rx="5" fill="#586a7a" stroke="#314854" stroke-width="2"/>
        <ellipse cx="80" cy="219" rx="42" ry="12" fill="#9baebb" stroke="#415867" stroke-width="2"/>
        ${pad(kolf,'#e5f2f8')}
        ${pad(`M${43+t*4} ${cel}Q80 ${cel-6} ${117-t*4} ${cel}C108 228 54 228 ${43+t*4} ${cel}Z`,o.liq||'#d6a47e','none')}
        ${pad(`M${43+t*4} ${cel}Q80 ${cel+6} ${117-t*4} ${cel}`,'none','#916849',1.1)}
        ${pad('M63 150Q50 162 48 183M104 198Q99 209 92 212','none',licht,3)}
        ${pad('M39 219Q80 239 121 219L113 245Q110 253 98 254H62Q50 253 47 245Z','#c9d4db','#475b6b')}
        ${pad('M47 229Q80 245 113 229','none','#e5ecef',2)}
        <circle cx="100" cy="265" r="5" fill="#c3d0d5" stroke="#354d5b"/>
        <rect x="55" y="263" width="10" height="4" rx="2" fill="${t>0?'#ffcd79':'#9dabb5'}"/>
        ${pad('M68 111V87Q68 83 73 83H92V111Z',glas)}
        <rect x="68" y="77" width="24" height="10" rx="2" fill="#a88a64" stroke="#665641" stroke-width="1.2"/>
        ${pad('M80 43V95','none','#617689',6)}${pad('M80 43V95','none','#f8fafc',3)}
        ${pad(`M80 ${93-(temp!=null?Math.min(47,temp*.42):16)}V94`,'none','#b92836',2)}
        <circle cx="80" cy="94" r="3.6" fill="#b92836"/>
        ${temp!=null?`<text x="96" y="61" font-size="13" font-weight="700" fill="#9d2937">${nl(temp,0)} °C</text>`:''}
        ${pad(padVanDamp,'none',rand,12)}${pad(padVanDamp,'none',licht,8.5)}
        ${pad('M139 103V77Q139 71 133 71H122M237 156V190Q237 196 231 196H219','none','#4e86a1',9)}
        ${pad('M139 103V77Q139 71 133 71H122M237 156V190Q237 196 231 196H219','none',koel,5.5)}
        <g transform="translate(134 112) rotate(20)">
          <rect x="0" y="-13" width="123" height="26" rx="5" fill="${koel}" stroke="${rand}" stroke-width="2"/>
          ${pad('M5 -9H117M5 9H117','none',licht,1.3)}
          ${pad('M0 0H123','none',rand,9)}${pad('M0 0H123','none',licht,6)}
          ${pad('M100 8H23l4 -2m-4 2l4 2','none','#3d7c9c',1.5)}
        </g>
        ${t>0?`<g data-fase="damp-condensatie">${[0,1,2,3].map(i=>{
          const x=99+(t*225+i*40)%166;
          return x<152?`<circle cx="${x}" cy="${96+(x-88)*.363}" r="2" fill="#728696"/>`:druppel(x,96+(x-88)*.363,'#67acd1',2.45);
        }).join('')}</g>`:''}
        ${pad(opvang,'#f2f9fb')}<ellipse cx="279" cy="189" rx="13" ry="4" fill="#edf8fc" stroke="${rand}" stroke-width="1.5"/>
        ${t>0?`<g data-fase="destillaat">${pad(`M${linker} ${niveau}Q279 ${niveau-4} ${rechter} ${niveau}L304 262Q307 272 297 272H261Q251 272 254 262Z`,uit,'none')}${pad(`M${linker} ${niveau}Q279 ${niveau+4} ${rechter} ${niveau}`,'none','#608ba3',1)}</g>`:''}
        ${pad('M270 199V219L257 256M302 262Q304 268 295 269','none',licht,2.4)}
        ${t>0&&t<1?druppel(279,197+(t*7%1)*Math.max(8,niveau-205),uit,2.7):''}
        ${o.labels&&!N?leider('M85 30H77V41',89,34,'thermometer')+leider('M200 84H184L179 116',204,88,'koelwater')
          +leider('M67 207L40 224L28 234',12,248,'residu')+leider('M265 251H238L236 242',232,240,'destillaat','end'):''}
        ${N?numTag(65,49,N[0])+numTag(189,103,N[1])+numTag(280,253,N[2])+numTag(61,205,N[3])+numTag(79,262,N[4]):''}
      </svg>`;
    },
  });
  // Vergroten schuift alleen het beeld; de lopende proef wordt niet herstart.
  if(typeof document!=='undefined'){
    const view=document.querySelector('#view'), kaart=view.closest('.viewer-card');
    const knop=document.createElement('button');
    knop.id='scheidings-zoom';
    knop.type='button';
    knop.className='chipbtn';
    knop.textContent='Grote opstelling';
    knop.setAttribute('aria-controls',view.id);
    const vergroot=groot=>{
      kaart.toggleAttribute('data-opstelling-groot',groot);
      knop.setAttribute('aria-pressed',String(groot));
    };
    vergroot(false);
    knop.onclick=()=>vergroot(!kaart.hasAttribute('data-opstelling-groot'));
    kaart.querySelector('.ol-uitleg-frame').before(knop);
    const toon=showView;
    showView=v=>{
      vergroot(false);
      toon(v);
      const toelichting=kaart.querySelector('#caption .small');
      if(toelichting?.textContent==='Links de opstelling, rechts ingezoomd op de deeltjes.') {
        toelichting.textContent='In het dubbelbeeld zie je links de opstelling en rechts de deeltjes.';
      }
    };
  }

}
