# Rabelus Deck_

**Seis teclas e um controle giratório para seu ambiente Linux.** Projeto independente do Rabelus Lab para a comunidade [Omarchy](https://omarchy.org/).

[Experimentar](https://rabelojunior81-collab.github.io/rabelus-deck/) · [English](README.md) · [Pesquisa](docs/index.md) · [Plano](ROADMAP.md)

## 0.1.0 · Prévia de pesquisa

Escolha Desktop para volume, Studio para linha do tempo ou Code para arquivos. Pressione as teclas virtuais e use as setas com o controle giratório em foco. A simulação funciona dentro da página, sem acesso ao dispositivo.

Confirmamos a detecção USB do [1189:8890](hardware/devices/ch57x-1189-8890/README.md) no Linux com Hyprland. Ações nativas, gravação de macros e camadas ainda dependem de validação.

Abra website/index.html ou execute na raiz com Python 3.

~~~sh
python3 tools/check.py
python3 -m http.server 8080 --bind 127.0.0.1 --directory website
~~~

Acesse http://127.0.0.1:8080. A proposta separa leitura dos eventos, seleção de perfil e execução das ações. O [primeiro experimento](records/experiments/EXP-0001.md) investigará a identificação dos controles.

[Contribuir](CONTRIBUTING.md) · [Governança](GOVERNANCE.md) · [Segurança](SECURITY.md) · [Histórico](CHANGELOG.md) · [MIT](LICENSE)

Créditos à [comunidade CH57x](https://github.com/kriomant/ch57x-keyboard-tool). Sem vínculo oficial com o Omarchy ou o fabricante.
