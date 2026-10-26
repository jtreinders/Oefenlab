def patch(p):
    p=p.replace("function flash(id){const e=keyEls[id];", "function flash(id){Object.values(keyEls).forEach(k=>k.classList.remove('flash'));const e=keyEls[id];")
    # Dedicated plus scientific notation: a structured mantissa and integer exponent.
    p=p.replace("const functions=['sqrt'", "const functions=['scin','sqrt'")
    p=p.replace("const names=['sqrt'", "const names=['scin','sqrt'")
    p=p.replace('(?:randint|random|mixed|', '(?:scin|randint|random|mixed|')
    p=p.replace('const arity={frac:2,', 'const arity={scin:2,frac:2,')
    p=p.replace("if(name==='frac')", "if(name==='scin'){if(!Number.isInteger(args[1].v)||Math.abs(args[1].v)>99)throw Error('Math ERROR');return op(args[0],op(Value.int(10),args[1],'^'),'*');}\n if(name==='frac')")
    p=p.replace("if(n.name==='frac'&&fields.length===2)", "if(n.name==='scin'&&fields.length===2){e=span('math-row');e.append(fields[0],span('','×10'));const exponent=span('math-power');exponent.append(fields[1]);e.append(exponent);}\n    else if(n.name==='frac'&&fields.length===2)")
    p=p.replace("else if(id==='exp'){if(s.expMode==='power')insert('×10^(□)',5);else if(!s.done&&/\\d$/.test(s.text.slice(0,s.cursor)))insert('E');else unsupported('Wetenschappelijke notatie met dit argument');}","else if(id==='exp')scientificInput();")
    p=p.replace("function clear(){", """function scientificInput(){
 if(s.expMode==='power'){insert('×10^(□)',5);return;}
 if(s.inputMode==='line'&&!s.done&&/\d$/.test(s.text.slice(0,s.cursor))){insert('E');return;}
 snapshot();if(s.done){s.text='Ans';s.cursor=3;s.done=false;}
 const end=s.cursor,start=editor.operandStart(s.text,end),mantissa=s.text.slice(start,end);
 if(!mantissa||mantissa.includes('□')){notice('Voer eerst het getal vóór ×10ⁿ in.');return;}
 const text='scin('+mantissa+';□)';s.text=s.text.slice(0,start)+text+s.text.slice(end);s.cursor=start+text.length-2;s.result=null;
}
function standardMode(){return s.result?.n!==null&&s.result?.d!==1n&&Math.abs(s.result?.v)>1?s.fractionForm:'fraction';}
function toggleFormat(){if(!s.result||s.result.pair)return;s.engActive=false;s.engExponent=null;s.mode=['fraction','mixed'].includes(s.mode)?'decimal':standardMode();close();}
function clear(){""")
    p=p.replace("if(s.result)s.mode=s.mode==='fraction'?'decimal':'fraction';", "toggleFormat();")
    p=p.replace("else if(s.result)s.mode=s.mode==='fraction'?'decimal':'fraction';", "else toggleFormat();")
    p=p.replace("['Wiskundig',()=>{s.mode='fraction';close();}]", "['Wiskundig',()=>{s.mode=standardMode();close();}]")
    p=p.replace("'START · prototype'","'START'")
    p=p.replace("'GIDS · beperkte lijst'","'GIDS'")
    p=p.replace("status.textContent=(s.shift?'SHIFT  ':'')+s.angle+'  '+s.mode.toUpperCase()", "status.textContent=(s.shift?'SHIFT  ':'')+s.angle+'  '+({decimal:'',fraction:'',mixed:'',fix:'FIX',sci:'SCI',eng:'ENG',dms:'°′″'}[s.mode]||'')")
    p=p.replace("if(s.menu){\n  if(s.menu.kind==='contrast'){const d=", "if(s.menu){\n  status.textContent=s.menu.title;\n  if(s.menu.kind==='contrast'){const d=")
    p=p.replace("notice('Berekend. Nog geen volledige CASIO-compatibiliteit; zie het dekkingsrapport.');", "notice('Berekend. Gebruik FORMAT voor een andere antwoordvorm.');")
    p=p.replace("notice('Statistiekeditor toegevoegd; toets- en schermgelijkheid nog niet volledig geverifieerd.');", "notice('Voer een getal in en druk op EXE. Na alle gegevens druk je op OK voor de resultaten.');")
    # Native keyboard focus on a calculator button must activate that button, not EXE.
    p=p.replace("if(['BUTTON','SUMMARY'].includes(e.target.tagName)&&['Enter',' '].includes(e.key)&&!e.target.dataset.key)return;", "if(['BUTTON','SUMMARY'].includes(e.target.tagName)&&['Enter',' '].includes(e.key))return;")
    # Natural exponent field needs a right arrow; line input exits it on operators.
    p=p.replace("else if(/^\\d$/.test(id))insert(id);", """else if(/^\\d$/.test(id))insert(id);""")
    p=p.replace("// The parser records only implicit products in a division's denominator.", """// Keep each scientific-notation value visibly grouped in a larger expression.
 for(const node of editor.structure(s.text).filter(n=>n.name==='scin')){
  if((node.start>0||node.end<s.text.length)&&!(s.text[node.start-1]==='('&&s.text[node.end]===')'))grouping.push([node.start,node.end]);
 }
 // The parser records only implicit products in a division's denominator.""")
    # Familiar mathematical inverse-trig labels instead of parser names.
    p=p.replace("n.name+'('", "({asin:'sin⁻¹',acos:'cos⁻¹',atan:'tan⁻¹'}[n.name]||n.name)+'('")
    p=p.replace("output=output.replace(/\\B(?=(\\d{3})+(?:,|$))/g,'\\u2009');", "output=output.split(',').map((part,i)=>i?part:part.replace(/\\B(?=(\\d{3})+$)/g,'\\u2009')).join(',');")
    # Full-size alternative keyboard for touch users, retaining the photo.
    return p
