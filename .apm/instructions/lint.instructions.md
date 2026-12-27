---
description: Lint・整形ツール (Vite+ の Oxlint / Oxfmt) と tsconfig 方針
applyTo: "**/{package.json,tsconfig.json,vite.config.ts,*.ts}"
---

# Lint と整形ツール

- Vite+ (`vp`) に一本化する
  - Lint は Oxlint (`vp lint`)、整形は Oxfmt (`vp fmt`)、型チェック込みの総合確認は `vp check`
  - git commit 時は `.vite-hooks/pre-commit` の `vp staged` が発火する（`prepare` の `vp config` で有効化）
- Lint・整形・staged の設定は `vite.config.ts` に集約し、一覧性を追求する
  - Oxlint は独自ルールを増やさず、correctness カテゴリ中心の標準構成に準拠する
  - Oxfmt の整形設定はタブ、セミコロンなし等。printWidth は Oxfmt 上限の 320
- TypeScript は 7 系を使う。typescript-eslint は TS7 未対応のため使わない（Oxlint は自前パーサーで `typescript` パッケージに依存しない）
- ビルドは従来どおり `tsc -b` で `src/js` へ出力する（GitHub Pages が `src/` をそのまま配信するため `vp build` にはしない）
- `tsconfig` は、[@tsconfig/strictest](https://github.com/tsconfig/bases/blob/main/bases/strictest.json) のルールをさらに厳格にして適用
