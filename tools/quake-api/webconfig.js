// Sem validar, PORT=abc faz o Node abrir um socket Unix chamado "abc" em vez de uma porta TCP.
function parsePort(value) {
    if (!value) return 4500;
    const port = /^\d+$/.test(value) ? Number(value) : NaN;
    if (port >= 1 && port <= 65535) return port;
    throw new Error(`PORT inválida: "${value}". Use um número de 1 a 65535.`);
}

module.exports = {
    urlApi: process.env.URL || 'http://localhost',
    // Getter: so quem sobe o servidor le a porta, entao uma PORT ruim nao quebra o import do app nos testes.
    get portApi() { return parsePort(process.env.PORT); },
    version: process.env.VERSION || 1
};
