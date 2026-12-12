[![Rabelus Deck • Seis teclas. Um dial. Seu Linux.](branding/deck-pt.svg)](https://rabelojunior81-collab.github.io/rabelus-deck/)

<p align="center"><strong>Português (Brasil)</strong>　·　<a href="README.en.md">English</a></p>

<p align="center">
<a href="https://github.com/rabelojunior81-collab/rabelus-deck/releases"><img alt="Última versão" src="https://img.shields.io/github/v/release/rabelojunior81-collab/rabelus-deck?style=flat-square&amp;color=a5df87&amp;label=vers%C3%A3o"></a>
<a href="https://github.com/rabelojunior81-collab/rabelus-deck/actions/workflows/pages.yml"><img alt="Verificação e publicação" src="https://github.com/rabelojunior81-collab/rabelus-deck/actions/workflows/pages.yml/badge.svg?branch=main"></a>
<img alt="Omarchy e Hyprland" src="https://img.shields.io/badge/Omarchy-Hyprland-93bcff?style=flat-square">
<a href="LICENSE"><img alt="Licença MIT" src="https://img.shields.io/badge/licen%C3%A7a-MIT-f6b879?style=flat-square"></a>
</p>

<p align="center"><a href="https://rabelojunior81-collab.github.io/rabelus-deck/"><strong>▶ Experimentar o simulador</strong></a>　·　<a href="https://rabelojunior81-collab.github.io/rabelus-deck/pesquisa/">Pesquisa</a>　·　<a href="https://rabelojunior81-collab.github.io/rabelus-deck/documentacao/">Documentação</a>　·　<a href="https://github.com/rabelojunior81-collab/rabelus-deck/discussions">Conversar com a comunidade</a></p>

## Um botão de volume também pode percorrer arquivos?

Coloque a mão sobre um teclado de seis teclas. Ao sair do editor de áudio e abrir um projeto de código, o que você gostaria que mudasse sob seus dedos?

O **Rabelus Deck** investiga essa pergunta com um macro pad USB e o [Omarchy](https://omarchy.org/). Nosso primeiro protótipo cabe no navegador. Troque de perfil e veja como o mesmo gesto ganha funções diferentes.

> [!TIP]
> Escolha **Estúdio**, gire o dial e clique nele. Mude para **Código** e repita. A legenda mostra cada ação simulada. Também funciona com Tab, setas e Enter.

| Perfil | 01 · 02 | 03 · 04 | 05 · 06 | Girar / pressionar |
|---|---|---|---|---|
| 🟢 Mesa | Terminal · Navegador | Arquivos · Captura | Microfone · Janelas | Volume / Silenciar |
| 🟠 Estúdio | Gravar · Marcar | Repetir · Cortar | Desfazer · Exportar | Linha do tempo / Reproduzir ou pausar |
| 🔵 Código | Editor · Shell | Testes · Diferenças | Docs · Buscar | Arquivos / Selecionar |

> [!IMPORTANT]
> A prévia simula os comandos na página. Ela funciona sem hardware, sem permissões USB e sem instalar serviços. O controle físico ainda está em pesquisa.

## O que descobrimos na bancada

Um aparelho apareceu no Linux como dois teclados e controles de ponteiro. A quarta interface só recebe dados do computador. Essa diferença importa ao tentar associar cada gesto a uma ação única.

| Evidência | Resultado | Onde conferir |
|---|---|---|
| 🟢 Observado | USB `1189:8890`, seis teclas, um dial e quatro interfaces HID | [Ficha do dispositivo](hardware/devices/ch57x-1189-8890/README.md) |
| 🟡 Em investigação | Clique do dial, camadas, persistência e iluminação | [Protocolo de teste](records/experiments/EXP-0001.md) |
| 🟣 Proposta | Perfis por aplicativo e integração com o Hyprland | [Brainstorm](docs/brainstorm/BRAIN-0001.md) |

<details>
<summary><strong>Por que identificar o dispositivo antes de criar atalhos?</strong></summary>

Em outro teclado, as legendas de Print Screen e Scroll Lock estavam invertidas em relação aos códigos enviados. Um mapa específico corrigiu as duas teclas. No ambiente testado, F20 também controla o microfone. Antes de reservar teclas extras, precisamos conferir os símbolos e atalhos efetivos de cada sistema.

[Consultar as oito linhas de pesquisa](docs/research/register.md)
</details>

## Experimente em casa

Para montar o site completo a partir dos documentos, use Git, Node estável, npm e Python 3.

```sh
git clone https://github.com/rabelojunior81-collab/rabelus-deck.git
cd rabelus-deck
python3 tools/check.py
npm ci --ignore-scripts
npm run build
python3 -m http.server 8080 --bind 127.0.0.1 --directory dist
```

Acesse [localhost:8080](http://127.0.0.1:8080). Para reproduzir os testes de interação, consulte o [guia de contribuição](CONTRIBUTING.md).

## Ajude a desenhar o próximo perfil

Qual função você manteria fixa em todos os aplicativos? [Compartilhe uma ideia](https://github.com/rabelojunior81-collab/rabelus-deck/discussions) ou [relate uma observação](https://github.com/rabelojunior81-collab/rabelus-deck/issues/new/choose) com modelo, ambiente e resultado. Remova dados pessoais e registros brutos de entrada.

[Plano](ROADMAP.md) · [Estado atual](STATUS.md) · [Histórico](CHANGELOG.md) · [Governança](GOVERNANCE.md) · [Segurança](SECURITY.md) · [Conduta](CODE_OF_CONDUCT.md)

---

**Rabelus Lab** · Projeto independente para a comunidade Omarchy, sob [licença MIT](LICENSE). Agradecemos à [comunidade CH57x](https://github.com/kriomant/ch57x-keyboard-tool) pela pesquisa pública sobre o protocolo.
