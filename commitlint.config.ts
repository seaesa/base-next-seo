// Conventional Commits: `type(scope): subject`, e.g. `feat(blog): add tag pages`. The scope is
// optional; when present it names a folder under src/ or src/app/[lang], or a repo-wide area.
import { existsSync, readdirSync } from 'node:fs';

import { RuleConfigSeverity, type UserConfig } from '@commitlint/types';

const SCOPE_ROOTS = ['src', 'src/app/[lang]'];
const REPO_AREAS = ['repo', 'ci', 'deps', 'docs', 'tooling', 'release', 'seo', 'i18n'];

function folders(dir: string): string[] {
  const url = new URL(`./${dir}/`, import.meta.url);
  if (!existsSync(url)) return [];
  return readdirSync(url, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && !/^[_.[(]/.test(entry.name))
    .map((entry) => entry.name);
}

const scopes = [...new Set([...SCOPE_ROOTS.flatMap(folders), ...REPO_AREAS])].toSorted();

const config: UserConfig = {
  extends: ['@commitlint/config-conventional'],
  rules: {
    'scope-enum': [RuleConfigSeverity.Error, 'always', scopes],
    'subject-case': [
      RuleConfigSeverity.Error,
      'never',
      ['start-case', 'pascal-case', 'upper-case'],
    ],
    'body-max-line-length': [RuleConfigSeverity.Warning, 'always', 100],
  },
};

export default config;
