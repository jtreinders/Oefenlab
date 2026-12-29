#!/usr/bin/env python3
"""Read-only, deterministic Magnusstraat V3 source reproduction.
Only frozen open geometry source text + three hash-locked public PDOK rasters
+ exact original base and four map packs. Never fetch any protected/private
proof; never write to hosting. A mismatch refuses to emit ANY release payload.
"""
from __future__ import annotations
import argparse, gzip, hashlib, json, os, platform, shutil, subprocess, sys, tempfile
import urllib.request, urllib.parse
from pathlib import Path
import numpy as np
import shapely
from shapely.geometry import Polygon, shape
from shapely.ops import unary_union
import mapbox_earcut
import PIL
from PIL import features as pillow_features
import analyse_panden as ap

HERE=Path(__file__).resolve().parent
PROJECT=HERE.parents[3]
LOCK_PATH=HERE/'bronbouw-lock-v3.json'
GEOM_PATH=HERE/'brondata.json'
INPUT_NAMES=frozenset(['source/3dbag-tight-archive.json','source/3dbag-tight-current.json','pand-selectie-25.json','NWB-wegvakken.geojson',*('BGT-'+n+'.geojson' for n in ('pand','wegdeel','ondersteunendwegdeel','waterdeel','overbruggingsdeel','begroeidterreindeel','onbegroeidterreindeel'))])
RASTER_NAMES=frozenset(['source/roof-ortho-2026.jpg','source/magnus-atlas-dsm_05m.tif','source/magnus-atlas-dtm_05m.tif'])
PACK_KEYS=frozenset(['-2_2.bin','-2_3.bin','-3_2.bin','-3_3.bin'])
PAYLOAD=frozenset(['gebouwen.bin','gebouwen/magnusstraat-dakatlas.webp'])

class BuildError(RuntimeError):pass
def need(test,msg):
    if not test:raise BuildError(msg)
def sha(p):
    d=hashlib.sha256()
    with Path(p).open('rb') as f:
        for b in iter(lambda:f.read(1024*1024),b''):d.update(b)
    return d.hexdigest()
def json_read(p):return json.loads(Path(p).read_text(encoding='utf-8'))
def json_write(p,data,compact=False):
    p=Path(p);p.parent.mkdir(parents=True,exist_ok=True)
    p.write_text(json.dumps(data,ensure_ascii=False,separators=(',',':')) if compact else json.dumps(data,indent=2,ensure_ascii=False),encoding='utf-8')
def check_file(p,want,name):
    p=Path(p);need(p.is_file() and not p.is_symlink(),name+' ontbreekt/geen gewoon bestand')
    if 'bytes' in want:need(p.stat().st_size==want['bytes'],name+' omvang wijkt af')
    need(sha(p)==want['sha256'],name+' SHA-256 wijkt af; stop, nieuwe bron/QA vereist')
def actual(p):return {'bytes':Path(p).stat().st_size,'sha256':sha(p)}
def lock_hash(p,h,n):check_file(p,{'sha256':h},n)

def command(argv,timeout=180):
    e=os.environ.copy()
    for k in ('PYTHONOPTIMIZE','PYTHONPATH'):e.pop(k,None)
    e.update(PYTHONHASHSEED='0',PYTHONNOUSERSITE='1',OPENBLAS_NUM_THREADS='1',OMP_NUM_THREADS='1',MKL_NUM_THREADS='1')
    r=subprocess.run([str(x) for x in argv],env=e,cwd=HERE,check=False,text=True,capture_output=True,timeout=timeout)
    if r.returncode:
        # Keep report/release safe: diagnostic short and no unexpected private input echo.
        raise BuildError(f'bronstap mislukt ({Path(str(argv[1])).name if len(argv)>1 else argv[0]}): {r.stderr[-1800:]}')
    return r.stdout
def versions(lock):
    t=lock['toolchain'];v={'python':'.'.join(map(str,sys.version_info[:2])),'python_full':platform.python_version(),'node':command(['node','--version']).strip(),'machine':platform.machine(),'numpy':np.__version__,'shapely':shapely.__version__,'geos':shapely.geos_version_string,'mapbox_earcut':mapbox_earcut.__version__,'Pillow':PIL.__version__,'webp':pillow_features.version('webp'),'jpg':pillow_features.version('jpg')}
    for k in ('python','machine','numpy','shapely','geos','mapbox_earcut','Pillow','webp','jpg'):need(v[k]==t[k],f'toolchain {k} afwijkend: {v[k]} / {t[k]}')
    need(v['node'].startswith('v'+str(t['node_major'])+'.'),'Node hoofdversie wijkt af')
    need(sys.flags.optimize==0,'Python asserts mogen niet uit staan')
    return v

class NoRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self,req,fp,code,msg,headers,newurl):return None
def public_raster(r,dest):
    # The lock declares exactly the three narrow, publicly licensed sources;
    # reject external redirects and any URL outside the two PDOK service paths.
    u=urllib.parse.urlsplit(r['url'])
    need(u.scheme=='https' and u.hostname=='service.pdok.nl' and u.netloc=='service.pdok.nl' and not u.fragment and u.path in ('/hwh/luchtfotorgb/wms/v1_0','/rws/ahn/wcs/v1_0'),'raster-URL niet toegelaten')
    need(r['path'] in RASTER_NAMES and isinstance(r['bytes'],int) and 0<r['bytes']<4*1024*1024,'raster-scope/omvang ongeldig')
    opener=urllib.request.build_opener(NoRedirect())
    req=urllib.request.Request(r['url'],headers={'User-Agent':'Oefenlab-readonly-source-verification/1.0','Accept-Encoding':'identity'})
    # Do not use any offline/private snapshot as fallback. If service drift
    # occurs, stop rather than creating a different, unreviewed scene.
    with opener.open(req,timeout=45) as f:
        need(f.geturl()==r['url'] and f.status==200,'raster is geen exacte HTTP200 bron')
        data=f.read(r['bytes']+1)
    need(len(data)==r['bytes'] and hashlib.sha256(data).hexdigest()==r['sha256'],'PDOK rasterbron gewijzigd: '+r['path'])
    dest.parent.mkdir(parents=True,exist_ok=True);dest.write_bytes(data)
    return actual(dest)

def materialize_geometry(work,lock):
    lock_hash(GEOM_PATH,lock['brondata_sha256'],'vastgepinde open brongeometrie')
    d=json_read(GEOM_PATH)
    need(d['schema']=='magnusstraat-open-geometry-v1' and d['crs']=='EPSG:28992' and d['bbox_rd']==[229510,583555,229655,583675],'verkeerde brongeometrie')
    need(set(d['files'])==INPUT_NAMES,'bronbestanden afwijkend')
    for n,entry in d['files'].items():
        need(set(entry)=={'path','bytes','sha256'} and entry['path']=='open-geometry/'+n,'bronindexpad wijkt af')
        src=HERE/entry['path']
        check_file(src,entry,'gelicenseerde brongeometrie '+n)
        json_write(work/n,json_read(src),compact=True)
    return {n:actual(work/n) for n in sorted(INPUT_NAMES)}

def source_analyse(work,base):
    # Same calculation as analyse_panden.py (archived/current source geometry,
    # exact old roof mesh vertices and BGT footprint). Keep exact row ordering.
    ap.ROOT=work
    sel=json_read(work/'pand-selectie-25.json')['ids'];old=ap.begin('archive');new=ap.begin('current')
    mesh=json_read(work/'source/base-mesh.json')['triangles'];rv=np.unique(np.array([p for t in mesh if t['t']=='dak' for p in t['p']]),axis=0)
    b=json.load(gzip.open(base,'rt'))
    existing=unary_union([Polygon(np.array(p)+ap.O).buffer(0) for q in b for p in q['weg']])
    rows=[]
    for q in sel:
        i=q['bag_id'];a,s=ap.features(old[i]);an,sn=ap.features(new[i]);p=ap.footprint(s);pn=ap.footprint(sn);bgt=shape(q['footprint']);z0,h0,r0=ap.heights(a,s);z1,h1,r1=ap.heights(an,sn)
        pi=p.intersection(bgt).area/p.union(bgt).area;pi2=pn.intersection(bgt).area/pn.union(bgt).area;ch=p.intersection(pn).area/p.union(pn).area
        off,k,n=ap.old_offset((a,s),rv);ov=existing.intersection(pn).area
        row={'id':i,'bouwjaar':an['oorspronkelijkbouwjaar'],'archive_bgt_iou':pi,'current_bgt_iou':pi2,'current_archive_iou':ch,'archive_relative_peak':h0,'current_relative_peak':h1,'new_maaiveld_nap':z1,'archive_ground_nap':z0,'game_z_offset':off,'roof_matches':k,'roof_vertices':n,'existing_overlay_overlap_m2':ov,'archive_roof_area':ap.roofxy(s).area,'current_roof_area':ap.roofxy(sn).area,'b3_dak_type':an['b3_dak_type']}
        need(k==n and off is not None and abs(off)<.03,'dakbrongeometrie wijkt af '+i)
        need(ch>.97 and ov<.01 and abs(h1-h0)<=.211901,'BAG bronvergelijking wijkt af '+i)
        rows.append(row)
    need(len(rows)==25 and len({r['id'] for r in rows})==25,'geen 25 unieke BAG bronvolumes')
    # Original analyse_panden file had indent=2, ASCII default, no trailing newline.
    (work/'source/analyse-25.json').write_text(json.dumps(rows,indent=2),encoding='utf-8')
    return {'bag_volumes':len(rows),'max_peak_delta_m':max(abs(r['current_relative_peak']-r['archive_relative_peak']) for r in rows),'roof_vertices_all_match':True,'o17_bgt_discrepancy_kept_no_guessed_building':True}

def same_metrics(after,v2,lock):
    q=lock['reference_qa'];need(after['status']==v2['status']=='PASS','geometry QA faalt')
    need(after['unchanged_original_custom_records']==v2['unchanged_original_custom_records']==25,'legacy custom buildings niet intact')
    need(after['exact_original_roof_triangles']==q['roof_triangles'] and sum(after['original_facade_wall_triangles_preserved'].values())==q['walls_original'],'dak/gevel QA wijkt af')
    need(after['v2_geometry_and_roofs_preserved'] and after['no_new_scenery_in_bgt_road_or_water_or_building'] and after['all_material_buffers_valid'],'scenery vrijgavecheck faalt')
    for k in ('garden_modules','new_v3_garden_triangles'):need(after[k]==q[k],k+' wijkt af')
    need(after['additional_scene_triangles']==q['scene_triangles'] and abs(after['minimum_scenery_clearance_m']-q['minimum_clearance_m'])<1e-6,'scene triangles/bronafstand wijkt af')
    for k,v in q['path_clearance_m'].items():need(abs(after['decorative_paths_clear_of_borders_and_plants_m'][k]-v)<1e-6,'sierpad veiligheidsafstand wijkt af')

def build(args):
    lock=json_read(LOCK_PATH)
    need(lock['schema']=='magnusstraat-reproducible-v3-source-v1','verkeerde bronlock')
    need({r['path'] for r in lock['rasters']}==RASTER_NAMES and len(lock['rasters'])==3,'rasterlock wijkt af')
    need(set(lock['kaart_packs'])==PACK_KEYS and set(lock['expected_v3_files'])==PAYLOAD,'bronkaart/uitvoerlock wijkt af')
    v=versions(lock)
    base=args.basis_gebouwen.absolute();kaart=args.kaartmap.absolute();need(not args.out.is_symlink() and not args.report.is_symlink(),'symlink-uitvoer niet toegestaan');out=args.out.resolve();report=args.report.resolve()
    need(not out.exists() and not out.is_symlink(),'uitvoermap moet nieuw zijn')
    need(not report.exists() and not report.is_symlink() and not report.is_relative_to(out),'rapportpad moet nieuw zijn buiten de uitvoermap')
    check_file(base,lock['base_gebouwen'],'originele gebouwen.bin')
    for k,w in lock['kaart_packs'].items():check_file(kaart/k,w,k)
    decoder=PROJECT/'site/voorrang-in-de-stad/uitpak.js'
    bouwsel=HERE.parent.parent/'kaart/steden/gebouwen/bouwsel.py'
    lock_hash(decoder,lock['decoder_sha256'],'authoritative native uitpak.js')
    lock_hash(bouwsel,lock['bouwsel_sha256'],'originele bouwdoos')
    # Create output only after every source, structurally independent test and
    # final published-candidate hash succeeds.
    out.parent.mkdir(parents=True,exist_ok=True);report.parent.mkdir(parents=True,exist_ok=True)
    with tempfile.TemporaryDirectory(prefix='magnusstraat-readonly-source-',dir=out.parent) as temp:
        t=Path(temp);work=t/'work';work.mkdir();(work/'source').mkdir()
        geo=materialize_geometry(work,lock)
        raster={r['path']:public_raster(r,work/r['path']) for r in lock['rasters']}
        generated={}
        for script,n in [('export-mesh.mjs','source/base-mesh.json'),('export-ground.mjs','source/ground-mesh.json'),('export-facades.mjs','source/facade-mesh.json')]:
            command(['node',HERE/script,kaart,work/n])
            lock_hash(work/n,lock['generated_source_sha256'][n],n);generated[n]=actual(work/n)
        metrics=source_analyse(work,base)
        n='source/analyse-25.json';lock_hash(work/n,lock['generated_source_sha256'][n],n);generated[n]=actual(work/n)
        v2=work/'staged-v2';v3=work/'staged-v3'
        command([sys.executable,HERE/'bouw-v2.py','--work',work,'--base-gebouwen',base,'--out',v2],timeout=300)
        lock_hash(v2/'gebouwen.bin',lock['expected_v2_sha256'],'beoordeelde V2 basis')
        check_file(v2/'gebouwen/magnusstraat-dakatlas.webp',lock['expected_v3_files']['gebouwen/magnusstraat-dakatlas.webp'],'V2 bronatlas')
        q2=json.loads(command([sys.executable,HERE/'verify-v2.py','--work',work,'--base-gebouwen',base,'--out',v2],timeout=300))
        command([sys.executable,HERE/'bouw-v3.py','--work',work,'--base-gebouwen',base,'--out',v3],timeout=300)
        q3=json.loads(command([sys.executable,HERE/'verify-v3.py','--work',work,'--base-gebouwen',base,'--out',v3],timeout=300))
        same_metrics(q3,q2,lock)
        result={}
        for k,w in lock['expected_v3_files'].items():
            check_file(v3/k,w,'beoordeelde V3 '+k);result[k]=actual(v3/k)
        # Recheck immutable original inputs after the build.
        check_file(base,lock['base_gebouwen'],'originele gebouwen.bin na build')
        for k,w in lock['kaart_packs'].items():check_file(kaart/k,w,k+' na build')
        payload=t/'payload';payload.mkdir()
        for k in sorted(PAYLOAD):
            q=payload/k;q.parent.mkdir(parents=True,exist_ok=True);shutil.copyfile(v3/k,q);check_file(q,lock['expected_v3_files'][k],k)
        data={'schema':'magnusstraat-v3-source-build-proof-v1','status':'PASS','source_lock_sha256':sha(LOCK_PATH),'open_geometry_sha256':sha(GEOM_PATH),'geometry_inputs':geo,'raster_inputs':raster,'generated_inputs':generated,
              'basis_gebouwen':actual(base),'kaart_packs':{k:actual(kaart/k) for k in sorted(PACK_KEYS)},'native_decoder_sha256':sha(decoder),'bouwsel_sha256':sha(bouwsel),'toolchain':v,'source_assessment':metrics,'qa_v2':q2,'qa_v3':q3,'output_files':result,
              'scope':'Read-only source reproduction; no hosting/marker/publication; only two exact previously tested payloads; do not activate without separate guarded publisher approval.'}
        rpt=t/'report.json';json_write(rpt,data)
        # Both requested paths must still be unused; never overwrite existing
        # files. Rename on same fs; report copied atomically via its own parent.
        need(not out.exists() and not report.exists(),'uitvoer is intussen bezet')
        os.rename(payload,out)
        report_created=False
        try:
            fd=os.open(report,os.O_WRONLY|os.O_CREAT|os.O_EXCL,0o600);report_created=True
            with os.fdopen(fd,'wb') as f:f.write(rpt.read_bytes())
        except Exception:
            shutil.rmtree(out)
            if report_created:report.unlink(missing_ok=True)
            raise
    print(json.dumps({'status':'PASS','files':result,'qa':q3},ensure_ascii=False))

def main():
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument('--basis-gebouwen',required=True,type=Path);p.add_argument('--kaartmap',required=True,type=Path)
    p.add_argument('--out',required=True,type=Path);p.add_argument('--report',required=True,type=Path)
    try:build(p.parse_args())
    except (BuildError,ValueError,OSError,subprocess.SubprocessError) as e:
        print('BRONBOUW GESTOPT: '+str(e),file=sys.stderr);raise SystemExit(1)
if __name__=='__main__':main()
