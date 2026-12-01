import sharp from 'sharp'; import fs from 'fs'; import path from 'path';
const [dir,out,...idx]=process.argv.slice(2);
const files=fs.readdirSync(dir).filter(f=>/\.jpe?g$/i.test(f)).sort();
const H=900; const tiles=[]; let x=0;
for (const i of idx.map(Number)){
  const f=path.join(dir,files[i]); const m=await sharp(f).metadata();
  const w=Math.round(m.width*H/m.height);
  const lines=[]; for(let k=1;k<10;k++){const y=Math.round(H*k/10); lines.push(`<line x1="0" y1="${y}" x2="${w}" y2="${y}" stroke="yellow" stroke-width="1" opacity=".7"/><text x="3" y="${y-3}" font-size="16" fill="yellow" font-family="Arial">${Math.round(m.height*k/10)}</text>`);}
  for(let k=1;k<4;k++){const xx=Math.round(w*k/4); lines.push(`<line x1="${xx}" y1="0" x2="${xx}" y2="${H}" stroke="cyan" stroke-width="1" opacity=".5"/>`);}
  const svg=Buffer.from(`<svg width="${w}" height="${H}"><rect width="${w}" height="26" fill="black"/><text x="4" y="20" font-size="18" fill="white" font-family="Arial">#${i} ${m.width}x${m.height}</text>${lines.join('')}</svg>`);
  const b=await sharp(f).rotate().resize(w,H).composite([{input:svg}]).toBuffer();
  tiles.push({input:b,left:x,top:0}); x+=w+8;
}
await sharp({create:{width:x,height:H,channels:3,background:'#333'}}).composite(tiles).jpeg({quality:78}).toFile(out);
