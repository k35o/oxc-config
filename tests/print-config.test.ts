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

// vite-plus は自分の lint プラグインを絶対パスで登録する。パスと、パスで決まる
// jsPlugins の並びは、置き場所と依存の解決で変わるので、スナップショットには残さない。
function normalizeJsPlugins(key: string, value: unknown): unknown {
  if (key === 'specifier' && typeof value === 'string' && isAbsolute(value)) {
    return '<absolute path>';
  }
  if (key === 'jsPlugins' && Array.isArray(value)) {
    return value.toSorted((a, b) =>
      JSON.stringify(a).localeCompare(JSON.stringify(b)),
    );
  }
  return value;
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
      const config: unknown = JSON.parse(stdout, normalizeJsPlugins);
      expect(config).toMatchSnapshot();
    });
  }
});
