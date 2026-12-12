# Dependabot sob fiscalização

RES-0009 • 12/12/2026 • Rabelus Deck

Quem atualiza as ferramentas usadas para publicar este caderno? O Dependabot identifica oportunidades de atualização no GitHub. A decisão de integrar cada mudança continua com o projeto. Um segundo controle verifica o trabalho do próprio robô.

## Três funções distintas

| Função | Gatilho | Resultado esperado |
|---|---|---|
| Alertas de segurança | O GitHub associa uma vulnerabilidade conhecida a uma dependência identificada | Alerta com pacote, impacto e versões afetadas |
| Atualizações de segurança | Existe uma correção que o bot consegue propor | PR de correção para revisão |
| Atualizações de versão | Calendário definido por ecossistema | PR de manutenção mesmo sem vulnerabilidade conhecida |

O [guia oficial](https://docs.github.com/en/code-security/getting-started/dependabot-quickstart-guide) explica como os três mecanismos se relacionam. Zero alertas abertos informa o estado da consulta. A cobertura depende dos componentes identificados e dos avisos disponíveis.

## Onde ele atua

O [arquivo de configuração](../../.github/dependabot.yml) monitora npm e GitHub Actions na raiz. Segundo a [referência de opções](https://docs.github.com/en/code-security/dependabot/dependabot-version-updates/configuration-options-for-the-dependabot.yml-file), a frequência daily para versões corresponde aos dias úteis. Verificar alertas de segurança é uma atividade separada.

O npm registra dependências diretas no [manifesto](../../package.json) e a árvore resolvida no [lockfile](../../package-lock.json). Por exemplo, o gerador usa markdown-it, que por sua vez utiliza outros pacotes. Uma Action também pode chamar outra Action internamente. Por isso revisamos a cadeia efetivamente executada e os logs, além do diff.

O bot pode abrir branches, criar commits e propor PRs que disparam os testes do repositório. A integração automática estava desabilitada na auditoria. O fluxo atual não autoriza o bot a aprovar a própria mudança. O processo acontece na infraestrutura do GitHub, sem acesso concedido ao macro pad.

## O que aconteceu aqui

| Proposta original | Resultado observado |
|---|---|
| [#1 · checkout](https://github.com/rabelojunior81-collab/rabelus-deck/pull/1) | O projeto atualizou a Action para v7.0.1 |
| [#2 · deploy-pages](https://github.com/rabelojunior81-collab/rabelus-deck/pull/2) | Depois da atualização, DEP0040 motivou a [troca pela API Pages](../../records/validations/TEST-0002.md) |
| [#3 · upload-pages-artifact](https://github.com/rabelojunior81-collab/rabelus-deck/pull/3) | O empacotamento local com tar e o envio direto substituíram o intermediário |

As três propostas foram encerradas quando perderam a necessidade. Um pedido de revisão é uma proposta de mudança. Uma falha de CI indica que um controle reprovou. Um alerta de segurança é um terceiro tipo de mensagem e exige avaliação específica.

## Auditoria de referência

Em 12/12/2026, a API informou correções de segurança ativas, sem pausa, zero alertas de segurança abertos e zero PRs abertos. As seis execuções disponíveis do Dependabot terminaram com sucesso segundo o GitHub. O controle local reprovou as seis pelo mesmo aviso de certificados [EXT-0001](../quality/EXT-0001.md).

| Tipo | Evidência |
|---|---|
| Atualizações de Actions | [Primeira consulta](https://github.com/rabelojunior81-collab/rabelus-deck/actions/runs/49018705821) e [segunda consulta](https://github.com/rabelojunior81-collab/rabelus-deck/actions/runs/49020865866) |
| Atualizações npm | [Consulta de pacotes](https://github.com/rabelojunior81-collab/rabelus-deck/actions/runs/49020865917) |
| Manutenção de PRs | [Deploy](https://github.com/rabelojunior81-collab/rabelus-deck/actions/runs/49020992747), [checkout](https://github.com/rabelojunior81-collab/rabelus-deck/actions/runs/49020992820) e [upload](https://github.com/rabelojunior81-collab/rabelus-deck/actions/runs/49020995251) |

## Rotina independente

Todos os dias às 18h de São Paulo, uma automação local do Codex consulta o GitHub. O agendamento depende deste dispositivo, de conectividade e de credenciais de leitura válidas. Clonar o projeto não instala a automação. O verificador é portátil.

1. Listar as execuções desde a última coleta completa com um dia de sobreposição. Na primeira rodada, examinar sete dias. Distinguir execuções de versão das tarefas de manutenção de PRs.
2. Inspecionar conclusão, anotações e logs por ID. Repetir consultas transitórias e registrar evidência incompleta se o acesso continuar indisponível.
3. Conferir alertas, PRs, testes, configuração de atualizações, correções de segurança e integração automática. Investigar a ausência de um ecossistema por dois dias úteis completos.
4. Acrescentar um registro sanitizado ao histórico local em `.local/dependabot/auditoria.jsonl`. Comparar com a coleta anterior e comunicar mudanças relevantes ao mantenedor.
5. Manter a ocorrência aberta até obter novas verificações de versão limpas em ambos os ecossistemas e revisão humana. A autorização específica de publicação do site não cobre outros avisos.

## Reprodução manual

Com GitHub CLI autenticado e Python 3, na raiz do projeto:

~~~sh
gh api repos/{owner}/{repo}/actions/workflows --jq '.workflows[] | [.id,.name]'
gh api --paginate 'repos/{owner}/{repo}/actions/workflows/451474509/runs?per_page=100' --jq '.workflow_runs[] | [.id,.name,.conclusion]'
python3 -m tools.external 49020865866 49020865917
gh api --paginate 'repos/{owner}/{repo}/dependabot/alerts?state=open' --jq '.[].number'
gh api repos/{owner}/{repo}/automated-security-fixes
gh api repos/{owner}/{repo} --jq .allow_auto_merge
~~~

Substitua os IDs históricos pelas execuções novas. O código 0 aprova a amostra, 1 registra ocorrência e 2 indica coleta incompleta. Logs podem expirar. Não publique saídas brutas. Verifique a [política de governança](../../GOVERNANCE.md) antes de tomar qualquer ação.

## Questão em aberto

O [estudo comparativo IDEA-0004](../../planning/backlog/README.md) avaliará Renovate e outras alternativas. Mantemos o Dependabot durante a pesquisa. Nenhuma migração foi decidida.
