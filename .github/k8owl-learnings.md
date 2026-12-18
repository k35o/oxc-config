# k8owl learnings

レビューのやり取りから蓄積された、このリポジトリ固有の方針メモ。

- 2026-12-18 (#264): CODEOWNERS in this repo is intentionally narrow. Only the owner merges and the bypass stays, so it works as a merge-screen flag. It covers only the CI definitions and the check commands (.github/, .claude/, scripts/, package.json, tsconfig, vite.config.ts), not every config file such as pnpm-workspace.yaml or .npmrc. Don't suggest widening it.
