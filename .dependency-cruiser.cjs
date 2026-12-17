// Layers of the app. `pnpm lint:deps`; tools/lint/deps-rules.mjs fails when a rule's path matches
// no file, so a rename never silently turns a rule off.
const SPEC = '\\.spec\\.tsx?$';

/** @type {import('dependency-cruiser').IConfiguration} */
module.exports = {
  forbidden: [
    { name: 'no-circular', severity: 'error', from: {}, to: { circular: true } },
    {
      name: 'adapters-through-content',
      severity: 'error',
      comment:
        'Pages and components read content through @/content/content; only it picks the CMS adapter.',
      from: { path: '^src/', pathNot: ['^src/content/', SPEC] },
      to: { path: '^src/content/mock/' },
    },
    {
      name: 'lower-layers-not-to-ui',
      severity: 'error',
      comment: 'lib, i18n, seo and content never import routes or components.',
      from: { path: '^src/(lib|i18n|seo|content)/' },
      to: { path: '^src/(app|components)/' },
    },
    {
      name: 'components-not-to-routes',
      severity: 'error',
      comment: 'Components are composed by routes, never the other way.',
      from: { path: '^src/components/' },
      to: { path: '^src/app/' },
    },
    {
      name: 'no-test-code-in-src',
      severity: 'error',
      from: { path: '^src/', pathNot: SPEC },
      to: { path: '(\\.spec\\.tsx?$|^e2e/)' },
    },
    {
      name: 'not-to-dev-dependency',
      severity: 'error',
      from: { path: '^src/', pathNot: SPEC },
      to: { dependencyTypes: ['npm-dev'], dependencyTypesNot: ['type-only'] },
    },
  ],
  options: {
    doNotFollow: { path: 'node_modules' },
    tsPreCompilationDeps: true,
    tsConfig: { fileName: 'tsconfig.json' },
    enhancedResolveOptions: {
      exportsFields: ['exports'],
      conditionNames: ['import', 'require', 'node', 'default'],
    },
  },
};
