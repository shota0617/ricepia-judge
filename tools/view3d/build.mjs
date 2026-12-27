// 立体の 絵の 部品を 1つに まとめる：node tools/view3d/build.mjs（three と esbuild は NODE_PATH か tools/view3d/node_modules から）
import { createRequire } from 'module'; import path from 'path'; import { fileURLToPath } from 'url';
const here = path.dirname(fileURLToPath(import.meta.url)), lib = process.env.VIEW3D_LIB || path.join(here, 'node_modules');
const { build } = createRequire(path.join(lib, 'x.js'))('esbuild');
await build({ entryPoints: [path.join(here, 'view3d.src.js')], outfile: path.join(here, '../../nishio-go/view3d.js'), bundle: true, minify: true, format: 'esm', target: 'es2020', nodePaths: [lib], legalComments: 'inline' });
