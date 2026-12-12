# Governança do Rabelus Deck

O Rabelus Lab mantém este projeto independente. O titular do repositório decide sobre escopo, licença, segurança, versões e acesso ao dispositivo. Contribuidores respondem por tarefas até a revisão. Automações fornecem evidências.

**Organização é lindo!** • **Antes, durante e depois, SEMPRE!** • **Cada um é UM! Todos, são UM!**

Debata propostas em Discussions. Converta trabalho aceito em tarefas delimitadas. Antes de decisões irreversíveis, registre opções e discordâncias em ADR numerada. Busque consenso e solicite decisão documentada do mantenedor. Substitua decisões por novas ADRs. Declare conflitos e encaminhe a outro revisor quando disponível.

## Aprovação binária

A [ADR-0002](docs/decisions/ADR-0002.md) estabelece PT-BR como padrão e exige as versões estáveis mais atuais em toda a cadeia. Qualquer aviso ou teste com falha reprova a entrega, inclusive com CI verde. Identifique a causa, corrija e repita os testes. Não suprima alertas. Em caso de ambiguidade ou bloqueio, solicite revisão do mantenedor. Registre evidências de cada etapa.

Use PR para main, verificações aprovadas e revisão do mantenedor. Exija revisão independente para operações privilegiadas e gravações no dispositivo. Proibido forçar main. Crie tag SemVer anotada após validar clone limpo, histórico e publicação. Reverta por novo commit documentado.

## Origem e tratamento de ocorrências

| Origem | Exemplos | Responsável e resposta |
|---|---|---|
| Projeto | Código, conteúdo e dependências escolhidas | Autor corrige e reproduz o teste |
| Infraestrutura | Configuração de CI, empacotamento e implantação | Mantenedor revisa a cadeia e valida a entrega publicada |
| Terceiros | Ambiente gerenciado do Dependabot | Mantenedor coleta evidências, pede revisão e acompanha o fornecedor |

Registrar identificação, origem, versão ou execução, efeito, responsável, decisão e critério de encerramento. Examinar logs e anotações de cada fluxo, inclusive os externos. Uma coleta incompleta impede a aprovação. A autorização de escopo deve identificar a ocorrência e o que pode seguir. Preservar a reprovação no escopo afetado. Reabrir a análise diante de qualquer sintoma novo.

[EXT-0001](docs/quality/EXT-0001.md) documenta a autorização específica para publicar o site após controles próprios aprovados.
