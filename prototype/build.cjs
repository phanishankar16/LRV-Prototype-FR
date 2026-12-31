
const fs=require('fs'),path=require('path');
process.chdir(__dirname);
const read=n=>fs.readFileSync(n,'utf8');
const exists=fs.existsSync;
const assets=fs.readdirSync('assets');
const html=read('shell.html');
let css=['style','service','training'].map(n=>exists(n+'.css')?read(n+'.css'):'').join('\n');
const js=['app','recipes','service','training'].map(n=>exists(n+'.js')?read(n+'.js'):'').join('\n');
const pictures={}, licenses=[];
for (const f of assets) {
  let full='assets/'+f;
  let name=f.split('.')[0];
  if(f.endsWith('.txt')){licenses.push(read(full)); continue;}
  if(f.endsWith('.woff2')){css=css.replaceAll(full,'prototype/'+full);continue;}
  if(/\.(jpe?g|webp|png)$/.test(f)) pictures[name]='prototype/'+full;
}
let out=html.replace('/* STYLES */',()=>css).replace('/* DATA */',()=>`const images=${JSON.stringify(pictures)}, iconPaths=${read('icons.json')};`).replace('/* PROGRAM */',()=>js).replace('<!-- LICENCES -->',()=>`<!-- ${licenses.join('\n').replace(/--/g,'- -')} -->`);
fs.writeFileSync('../index.html',out);
console.log(Object.keys(pictures), Math.round(out.length/1024)+' kB');

