# Pendências

- IDEA-0001 • Comparar perfil local e atalhos internos após EXP-0001 e requisitos de recuperação.
- IDEA-0002 • Explorar retorno acessível sem pressupor LEDs RGB.
- IDEA-0003 • Ensaiar retomada entre dois clientes com caminhos em disputa.

## IDEA-0004 • Renovate e alternativas

**Aberta • Sem sprint definida • Sem decisão de migração**

Comparar o Dependabot atual com [Renovate](https://docs.renovatebot.com/) hospedado ou autogerido e uma rotina própria baseada em ferramentas nativas dos ecossistemas. Incluir outras opções se atenderem ao escopo. Avaliar separadamente a cobertura de alertas e a geração de PRs.

- Comparar permissões, isolamento, registros auditáveis, portabilidade, custo de manutenção, dependências transitivas e suporte a Actions fixadas por SHA.
- Reproduzir em repositório descartável os casos de atualização simples, mudança incompatível, PR obsoleto e execução com aviso. Medir cobertura, ruído e tempo até a proposta.
- Produzir matriz com evidências, requisitos de reversão e ADR antes de qualquer adoção. Evitar dois robôs abrindo propostas concorrentes no projeto principal.

Referência • [RES-0009](../../docs/research/dependabot.md).
