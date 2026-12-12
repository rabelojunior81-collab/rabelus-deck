const assert=require('node:assert/strict');
const {execFileSync}=require('node:child_process');
const fs=require('node:fs');
const path=require('node:path');
const os=require('node:os');
const cwd=fs.mkdtempSync(path.join(os.tmpdir(),'deck-'));
try {
  for(const name of execFileSync('git',['ls-files','-z']).toString().split('\0').filter(Boolean)){
    if(!name.endsWith('.md')&&!name.startsWith('website/')) continue;
    fs.mkdirSync(path.join(cwd,path.dirname(name)),{recursive:true});
    fs.copyFileSync(name,path.join(cwd,name));
  }
  execFileSync('git',['init','-q','-b','main'],{cwd});
  execFileSync('git',['add','.'],{cwd});
  const file=path.join(cwd,'docs/research/register.md');
  fs.appendFileSync(file,'\n\nTESTE-FONTE-ÚNICA <script>alert(1)</script>\n');
  const build=()=>execFileSync(process.execPath,[path.resolve('tools/build.cjs')],{cwd,stdio:'pipe'});
  build();
  const result=fs.readFileSync(path.join(cwd,'dist/pesquisa/index.html'),'utf8');
  assert.match(result,/TESTE-FONTE-ÚNICA &lt;script&gt;/);
  fs.appendFileSync(file,'\n[inválido](../../.local/inexistente.md)\n');
  assert.throws(build,/inexistente.md/);
  console.log('Fonte, escape e recusa de link inválido OK');
}finally{fs.rmSync(cwd,{recursive:true,force:true})}
