[English](README.md) · **简体中文**

# IT 公司 CEO 像素头像能力包 (`tron.tech-ceo-avatars`)

这是一个基于 `eliteforge-agent-framework` 声明式能力包协议的 **Tron** 纯资源能力包（Tier 2a：`platform: "any"`，`runtime: "declarative"`）。它通过 `tron/avatars.json` 向 Tron 宿主贡献全球头部 IT / AI / 开源代表人物的复古 16-bit 像素风格 Agent 头像，不含任何原生二进制、后台进程或工具权限。

安装并启用后，可在 Agent 配置的头像选择器中直接选用（持久化 ID 格式为 `pack:tron.tech-ceo-avatars/<id>`），所有头像均标记 `"pixelated": true`，以保持清晰的像素锐度。

## 头像一览

| 预览 | ID | 显示名称 | 公司 / 身份 | 持久化 ID |
| --- | --- | --- | --- | --- |
| <img src="avatars/sam-altman.webp" width="64" height="64" alt="Sam Altman"> | `sam-altman` | Sam Altman · OpenAI | OpenAI CEO | `pack:tron.tech-ceo-avatars/sam-altman` |
| <img src="avatars/tibo.webp" width="64" height="64" alt="Tibo"> | `tibo` | Tibo · OpenAI | OpenAI 产品负责人（Reset 彩蛋） | `pack:tron.tech-ceo-avatars/tibo` |
| <img src="avatars/dario-amodei.webp" width="64" height="64" alt="Dario Amodei"> | `dario-amodei` | Dario Amodei · Anthropic | Anthropic 联合创始人兼 CEO | `pack:tron.tech-ceo-avatars/dario-amodei` |
| <img src="avatars/jensen-huang.webp" width="64" height="64" alt="Jensen Huang"> | `jensen-huang` | 黄仁勋 · NVIDIA | NVIDIA 创始人兼 CEO | `pack:tron.tech-ceo-avatars/jensen-huang` |
| <img src="avatars/elon-musk.webp" width="64" height="64" alt="Elon Musk"> | `elon-musk` | Elon Musk · xAI / Tesla | xAI / Tesla / SpaceX CEO | `pack:tron.tech-ceo-avatars/elon-musk` |
| <img src="avatars/steve-jobs.webp" width="64" height="64" alt="Steve Jobs"> | `steve-jobs` | 乔布斯 · Apple | Apple 联合创始人 | `pack:tron.tech-ceo-avatars/steve-jobs` |
| <img src="avatars/tim-cook.webp" width="64" height="64" alt="Tim Cook"> | `tim-cook` | Tim Cook · Apple | Apple CEO | `pack:tron.tech-ceo-avatars/tim-cook` |
| <img src="avatars/bill-gates.webp" width="64" height="64" alt="Bill Gates"> | `bill-gates` | 比尔·盖茨 · Microsoft | Microsoft 联合创始人 | `pack:tron.tech-ceo-avatars/bill-gates` |
| <img src="avatars/satya-nadella.webp" width="64" height="64" alt="Satya Nadella"> | `satya-nadella` | Satya Nadella · Microsoft | Microsoft CEO | `pack:tron.tech-ceo-avatars/satya-nadella` |
| <img src="avatars/sundar-pichai.webp" width="64" height="64" alt="Sundar Pichai"> | `sundar-pichai` | Sundar Pichai · Google | Google / Alphabet CEO | `pack:tron.tech-ceo-avatars/sundar-pichai` |
| <img src="avatars/mark-zuckerberg.webp" width="64" height="64" alt="Mark Zuckerberg"> | `mark-zuckerberg` | Mark Zuckerberg · Meta | Meta 创始人兼 CEO | `pack:tron.tech-ceo-avatars/mark-zuckerberg` |
| <img src="avatars/lisa-su.webp" width="64" height="64" alt="Lisa Su"> | `lisa-su` | 苏姿丰 · AMD | AMD CEO | `pack:tron.tech-ceo-avatars/lisa-su` |
| <img src="avatars/liang-wenfeng.webp" width="64" height="64" alt="Liang Wenfeng"> | `liang-wenfeng` | 梁文锋 · DeepSeek | DeepSeek 创始人兼 CEO | `pack:tron.tech-ceo-avatars/liang-wenfeng` |
| <img src="avatars/zhang-yiming.webp" width="64" height="64" alt="Zhang Yiming"> | `zhang-yiming` | 张一鸣 · ByteDance | 字节跳动创始人 | `pack:tron.tech-ceo-avatars/zhang-yiming` |
| <img src="avatars/pony-ma.webp" width="64" height="64" alt="Pony Ma"> | `pony-ma` | 马化腾 · Tencent | 腾讯创始人兼 CEO | `pack:tron.tech-ceo-avatars/pony-ma` |
| <img src="avatars/jack-ma.webp" width="64" height="64" alt="Jack Ma"> | `jack-ma` | 马云 · Alibaba | 阿里巴巴联合创始人 | `pack:tron.tech-ceo-avatars/jack-ma` |
| <img src="avatars/lei-jun.webp" width="64" height="64" alt="Lei Jun"> | `lei-jun` | 雷军 · Xiaomi | 小米创始人兼 CEO | `pack:tron.tech-ceo-avatars/lei-jun` |
| <img src="avatars/jeff-bezos.webp" width="64" height="64" alt="Jeff Bezos"> | `jeff-bezos` | Jeff Bezos · Amazon | Amazon 创始人 | `pack:tron.tech-ceo-avatars/jeff-bezos` |
| <img src="avatars/linus-torvalds.webp" width="64" height="64" alt="Linus Torvalds"> | `linus-torvalds` | Linus Torvalds · Linux | Linux / Git 创始人 | `pack:tron.tech-ceo-avatars/linus-torvalds` |
| <img src="avatars/yu-donglai.webp" width="64" height="64" alt="于东来"> | `yu-donglai` | 于东来 · 胖东来 | 胖东来创始人兼董事长 | `pack:tron.tech-ceo-avatars/yu-donglai` |
| <img src="avatars/cui-peijun.webp" width="64" height="64" alt="崔培军"> | `cui-peijun` | 崔培军 · 河南矿山 | 河南矿山创始人兼董事长 | `pack:tron.tech-ceo-avatars/cui-peijun` |
| <img src="avatars/liu-qiangdong.webp" width="64" height="64" alt="刘强东"> | `liu-qiangdong` | 刘强东 · 京东 | 京东创始人兼董事局主席 | `pack:tron.tech-ceo-avatars/liu-qiangdong` |

所有头像采用统一的复古 `~48×48`～`56×56` 逻辑像素网格（面部五官与肤色均为清晰大块方格），导出为 `1024×1024` WebP（质量 90，method 6），远低于 Tron 宿主 `2 MiB` 单文件上限，在 48px 小尺寸头像和高分屏大图预览中均锐利清晰。

## 生成提示词模板

如需新增风格完全一致的头像，使用下方提示词模板并替换 `{subject}`、`{bg_color}` 与 `{dot_color}`（如 Tibo 的右上角 `RESET` 按钮等彩蛋可单独追加）：

```text
Generate one square (1:1) CHUNKY retro 8-bit/16-bit pixel art portrait avatar of {subject}. CRITICAL STYLE & FRAMING: The FACE ITSELF must be unmistakably chunky, blocky, and pixelated — visible big square pixel blocks on the eyes, nose, mouth, eyebrows, cheeks, forehead, and flat skin-tone shading (strict 48x48 to 56x56 logical pixel grid sprite, like a classic SNES / Stardew Valley portrait). Thick crisp dark pixel outlines, limited ~20-24 flat color palette. NO fine shading, NO realistic face textures, NO high-res pixels, NO smooth gradients, NO anti-aliasing. IMPORTANT FRAMING: The shoulders and torso MUST extend ALL the way down flush to the BOTTOM edge of the square image — NO floating cut-off bust! Centered front-facing head and shoulders with generous safe margin for circular avatar crop, readable at 48px. Background: solid {bg_color} pixel backdrop with 4 tiny crisp {dot_color} square pixel dots spaced cleanly away from the head. No text, no letters, no watermark, no brand logo, no border.
```

## 契约与目录结构

```text
eliteforge-capability-tech-ceo-avatars/
├── manifest.json          # 能力包清单（platform: any, runtime: declarative, framework: ^1.2.0）
├── tron/
│   └── avatars.json       # Tron 可选头像贡献声明（version: 1, pixelated: true）
├── avatars/
│   └── *.webp             # 复古 ~48×48–56×56 逻辑像素网格，导出为 1024×1024 WebP
├── scripts/
│   ├── archive.mjs        # 确定性 ZIP32 + SHA-256 checksums.json 打包器
│   ├── build.mjs          # 对齐 Framework 与 host_avatars.rs 的静态校验与构建逻辑
│   └── project.mjs        # Makefile 统一入口
├── assets/mitna/          # MITNA-1.0 许可徽章
├── Makefile
├── LICENSE
├── README.md
└── README.zh-CN.md
```

## 构建与校验

仓库根目录提供统一 [Makefile](Makefile)（兼容 GNU Make 3.81，零外部依赖，仅需 Node.js >= 22）：

```sh
make doctor   # 检查 Node.js 版本与目录结构
make lint     # 校验 manifest.json、tron/avatars.json 及全部头像资源
make build    # 生成确定性 ZIP 归档（含 checksums.json 与 build-info.json）
```

产物输出在：

```text
output/tron.tech-ceo-avatars.any-0.3.0.zip
```

## 新增头像

1. 将新的正方形像素头像（支持 `png` / `jpg` / `jpeg` / `gif` / `webp` / `svg` / `ico`，<= 2 MiB，推荐 `1024×1024` WebP）放入 `avatars/<id>.webp`。
2. 在 `tron/avatars.json` 的 `avatars` 数组中追加条目（须包含 `id`、`label.zh-CN`、`label.en-US`、`file`、`pixelated: true`；单包上限 64 张）。
3. 在 `manifest.json` 的 `resources` 数组中登记该文件路径。
4. 执行 `make lint && make build` 重新校验并打包。

## 声明

本能力包内的头像为 AI 生成的风格化像素艺术肖像插画，仅用于 Tron 本地 Agent 个性化头像展示，不代表相关个人或公司官方背书。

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
