// Hours typed as plain text in the planning (Hestia Énergie issue 52: the native time input closes the app for Mac).
import {test,after} from 'node:test';
import assert from 'node:assert/strict';
import {mkdtempSync,rmSync,readFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {pathToFileURL,fileURLToPath} from 'node:url';
import {build} from 'esbuild';

const temp=mkdtempSync(join(tmpdir(),'hestia-heures-'));
after(()=>rmSync(temp,{recursive:true,force:true}));
await build({entryPoints:[fileURLToPath(new URL('../heures.ts',import.meta.url))],bundle:true,platform:'node',format:'esm',outdir:temp,outExtension:{'.js':'.mjs'},logLevel:'silent'});
const {normHm}=await import(pathToFileURL(join(temp,'heures.mjs')).href);

test('what is typed becomes « HH:MM »',()=>{
 for(const [typed,hm] of [['22','22:00'],['22h','22:00'],['22h30','22:30'],['2230','22:30'],['7:5','07:05'],[' 6 h 15 ','06:15'],['0:00','00:00']])
  assert.equal(normHm(typed),hm,typed);
});
test('an empty box is empty, nonsense is refused',()=>{
 assert.equal(normHm(''),'');
 for(const typed of ['24:00','12:60','midi','1:2:3','abc'])assert.equal(normHm(typed),null,typed);
});
test('the planning has no native time input left',()=>{
 const panel=readFileSync(fileURLToPath(new URL('../panel.ts',import.meta.url)),'utf8');
 assert.doesNotMatch(panel,/type="time"/);
});
