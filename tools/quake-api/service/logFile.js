var fs = require('fs');
var path = require('path');

// Um caminho relativo em LOG_FILE vale a partir de onde o processo foi iniciado.
const LOG_FILE = process.env.LOG_FILE ? path.resolve(process.env.LOG_FILE) : path.join(__dirname, '..', 'games.log');

module.exports = {
    path: LOG_FILE,
    // Sem o log, toda consulta responderia 500: melhor avisar na subida do que deixar quem usa a API descobrir.
    requireReadable: (file = LOG_FILE) => {
        try {
            fs.accessSync(file, fs.constants.R_OK);
            if (fs.statSync(file).isFile()) return;
            console.error(`[Quake API] - Não subiu: o caminho do log não é um arquivo: ${file}`);
        } catch (err) {
            const reason = err.code === 'ENOENT' ? 'log não encontrado' : `sem acesso ao log (${err.code})`;
            console.error(`[Quake API] - Não subiu: ${reason}: ${file}`);
        }
        process.exit(1);
    }
};
