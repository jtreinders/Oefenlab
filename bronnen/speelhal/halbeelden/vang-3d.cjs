const {chromium}=require('playwright');
const {readFileSync,existsSync}=require('node:fs');
const {join,resolve}=require('node:path');
const root=resolve(process.argv[2]||join(__dirname,'../../../site'));
const OR='http://oefenlab.test', path='/speelhal/de-grote-race/3d/';
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM||undefined,args:['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 try{
   const page=await browser.newPage({viewport:{width:1280,height:840},reducedMotion:'reduce'});
   const errors=[];page.on('pageerror',e=>errors.push(String(e)));
   await page.route(OR+'/**',req=>{
      const url=new URL(req.request().url()), filename=join(root,url.pathname+(url.pathname.endsWith('/')?'index.html':''));
      if(!existsSync(filename))return req.fulfill({status:404});
      const contentType=filename.endsWith('.html')?'text/html':filename.endsWith('.css')?'text/css':'text/javascript';
      let body=readFileSync(filename,'utf8');
      if(filename.endsWith('/baan.js'))body+=`
window.__kastbeeld=()=>{
  state=makeRace(1,0,1,false,'normal');
  for(let i=0;i<1200&&state.s<2355;i++)step(state,1/60,0,false);
  mode='capture';showRace();readout();render(0);
  return state.s;
};`;
      return req.fulfill({contentType,body});
   });
   await page.goto(OR+path);
   await page.getByRole('button',{name:'Start 3D-race'}).waitFor();
   await page.addStyleTag({content:'.hud,.routekaart,.zone,.feedback{visibility:hidden!important}'});
   const s=await page.evaluate(()=>__kastbeeld());
   if(s<2355||s>=2390||errors.length)throw Error(JSON.stringify({s,errors}));
   await page.locator('#baan').screenshot({path:process.argv[3]||'/tmp/de-grote-race-kast.png'});
 }finally{await browser.close();}
})().catch(err=>{console.error(err);process.exit(1)});
