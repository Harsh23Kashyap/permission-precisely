const fs=require('fs'), vm=require('vm'), assert=require('assert');
const path=require('path');const root=__dirname;
const code=fs.readFileSync(path.join(root,'site/app.js'),'utf8');
const math=code.slice(code.indexOf('function allowed('),code.indexOf('function describe('));
const scope={worlds:[[false,false],[false,true],[true,false],[true,true]]};vm.createContext(scope);vm.runInContext(math,scope);
const rows=JSON.parse(fs.readFileSync(path.join(root,'results/cases.json')));
for(const r of rows){const n={force:r.canonical_force||'unknown_force',polarity:r.polarity};assert.equal(JSON.stringify(scope.allowed(n)),JSON.stringify(r.worlds));assert.equal(scope.source(n),r.original);}
console.log('PASS: application world sets and released-label projection match all 135 saved cases.');
