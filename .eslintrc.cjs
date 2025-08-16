/* eslint-env node */
export default {
  root: true,
  env: { browser: true, es2022: true },
  extends: [
    'eslint:recommended',
    'plugin:vue/vue3-recommended',
    'plugin:vuejs-accessibility/recommended'
  ],
  parserOptions: {
    ecmaVersion: 'latest',
    sourceType: 'module'
  },
  plugins: ['vue', 'vuejs-accessibility'],
  rules: {
    'vue/multi-word-component-names': 'off'
  },
  ignorePatterns: ['dist/**']
}
