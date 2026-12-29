"""Zet een bord uit de NDW-gegevens om in de korte code die borden.js tekent; None = niet plaatsen."""
MEE=set('A1 A2 A4 B1 B2 B3 B4 B5 B6 B7 C1 C2 C3 C4 C6 C7 C12 C13 C14 C15 C16 C19 C20 C21 D1 D2 D3 D4 D5 D6 D7 E1 E2 E3 E4 E6 E7 E8 E9 F5 F6 F7 F8 G1 G2 G3 G4 G5 G6 G7 G8 G11 G12 G12a G12b G13 G14 H1 H2 J1 J2 J3 J8 J9 J10 J14 J15 J17 J20 J21 J22 J23 J24 J27 J32 J37 J38 L2 L8 L9'.split())
MAAT={'A1','A2','A4','C19','C20','C21'};KANT={'C4':'LR','D5':'LR','D6':'LR'}
def bordcode(p):
  c=p.get('rvvCode');z=str(p.get('blackCode') or '').strip();zone=p.get('zoneCode') or ''
  if c not in MEE:return None
  if c in MAAT:
    z=z.replace(',','.')
    if not z.replace('.','',1).isdigit():
      if c!='A1':return None
      z='30' if zone else ''
      if not z:return None
    c+=z
  elif c in KANT:
    if z not in('L','R'):return None
    c+=z
  elif c=='D2':c+='LO' if z=='LO' else 'RO'
  elif c in('H1','H2'):c+=(z.split(' gem')[0].replace('Amsterdam-','') or 'Bebouwde kom')[:24]
  if c[:2] in('A1','E1') and zone in('ZB','ZH'):c='ZB'+c
  elif zone=='ZE' and c[:2] in('A1','A2','E1'):c='ZE'+('A1'+c[2:] if c[0]=='A' else c)
  return c
