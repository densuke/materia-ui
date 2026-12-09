# materia-ui

[![Live Docs](https://img.shields.io/badge/docs-materia--ui.com-0000b0?style=flat-square)](https://materia-ui.com)
[![npm version](https://img.shields.io/npm/v/@bruceblay/materia-ui?style=flat-square&color=38c8e8)](https://www.npmjs.com/package/@bruceblay/materia-ui)
[![License: MIT](https://img.shields.io/badge/license-MIT-5ce46c?style=flat-square)](./LICENSE)

![materia-ui banner](https://materia-ui.com/og.png)

A 1997 PlayStation *Final Fantasy VII* UI component library for React 19 and CSS. Features 45 shadcn-style components, accessible keyboard interactions (`@ui-sdk/react`), 6 classic FF7 Window Color themes, and bundled Web Audio menu sound effects.

**[Live Docs & Interactive Playground: https://materia-ui.com](https://materia-ui.com)**

## Screenshots

![materia-ui Chart component](https://materia-ui.com/screenshots/docs-chart.png)

![materia-ui Data Table component](https://materia-ui.com/screenshots/docs-data-table.png)

![materia-ui Progress gauges](https://materia-ui.com/screenshots/docs-progress.png)

## Packages

- [`@bruceblay/materia-ui`](./packages/react): React 19 components, hooks, and bundled FF7 SFX
- [`@bruceblay/materia-ui-css`](./packages/css): Framework-free FF7 CSS, tokens, fonts, and sprites
- [`apps/playground`](./apps/playground): Interactive documentation site built with `@bruceblay/materia-ui`

## Quick Start

```bash
npm install @bruceblay/materia-ui
```

```tsx
import '@bruceblay/materia-ui/styles.css'
import { SoundProvider, Window, Button } from '@bruceblay/materia-ui'

export function App() {
  return (
    <SoundProvider defaultEnabled>
      <Window>
        <Button>New Game</Button>
      </Window>
    </SoundProvider>
  )
}
```

## Development

```bash
pnpm install
pnpm build
pnpm test
pnpm dev
```

## Japanese support

The CSS package bundles **MakoJP12M**, a 12px pixel font covering kana, ASCII, symbols and the JIS X 0208 level-1 kanji (3,329 characters), used as a fallback after Reactor7 so Japanese text renders in the same dot style. Its dot grid matches Reactor7 (1 dot = 2px at 32px).

- Source: converted from [PixelMplus12](https://github.com/itouhiro/PixelMplus) by [pixelfont-jp](https://github.com/densuke/pixelfont-jp). Fonts are also available from its [releases](https://github.com/densuke/pixelfont-jp/releases).
- License: M+ FONT LICENSE (see `packages/css/fonts/MakoJP12M-LICENSE.txt`).
- Not included: `‖ゕゖヷヸヹヺ` (fall back to the next font).
- Demo: https://densuke.github.io/materia-ui/ja.html (`apps/playground/ja.html`). Add `?f=MakoJP12` to compare with the BIZ UDGothic-based version.

## Disclaimer

Unofficial fan-made library. *Final Fantasy VII* is a trademark of Square Enix Holdings Co., Ltd.

## License

MIT
