# 1189:8890 • six keys, one dial

Observed on Linux at full speed (12 Mb/s), declared maximum 100 mA. No manufacturer, product or serial strings. A shared VID/PID cannot identify an individual unit.

| Interface | Endpoint | Bytes / interval | Descriptor role |
|---|---|---|---|
| 0 | IN 81h | 64 / 10 ms | keyboard |
| 1 | OUT 02h | 64 / 10 ms | candidate configuration path |
| 2 | IN 83h | 4 / 10 ms | keyboard and consumer control |
| 3 | IN 82h | 4 / 10 ms | relative pointer, wheel, three buttons |

[Orientation convention](https://github.com/kriomant/ch57x-keyboard-tool/blob/master/example-mapping.yaml) counts two rows and three columns with the knob on the right. Rotate clockwise for three rows of two, knob below. Candidate model ch57x-2. Six presses plus two turns and a possible click give nine candidate inputs. A layer switch, three layers, programmable colors and persistent readback remain unverified.
