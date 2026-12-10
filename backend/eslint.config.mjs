import js from '../frontend/node_modules/@eslint/js/src/index.js'
import globals from '../frontend/node_modules/globals/index.js'

export default [
  {
    ignores: [
      'node_modules/**',
      'data/**',
      'logs/**',
      'uploads/**',
      'coverage/**',
    ],
  },
  {
    files: ['**/*.js'],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'commonjs',
      globals: globals.node,
    },
    rules: {
      ...js.configs.recommended.rules,
    },
  },
]