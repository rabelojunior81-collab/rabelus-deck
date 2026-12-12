# 1189:8890 • seis teclas e um dial

No Linux, 12 Mb/s e corrente máxima declarada de 100 mA. Sem nome de fabricante, produto ou número de série. O par VID/PID identifica uma família, sem distinguir unidades.

| Interface | Endpoint | Bytes / intervalo | Função declarada |
|---|---|---|---|
| 0 | IN 81h | 64 / 10 ms | Teclado |
| 1 | OUT 02h | 64 / 10 ms | Possível canal de configuração |
| 2 | IN 83h | 4 / 10 ms | Teclado e multimídia |
| 3 | IN 82h | 4 / 10 ms | Ponteiro relativo, roda e três botões |

A [convenção de orientação](https://github.com/kriomant/ch57x-keyboard-tool/blob/master/example-mapping.yaml) conta duas linhas e três colunas com o dial à direita. Gire no sentido horário para três linhas de duas teclas e dial embaixo. Perfil candidato ch57x-2. Seis teclas, dois sentidos e possível clique somam nove entradas potenciais. Camadas, seleção de cores e recuperação da memória seguem em aberto.
