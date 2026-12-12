"""Audite workflows externos por ID. Saída 1 para ocorrência e 2 para coleta incompleta."""
import re
import subprocess
import sys
from tools.annotations import pages, check_log

def review(job, annotations, log):
    findings = set()
    if job['conclusion'] != 'success':
        findings.add('execução reprovada')
    if any(item['annotation_level'] != 'notice' for item in annotations):
        findings.add('anotação pendente')
    if not log.strip():
        raise ValueError('log ausente')
    for line in log.splitlines():
        try:
            check_log(line)
        except ValueError:
            findings.add('EXT-0001' if 'rehash: warning: skipping ca-certificates.crt' in line
                         else 'outra mensagem para revisão')
    return findings

def run(ids):
    repo = 'repos/rabelojunior81-collab/rabelus-deck'
    failed = False
    for number in ids:
        if not number.isdecimal():
            raise ValueError('use o ID numérico da execução')
        jobs = list(pages(f'{repo}/actions/runs/{number}/jobs?per_page=100', 'jobs'))
        if not jobs:
            raise ValueError('nenhum job')
        for job in jobs:
            raw = subprocess.check_output(['gh','api','--allow-escape-sequences',
                                           f"{repo}/actions/jobs/{job['id']}/logs"])
            log = re.sub(r'\x1b\[[0-9;]*m', '', raw.decode(errors='replace'))
            notes = list(pages(job['check_run_url'] + '/annotations?per_page=100'))
            findings = review(job, notes, log)
            failed |= bool(findings)
            print(number, job['id'], ', '.join(sorted(findings)) if findings else 'OK')
    return int(failed)

if __name__ == '__main__':
    if len(sys.argv) < 2:
        sys.exit('Uso: python3 -m tools.external ID [ID ...]')
    try:
        result = run(sys.argv[1:])
    except (ValueError, subprocess.CalledProcessError, KeyError):
        print('Coleta incompleta. Repetir antes de avaliar.', file=sys.stderr)
        sys.exit(2)
    sys.exit(result)
