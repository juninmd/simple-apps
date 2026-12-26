import { execFileSync } from 'child_process';
import fs from 'fs';
import path from 'path';
import pkg from '../package.json';

const read = (file: string) => fs.readFileSync(path.join(process.cwd(), file), 'utf8');

describe('project docs', () => {
    it.each(['README.md', 'AGENTS.md'])('%s only cites pnpm scripts that exist', (file) => {
        const cited = [...read(file).matchAll(/pnpm (?:run )?([a-z][\w:-]*)/g)].map((m) => m[1]);
        const known = new Set([...Object.keys(pkg.scripts), 'install']);
        expect(cited.filter((name) => !known.has(name))).toEqual([]);
    });

    it.each(['README.md', 'AGENTS.md'])('%s only links to files that exist', (file) => {
        const targets = [...read(file).matchAll(/(?:\]\(|src=")([^)"#\s]+)/g)]
            .map((m) => m[1])
            .filter((target) => !/^[a-z]+:/i.test(target));
        expect(targets.filter((target) => !fs.existsSync(target))).toEqual([]);
    });

    it('has no two files that collide on macOS and Windows', () => {
        const files = execFileSync('git', ['ls-files'], { encoding: 'utf8' }).trim().split('\n');
        const lower = files.map((file) => file.toLowerCase());
        expect(files.filter((_, i) => lower.indexOf(lower[i]) !== i)).toEqual([]);
    });
});
