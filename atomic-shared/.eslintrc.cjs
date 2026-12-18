module.exports = {
  root: true,
  extends: ['../.eslintrc.js'],
  rules: {
    // Keep lint tolerances for long comments/strings in the shared primitives.
    'max-len': ['error', { code: 240, tabWidth: 2 }],
    'no-restricted-syntax': 'off',
    'prefer-destructuring': 'off',
    'no-loop-func': 'off',
    'no-param-reassign': 'off',
    'import/order': 'off',
    'no-console': 'off',
    // Function declarations hoist; entry flow sits above the implementations.
    'no-use-before-define': ['error', { functions: false, classes: true, variables: false }],
  },
};
