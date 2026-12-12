[![Rabelus Deck • Six keys. One dial. Your Linux.](branding/deck-en.svg)](https://rabelojunior81-collab.github.io/rabelus-deck/)

<p align="center"><a href="README.md">Português (Brasil)</a>　·　<strong>English</strong></p>

<p align="center">
<a href="https://github.com/rabelojunior81-collab/rabelus-deck/releases"><img alt="Latest release" src="https://img.shields.io/github/v/release/rabelojunior81-collab/rabelus-deck?style=flat-square&amp;color=a5df87&amp;label=version"></a>
<a href="https://github.com/rabelojunior81-collab/rabelus-deck/actions/workflows/pages.yml"><img alt="Checks and deployment" src="https://github.com/rabelojunior81-collab/rabelus-deck/actions/workflows/pages.yml/badge.svg?branch=main"></a>
<img alt="Omarchy and Hyprland" src="https://img.shields.io/badge/Omarchy-Hyprland-93bcff?style=flat-square">
<a href="LICENSE"><img alt="License MIT" src="https://img.shields.io/badge/license-MIT-f6b879?style=flat-square"></a>
</p>

<p align="center"><a href="https://rabelojunior81-collab.github.io/rabelus-deck/?lang=en"><strong>▶ Try the simulator</strong></a>　·　<a href="https://rabelojunior81-collab.github.io/rabelus-deck/pesquisa/">Research (PT-BR)</a>　·　<a href="https://rabelojunior81-collab.github.io/rabelus-deck/documentacao/">Documentation (PT-BR)</a>　·　<a href="https://github.com/rabelojunior81-collab/rabelus-deck/discussions">Community</a></p>

## Can a volume dial browse files?

Rest your hand on a six-key pad. When you leave an audio editor and open a code project, which controls should change under your fingers?

**Rabelus Deck** explores that question with a USB macro pad and [Omarchy](https://omarchy.org/). Our first prototype runs in the browser. Switch profiles to see how the same gesture can serve different purposes.

> [!TIP]
> Choose **Studio**, turn the dial and press it. Switch to **Code** and repeat. The caption describes each simulated action. Tab, arrow keys and Enter work too.

| Profile | 01 · 02 | 03 · 04 | 05 · 06 | Turn / press |
|---|---|---|---|---|
| 🟢 Desktop | Terminal · Browser | Files · Capture | Mic mute · Overview | Volume / Mute |
| 🟠 Studio | Record · Marker | Loop · Trim | Undo · Export | Timeline / Play or pause |
| 🔵 Code | Editor · Shell | Tests · Diff | Docs · Search | Files / Select |

> [!IMPORTANT]
> The preview simulates commands inside the page. No hardware, USB permissions or background services are required. Physical control is under investigation.

## On the bench

Linux registered two keyboard inputs and pointer controls for one device. A fourth interface only receives data from the host. This matters when assigning one action to each gesture.

| Evidence | Finding | Details |
|---|---|---|
| 🟢 Observed | USB `1189:8890`, six keys, one dial, four HID interfaces | [Device record](hardware/devices/ch57x-1189-8890/README.md) |
| 🟡 Research | Dial click, layers, persistence and lighting | [Test plan](records/experiments/EXP-0001.md) |
| 🟣 Proposed | Per-app profiles and Hyprland integration | [Brainstorm](docs/brainstorm/BRAIN-0001.md) |

<details>
<summary><strong>Why identify the device before assigning shortcuts?</strong></summary>

A separate keyboard sent reversed Print Screen and Scroll Lock codes. A device-specific map corrected both. On the test system F20 also controls the microphone. Effective symbols and bindings matter before reserving extra keys.

[Read the eight research notes](docs/research/register.md)
</details>

## Run locally

Build the preview and documentation with Git, current stable Node, npm and Python 3.

```sh
git clone https://github.com/rabelojunior81-collab/rabelus-deck.git
cd rabelus-deck
python3 tools/check.py
npm ci --ignore-scripts
npm run build
python3 -m http.server 8080 --bind 127.0.0.1 --directory dist
```

Visit [localhost:8080](http://127.0.0.1:8080) and choose English. See [contributing](CONTRIBUTING.md) for browser tests.

## Help design the next profile

Which action would you keep in every app? [Share an idea](https://github.com/rabelojunior81-collab/rabelus-deck/discussions) or [report an observation](https://github.com/rabelojunior81-collab/rabelus-deck/issues/new/choose) with your model, environment and result. Remove personal information and raw input logs.

[Roadmap](ROADMAP.md) · [Status](STATUS.md) · [History](CHANGELOG.md) · [Governance](GOVERNANCE.md) · [Security](SECURITY.md) · [Conduct](CODE_OF_CONDUCT.md)

---

**Rabelus Lab** · Independent Omarchy community project under the [MIT license](LICENSE). Thanks to the [CH57x community](https://github.com/kriomant/ch57x-keyboard-tool) for publishing its protocol research.
