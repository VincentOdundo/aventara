import sharp from 'sharp';
const [out, ...files] = process.argv.slice(2);
const W=420;
const tiles=[]; let x=0; let H=0;
for (const f of files){ const b=await sharp(f).resize({width:W}).toBuffer(); const m=await sharp(b).metadata(); tiles.push({input:b,left:x,top:0}); x+=W+10; H=Math.max(H,m.height);}
await sharp({create:{width:x,height:Math.min(H,4000),channels:3,background:'#888'}}).composite(tiles.map(t=>({...t}))).jpeg({quality:70}).toFile(out);
