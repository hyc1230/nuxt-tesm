// from SMS-COSMO/Nuxt_Template
import antfu from '@antfu/eslint-config';

export default antfu({
  stylistic: {
    indent: 2,
    quotes: 'single',
    semi: true,
  },
  typescript: true,
  vue: true,
  ignores: [
    'components/ui/**',
    '.github/**/*',
    'public/**',
  ],
}, {
  rules: {
    'style/brace-style': [
      'warn',
      '1tbs',
      { allowSingleLine: true },
    ],
    'vue/block-order': [
      'error',
      {
        order: ['template', 'script', 'style'],
      },
    ],
  },
});

/*
// @ts-check
import withNuxt from './.nuxt/eslint.config.mjs'

export default withNuxt(
  // Your custom configs here
)
*/
