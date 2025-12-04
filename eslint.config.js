// @ts-check
// @ts-ignore
// https://docs.expo.dev/guides/using-eslint/
import stylistic from '@stylistic/eslint-plugin';
import expoConfig from 'eslint-config-expo/flat.js';
import { defineConfig } from 'eslint/config';
import { configs, parser } from 'typescript-eslint';

const includeFiles = ['**/*.ts', '**/*.tsx'];
const ignoreFiles = ['dist/*'];

export default defineConfig([
    expoConfig,
    {
        ignores: ignoreFiles,
    },
    ...configs.recommended.map((config) => ({
        ...config,
        files: includeFiles,
        ignores: ignoreFiles,
    })),
    {
        files: includeFiles,
        ignores: ignoreFiles,
        languageOptions: {
            ecmaVersion: 'latest',
            parser: parser,
            parserOptions: {
                project: './tsconfig.json',
                ecmaVersion: 'latest',
            },
            sourceType: 'module',
        },
        plugins: {
            '@stylistic': stylistic,
        },
        rules: {
            '@stylistic/no-extra-semi': ['warn'],
            '@stylistic/semi': ['error'],
            'no-console': ['error'],
            'no-restricted-imports': [
                'error',
                {
                    patterns: [
                        {
                            group: ['../*'],
                            message: 'Usage of relative parent import is not allowed',
                        },
                        {
                            group: ['./*'],
                            message: 'Usage of relative child imports is not allowed',
                        },
                    ],
                },
            ],
            'no-unused-expressions': ['warn']
        },
    },
]);
