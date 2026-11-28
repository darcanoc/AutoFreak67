const {chromium}=require('playwright');
const [mode,frames,dur]=[process.argv[2],+process.argv[3]||1,+process.argv[4]||6];
(async()=>{
 const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 const p=await b.newPage({viewport:{width:1080,height:1920}});
 p.on('console',m=>console.log('console:',m.text())); p.on('pageerror',e=>console.log('ERR',e.message));
 await p.goto('http://localhost:8765/scene.html');
 await p.waitForFunction('window.ready',null,{timeout:30000});
 require('fs').mkdirSync('out',{recursive:true});
 if(mode==='stills'){for(const t of [0,1.5,3,4.5]){await p.evaluate(([t,d])=>renderFrame(t,d),[t,6]);await p.screenshot({path:`out/still_${t}.png`});}}
 else{for(let i=0;i<frames;i++){await p.evaluate(([t,d])=>renderFrame(t,d),[i/30,dur]);await p.screenshot({path:`out/f_${String(i).padStart(4,'0')}.png`});}}
 await b.close();
})();
