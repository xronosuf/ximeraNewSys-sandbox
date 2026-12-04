import { readFileSync, writeFileSync, mkdirSync, rmSync, existsSync, copyFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { join, dirname, resolve } from 'node:path';
import { createRequire } from 'node:module';
// Resolve the same HTML parser used by the local compiler, even if npm
// installs it within that workspace rather than hoisting it to the root.
const { load } = createRequire(new URL('../.local-components/tex4npm/package.json', import.meta.url))('cheerio');
const cases = JSON.parse(readFileSync('feature-cases.json','utf8'));
const args = process.argv.slice(2);
const ids = args.filter(a => !a.startsWith('--'));
const selected = ids.length ? cases.filter(c => ids.includes(c.id)) :
  cases.filter(c => args.includes('--all') || (args.includes('--probes') ? c.probe : !c.probe));
if (!selected.length || ids.some(id => !cases.some(c => c.id === id)) || args.some(a => a.startsWith('--') && !['--all','--probes'].includes(a))) {
  console.error('Usage: npm run test:features -- [--all | --probes | fixture-id ...]'); process.exit(2);
}
const prep = spawnSync('npm',['run','build:latex'],{stdio:'inherit'});
if (prep.status !== 0) process.exit(1);
const verified = spawnSync('npm',['run','verify:local'],{stdio:'inherit'});
if (verified.status !== 0) process.exit(1);
const root = '.feature-results';
mkdirSync(join(root,'logs'),{recursive:true});
const reportFile=join(root,'results.json');
let results = existsSync(reportFile) ? JSON.parse(readFileSync(reportFile,'utf8')) : {};
const cli='.local-components/tex4npm/bin/tex4npm.js';
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
function save() {
  writeFileSync(reportFile,JSON.stringify(results,null,2)+'\n');
  const rows=cases.map(c=>{
    const r=results[c.id];
    const link=r?.html ? '<a href="sites/'+c.id+'/'+c.path+'.html">'+esc(c.title)+'</a>' : esc(c.title);
    const pdf=r?.pdf ? ' <a href="sites/'+c.id+'/fixture.pdf">PDF</a>' : '';
    return '<tr><td>'+esc(c.group)+'</td><td>'+link+pdf+(c.probe?' (probe)':'')+'</td><td>'+esc(r?.status??'NOT RUN')+'</td><td>'+esc(r?.missing?.join(', ')??'')+'</td><td>'+esc(r?.deferredAccessibility?.join('; ')??'')+'</td><td>'+esc(c.expected)+'</td><td>'+(r?'<a href="logs/'+c.id+'.log">log</a>':'')+'</td></tr>';
  }).join('');
  writeFileSync(join(root,'index.html'),'<!doctype html><html lang="en"><meta charset="utf-8"><title>Feature build results</title><style>body{font:16px system-ui;margin:2rem}table{border-collapse:collapse}td,th{border:1px solid #aaa;padding:.5rem;text-align:left;vertical-align:top}</style><h1>Feature build results</h1><p>Build and marker checks only; browser behavior is NOT automatically verified. Logs may contain TeX errors even when the build exits zero.</p><table><thead><tr><th>Group</th><th>Activity</th><th>Build</th><th>Missing markers</th><th>Deferred accessibility checks</th><th>Manual test</th><th>Log</th></tr></thead><tbody>'+rows+'</tbody></table></html>');
}
for(const c of selected) {
  console.log('\n=== '+c.id+' ===');
  const out=join(root,'sites',c.id);
  rmSync(out,{recursive:true,force:true});
  // Remove only these known generated outputs, never arbitrary author files.
  for (const suffix of ['.html','.pdf']) rmSync(join('src-dev',c.path+suffix),{force:true});
  const env={...process.env,XM_FEATURE:c.id,TEXINPUTS:(process.env.TEXINPUTS??'')+':'};
  const clean=spawnSync(process.execPath,[cli,'clean'],{env,encoding:'utf8',maxBuffer:32*1024*1024});
  const run=clean.status===0?spawnSync(process.execPath,[cli,'build'],{env,encoding:'utf8',maxBuffer:32*1024*1024}):clean;
  const log=(clean.stdout??'')+(clean.stderr??'')+(run===clean?'':(run.stdout??'')+(run.stderr??''))+(run.error?'\n'+run.error:'');
  writeFileSync(join(root,'logs',c.id+'.log'),log);
  const htmlFile=join(out,c.path+'.html');
  const html=existsSync(htmlFile)?readFileSync(htmlFile,'utf8'):'';
  const missing=c.markers.filter(m=>!html.includes(m));
  const deferredAccessibility=[];
  // Count actual generated attributes, not a value mentioned in instructions.
  for (const [attribute, expected] of Object.entries(c.attributeCounts ?? {})) {
    const actual = html.split(attribute + '=').length - 1;
    if (actual !== expected) missing.push(attribute + ': expected ' + expected + ', found ' + actual);
  }
  if (html && ['graphics','plots'].includes(c.id)) {
    const $ = load(html);
    const images = $('.image-environment');
    const expected = c.id === 'graphics' ? 2 : 1;
    if (images.length !== expected) missing.push('image environments: expected ' + expected + ', found ' + images.length);
    // Track text-preserving SVG selection separately until the TeX4ht
    // externalization issue is resolved; missing/broken graphics still
    // fail the ordinary feature checks.
    const mathematicalGraphic = images.first().find('svg').first();
    if (!mathematicalGraphic.find('text').length)
      deferredAccessibility.push('mathematical SVG: no inline text labels');
    if (!/woff2/i.test($.html(mathematicalGraphic) ?? '') ||
        !/@font-face/i.test($.html(mathematicalGraphic) ?? ''))
      deferredAccessibility.push('mathematical SVG: no embedded WOFF2 font');
    images.each((i, el) => {
      if (!$(el).find('svg, img[src], object[data]').length)
        missing.push('image environment ' + (i+1) + ': no graphic');
      $(el).find('img[src], object[data]').each((_, asset) => {
        const src = $(asset).attr('src') ?? $(asset).attr('data');
        if (!src || /^(?:[a-z][a-z0-9+.-]*:|\/|#)/i.test(src)) return;
        let local;
        try { local = decodeURIComponent(src.split(/[?#]/,1)[0]); }
        catch { missing.push('invalid image URL: ' + src); return; }
        if (!existsSync(resolve(dirname(htmlFile), local))) missing.push('missing image asset: ' + src);
      });
    });
  }
  const texErrors=log.split('\n').filter(l=>/^! |LaTeX Error:|Undefined control sequence|Emergency stop|TeX process exited/.test(l)).length;
  const sourcePdf=join('src-dev',c.path+'.pdf');
  const pdf=existsSync(sourcePdf);
  if (pdf && existsSync(out)) copyFileSync(sourcePdf,join(out,'fixture.pdf'));
  const bundles=existsSync(join(out,'ximera.js'))&&existsSync(join(out,'ximera.css'));
  const status=run.status!==0||!html||!bundles?'BUILD FAIL':missing.length||texErrors||!pdf?'REVIEW':'BUILD PASS';
  results[c.id]={status,exit:run.status,html:!!html,pdf:pdf&&existsSync(out),bundles,missing,deferredAccessibility,texErrors,checkedAt:new Date().toISOString()};
  console.log(status+' — '+missing.length+' missing markers, '+texErrors+' visible TeX diagnostics; '+join(root,'logs',c.id+'.log'));
  if (deferredAccessibility.length) console.log('  DEFERRED A11Y — '+deferredAccessibility.join('; '));
  save();
}
const counts={};for(const c of selected){const st=results[c.id].status;counts[st]=(counts[st]??0)+1;}console.log(JSON.stringify(counts));
console.log('Open the results index with npm run serve:features (port 8001). Browser checks remain manual.');
if(selected.some(c=>results[c.id].status!=='BUILD PASS')) process.exitCode=1;
