# Como publicar uma página

Edite o Markdown da página e abra um PR. O gerador lê o mesmo arquivo que aparece no GitHub. A publicação no Pages ocorre após integração em main. Nunca edite o HTML gerado em dist.

## Prévia local

~~~sh
npm ci --ignore-scripts
npm run build
python3 -m http.server 8080 --bind 127.0.0.1 --directory dist
~~~

Abra a raiz local e selecione Pesquisa ou Documentação. Confira também a apresentação móvel e a navegação por teclado.

## Nova fonte

Inclua apenas Markdown público revisado no catálogo de tools/build.cjs. Defina endereço permanente e seção. O primeiro título fornece o nome da página. Links relativos entre fontes cadastradas se tornam locais. Outros arquivos públicos rastreados abrem no GitHub. Use links HTTPS explícitos para referências externas.

O gerador rejeita caminhos privados e links locais inexistentes. HTML bruto é apresentado como texto. O site empacota apenas o simulador, os recursos do leitor e as páginas da lista permitida. O texto dos documentos segue o idioma do arquivo original.
