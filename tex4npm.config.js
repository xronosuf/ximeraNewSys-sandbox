import { readFileSync } from 'node:fs';
const cases = JSON.parse(readFileSync(new URL('./feature-cases.json', import.meta.url)));
const id = process.env.XM_FEATURE;
const selected = id && cases.find(c => c.id === id);
if (id && !selected) throw new Error('Unknown feature fixture: ' + id);
export default {
  root: 'src-dev',
  outDir: selected ? '.feature-results/sites/' + selected.id : 'dist',
  workers: 1,
  exclude: selected
    ? ['smoke/main.tex', 'smoke-course.tex', 'feature-course.tex', ...cases.filter(c => c !== selected && !selected.include?.includes(c.path)).map(c => c.path + '.tex')]
    : ['probes/**'],
};
