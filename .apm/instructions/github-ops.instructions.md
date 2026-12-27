---
description: GitHub 運用 (Actions, セキュリティ対策, リリースノート, コードオーナー)
applyTo: ".github/**"
---

# GitHub 運用

## GitHub Actions

- GitHub Pages への deploy
- 外形監視
- 依存モジュールの脆弱性検査
- 放置 Issue/PR の自動削除
- CodeQL で脆弱性を含むコードの検出 (TypeScript のみ)

### 共通のアクションとワークフロー

- node / pnpm の導入、依存の脆弱性検査、放置 Issue/PR の処理、Dependabot の自動マージは、`ROhta/apm-config` の共通アクションと再利用ワークフローを使う。参照はコミット SHA で固定する。
- このリポジトリは必須チェックを設定していない。Dependabot の自動マージは、検証ジョブを `needs` に指定して成功を待つ。検証ジョブを増やしたら `needs` にも加える。

## セキュリティ対策

- [Security Policy](https://github.com/ROhta/bingo/security/policy) を参照

## リリースノート

- GitHub の機能を利用

## コードオーナー

- すべて @ROhta
