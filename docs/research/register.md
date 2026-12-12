# Discovery register • 2026-12-12

Sanitized reconstruction of the pre-project investigation. Raw photos and host logs stay private.

| ID | Evidence | Finding and limit |
|---|---|---|
| RES-0001 | Observed | Six blank keys, translucent plate, blue light and lower rotary control. No readable board revision. |
| RES-0002 | Observed | Four HID interfaces. The OUT-only interface explains a missing input endpoint warning. See the device record. |
| RES-0003 | Observed | Linux enumerated keyboard, consumer and mouse paths. Hyprland listed two keyboard entries. Enumeration cannot establish actual assignments. |
| RES-0004 | Documented | [Supported devices](https://github.com/kriomant/ch57x-keyboard-tool#supported-macro-keyboards) lists 1189:8890 and six-key variants. Silicon remains unknown. |
| RES-0005 | Documented | [Driver selection](https://github.com/kriomant/ch57x-keyboard-tool/blob/master/src/main.rs) links ch57x-2 to 8890. [Actions](https://github.com/kriomant/ch57x-keyboard-tool/blob/master/doc/actions.md) include chords, sequences and pointer controls. Upload is untested. No verified backup path. |
| RES-0006 | Inferred | Removed switch shows two contacts and a center post. MX-style socket plausible. Fit, brand and safe interchangeability unknown. |
| RES-0007 | Verified | A separate full keyboard emitted Scroll Lock for the Print legend and vice versa. Device-specific XKB correction restored capture. In a scrollable test both page keys worked. Local F20–22 resolve to microphone and touchpad functions. Inspect effective symbols before assigning shortcuts. |
| RES-0008 | Proposed | Route validated device events to context-specific actions. Check duplicate interfaces, focus changes, held keys and unplug behavior first. |

Recheck with Linux sysfs interface descriptors, hyprctl devices -j, hyprctl binds -j and xkbcli compile-keymap for the active layout. Sanitize before sharing. USB addresses and event numbers change on reconnect.
