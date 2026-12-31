import tseslint from 'typescript-eslint';
import { relative, resolve, dirname } from 'node:path';

const boundaries = {
  create(context) {
    const owner = relative('src', context.filename).split(/[\\/]/);
    function check(node) {
      const source = node.source?.value;
      if (typeof source !== 'string' || !source.startsWith('.')) return;
      const target = relative(
        'src',
        resolve(dirname(context.filename), source),
      ).split(/[\\/]/);
      const [area, name, ...rest] = target;
      const internal = owner[0] === area && owner[1] === name;
      if (
        target.includes('frontend') ||
        (area === 'modules' &&
          !internal &&
          (owner[0] === 'common' || !/^index\.(js|ts)$/.test(rest.join('/'))))
      ) {
        context.report({
          node,
          message: 'Respect module public APIs and project boundaries.',
        });
      }
    }
    return {
      ImportDeclaration: check,
      ExportNamedDeclaration: check,
      ExportAllDeclaration: check,
      ImportExpression: check,
    };
  },
};
export default [
  ...tseslint.configs.recommended,
  {
    files: ['**/*.ts'],
    plugins: { architecture: { rules: { boundaries } } },
    rules: { 'architecture/boundaries': 'error' },
  },
];
