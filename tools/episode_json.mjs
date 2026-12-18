// Print an episode's data (studio/src/episodes/<id>.ts) as JSON, for the Python checking tools.
// Usage: node tools/episode_json.mjs ep16
import {build} from '../studio/node_modules/esbuild/lib/main.js';
const id = process.argv[2];
const out = await build({
  entryPoints: [new URL(`../studio/src/episodes/${id}.ts`, import.meta.url).pathname],
  bundle: true, write: false, format: 'esm', platform: 'node', loader: {'.json': 'json'},
});
const mod = await import('data:text/javascript;base64,' + Buffer.from(out.outputFiles[0].text).toString('base64'));
process.stdout.write(JSON.stringify(mod[id]));
