"""Regressies voor de twee aangeleverde audits; lokale HTTP-server vereist."""
import argparse
from playwright.sync_api import sync_playwright

parser = argparse.ArgumentParser()
parser.add_argument('--url', default='http://127.0.0.1:8766')
parser.add_argument('--browser', default=None)
args = parser.parse_args()
with sync_playwright() as p:
    browser = p.chromium.launch(executable_path=args.browser)
    page = browser.new_page(viewport={'width': 1280, 'height': 900})
    page.goto(args.url+'/wiskunde/vlakke-figuren/driehoeken-tekenen.html')
    result = page.evaluate('''() => {
        const results=[];
        // Test de echte nakijkknop met verschillende constructierichtingen.
        for(const base of [0, 90, 180, 225, 300])for(const turn of [-1,1]) {
            const box=document.createElement('div');document.body.append(box);
            const task={fr:{x0:-6,x1:6,y0:-6,y1:6}, B:{pts:{A:P(0,0),B:vmul(dv(base),4)},segs:[],rays:[],arcs:[]}};
            let done=0, message='';
            stepHoek(task,{at:'A',ref:'B',a:40,turn}).mount(box,()=>done++,m=>message=m);
            const st=task.B,K=st.koers;
            const click=()=>box.querySelector('[data-a=ok]').click();
            K.c=P(4,0);K.rho=0;K.line=0;
            box.querySelector('[data-a=point]').click();
            if(st.pink.x>6||Math.abs(st.pink.y)>1e-8)throw Error('Tekenpunt buiten blad');
            K.c=P(5.6,0);box.querySelector('[data-a=point]').click();
            if(!message.includes('rand'))throw Error('Ontbrekende feedback bij rand');
            K.c=P(1,1);K.rho=base;K.line=turn===1?320:40;
            st.pink=vmul(dv(base+turn*40),2.6);
            click();if(done||!message.includes('midden'))throw Error('Verkeerd midden geaccepteerd');
            K.c=P(0,0);K.rho=base+10;click();
            if(done||!message.includes('noordpijl'))throw Error('Verkeerde noordpijl geaccepteerd');
            K.rho=base;K.line+=10;click();
            if(done||!message.includes('rode lijn'))throw Error('Verkeerde rode lijn geaccepteerd');
            K.line=turn===1?320:40;st.pink=vmul(dv(base-turn*40),2.6);click();
            if(done)throw Error('Gespiegelde hoek geaccepteerd');
            st.pink=vmul(dv(base+turn*40),2.6);click();
            if(done!==1||Math.abs(adiff(st.rays[0].d,base+turn*40))>1e-8)throw Error('Correcte hoek afgekeurd');
            results.push([base,turn]);box.remove();
        }
        return results;
    }''')
    assert len(result)==10
    print('PASS tien gedraaide/gespiegelde constructies: midden, noordpijl, rode lijn en tekenrichting')
    for vak, app, color in [('scheikunde','meetlab','#6d28d9'),('natuurkunde','gaslab','#c2410c')]:
        page.goto(f'{args.url}/{vak}/{app}.html')
        assert not page.locator('style').evaluate_all('(nodes)=>nodes.some(n=>n.textContent.includes("--ol-ink:"))')
        assert page.evaluate('getComputedStyle(document.body).fontSize')=='17px'
        # De toepassing moet een centrale variabele volgen, ook na toekomstige aanpassing.
        page.evaluate("document.documentElement.style.setProperty('--ol-bg','rgb(241, 242, 243)')")
        assert page.evaluate('getComputedStyle(document.body).backgroundColor')=='rgb(241, 242, 243)'
        for width in [1280,390]:
            page.set_viewport_size({'width':width,'height':900})
            assert page.evaluate('document.documentElement.scrollWidth')<=width+2
    print('PASS Meetlab/Gaslab volgen centrale CSS, 17px en mobiel zonder pagina-overloop')
    browser.close()
