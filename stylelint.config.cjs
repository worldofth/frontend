module.exports = {
    extends: 'stylelint-config-standard',
    plugins: ['stylelint-scss'],
    ignoreFiles: ['**/*.js'],
    rules: {
        indentation: 4,
        'selector-pseudo-element-colon-notation': 'single',
        'at-rule-no-unknown': null,
        'scss/at-rule-no-unknown': true,
        'no-descending-specificity': null,
        'color-named': 'never',
        'block-closing-brace-newline-after': [
            'always',
            {
                ignoreAtRules: ['if', 'else']
            }
        ],
        'custom-property-pattern': null,
        'no-invalid-double-slash-comments': null,
        'function-no-unknown': null,
        'color-function-notation': 'legacy',
        'alpha-value-notation': 'number',
        'value-keyword-case': [
            'lower',
            {
                camelCaseSvgKeywords: true
            }
        ],
        'selector-class-pattern': null
    }
}
