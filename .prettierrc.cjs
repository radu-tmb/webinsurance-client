/** @type {import('prettier').Config} */
module.exports = {
  plugins: [require.resolve('@trivago/prettier-plugin-sort-imports')],
  arrowParens: 'avoid',
  semi: true,
  tabWidth: 2,
  trailingComma: 'all',
  singleQuote: true,
  printWidth: 80,
  importOrderSeparation: true,
  importOrderSortSpecifiers: true,
  importOrder: ['<THIRD_PARTY_MODULES>', '^@/(.*)$'],
};
