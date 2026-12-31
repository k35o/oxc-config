import { isAbsolute } from 'node:path';

import { describe, expect, test } from 'vite-plus/test';

import { runLint } from './vp-lint.ts';

const fixtures = [
  'base',
  'typescript',
  'react',
  'nextjs',
  'backend',
  'test',
  'tailwind',
  'html-nest',
] as const;

// vite-plus は自分の lint プラグインを絶対パスで登録する。パスは置き場所と
// 依存の解決で変わるので、スナップショットには残さない。
function maskAbsoluteSpecifier(key: string, value: unknown): unknown {
  return key === 'specifier' && typeof value === 'string' && isAbsolute(value)
    ? '<absolute path>'
    : value;
}

describe('print-config snapshots', () => {
  for (const name of fixtures) {
    test(name, () => {
      const { status, stdout, stderr } = runLint(name, [
        '--print-config',
        '-c',
        'vite.config.ts',
      ]);
      expect(
        status,
        `vp lint --print-config failed for "${name}":\nstderr:\n${stderr}\nstdout:\n${stdout}`,
      ).toBe(0);
      const config: unknown = JSON.parse(stdout, maskAbsoluteSpecifier);
      expect(config).toMatchSnapshot();
    });
  }
});
