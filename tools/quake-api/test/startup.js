require("should");
var http = require('http');
var path = require('path');
var { spawn } = require('child_process');

const APP = path.join(__dirname, '..', 'app.js');

// Sobe a API de verdade e devolve o que saiu no terminal; mata o processo se ele continuar vivo.
function run(port) {
    return new Promise((resolve) => {
        const child = spawn(process.execPath, [APP], { env: { ...process.env, PORT: port } });
        let output = '';
        const timer = setTimeout(() => child.kill(), 1500);
        child.stdout.on('data', (d) => { output += d; });
        child.stderr.on('data', (d) => { output += d; });
        child.on('close', (code) => { clearTimeout(timer); resolve({ code, output }); });
    });
}

describe("--= Subida do servidor =--", function () {
    this.timeout(10000);

    it("Porta ocupada: avisa e sai com 1, em vez de dizer que está ativo", async () => {
        const busy = http.createServer();
        await new Promise((resolve) => busy.listen(0, resolve));
        try {
            const { port } = busy.address();
            const { code, output } = await run(String(port));
            code.should.equal(1);
            output.should.containEql(`A porta ${port} já está em uso.`);
            output.should.not.containEql('Ativo');
        } finally {
            busy.close();
        }
    });

    ['abc', '99999', '0', '-1'].forEach((port) => {
        it(`PORT=${port}: avisa que a porta é inválida e sai com 1`, async () => {
            const { code, output } = await run(port);
            code.should.equal(1);
            output.should.containEql(`PORT inválida: "${port}"`);
        });
    });
});
