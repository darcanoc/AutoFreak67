// usage: node frames.js <outdir> <start> <end> [fps]   OR  node frames.js stills <t1,t2,...>
const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const p=await b.newPage({viewport:{width:1080,height:1920}});p.on('pageerror',e=>console.log('ERR',e.message));p.on('console',m=>{if(m.type()==='error'||m.text().startsWith('TIMING'))console.log('C',m.text())});
await p.goto('http://localhost:8765/gen/reel.html?car='+process.env.CAR+(process.env.Q?'&'+process.env.Q:'')+'');await p.waitForFunction('window.ready',null,{timeout:120000});
if(process.argv[2]==='stills'){const ts=process.argv[3].split(',').map(Number);fs.mkdirSync('out/st',{recursive:true});await p.evaluate(()=>console.log('TIMING '+JSON.stringify(window.TIMING)));
 for(const t of ts){await p.evaluate(t=>renderFrame(t),t);await p.screenshot({path:`out/st/${process.env.CAR}_t${t}.png`});}}
else{const [dir,s,e]=[process.argv[2],+process.argv[3],+process.argv[4]];const fps=+process.argv[5]||30;fs.mkdirSync(dir,{recursive:true});
 for(let i=s;i<e;i++){const fp=`${dir}/f_${String(i).padStart(4,'0')}.jpg`;if(fs.existsSync(fp)&&fs.statSync(fp).size>1000)continue;await p.evaluate(t=>renderFrame(t),i/fps);await p.screenshot({path:`${dir}/f_${String(i).padStart(4,'0')}.jpg`,type:'jpeg',quality:94});if(i%50==0)console.log('frame',i);}}
await b.close();})();
