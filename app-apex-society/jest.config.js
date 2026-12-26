module.exports = {
    preset: 'jest-expo',
    setupFilesAfterEnv: ['./jest.setup.js'],
    // RN trees are heavy; the 5s default flakes on CI when suites run in parallel.
    testTimeout: 15000,
    maxWorkers: 4,
    // lucide-react-native 1.x publica so ESM (.mjs) na condicao "react-native".
    transform: {
        '\\.mjs$': 'babel-jest',
    },
    transformIgnorePatterns: [
        'node_modules/(?!(?:.pnpm/)?((jest-)?react-native|@react-native(-community)?|expo(nent)?|@expo(nent)?/.*|@expo-google-fonts/.*|react-navigation|@react-navigation/.*|@unimodules/.*|unimodules|sentry-expo|native-base|react-native-svg|decode-uri-component|lucide-react-native|nanoid|query-string|split-on-first|filter-obj|@react-navigation))',
    ],
};
