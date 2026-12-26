var should = require("should");
var path = require('path');
var fs = require('fs');
var net = require('net');
var { once } = require('events');
var { spawn } = require('child_process');
var logReaderService = require('../service/logReaderService');
var logParserService = require('../service/logParserService');

describe("--= Cache do log =--", () => {

    it("Só relê o games.log quando o arquivo muda", async () => {
        const file = path.join(__dirname, '..', 'games.log');
        const original = logReaderService.readFile;
        const { atime, mtime } = fs.statSync(file);
        let reads = 0;
        logReaderService.readFile = (f) => { reads++; return original(f); };
        try {
            fs.utimesSync(file, atime, new Date(mtime.getTime() + 1000));
            const first = await logParserService.getParsedFile();
            const second = await logParserService.getParsedFile();
            second.should.equal(first);
            reads.should.equal(1);

            fs.utimesSync(file, atime, mtime);
            await logParserService.getParsedFile();
            reads.should.equal(2);
        } finally {
            logReaderService.readFile = original;
            fs.utimesSync(file, atime, mtime);
        }
    });
});

describe("--= Log configurável =--", function () {
    this.timeout(10000);

    const ROOT = path.join(__dirname, '..');
    // Sobe a API de verdade, de outra pasta; PORT livre evita esbarrar em um servidor já aberto.
    const start = async (logFile) => {
        const probe = net.createServer().listen(0);
        await once(probe, 'listening');
        const { port } = probe.address();
        probe.close();
        const child = spawn(process.execPath, [path.join(ROOT, 'app.js')], { cwd: __dirname, env: { ...process.env, PORT: port, LOG_FILE: logFile } });
        let output = '';
        child.stdout.on('data', (d) => { output += d; });
        child.stderr.on('data', (d) => { output += d; });
        const exit = once(child, 'close');
        await Promise.race([exit, once(child.stdout, 'data')]);
        return { child, port, exit, output: () => output };
    };

    it("LOG_FILE relativo vale a partir da pasta onde a API foi iniciada", async () => {
        const api = await start('../light.log');
        try {
            const res = await fetch(`http://127.0.0.1:${api.port}/api/v1/games`);
            Object.keys(await res.json()).length.should.equal(4);
        } finally {
            api.child.kill();
        }
    });

    [['nao-existe.log', 'log não encontrado'], ['.', 'não é um arquivo']].forEach(([file, reason]) => {
        it(`LOG_FILE=${file}: diz o caminho e sai com 1`, async () => {
            const api = await start(file);
            const [code] = await api.exit;
            code.should.equal(1);
            api.output().should.containEql(reason).and.containEql(path.resolve(__dirname, file));
        });
    });

    it("O cache não mistura dois logs", async () => {
        const all = await logParserService.getParsedFile();
        const light = await logParserService.getParsedFile(path.join(ROOT, 'light.log'));
        Object.keys(all).length.should.equal(21);
        Object.keys(light).length.should.equal(4);
    });
});
