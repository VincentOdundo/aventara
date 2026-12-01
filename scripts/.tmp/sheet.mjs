import sharp from 'sharp';
import fs from 'fs';
import path from 'path';
const dir = process.argv[2], out = process.argv[3];
const files = fs.readdirSync(dir).filter(f=>/\.(jpe?g|png)$/i.test(f)).sort();
const cell=420, cols=4;
const tiles=[];
let i=0;
for (const f of files){
  const m = await sharp(path.join(dir,f)).metadata();
  console.log(i, f, m.width+'x'+m.height, m.width>m.height?'wide':(m.width<m.height?'tall':'sq'));
  const buf = await sharp(path.join(dir,f)).rotate().resize(cell,cell,{fit:'contain',background:'#222'}).toBuffer();
  const label = Buffer.from(`<svg width="${cell}" height="40"><rect width="100%" height="40" fill="black"/><text x="8" y="28" font-size="26" fill="yellow" font-family="Arial">#${i} ${m.width}x${m.height}</text></svg>`);
  const t = await sharp(buf).composite([{input:label,top:0,left:0}]).toBuffer();
  tiles.push({input:t, left:(i%cols)*cell, top:Math.floor(i/cols)*cell});
  i++;
}
const rows=Math.ceil(files.length/cols);
await sharp({create:{width:cols*cell,height:rows*cell,channels:3,background:'#000'}}).composite(tiles).jpeg({quality:80}).toFile(out);
