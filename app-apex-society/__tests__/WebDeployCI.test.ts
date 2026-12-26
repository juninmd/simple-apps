import fs from 'fs';
import path from 'path';

describe('Web Deployment CI/CD Configuration Validation', () => {
    it('should have the web build command in GitHub Actions deploy workflow', () => {
        const githubActionPath = path.join(process.cwd(), '.github/workflows/deploy.yml');
        expect(fs.existsSync(githubActionPath)).toBe(true);
        const actionContent = fs.readFileSync(githubActionPath, 'utf8');
        expect(actionContent).toContain('pnpm build:gh-pages');
        expect(actionContent).toContain('cancel-in-progress: false');
        expect(actionContent).toContain('node-version: 24');
    });

    it('publishes the folders that start with a dot, where the fonts and security.txt are', () => {
        const actionContent = fs.readFileSync(
            path.join(process.cwd(), '.github/workflows/deploy.yml'),
            'utf8',
        );
        expect(actionContent).toMatch(
            /upload-pages-artifact@[\s\S]*?path: dist\n[\s\S]*?include-hidden-files: true/,
        );
    });
});
