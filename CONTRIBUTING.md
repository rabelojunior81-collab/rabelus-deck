# Como contribuir

Leia o [guia](docs/index.md) e o [código de conduta](CODE_OF_CONDUCT.md). Abra uma issue sanitizada, reserve uma tarefa e use ramo próprio com Conventional Commits. Envie uma mudança revisável por PR sob a licença MIT. Escreva em PT-BR e mantenha a apresentação inglesa equivalente.

## Verificação local

Na raiz, com Git, Python 3.10+, Node estável atualizado, npm e Chromium, prepare o índice apenas com os arquivos revisados. Substitua a base se necessário.

~~~sh
git diff --cached --check
python3 tools/check.py origin/main
python3 -W error -m unittest discover -s tests -p quality.py
npm ci --ignore-scripts
npm audit
node --check website/deck.js
npm outdated
npm run build
node tests/source.cjs
export CHROMIUM="$(command -v chromium)"
node tests/site.cjs "file://$PWD/dist/index.html"
node tests/reader.cjs "file://$PWD/dist/index.html"
~~~

Inspecione capas, links e navegação por teclado. Revise versões, logs e anotações do GitHub. **Aviso ou falha reprova.** Corrija e repita. Solicite revisão do mantenedor diante de bloqueio ou ambiguidade. Registre o resultado, atualize STATUS.md e preserve o histórico.

## English

Start from STATUS.md. Use a topic branch, a session record and a focused PR. Run the commands above against the target branch. Review dependencies and deployment logs. Any warning or failure blocks acceptance. Fix and retest, or ask the maintainer for review if blocked or uncertain. Never attach raw input traces.
