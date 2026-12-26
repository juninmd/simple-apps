var quakeService = require('../service/quakeService');
var webconfig = require('../webconfig');

// Error nao serializa em JSON (vira {}); falhas inesperadas viram um corpo padrao sem expor detalhes internos.
function sendError(res, e) {
    if (e && e.statusCode) return res.status(e.statusCode).send(e);
    console.error('[Quake API] - Falha ao processar o log:', e);
    return res.status(500).send({ erro: 'Não foi possível ler o log de partidas.', statusCode: 500 });
}

module.exports = (app) => {
    // Para monitor e orquestrador: so esta saudavel quem consegue ler e interpretar o log.
    app.route('/health').get((req, res) => {
        quakeService.getGames()
            .then(games => res.status(200).send({ status: 'ok', games: Object.keys(games).length }))
            .catch(e => {
                console.error('[Quake API] - /health falhou:', e);
                res.status(503).send({ status: 'erro', erro: 'Não foi possível ler o log de partidas.' });
            })
    });

    app.route(`/api/v${webconfig.version}/games`).get((req, res) => {
        quakeService.getGames()
            .then(e => res.status(200).send(e))
            .catch(e => sendError(res, e))
    });

    app.route(`/api/v${webconfig.version}/games/:game`).get((req, res) => {
        quakeService.getGame(req.params.game)
            .then(e => res.status(200).send(e))
            .catch(e => sendError(res, e))
    });
}