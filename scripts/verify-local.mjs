import { readFileSync, realpathSync, existsSync } from 'node:fs';
import { resolve, join } from 'node:path';
import { createRequire } from 'node:module';

const root = process.cwd();
const manifest = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'));
const source = realpathSync(join(root, '.local-components'));
const core = realpathSync(join(root, 'node_modules/@ximera/core/kernel.js'));
let count = 0;
for (const workspace of manifest.workspaces) {
  const dir = realpathSync(resolve(root, workspace));
  if (!dir.startsWith(source + '/')) throw new Error('Workspace outside component checkout: ' + dir);
  const pkg = JSON.parse(readFileSync(join(dir, 'package.json'), 'utf8'));
  const installed = realpathSync(join(root, 'node_modules', pkg.name));
  if (installed !== dir) throw new Error(pkg.name + ' is not linked to local source: ' + installed);
  if (pkg.peerDependencies?.['@ximera/core'] || pkg.dependencies?.['@ximera/core'] || pkg.devDependencies?.['@ximera/core']) {
    const req = createRequire(join(dir, 'package.json'));
    if (realpathSync(req.resolve('@ximera/core/kernel')) !== core)
      throw new Error(pkg.name + ' resolves a second core instance');
  }
  for (const rel of [...(pkg.latex?.sty ?? []), ...(pkg.latex?.cls ?? []), ...(pkg.latex?.['4ht'] ?? []), ...(pkg.latex?.cfg ?? []), ...(pkg.latex?.css ?? [])]) {
    if (!existsSync(join(dir, rel))) throw new Error('Missing declared TeX/CSS asset: ' + join(dir, rel));
  }
  console.log(pkg.name + ' -> ' + workspace);
  count++;
}
console.log('Verified ' + count + ' local package links and shared core resolution.');
