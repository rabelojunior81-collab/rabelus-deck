# Pesquisa

O que seis teclas e um dial revelam ao Linux? Este registro de 12/12/2026 separa o que vimos na bancada das hipóteses que ainda precisamos testar. Fotos e registros brutos permanecem privados.

| Registro | Evidência | Resultado e limites |
|---|---|---|
| RES-0001 | Observado | Seis teclas lisas, placa translúcida, luz azul e controle rotativo inferior. Revisão desconhecida. |
| RES-0002 | Observado | Quatro interfaces HID. A interface apenas de saída explica o aviso de entrada ausente. Ver [ficha USB](../../hardware/devices/ch57x-1189-8890/README.md). |
| RES-0003 | Observado | Linux enumerou teclado, multimídia e ponteiro. Hyprland listou dois teclados. Atribuições físicas pendentes. |
| RES-0004 | Documentado | [Dispositivos compatíveis](https://github.com/kriomant/ch57x-keyboard-tool#supported-macro-keyboards) incluem 1189:8890 e variantes de seis teclas. Chip desconhecido. |
| RES-0005 | Documentado | O [driver](https://github.com/kriomant/ch57x-keyboard-tool/blob/master/src/main.rs) vincula ch57x-2 a 8890. Há [combinações, sequências e ponteiro](https://github.com/kriomant/ch57x-keyboard-tool/blob/master/doc/actions.md). Gravação e recuperação sem validação. |
| RES-0006 | Inferido | Dois contatos e pino central sugerem encaixe MX. Marca e compatibilidade pendentes. |
| RES-0007 | Verificado | Outro teclado enviava Print e Scroll Lock invertidos. Ajuste XKB por dispositivo restaurou a captura. PgUp e PgDn funcionaram com texto rolável. F20–22 acionam microfone e touchpad no ambiente observado. |
| RES-0008 | Proposto | Encaminhar eventos para perfis conforme o aplicativo. Testar duplicidade, foco, retenção e desconexão. |

Para reproduzir, confira os descritores sysfs, hyprctl devices -j, hyprctl binds -j e xkbcli compile-keymap com o layout ativo. Os endereços podem mudar após reconexão. Remova dados pessoais antes de compartilhar.

## Manutenção do laboratório

[RES-0009 • Dependabot sob fiscalização](dependabot.md) investiga como as próprias ferramentas de publicação são atualizadas e auditadas.

## Como ler as evidências

Observado indica evidência direta. Verificado exige repetição com resultado. Documentado cita fonte. Inferido interpreta sinais. Proposto indica uma opção em discussão.

Consulte a [ficha USB](../../hardware/devices/ch57x-1189-8890/README.md) ou avance para o [experimento planejado](../../records/experiments/EXP-0001.md).
