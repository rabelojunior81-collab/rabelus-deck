// Catálogo público. Cada título e todo o corpo vêm do Markdown.
const fs = require('node:fs');
const path = require('node:path').posix;
const {execFileSync} = require('node:child_process');
const MarkdownIt = require('markdown-it');
const md = new MarkdownIt({html:false});
const escape = md.utils.escapeHtml;
const repo = 'https://github.com/rabelojunior81-collab/rabelus-deck';
const files = new Set(execFileSync('git',['ls-files','-z']).toString().split('\0'));
const groups = {
  Bancada: {
    pesquisa:'docs/research/register.md',
    dependabot:'docs/research/dependabot.md',
    dispositivo:'hardware/devices/ch57x-1189-8890/README.md',
    experimento:'records/experiments/EXP-0001.md'
  },
  Projeto: {
    documentacao:'docs/index.md', estado:'STATUS.md', plano:'ROADMAP.md',
    pendencias:'planning/backlog/README.md',
    brainstorm:'docs/brainstorm/BRAIN-0001.md', simulador:'docs/specifications/SPEC-0001.md'
  },
  Comunidade: {
    contribuir:'CONTRIBUTING.md', processo:'docs/methodology/process.md', governanca:'GOVERNANCE.md',
    seguranca:'SECURITY.md', conduta:'CODE_OF_CONDUCT.md', qualidade:'docs/quality/EXT-0001.md',
    publicacao:'docs/methodology/site.md'
  },
  Arquivo: {
    historico:'CHANGELOG.md', 'adr-0001':'docs/decisions/ADR-0001.md','adr-0002':'docs/decisions/ADR-0002.md',
    'sprint-000':'planning/sprints/000-foundation/README.md','sprint-001':'planning/sprints/001-quality/README.md',
    'sprint-003':'planning/sprints/003-dependabot/README.md',
    'sprint-002':'planning/sprints/002-caderno/README.md','teste-0001':'records/validations/TEST-0001.md',
    'teste-0002':'records/validations/TEST-0002.md'
  }
};
const read = file=>{
  if(!files.has(file)||fs.realpathSync(file)!==path.resolve(file)) throw Error(file);
  return fs.readFileSync(file,'utf8');
};
const pages=Object.entries(groups).flatMap(([group,items])=>Object.entries(items).map(([slug,file])=>{
  const source=read(file);
  const title=source.match(/^# (.+)/)?.[1];
  if(!title)throw Error('Título ausente em '+file);
  return {group,slug,file,title,source};
}));
function destination(file,url){
  if(/^https:\/\//.test(url))return url;
  if(url==='http://127.0.0.1:8080')return '../index.html';
  const [relative,anchor]=url.split('#');
  const target=path.join(path.dirname(file),relative);
  if(!files.has(target))throw Error(file+' → '+url);
  const local=pages.find(p=>p.file===target);
  return (local?'../'+local.slug+'/index.html':repo+'/blob/main/'+target)+(anchor?'#'+anchor:'');
}
md.renderer.rules.link_open=(tokens,i,options,env,self)=>{
  const t=tokens[i];
  t.attrSet('href',destination(env.file,t.attrGet('href')));
  return self.renderToken(tokens,i,options);
};
md.renderer.rules.image=()=>{throw Error('Imagem não revisada')};
md.renderer.rules.table_open=()=>'<div class="scroll" tabindex="0"><table>';
md.renderer.rules.table_close=()=>'</table></div>';
const out='dist';
if(fs.existsSync(out)) {
  if(!fs.existsSync(out+'/.generated')) throw Error('dist sem identificação do gerador');
  fs.rmSync(out,{recursive:true});
}
fs.mkdirSync(out);
fs.writeFileSync(out+'/.generated','Rabelus Deck');
for(const asset of ['index.html','deck.js','deck.css','reader.css','reader.js'])
  fs.writeFileSync(out+'/'+asset,read('website/'+asset));
for(const [index,page] of pages.entries()){
  const {file,title,group,slug,source}=page;
  const sidebar=Object.keys(groups).map(key=>`<section><h2>${key}</h2>`+
    pages.filter(p=>p.group===key).map(p=>`<a ${p===page?'aria-current="page"':''} href="../${p.slug}/index.html">${escape(p.title)}</a>`).join('')+'</section>').join('');
  const next=pages[(index+1)%pages.length];
  const body=md.render(source,{file});
  const html=`<!doctype html>
<html lang="${['adr-0001','sprint-000','teste-0001'].includes(slug)?'en':'pt-BR'}"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escape(title)} · Rabelus Deck</title>
<link rel="icon" href="data:,"><link rel="stylesheet" href="../reader.css">
<script defer src="../reader.js"></script></head>
<body id="top" class="${slug}">
<header><a class="brand" href="../index.html"><b>▚</b> RABELUS LAB <span>/ Deck_</span></a>
<nav><a href="../pesquisa/index.html">Pesquisa</a><a href="../documentacao/index.html">Documentação</a><a href="${repo}">GitHub ↗</a></nav></header>
<main><aside><button id="toggle" aria-expanded="false" aria-controls="menu">Índice do caderno <span>＋</span></button>
<div id="menu"><input type="search" aria-label="Filtrar páginas" placeholder="Buscar página…"><div id="links">${sidebar}</div>
<p id="empty" hidden>Nenhum título encontrado.</p></div></aside>
<article><div class="meta"><span>● &nbsp; ${group.toUpperCase()}</span><a href="${repo}/blob/main/${file}">Ver fonte ↗</a></div>
${body}
<footer><a href="#top">↑ Topo</a><a href="../${next.slug}/index.html">${escape(next.title)} →</a></footer>
</article></main></body></html>`;
  fs.mkdirSync(out+'/'+slug);
  fs.writeFileSync(out+'/'+slug+'/index.html',html);
}
console.log(pages.length,'documentos gerados');
