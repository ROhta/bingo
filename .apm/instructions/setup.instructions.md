---
description: Bingo Machine の本番環境・ビルド方法・ローカルでの起動手順
applyTo: "**/{mise.toml,package.json,pnpm-lock.yaml,tsconfig.json,vite.config.ts}"
---

# 環境構築

ツールの導入とバージョン管理は toolchain ルール、lint・整形・型チェックは vite-plus ルールに従う（どちらも `ROhta/apm-config` から配信）。ここにはこのリポジトリ固有の内容だけを書く。

## 本番環境

- [GitHub Pages](https://rohta.github.io/bingo/) で公開

## ビルド

- `pnpm run build`（`tsc -b`）で `src/js` へ出力する（GitHub Pages が `src/` をそのまま配信するため `vp build` にはしない）

## ローカルでの起動

- `pnpm run dev` でビルドし、`src/index.html` を開く
