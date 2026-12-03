// Dependency-independent QA fallback: requires a real TypeScript compiler (local or explicit path).
// Transpile the actual source, never use substitute application libraries. This is not a full typecheck.
import { createRequire } from 'node:module';
import { mkdtempSync, mkdirSync, readFileSync, readdirSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
const require = createRequire(import.meta.url);
const ts = require(process.env.TYPESCRIPT_MODULE || 'typescript');
const source = fileURLToPath(new URL('../src/', import.meta.url));
const out = mkdtempSync(join(tmpdir(), 'chillers-logic-'));
let count = 0, errors = 0;
try {
  for (const relative of readdirSync(source,{recursive:true}).filter(f=>/\.tsx?$/.test(f))) {
    const input = readFileSync(join(source, relative),'utf8');
    const result = ts.transpileModule(input,{fileName:relative,reportDiagnostics:true,compilerOptions:{target:ts.ScriptTarget.ES2022,module:ts.ModuleKind.CommonJS,jsx:ts.JsxEmit.ReactJSX,esModuleInterop:true}});
    for (const diagnostic of result.diagnostics ?? []) {
      if (diagnostic.category === ts.DiagnosticCategory.Error) { errors++; console.error(relative,ts.flattenDiagnosticMessageText(diagnostic.messageText,'\n')); }
    }
    const destination=join(out,relative.replace(/\.tsx?$/,'.js'));
    mkdirSync(dirname(destination),{recursive:true});writeFileSync(destination,result.outputText);count++;
  }
  console.log(`TypeScript ${ts.version}: ${count} source files transpiled; ${errors} syntax diagnostics.`);
  if(errors) process.exitCode=1;
  else {
    const result=spawnSync(process.execPath,['--test',join(out,'utils/chillersLogic.test.js')],{stdio:'inherit'});
    process.exitCode=result.status ?? 1;
  }
} finally {rmSync(out,{recursive:true,force:true});}
