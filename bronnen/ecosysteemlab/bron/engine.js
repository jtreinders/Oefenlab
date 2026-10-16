// ===== Ecosysteemlab – rekenhart (geen DOM, ook te draaien in node) =====
var ECO_ENGINE = (function(){
  'use strict';
  var SUB = 40; var CFG = {sTop:0.5, sCarn:0.5, sHerb:0.5, sat:0.3};            // deelstappen per ronde (1 ronde = 1 jaar)
  var SAT0 = 0.5;          // verzadiging (Holling II) bij evenwicht (wordt CFG.sat)
  var CUE = 0.3;           // deel van opgenomen detritus dat bacterie wordt
  var NC_DEC = 0.2;

  function clamp(x,a,b){ return x<a?a:(x>b?b:x); }

  // ---------- 1. parameters afleiden uit het evenwicht ----------
  function design(hab){
    SAT0 = CFG.sat;
    var sp = hab.species.filter(function(s){ return s.groep!=='reducent'; });
    var n = sp.length, idx = {};
    sp.forEach(function(s,i){ idx[s.id]=i; });
    var P = sp.map(function(s){
      return {id:s.id, naam:s.naam, groep:s.groep, B0:s.B, nc:s.nc, prod:s.groep==='producent',
              e:s.e, f:s.f, diet:[], preds:[], s:s};
    });
    sp.forEach(function(s,i){
      if (!s.diet) return;
      Object.keys(s.diet).forEach(function(pid){
        var j = idx[pid];
        P[i].diet.push({j:j, share:s.diet[pid], w:s.diet[pid]/sp[j].B});
        P[j].preds.push(i);
      });
    });
    // volgorde: eerst soorten waarvan alle predatoren al verwerkt zijn
    var done = new Array(n).fill(false), order = [];
    while (order.length<n){
      var moved=false;
      for (var i=0;i<n;i++){
        if (done[i]) continue;
        if (P[i].preds.every(function(k){ return done[k]; })){ done[i]=true; order.push(i); moved=true; }
      }
      if (!moved) throw new Error('kring in voedselweb');
    }
    var pred = new Array(n).fill(0);
    order.forEach(function(i){
      var p = P[i], B = p.B0;
      p.predEq = pred[i];
      if (p.prod){
        var kap = p.s.kappa;
        p.m = p.s.m; p.K = B/kap;
        p.gross = pred[i] + p.m*B;
        p.r = p.gross/(B*(1-kap));
      } else {
        var mu = p.s.mu, sSelf = p.s.s!==undefined ? p.s.s : (p.groep==='top'?CFG.sTop:(p.groep==='carnivoor'?CFG.sCarn:CFG.sHerb));
        p.mu = mu; p.mLin = (1-sSelf)*mu; p.q = sSelf*mu/B;
        p.I = (pred[i] + mu*B)/p.e;
        p.cmax = p.I/(B*SAT0); p.H = (1-SAT0)/SAT0;   // F*=1
        p.diet.forEach(function(d){ pred[d.j] += p.I*d.share; });
      }
    });
    // detritusstroom bij evenwicht
    var DinC=0, DinN=0, respC=0, upN=0, exN=0, gross=0;
    P.forEach(function(p){
      if (p.prod){ DinC += p.m*p.B0; DinN += p.m*p.B0*p.nc; upN += p.gross*p.nc; gross += p.gross; }
      else {
        var IN = 0; p.diet.forEach(function(d){ IN += p.I*d.share*P[d.j].nc; });
        if(p.groep==='detritivoor') IN=p.I*0.09;
        DinC += p.f*p.I + p.mu*p.B0;
        DinN += p.f*IN + p.mu*p.B0*p.nc;
        respC += (1-p.e-p.f)*p.I;
        exN += (1-p.f)*IN - p.e*p.I*p.nc;
        if ((1-p.f)*IN - p.e*p.I*p.nc < 0) throw new Error('stikstoftekort bij '+p.id);
      }
    });
    var U = DinC/(1-CUE);
    var resid = hab.id==='bos'?2.0:0.4;
    var Det = U*resid, Bd = Det*0.03;
    var dec = {id:hab.species[n].id, naam:hab.species[n].naam, B0:Bd, nc:NC_DEC,
      U:U, cmax:U/(Bd*SAT0), H:Det*(1-SAT0)/SAT0, mu:CUE*U/Bd};
    dec.mLin = 0.7*dec.mu; dec.q = 0.3*dec.mu/Bd;
    var detNC = (DinN + CUE*U*NC_DEC)/U;
    var co2 = gross*(hab.id==='bos'?1.0:2.0);
    var nit = upN*(hab.id==='bos'?0.5:0.3);
    var maxRate = 0;
    P.forEach(function(p){
      var rate = p.predEq/p.B0 + (p.prod ? p.m + p.r : p.mu);
      if (rate>maxRate) maxRate = rate;
    });
    maxRate = Math.max(maxRate, dec.cmax*SAT0);
    var sub = Math.min(3000, Math.max(40, Math.ceil(maxRate/0.08)));
    return {hab:hab, P:P, n:n, idx:idx, order:order, dec:dec, sub:sub,
      eq:{DinC:DinC, U:U, Det:Det, detNC:detNC, co2:co2, nit:nit, gross:gross, upN:upN, exN:exN, respC:respC+(1-CUE)*U, minN:DinN}};
  }

  // ---------- 2. beginstand ----------
  function newGame(habId, mode, opts){
    opts = opts||{};
    var model = design(ECO_DATA[habId]);
    var st = {
      hab:habId, mode:mode, ronde:0, model:model,
      B: model.P.map(function(p){ return p.B0; }),
      extinct: model.P.map(function(){ return false; }),
      Bd: mode==='complex'?model.dec.B0:0,
      det: model.eq.Det, detN: model.eq.Det*model.eq.detNC,
      co2: model.eq.co2*(opts.co2||1), nit: model.eq.nit*(opts.n||1),
      exportC:0, exportN:0, importC:0, importN:0,
      o2: 80,
      mods: [],
      controls:{zon:1, regen:1, mens:0},
      history:[], log:[], achievements:{}, eventsUsed:[], extinctLog:[]
    };
    st.start = {co2:st.co2, nit:st.nit};
    st.total0 = totals(st);
    pushHistory(st, null);
    return st;
  }

  function totals(st){
    var m = st.model, C=0, N=0;
    m.P.forEach(function(p,i){ C+=st.B[i]; N+=st.B[i]*p.nc; });
    var bioC=C, bioN=N;
    C += st.Bd; N += st.Bd*NC_DEC; bioC+=st.Bd; bioN+=st.Bd*NC_DEC;
    C += st.det + st.co2; N += st.detN + st.nit;
    return {C:C+st.exportC-st.importC, N:N+st.exportN-st.importN, bioC:bioC, bioN:bioN,
      det:st.det, detN:st.detN, co2:st.co2, nit:st.nit, expC:st.exportC, expN:st.exportN, impC:st.importC, impN:st.importN};
  }

  // ---------- 3. modificaties door omgeving en events ----------
  function envFactors(st){
    var m = st.model, hab = m.hab, c = st.controls, cx = st.mode==='complex';
    var n = m.n;
    var F = {r:new Array(n).fill(1), K:new Array(n).fill(1), mu:new Array(n).fill(1),
             cm:new Array(n).fill(1), pm:new Array(n).fill(1), harvest:new Array(n).fill(0), nImport:0, dec:1};
    // licht: lineair tot 100%, daarboven verzadiging
    var licht = c.zon<=1 ? c.zon : 1+0.4*(c.zon-1);
    var regen = c.regen;
    m.P.forEach(function(p,i){
      var s = p.s;
      if (p.prod) F.r[i] *= licht;
      if (hab.id==='bos'){
        if (p.prod) F.K[i] *= regen<=1 ? 0.2+0.8*regen : 1+0.1*(regen-1);
        if (s.droogtegevoelig) F.mu[i] *= regen<1 ? 1+3*(1-regen) : 1-0.2*(regen-1);
        if (s.jacht) F.harvest[i] += s.jacht*c.mens;
        if (hab.houtkap[s.id]) F.harvest[i] += hab.houtkap[s.id]*c.mens;
      } else {
        if (s.id==='fyto') F.K[i] *= regen<=1 ? 0.85+0.15*regen : (cx?1:1+0.3*(regen-1));
        if (s.zoutgevoelig) F.mu[i] *= 1+1.5*Math.max(0,regen-1);
        if (s.vangst) F.harvest[i] += s.vangst*c.mens;
      }
    });
    if (hab.id==='noordzee' && cx && regen>1) F.nImport += (regen-1)*0.6*m.eq.upN;   // rivieren voeren nitraat aan
    // events met looptijd
    st.mods.forEach(function(md){
      Object.keys(md.eff).forEach(function(key){
        Object.keys(md.eff[key]).forEach(function(id){
          var i = m.idx[id]; if (i===undefined) return;
          F[key][i] *= md.eff[key][id];
        });
      });
      if (md.nImport) F.nImport += md.nImport;
      if (md.dec) F.dec *= md.dec;
    });
    return F;
  }

  function evDef(st, id){
    var m = st.model, cx = st.mode==='complex';
    // directe schade: {id: fractie die verdwijnt}, naar: 'det' of 'export'
    var D = {
      kap:{kill:{eik:0.4, struik:0.3}, naar:'export'},
      ziekte:{kill:{konijn:0.7, vos:0.4}},
      droogte:{kill:{slak:0.6}, mod:{rondes:2, eff:{K:{gras:0.5, bosbes:0.6}, mu:{slak:1.5}}}},
      gif:{kill:{uil:0.5, vos:0.5, wolf:0.5, egel:0.3}, dec:0.9, mod:{rondes:3, eff:{}, dec:0.3}},
      rupsen:{boost:{rups:3}, mod:{rondes:2, eff:{mu:{rups:0.5}, pm:{rups:0.4}}}},
      olie:{kill:{rotgans:0.6, zeehond:0.4, zoo:0.4, fyto:0.3, zeegras:0.3}},
      warm:{kill:{kabeljauw:0.4, spiering:0.3, wier:0.2}, naarKill:{kabeljauw:'export'}, mod:{rondes:3, eff:{mu:{kabeljauw:1.8, spiering:1.6, mossel:1.3}, K:{wier:0.7}}}},
      overbevissing:{kill:{haring:0.6, kabeljauw:0.6, spiering:0.5}, naar:'export'},
      eutro:{mod:{rondes:2, eff:cx?{}:{K:{fyto:2.2}, r:{fyto:1.3}}, nImport:cx?1.5*m.eq.upN:0}, nPulse:cx?1.0*m.eq.nit:0},
      plastic:{kill:{zoo:0.3, mossel:0.3, krab:0.2}, mod:{rondes:3, eff:{cm:{zoo:0.7, mossel:0.7, krab:0.85}}}}
    };
    return D[id];
  }

  function applyEvent(st, id, R){
    var m = st.model, d = evDef(st, id); if (!d) return;
    var cx = st.mode==='complex';
    if (d.kill) Object.keys(d.kill).forEach(function(sid){
      var i = m.idx[sid]; if (i===undefined || st.extinct[i]) return;
      var x = st.B[i]*d.kill[sid], p=m.P[i];
      st.B[i] -= x; R.event[i] += x;
      var naar = (d.naarKill && d.naarKill[sid]) || d.naar || 'det';
      if (naar==='export'){
        if (id==='kap'){ st.exportC += 0.7*x; st.exportN += 0.7*x*p.nc; st.det += 0.3*x; st.detN += 0.3*x*p.nc; }
        else { st.exportC += x; st.exportN += x*p.nc; }
      } else { st.det += x; st.detN += x*p.nc; }
    });
    if (d.boost) Object.keys(d.boost).forEach(function(sid){
      var i = m.idx[sid]; if (st.extinct[i]) return;
      var x = st.B[i]*(d.boost[sid]-1), p=m.P[i];
      st.B[i] += x; st.importC += x; st.importN += x*p.nc; R.eventGain[i]+=x;
    });
    if (d.dec && cx){
      var x = st.Bd*d.dec; st.Bd -= x; st.det += x; st.detN += x*NC_DEC; R.decEvent = x;
    }
    if (d.nPulse){ st.nit += d.nPulse; st.importN += d.nPulse; }
    if (d.mod) st.mods.push({id:id, rondes:d.mod.rondes, eff:d.mod.eff||{}, nImport:d.mod.nImport||0, dec:(cx&&d.mod.dec)||0});
  }

  // ---------- 4. één ronde (jaar) doorrekenen ----------
  function nextRound(st, eventId){
    var m = st.model, P = m.P, n = m.n, cx = st.mode==='complex';
    var R = {pred:[], loss:{}, event:new Array(n).fill(0), eventGain:new Array(n).fill(0),
      eaten:[], gain:new Array(n).fill(0), death:new Array(n).fill(0), hunger:new Array(n).fill(0),
      harvest:new Array(n).fill(0), predBy:[], satAvg:new Array(n).fill(0), flow:[], decEvent:0,
      start:st.B.slice(), o2min:st.o2, fNavg:0, eatC:0, growC:0, faeC:0, respCons:0, fixC:0, decResp:0, decUp:0, harvC:0};
    for (var a=0;a<n;a++){ R.predBy.push(new Array(n).fill(0)); }
    if (eventId){ applyEvent(st, eventId, R); st.eventsUsed.push({ronde:st.ronde+1, id:eventId}); }
    R.activeMods = st.mods.map(function(md){ return {id:md.id, eff:md.eff}; });
    var F = envFactors(st);
    var SUBS = m.sub, dt = 1/SUBS;
    var fC = 1, fN = 1;
    var hab = m.hab, isBos = hab.id==='bos';
    var DinFlux = 0, decResp = 0, dinPrev = 0;

    for (var k=0;k<SUBS;k++){
      // nutriënt- en CO2-factoren
      if (cx){
        var nn = st.nit/(st.nit+m.eq.nit), nn0 = 0.5;
        fN = nn/nn0;                        // 0..2, 1 bij evenwicht
        var kc = isBos?0.5:0.1;
        fC = (st.co2/(st.co2+kc*m.eq.co2)) / (1/(1+kc));
        if (F.nImport){ var imp = F.nImport*dt; st.nit += imp; st.importN += imp; }
      }
      R.fNavg += fN/SUBS;
      var verzuring = cx && !isBos ? Math.max(0, st.co2/m.eq.co2 - 1) : 0;
      var o2eff = !isBos ? clamp((50-st.o2)/50,0,1) : 0;
      var anox = !isBos ? clamp((15-st.o2)/15,0,1) : 0;

      var out = new Array(n).fill(0);
      var cons = []; // [i][dietIndex]
      var natD = new Array(n).fill(0), harv = new Array(n).fill(0);
      // consumenten: gewenste opname
      for (var i=0;i<n;i++){
        var p = P[i];
        if (p.prod || st.extinct[i] || st.B[i]<=0){ cons.push(null); continue; }
        var Fsum = 0;
        p.diet.forEach(function(d){ if (!st.extinct[d.j]) Fsum += d.w*F.pm[d.j]*st.B[d.j]; });
        var sat = Fsum/(Fsum+p.H);
        R.satAvg[i] += sat/SUBS;
        var want = dt*p.cmax*F.cm[i]*st.B[i]*sat;
        var row = p.diet.map(function(d){
          if (st.extinct[d.j] || Fsum<=0) return 0;
          var c = want*(d.w*F.pm[d.j]*st.B[d.j])/Fsum;
          out[d.j] += c; return c;
        });
        cons.push(row);
        var ratio = sat/SAT0;
        var hm = 1 + 1.5*clamp((0.6-ratio)/0.6, 0, 1);   // honger: tot 2,5x sterfte
        R.hunger[i] += (hm-1)/SUBS;
        var mm = F.mu[i];
        if (p.s.kalk) mm *= 1+1.0*verzuring;
        if (p.s.o2) mm *= 1+(4*o2eff+40*anox)*p.s.o2;
        natD[i] = dt*(p.mLin*hm*mm + p.q*st.B[i])*st.B[i];
        harv[i] = dt*F.harvest[i]*st.B[i];
        out[i] += natD[i] + harv[i];
      }
      // producenten: afval en terugsterven, oogst (houtkap)
      var grossP = new Array(n).fill(0);
      var needC = 0, needN = 0;
      for (var j=0;j<n;j++){
        var q = P[j];
        if (!q.prod || st.extinct[j] || st.B[j]<=0) continue;
        var Kf = F.K[j], rf = F.r[j];
        if (cx){
          var fn = fN;
          if (q.s.nGevoelig) fn = Math.min(fN,1)*(1-0.45*Math.max(0,fN-1));
          Kf *= Math.max(0.25, Math.min(fn, 2.5));
          rf *= Math.min(fn, 1.6)*fC;
        }
        var Keff = q.K*Kf;
        natD[j] = dt*q.m*st.B[j];
        if (st.B[j] > Keff) natD[j] += dt*0.8*(st.B[j]-Keff);
        harv[j] = dt*F.harvest[j]*st.B[j];
        out[j] += natD[j] + harv[j];
        var g = dt*q.r*rf*st.B[j]*Math.max(0, 1-st.B[j]/Keff);
        grossP[j] = g; needC += g; needN += g*q.nc;
      }
      // begrenzen: niemand verliest meer dan 50% per deelstap
      var scale = new Array(n).fill(1);
      for (var j2=0;j2<n;j2++){ if (out[j2] > 0.5*st.B[j2] && out[j2]>0) scale[j2] = 0.5*st.B[j2]/out[j2]; }
      // CO2 en N beperken plantengroei (alleen complex)
      var limP = 1;
      if (cx){
        if (needC > 0.5*st.co2) limP = Math.min(limP, 0.5*st.co2/needC);
        if (needN > 0.9*st.nit) limP = Math.min(limP, 0.9*st.nit/Math.max(needN,1e-12));
      }
      // boeken: begrazing/predatie
      var dB = new Array(n).fill(0);
      for (var i2=0;i2<n;i2++){
        var row2 = cons[i2]; if (!row2) continue;
        var p2 = P[i2], I = 0, IN = 0;
        p2.diet.forEach(function(d,di){
          var c = row2[di]*scale[d.j];
          I += c; IN += c*P[d.j].nc; dB[d.j] -= c;
          R.predBy[d.j][i2] += c;
        });
        var G = p2.e*I;
        if ((1-p2.f)*IN < G*p2.nc) G = (1-p2.f)*IN/p2.nc;   // stikstof beperkt groei
        var fae = p2.f*I, faeN = p2.f*IN;
        var resp = I - G - fae;
        var exN = IN - faeN - G*p2.nc;
        dB[i2] += G; R.gain[i2] += G;
        R.eatC += I; R.growC += G; R.faeC += fae; R.respCons += resp;
        st.det += fae; st.detN += faeN; DinFlux += fae;
        st.co2 += resp; st.nit += exN;
      }
      // sterfte en oogst
      for (var i3=0;i3<n;i3++){
        if (st.extinct[i3]) continue;
        var p3 = P[i3];
        var d3 = natD[i3]*scale[i3], h3 = harv[i3]*scale[i3];
        dB[i3] -= d3 + h3;
        R.death[i3] += d3; R.harvest[i3] += h3;
        st.det += d3; st.detN += d3*p3.nc; DinFlux += d3;
        st.exportC += h3; st.exportN += h3*p3.nc; R.harvC += h3;
        if (p3.prod){
          var g3 = grossP[i3]*limP;
          dB[i3] += g3; R.gain[i3] += g3; R.fixC += g3;
          if (cx){ st.co2 -= g3; st.nit -= g3*p3.nc; }
        }
      }
      for (var i4=0;i4<n;i4++){ st.B[i4] = Math.max(0, st.B[i4]+dB[i4]); }
      // reducenten
      if (cx){
        var D = m.dec;
        var Ud = dt*D.cmax*F.dec*st.Bd*st.det/(st.det+D.H);
        if (Ud > 0.5*st.det) Ud = 0.5*st.det;
        var dnc = st.det>0 ? st.detN/st.det : 0;
        var UN = Ud*dnc, Gd = CUE*Ud;
        var minN = UN - Gd*NC_DEC;
        if (minN < 0 && -minN > 0.9*st.nit){         // te weinig stikstof: groei geremd
          Gd = (UN + 0.9*st.nit)/NC_DEC; minN = UN - Gd*NC_DEC;
        }
        var respD = Ud - Gd;
        var deathD = dt*(D.mLin + D.q*st.Bd)*st.Bd;
        st.det -= Ud; st.detN -= UN;
        st.Bd += Gd - deathD;
        st.det += deathD; st.detN += deathD*NC_DEC;
        st.co2 += respD; st.nit += minN;
        decResp += respD; R.decResp += respD; R.decUp += Ud;
        // overschot nitraat verdwijnt: uitspoeling (bos) of denitrificatie tot N2 (zee, sneller bij weinig zuurstof)
        if (st.nit > m.eq.nit){
          var rate = isBos ? 0.15 : 0.3*(1+2*clamp((50-st.o2)/50,0,1));
          var lost = dt*rate*(st.nit-m.eq.nit);
          st.nit -= lost; st.exportN += lost; st.lostN = (st.lostN||0) + lost;
        }
        // sporen: bodemleven herstelt vanuit dode resten
        var floor = 0.003*D.B0;
        if (st.Bd < floor){
          var add = Math.min(floor-st.Bd, 0.1*st.det);
          st.Bd += add; st.det -= add; st.detN -= add*dnc;
          st.nit -= add*(NC_DEC-dnc);
        }
      }
      // zuurstof op de bodem (Noordzee)
      if (!isBos){
        var verbruik;
        if (cx) verbruik = (respD/dt)/((1-CUE)*m.eq.U);
        else verbruik = ((DinFlux-dinPrev)/dt)/m.eq.DinC;
        dinPrev = DinFlux;
        st.o2 += dt*(2*(100-st.o2) - 40*Math.pow(Math.max(0,verbruik),1.7));
        st.o2 = clamp(st.o2, 0, 100);
        if (st.o2 < R.o2min) R.o2min = st.o2;
      }
    }
    // looptijd events
    st.mods.forEach(function(md){ md.rondes--; });
    st.mods = st.mods.filter(function(md){ return md.rondes>0; });
    st.ronde++;
    // uitsterven
    var newExt = [];
    P.forEach(function(p,i){
      if (st.extinct[i]) return;
      if (st.B[i] < p.B0*(p.prod?0.01:0.02)){
        st.det += st.B[i]; st.detN += st.B[i]*p.nc; st.B[i]=0; st.extinct[i]=true;
        newExt.push(i); st.extinctLog.push({ronde:st.ronde, i:i});
      }
    });
    R.newExt = newExt; R.eventId = eventId||null;
    R.flowNow = R.predBy;
    R.F = F;
    pushHistory(st, R);
    R.unlocked = checkAchievements(st, R);
    R.uitleg = explain(st, R);
    st.lastReport = R;
    return R;
  }

  function pushHistory(st, R){
    st.history.push({ronde:st.ronde, B:st.B.slice(), Bd:st.Bd, o2:st.o2, tot:totals(st), event:R?R.eventId:null});
  }


  // ---------- 5. prestaties ----------
  var ACH = [
    {id:'ranger', naam:'Echte Ranger', icoon:'\u{1F3C5}', tekst:'15 rondes zonder uitsterven, met minstens één verstoring en vijf rondes herstel daarna.'},
    {id:'cascade', naam:'Voedselweb verschuift', icoon:'\u{1F30A}', tekst:'Een toppredator is verdwenen; een consument staat op minstens 140% en een andere soort op hooguit 50%. Onderzoek zelf het verband.'},
    {id:'dodezone', naam:'Dode zone', icoon:'\u{1F480}', tekst:'De zuurstof op de zeebodem raakt (bijna) op door een algenbloei. Alleen in de Noordzee.'},
    {id:'apocalyps', naam:'Apocalyps', icoon:'\u{1F311}', tekst:'Het ecosysteem stort in: er zijn minder dan 3 soorten over.'},
    {id:'crisis', naam:'Crisismanager', icoon:'\u{1F6E1}️', tekst:'3 rondes achter elkaar een ander event, zonder dat er een soort uitsterft (ook niet de ronde erna).'}
  ];
  function checkAchievements(st, R){
    var m = st.model, got = [], A = st.achievements;
    function un(id){ if (!A[id]){ A[id] = st.ronde; got.push(id); } }
    if (st.ronde>=15 && st.extinctLog.length===0 && st.eventsUsed.some(function(ev){return ev.ronde<=st.ronde-5;})) un('ranger');
    if (m.hab.id==='noordzee' && R.o2min<=5) un('dodezone');
    if (alive(st) < 3) un('apocalyps');
    var topIdx = m.hab.top.map(function(id){ return m.idx[id]; });
    if (topIdx.some(function(i){ return st.extinct[i]; })){
      var up = false, down = false;
      m.P.forEach(function(p,i){
        if (st.extinct[i] || p.groep==='top') return;
        var x = st.B[i]/p.B0;
        if (!p.prod && x>=1.4) up = true;
        if (x<=0.5) down = true;
      });
      if (up && down) un('cascade');
    }
    // crisis: events in rondes r-3, r-2, r-1 verschillend; geen uitsterven in r-3..r
    var r = st.ronde;
    var evs = [r-3,r-2,r-1].map(function(x){ var f = st.eventsUsed.filter(function(e){return e.ronde===x;})[0]; return f?f.id:null; });
    if (evs.every(function(x){return x;}) && evs[0]!==evs[1] && evs[1]!==evs[2] && evs[0]!==evs[2]){
      if (!st.extinctLog.some(function(e){ return e.ronde>=r-3 && e.ronde<=r; })) un('crisis');
    }
    return got;
  }

  // ---------- 6. uitleg: waarom veranderde een soort? ----------
  function eqCons(m){
    if (m._eqc) return m._eqc;
    var C = m.P.map(function(){ return new Array(m.n).fill(0); });
    m.P.forEach(function(p,k){ if (!p.prod) p.diet.forEach(function(d){ C[d.j][k] = p.I*d.share; }); });
    m._eqc = C; return C;
  }
  function pct(x){ return Math.round(x*100); }
  function explain(st, R){
    var m = st.model, P = m.P, C0 = eqCons(m), hab = m.hab, cx = st.mode==='complex';
    var res = [];
    P.forEach(function(p,i){
      var b0 = R.start[i], b1 = st.B[i];
      if (b0<=0) return;
      var ch = b1/b0 - 1;
      var avg = Math.max((b0+b1)/2, 1e-9);
      var redenen = [];
      if (R.newExt.indexOf(i)>=0) redenen.push({s:9, t:'is uitgestorven'});
      var evNaam = function(id){ var f = hab.events.filter(function(x){return x.id===id;})[0]; return f?f.naam.toLowerCase():id; };
      if (R.event[i]>0) redenen.push({s:R.event[i]/b0*3, t:'getroffen door '+evNaam(R.eventId)});
      if (R.eventGain[i]>0) redenen.push({s:R.eventGain[i]/b0, t:evNaam(R.eventId)+': veel rupsen erbij'});
      (R.activeMods||[]).forEach(function(md){
        if (md.id===R.eventId && R.event[i]>0) return;
        var slecht = false, goed = false;
        Object.keys(md.eff).forEach(function(key){
          var v = md.eff[key][p.id]; if (v===undefined) return;
          var bad = (key==='mu') ? v>1 : v<1;
          if (key==='pm') bad = false;          // minder predatie is gunstig
          if (key==='pm' || (key==='mu' && v<1)) goed = true; else if (bad) slecht = true;
        });
        if (slecht && ch<0) redenen.push({s:0.8, t:'gevolgen van '+evNaam(md.id)});
        if (goed && ch>0) redenen.push({s:0.8, t:'gevolgen van '+evNaam(md.id)});
      });
      if (R.harvest[i]>0.02*avg && ch<0.02) redenen.push({s:R.harvest[i]/avg*2, t: hab.id==='bos'?(p.prod?'houtkap':'jacht'):'visserij'});
      // predatie t.o.v. normaal
      var meer = null, minder = null;
      P.forEach(function(q,k){
        var nu = R.predBy[i][k]/avg, norm = C0[i][k]/p.B0;
        if (norm<=0) return;
        var d = nu - norm;
        if (d>0 && (!meer || d>meer.d)) meer = {k:k, d:d};
        if (d<0 && (!minder || d<minder.d)) minder = {k:k, d:d};
      });
      var tot0 = (p.prod? p.gross : p.I*p.e) / p.B0 || 1;
      if (meer && ch<0) redenen.push({s:meer.d/tot0, t: (p.prod?'meer opgegeten door ':'meer opgegeten door ')+P[meer.k].naam.toLowerCase()});
      if (minder && ch>0) redenen.push({s:-minder.d/tot0, t: st.extinct[minder.k] ? (P[minder.k].naam+' is er niet meer om ze op te eten') : 'minder opgegeten door '+P[minder.k].naam.toLowerCase()});
      if (!p.prod){
        var satR = R.satAvg[i]/SAT0;
        if (R.hunger[i]>0.1 && ch<0) redenen.push({s:R.hunger[i]*1.5, t:'honger: te weinig voedsel'});
        else if (satR<0.85 && ch<0) redenen.push({s:(1-satR), t:'minder voedsel'});
        if (satR>1.15 && ch>0) redenen.push({s:(satR-1), t:'meer voedsel'});
        if (p.s.o2 && R.o2min<40 && ch<0) redenen.push({s:(40-R.o2min)/20*p.s.o2, t:'zuurstoftekort op de bodem'});
        if (p.s.droogtegevoelig && st.controls.regen<0.7 && ch<0) redenen.push({s:(1-st.controls.regen), t:'droogte'});
        if (p.s.zoutgevoelig && st.controls.regen>1.3 && ch<0) redenen.push({s:(st.controls.regen-1), t:'het water wordt te zoet'});
        if (p.s.kalk && cx && st.co2>1.3*m.eq.co2 && ch<0) redenen.push({s:(st.co2/m.eq.co2-1)*0.6, t:'verzuring (veel CO₂ lost op in zeewater)'});
      } else {
        if (st.controls.zon<0.8 && ch<0) redenen.push({s:1-st.controls.zon, t:'te weinig licht'});
        if (st.controls.zon>1.2 && ch>0) redenen.push({s:(st.controls.zon-1)*0.5, t:'meer licht'});
        if (hab.id==='bos' && st.controls.regen<0.7 && ch<0) redenen.push({s:1-st.controls.regen, t:'te weinig water'});
        if (cx && R.fNavg<0.8 && ch<0) redenen.push({s:(1-R.fNavg), t:'te weinig stikstof (nitraat) in de '+(hab.id==='bos'?'bodem':'zee')});
        if (cx && R.fNavg>1.2 && ch>0) redenen.push({s:(R.fNavg-1), t:'veel stikstof (nitraat): extra groei'});
        if (cx && R.fNavg>1.2 && ch<0 && p.s.nGevoelig) redenen.push({s:(R.fNavg-1), t:'veel stikstof remt bosbes in dit model'});
        if (cx && st.co2 < 0.6*m.eq.co2 && ch<0) redenen.push({s:1-st.co2/m.eq.co2, t:'te weinig CO₂ voor fotosynthese'});
      }
      redenen.sort(function(a,b){ return b.s-a.s; });
      res.push({i:i, ch:ch, redenen:redenen.slice(0,2).map(function(r){return r.t;})});
    });
    if (cx && R.decEvent) res.push({i:-1, ch:-0.9, redenen:['bodemleven vergiftigd: dode resten stapelen zich op']});
    res.sort(function(a,b){ return Math.abs(Math.log(1+b.ch))-Math.abs(Math.log(1+a.ch)); });
    return res;
  }

  function alive(st){ return st.extinct.filter(function(x){return !x;}).length; }

  return {ACH:ACH, CFG:CFG, newGame:newGame, explain:explain, nextRound:nextRound, totals:totals, design:design, alive:alive, evDef:evDef, get SAT0(){return CFG.sat;}};
})();
if (typeof module !== 'undefined') module.exports = ECO_ENGINE;
