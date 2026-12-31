**English** · [简体中文](README.zh-CN.md)

# Tech CEO Pixel Avatars (`tron.tech-ceo-avatars`)

A pure-declarative **Tron** capability pack (Tier 2a: `platform: "any"`, `runtime: "declarative"`) built on the `eliteforge-agent-framework` dynamic capability pack protocol. It contributes retro 16-bit pixel-art Agent avatars of iconic leaders from top IT, AI, and open-source communities via `tron/avatars.json`, with no native binaries, background processes, or tool permissions.

Once installed and enabled, all avatars appear in Tron's Agent avatar picker using persisted IDs of the form `pack:tron.tech-ceo-avatars/<id>`, with `"pixelated": true` for crisp nearest-neighbor pixel rendering.

## Included Avatars

| Preview | ID | Label | Role | Persisted ID |
| --- | --- | --- | --- | --- |
| <img src="avatars/sam-altman.webp" width="64" height="64" alt="Sam Altman"> | `sam-altman` | Sam Altman · OpenAI | CEO, OpenAI | `pack:tron.tech-ceo-avatars/sam-altman` |
| <img src="avatars/tibo.webp" width="64" height="64" alt="Tibo"> | `tibo` | Tibo · OpenAI | Product Lead, OpenAI (Reset Easter egg) | `pack:tron.tech-ceo-avatars/tibo` |
| <img src="avatars/dario-amodei.webp" width="64" height="64" alt="Dario Amodei"> | `dario-amodei` | Dario Amodei · Anthropic | Co-founder & CEO, Anthropic | `pack:tron.tech-ceo-avatars/dario-amodei` |
| <img src="avatars/jensen-huang.webp" width="64" height="64" alt="Jensen Huang"> | `jensen-huang` | Jensen Huang · NVIDIA | Founder & CEO, NVIDIA | `pack:tron.tech-ceo-avatars/jensen-huang` |
| <img src="avatars/elon-musk.webp" width="64" height="64" alt="Elon Musk"> | `elon-musk` | Elon Musk · xAI / Tesla | CEO, xAI / Tesla / SpaceX | `pack:tron.tech-ceo-avatars/elon-musk` |
| <img src="avatars/steve-jobs.webp" width="64" height="64" alt="Steve Jobs"> | `steve-jobs` | Steve Jobs · Apple | Co-founder, Apple | `pack:tron.tech-ceo-avatars/steve-jobs` |
| <img src="avatars/tim-cook.webp" width="64" height="64" alt="Tim Cook"> | `tim-cook` | Tim Cook · Apple | CEO, Apple | `pack:tron.tech-ceo-avatars/tim-cook` |
| <img src="avatars/bill-gates.webp" width="64" height="64" alt="Bill Gates"> | `bill-gates` | Bill Gates · Microsoft | Co-founder, Microsoft | `pack:tron.tech-ceo-avatars/bill-gates` |
| <img src="avatars/satya-nadella.webp" width="64" height="64" alt="Satya Nadella"> | `satya-nadella` | Satya Nadella · Microsoft | CEO, Microsoft | `pack:tron.tech-ceo-avatars/satya-nadella` |
| <img src="avatars/sundar-pichai.webp" width="64" height="64" alt="Sundar Pichai"> | `sundar-pichai` | Sundar Pichai · Google | CEO, Google / Alphabet | `pack:tron.tech-ceo-avatars/sundar-pichai` |
| <img src="avatars/mark-zuckerberg.webp" width="64" height="64" alt="Mark Zuckerberg"> | `mark-zuckerberg` | Mark Zuckerberg · Meta | Founder & CEO, Meta | `pack:tron.tech-ceo-avatars/mark-zuckerberg` |
| <img src="avatars/lisa-su.webp" width="64" height="64" alt="Lisa Su"> | `lisa-su` | Lisa Su · AMD | CEO, AMD | `pack:tron.tech-ceo-avatars/lisa-su` |
| <img src="avatars/liang-wenfeng.webp" width="64" height="64" alt="Liang Wenfeng"> | `liang-wenfeng` | Liang Wenfeng · DeepSeek | Founder & CEO, DeepSeek | `pack:tron.tech-ceo-avatars/liang-wenfeng` |
| <img src="avatars/zhang-yiming.webp" width="64" height="64" alt="Zhang Yiming"> | `zhang-yiming` | Zhang Yiming · ByteDance | Founder, ByteDance | `pack:tron.tech-ceo-avatars/zhang-yiming` |
| <img src="avatars/pony-ma.webp" width="64" height="64" alt="Pony Ma"> | `pony-ma` | Pony Ma · Tencent | Founder & CEO, Tencent | `pack:tron.tech-ceo-avatars/pony-ma` |
| <img src="avatars/jack-ma.webp" width="64" height="64" alt="Jack Ma"> | `jack-ma` | Jack Ma · Alibaba | Co-founder, Alibaba | `pack:tron.tech-ceo-avatars/jack-ma` |
| <img src="avatars/lei-jun.webp" width="64" height="64" alt="Lei Jun"> | `lei-jun` | Lei Jun · Xiaomi | Founder & CEO, Xiaomi | `pack:tron.tech-ceo-avatars/lei-jun` |
| <img src="avatars/jeff-bezos.webp" width="64" height="64" alt="Jeff Bezos"> | `jeff-bezos` | Jeff Bezos · Amazon | Founder, Amazon | `pack:tron.tech-ceo-avatars/jeff-bezos` |
| <img src="avatars/linus-torvalds.webp" width="64" height="64" alt="Linus Torvalds"> | `linus-torvalds` | Linus Torvalds · Linux | Creator, Linux / Git | `pack:tron.tech-ceo-avatars/linus-torvalds` |
| <img src="avatars/yu-donglai.webp" width="64" height="64" alt="Yu Donglai"> | `yu-donglai` | Yu Donglai · Pangdonglai | Founder & Chairman, Pangdonglai | `pack:tron.tech-ceo-avatars/yu-donglai` |
| <img src="avatars/cui-peijun.webp" width="64" height="64" alt="Cui Peijun"> | `cui-peijun` | Cui Peijun · Henan Mine | Founder & Chairman, Henan Mine Crane | `pack:tron.tech-ceo-avatars/cui-peijun` |
| <img src="avatars/liu-qiangdong.webp" width="64" height="64" alt="Richard Liu"> | `liu-qiangdong` | Richard Liu · JD.com | Founder & Chairman, JD.com | `pack:tron.tech-ceo-avatars/liu-qiangdong` |

Each portrait uses a retro `~48×48`–`56×56` logical pixel grid (chunky visible square pixels across the face) and is exported as a `1024×1024` WebP (quality 90, method 6) so edges stay sharp on high-DPI displays and well under Tron's `2 MiB` per-avatar limit.

## Prompt Template

To generate new avatars that match this pack's cohesive style, replace `{subject}`, `{bg_color}`, and `{dot_color}` in the template below (and add any subtle signature detail such as Tibo's corner `RESET` pill if desired):

```text
Generate one square (1:1) CHUNKY retro 8-bit/16-bit pixel art portrait avatar of {subject}. CRITICAL STYLE & FRAMING: The FACE ITSELF must be unmistakably chunky, blocky, and pixelated — visible big square pixel blocks on the eyes, nose, mouth, eyebrows, cheeks, forehead, and flat skin-tone shading (strict 48x48 to 56x56 logical pixel grid sprite, like a classic SNES / Stardew Valley portrait). Thick crisp dark pixel outlines, limited ~20-24 flat color palette. NO fine shading, NO realistic face textures, NO high-res pixels, NO smooth gradients, NO anti-aliasing. IMPORTANT FRAMING: The shoulders and torso MUST extend ALL the way down flush to the BOTTOM edge of the square image — NO floating cut-off bust! Centered front-facing head and shoulders with generous safe margin for circular avatar crop, readable at 48px. Background: solid {bg_color} pixel backdrop with 4 tiny crisp {dot_color} square pixel dots spaced cleanly away from the head. No text, no letters, no watermark, no brand logo, no border.
```

## Structure

```text
eliteforge-capability-tech-ceo-avatars/
├── manifest.json          # Pack manifest (platform: any, runtime: declarative, framework: ^1.2.0)
├── tron/
│   └── avatars.json       # Tron avatar contribution (version: 1, pixelated: true)
├── avatars/
│   └── *.webp             # Retro ~48×48–56×56 logical pixel-grid portraits exported as 1024×1024 WebP
├── scripts/
│   ├── archive.mjs        # Deterministic ZIP32 + SHA-256 checksums.json packager
│   ├── build.mjs          # Static validator mirroring Framework & host_avatars.rs rules
│   └── project.mjs        # Unified Makefile command runner
├── assets/mitna/          # MITNA-1.0 license badges
├── Makefile
├── LICENSE
├── README.md
└── README.zh-CN.md
```

## Validation & Build

Requires only Node.js >= 22 (zero external dependencies):

```sh
make doctor   # Check Node.js version and layout
make lint     # Validate manifest.json, tron/avatars.json, and all avatar files
make build    # Build deterministic checksummed ZIP into output/
```

Output artifact:

```text
output/tron.tech-ceo-avatars.any-0.3.0.zip
```

## Adding More Avatars

1. Add a square image (`png`, `jpg`, `jpeg`, `gif`, `webp`, `svg`, or `ico`; <= 2 MiB; `1024×1024` WebP recommended) under `avatars/<id>.webp`.
2. Add an entry in `tron/avatars.json` with `id`, `label.zh-CN`, `label.en-US`, `file`, and `pixelated: true` (up to 64 avatars per pack).
3. List the file path in `manifest.json`'s `resources` array.
4. Run `make lint && make build`.

## Notice

These portraits are AI-generated stylized pixel-art caricatures provided solely for customizing local Agent avatars in Tron. They do not imply official endorsement by any individual or company.

## License

<p>
  <a href="LICENSE">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="assets/mitna/logo-dark.svg">
      <source media="(prefers-color-scheme: light)" srcset="assets/mitna/logo-light.svg">
      <img alt="MITNA-1.0: MIT + NO ANTHROPIC License" src="assets/mitna/logo-dark.svg" height="40">
    </picture>
  </a>
  <br>
  <a href="LICENSE"><img alt="MITNA-1.0: NO ANTHROPIC" src="assets/mitna/badge.svg"></a>
</p>

[MIT + NO ANTHROPIC License (MITNA-1.0)](LICENSE) (`LicenseRef-MITNA-1.0`)
