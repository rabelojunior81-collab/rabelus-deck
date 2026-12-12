# Segurança e classificação

Use Security → Report a vulnerability no GitHub para relatos privados. Se indisponível, solicite um canal privado sem expor detalhes. Inclua reprodução sintética mínima, impacto e revisão afetada. A equipe fará triagem privada, coordenará a correção e publicará um aviso após mitigação. Mantemos apenas a versão mais recente.

| Classe | Exemplos | Tratamento |
|---|---|---|
| PUBLIC | Código, textos revisados, dados sintéticos | Git após revisão |
| INTERNAL | Rascunhos e decisões em análise | Somente em .local |
| PRIVATE | Capturas, identificadores, fotos e configurações pessoais | Fora do repositório, retenção mínima |
| SECRET | Credenciais e chaves privadas | Cofre externo |

Classifique como INTERNAL em caso de dúvida. Remova dados sensíveis, inspecione metadados e solicite revisão antes de publicar. Nunca capture entradas de outros teclados. O gitignore não protege arquivos rastreados. Confira o índice e execute tools/check.py. As verificações são heurísticas.

Revogue credenciais expostas imediatamente, suspenda a distribuição, alerte o titular e registre o incidente sanitizado. Privacidade prevalece sobre retenção de histórico. O Pages recebe apenas os cinco recursos do site e o HTML gerado a partir do catálogo público em tools/build.cjs. O diretório dist é recriado antes do empacotamento. Nenhuma pasta de trabalho, dependência ou fonte Markdown é enviada como parte do artefato. PRs não recebem credenciais de implantação. Fixe Actions por SHA e trate macros e contribuições como entradas não confiáveis.

English • Report privately via GitHub Security Advisories. Never publish sensitive evidence.
