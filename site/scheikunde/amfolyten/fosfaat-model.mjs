// Ideale gesloten fosfaatoplossing met fosfaatmassabalans en electroneutraliteit.
// Bereiding: NaH2PO4 (één Na+ per fosfaat) in zuiver water bij 25 °C.
export const PKA=[2.16,7.21,12.32],KW=1e-14;
export function fracties(pH){if(!Number.isFinite(pH))throw RangeError('pH ongeldig');const w=[0];for(let i=0;i<3;i++)w.push(w.at(-1)+(pH-PKA[i])*Math.LN10);const m=Math.max(...w),v=w.map(x=>Math.exp(x-m)),sum=v.reduce((a,b)=>a+b);return v.map(x=>x/sum)}
export function fosfaatUitNaH2PO4(concentratie){if(!Number.isFinite(concentratie)||concentratie<=0||concentratie>3)throw RangeError('Concentratie buiten bereik');
 const residual=pH=>{const a=fracties(pH);const H=10**(-pH),OH=KW/H;return H+concentratie-OH-concentratie*(a[1]+2*a[2]+3*a[3])};
 let low=0,high=14;for(let i=0;i<140;i++){const mid=(low+high)/2;if(residual(mid)>0)low=mid;else high=mid}
 const pH=(low+high)/2,a=fracties(pH);return {pH,H:10**(-pH),OH:KW*10**pH,concentraties:a.map(x=>concentratie*x),fracties:a,ladingsresidu:residual(pH),totaleConcentratie:concentratie}
}
export function fosfaatContexten(){return [
 {titel:'Bereiding met natriumdiwaterstoffosfaat',context:'Je lost 0,0200 mol NaH₂PO₄ op en vult aan tot 200,0 mL. Veronderstel een gesloten ideale oplossing bij 25 °C.',stappen:[
 {label:'Bereken de analytische fosfaatconcentratie in mol/L.',antwoord:.02/.2,hint:'c = n/V; zet mL om in L.',uitleg:'c = 0,0200 / 0,2000 = 0,100 mol/L.'},
 {label:'Benader de pH met ½(pKz₁ + pKz₂), in 2 decimalen.',antwoord:(PKA[0]+PKA[1])/2,rel:0,abs:.0051,hint:'Bereken (2,16 + 7,21)/2. Vergelijk daarna met de numeriek berekende pH hierboven.',uitleg:'De numerieke evenwichtsoplossing geeft pH ≈ '+fosfaatUitNaH2PO4(.1).pH.toFixed(2)+'; de benadering (2,16 + 7,21)/2 = 4,69 is hier bruikbaar.'}
 ]},
 {titel:'Gelijke concentraties van twee fosfaatvormen',context:'In een fosfaatoplossing geldt [HPO₄²⁻] = [H₂PO₄⁻]. Gebruik pKz₂ = 7,21.',stappen:[
 {label:'Bereken de verhouding [HPO₄²⁻]/[H₂PO₄⁻].',antwoord:1,hint:'De twee concentraties zijn gelijk.',uitleg:'De verhouding is 1.'},
 {label:'Bereken de pH.',antwoord:7.21,rel:0,abs:.0051,hint:'Kz₂ = [H₃O⁺] × [HPO₄²⁻]/[H₂PO₄⁻].',uitleg:'Bij gelijke concentraties geldt [H₃O⁺] = Kz₂ en dus pH = pKz₂ = 7,21.'}
 ]},
 {titel:'Amfolyt: sterker zuur of base?',context:'Onderzoek HPO₄²⁻. pKz₂ = 7,21 voor H₂PO₄⁻ en pKz₃ = 12,32 voor HPO₄²⁻.',stappen:[
 {label:'Bereken Kb van HPO₄²⁻.',antwoord:KW/10**(-7.21),hint:'Kb = Kw / Kz₂.',uitleg:'Kb = 10⁻¹⁴ / 10⁻⁷·²¹ ≈ 1,62 × 10⁻⁷.'},
 {label:'Bereken Kz van HPO₄²⁻.',antwoord:10**(-12.32),hint:'Kz = 10^(−pKz₃).',uitleg:'Kz ≈ 4,79 × 10⁻¹³. Kb is veel groter; HPO₄²⁻ gedraagt zich relatief sterker als base.'}
 ]}
 ]}
