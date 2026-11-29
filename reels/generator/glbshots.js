const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const p=await b.newPage({viewport:{width:1080,height:1920}});p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto('http://localhost:8765/gen/glbtest.html?f='+process.argv[2]);await p.waitForFunction('window.ready',null,{timeout:180000});
console.log(JSON.stringify(await p.evaluate('window.INFO')));
const sh=JSON.parse(process.argv[3]);let i=0;for(const s of sh){await p.evaluate(s=>shot(...s),s);await p.screenshot({path:`out/glb${i++}.png`,clip:{x:0,y:560,width:1080,height:800}});}
await b.close();})();
