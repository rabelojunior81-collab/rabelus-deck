"""Reprove avisos ou falhas nos jobs concluídos desta tentativa."""
import json
import os
import subprocess
import sys
import re

def check_log(log):
    # Reconhecer mensagens emitidas, sem confundir argumentos como --warning=...
    pattern = r'(?i)(?<![-\w])(?:[a-z]*warning|warn|deprecated)(?=[: \t]|$)|##\[error\]'
    for line in log.splitlines():
        if re.search(pattern, line):
            raise ValueError('Aviso ou erro no log. Inspecione o job de origem.')


def pages(path, key=None):
    raw = subprocess.check_output(['gh', 'api', '--paginate', '--slurp', path])
    for page in json.loads(raw):
        yield from page[key] if key else page

def check(jobs, annotations):
    if not jobs:
        raise ValueError('Nenhum job encontrado')
    for job in jobs:
        if job['conclusion'] != 'success':
            raise ValueError(job['name'] + ' sem aprovação')
        for item in annotations(job):
            if item['annotation_level'] != 'notice':
                raise ValueError(f"{job['name']} • {item['annotation_level']}")
        print(job['name'], 'OK')

if __name__ == '__main__':
    repo = 'repos/' + os.environ['GITHUB_REPOSITORY']
    run = os.environ['GITHUB_RUN_ID']
    found = list(pages(f'{repo}/actions/runs/{run}/jobs?per_page=100', 'jobs'))
    selected = [j for j in found if j['name'] in sys.argv[1:]]
    if {j['name'] for j in selected} != set(sys.argv[1:]):
        sys.exit('Job ausente')
    check(selected, lambda j: pages(j['check_run_url'] + '/annotations?per_page=100'))

    for job in selected:
        log = subprocess.check_output(['gh', 'api', '--allow-escape-sequences', f"{repo}/actions/jobs/{job['id']}/logs"])
        check_log(re.sub(r'\x1b\[[0-9;]*m', '', log.decode(errors='replace')))
        print(job['name'], '• log OK')
