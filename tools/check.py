"""Check the Git index. Supply a trusted base SHA to enforce append-only history."""
import json, re, subprocess, sys
from pathlib import Path

def git(*args):
    return subprocess.check_output(['git', *args])

def require(ok, message):
    if not ok:
        sys.exit(message)

paths = set(git('ls-files', '-z').decode().strip('\0').split('\0'))
site = {'website/index.html', 'website/deck.css', 'website/deck.js','website/reader.css','website/reader.js'}
require({p for p in paths if p.startswith('website/')} == site, 'Unexpected Pages payload')
require({'AGENTS.md','STATUS.md','CHANGELOG.md','SECURITY.md','README.md','LICENSE'} <= paths, 'Missing core file')
for p in sorted(paths):
    require(re.fullmatch(r'[\w./-]+',p) and not re.search(r'(^|/)(\.local|\.env|node_modules|private|secrets)(/|\.|$)',p,re.I),p)
    require(Path(p).suffix in {'.md','.py','.cjs','.json','.yml','.html','.css','.js','.svg'} or p in {
        '.editorconfig','.gitattributes','.gitignore','LICENSE','.github/CODEOWNERS'}, p)
    require(git('ls-files','-s','--',p).startswith(b'100'),p)
    data = git('show', ':'+p)
    require(len(data)<250000 and b'\0' not in data,p)
    body = data.decode()
    require(not re.search(r'(/h[o]me/|/U[s]ers/|github[_]pat_|gh[pousr]_[A-Za-z0-9]{20}|AKIA[A-Z0-9]{16}|-----B[E]GIN .*PRIVATE KEY|[\w.+-]+@[\w.-]+\.[a-z]{2,})',body), 'Review sensitive data in '+p)
    if p.endswith('.md'):
        for link in re.findall(r'\]\(([^)#]+)',body):
            if ':' not in link:
                require((Path(p).parent/link).exists(),p+' → '+link)
    if p.startswith('records/events/'):
        event=json.loads(body)
        require(event['id']=='EVT-'+Path(p).stem and event['evidence'] in paths,p)
if len(sys.argv)>1:
    base=sys.argv[1]
    for p in git('ls-tree','-r','--name-only',base,'--','CHANGELOG.md','records/events').decode().splitlines():
        require(p in paths,'Deleted '+p)
        before, after=git('show',base+':'+p),git('show',':'+p)
        require(after.startswith(before) if p=='CHANGELOG.md' else after==before,'History rewritten '+p)
print('PASS •',len(paths),'indexed files')
