# Rabelus Deck_

**Six keys and a dial for your Linux workspace.** An independent Rabelus Lab project for the [Omarchy](https://omarchy.org/) community.

[Try the interactive deck](https://rabelojunior81-collab.github.io/rabelus-deck/) · [Português](README.pt-BR.md) · [Research](docs/index.md) · [Roadmap](ROADMAP.md)

## 0.1.0 · Research preview

Can the same dial adjust volume at the desktop, scrub a timeline in a studio and browse files in an editor? Choose Desktop, Studio or Code in the browser. Press a key, use the turn buttons or focus the dial and use the arrow keys. All feedback stays in the page.

| Surface | Status |
|---|---|
| Browser simulator | Three illustrative profiles, keyboard and pointer controls |
| Linux + Hyprland | HID enumeration observed for [1189:8890](hardware/devices/ch57x-1189-8890/README.md) |
| Native actions, firmware writes, layer switching | Unverified and outside this release |

## Run locally

Open website/index.html directly or serve it from the repository root with Python 3.

~~~sh
python3 tools/check.py
python3 -m http.server 8080 --bind 127.0.0.1 --directory website
~~~

Visit http://127.0.0.1:8080. No device permissions or runtime packages required.

## Design under discussion

Device adapters could translate input into normalized events. A profile would select an action and an integration would invoke it. The first [experiment](records/experiments/EXP-0001.md) tests whether the controls can be identified reliably before that design is adopted.

[Contribute](CONTRIBUTING.md) · [Governance](GOVERNANCE.md) · [Security](SECURITY.md) · [History](CHANGELOG.md) · [MIT](LICENSE)

Thanks to the [CH57x community](https://github.com/kriomant/ch57x-keyboard-tool) for publishing its protocol research. No official affiliation with Omarchy or the hardware vendor.
