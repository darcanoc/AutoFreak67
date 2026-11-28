const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const p=await b.newPage({viewport:{width:1080,height:1920}});p.on('pageerror',e=>console.log('ERR',e.message));p.on('console',m=>{if(m.type()==='error')console.log('C',m.text())});
await p.goto('http://localhost:8765/gen/'+process.argv[2]);await p.waitForFunction('window.ready',null,{timeout:60000});
const shots=JSON.parse(process.argv[3]);let i=0;
for(const s of shots){await p.evaluate(s=>shot(...s),s);await p.screenshot({path:`out/${process.env.N||'s'}${i++}.png`,clip:{x:0,y:560,width:1080,height:800}});}
await b.close();})();
