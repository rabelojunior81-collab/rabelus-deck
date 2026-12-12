# Rabelus Deck • instruções operacionais

PT-BR é o idioma padrão. Mantenha README e simulador em português e inglês. Estas instruções valem para Codex, Claude Code, OpenCode e pessoas. Não importe identidades, memória privada ou credenciais de outros projetos.

1. Leia STATUS.md, GOVERNANCE.md, SECURITY.md, docs/index.md, sprint ativa e eventos recentes. Confira o estado Git e registre a revisão de origem.
2. Abra uma sessão com templates/session.md. Reserve tarefa e caminhos em ramo próprio, coordene edições simultâneas e preserve divergências.
3. Siga docs/methodology/process.md. Registre apenas ferramenta, modelo e esforço observáveis. Não publique conversas, raciocínio interno ou estado pessoal.
4. Não grave macros, altere permissões ou instale serviços sem autorização específica. Restrinja ações remotas ao escopo solicitado.
5. Use as versões estáveis mais recentes. Confira dependências diretas e indiretas, runtimes e publicação. Execute python3 tools/check.py com a base do PR e a suíte de CONTRIBUTING.md. Revise o índice e metadados.
6. **Qualquer falha ou aviso reprova a entrega.** Investigue, documente, corrija e teste novamente. Confira logs e anotações inclusive após o deploy. Nunca silencie o alerta ou flexibilize o teste para passar. Havendo bloqueio ou ambiguidade, solicite revisão do mantenedor antes de aprovar.
7. Acrescente eventos e CHANGELOG.md. Atualize STATUS.md, libere os caminhos e registre evidências e próxima ação. Preserve o histórico.

8. Classifique ocorrências por origem conforme GOVERNANCE.md. Antes de cada entrega audite os fluxos externos com tools.external e registre a amostra. Consulte docs/quality/EXT-0001.md para os limites da autorização do mantenedor.
