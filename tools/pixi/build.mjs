import {build} from 'esbuild';
import {readFileSync,writeFileSync} from 'node:fs';
const license=readFileSync('node_modules/pixi.js/LICENSE','utf8');
const version=JSON.parse(readFileSync('node_modules/pixi.js/package.json','utf8')).version;
const {outputFiles:[file]}=await build({
  write:false,
  entryPoints:['terrain.mjs'],outfile:'../../nishio-go/pixi-terrain.js',
  bundle:true,format:'esm',platform:'browser',target:'es2020',minify:true,
  legalComments:'inline',banner:{js:'/*! PixiJS '+version+' | tools/pixi/build.mjs\n'+license+'*/'}
});
// 同梱シェーダーの行末に残る空白を取り除く。
writeFileSync(file.path,file.text.replace(/[ \t]+$/gm,''));
