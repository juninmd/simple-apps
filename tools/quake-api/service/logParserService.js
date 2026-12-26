var fs = require('fs');
var logFile = require('./logFile');
var logReaderService = require('./logReaderService');

let cache = null;

module.exports = {
    // Reparsear o log inteiro a cada request custa caro; so relê quando o arquivo muda (mtime/tamanho).
    getParsedFile: (file = logFile.path) => fs.promises.stat(file).then(stat => {
        const key = `${file}:${stat.mtimeMs}:${stat.size}`;
        if (cache && cache.key === key) return cache.parsed;
        return logReaderService.readFile(file).then(data => {
            const parsed = parseFile(data);
            cache = { key, parsed };
            return parsed;
        });
    }),
    getInitGame: (root, rounds) => {
        return getInitGame(root, rounds);
    },
    getKill: (round, x) => {
        return kill(round, x);
    },
    getPlayer: (round, x) => {
        return instancePlayers(round, x);
    },
    parseFile: (lines) => parseFile(lines)
}

// Ancora no formato "MM:SS Evento:" para chat (say) com o nome do evento nao abrir partida nem jogador.
const KILL_LINE = /^\s*\d+:\d+ Kill: /;
const INIT_GAME_LINE = /^\s*\d+:\d+ InitGame:/;
const USERINFO_LINE = /^\s*\d+:\d+ ClientUserinfoChanged: /;

function parseFile(lines) {
    let rounds = 0;
    let root = {};
    let players = [];
    lines.forEach((x) => {
        if (INIT_GAME_LINE.test(x)) {
            rounds = getInitGame(root, rounds);
        }

        // Log rotacionado/truncado pode ter eventos antes do primeiro InitGame; sem partida aberta, ignora.
        const round = root[`game_${rounds}`];
        if (!round) return;

        if (KILL_LINE.test(x)) {
            kill(round, x);
        }

        if (USERINFO_LINE.test(x))
            instancePlayers(round, x);
    });
    return root;
}

function getInitGame(root, rounds) {
    root[`game_${++rounds}`] = {
        total_kills: 0,
        players: [],
        kills: {}
    }
    return rounds;
}

// Linha truncada/sem o campo n\ nao pode derrubar o parse do log inteiro.
const PLAYER_NAME = /^\s*\d+:\d+ ClientUserinfoChanged: \d+ n\\([^\\]*)/;

function instancePlayers(round, x) {
    const match = PLAYER_NAME.exec(x);
    if (!match) return;
    let playername = match[1];
    getPlayers(round.players, playername);
    instanceKills(round.kills, playername);
}

function getPlayers(players, playername) {
    if ((players.indexOf(playername) === -1)) {
        players.push(playername);
    }
}

function instanceKills(kills, playername) {
    // Own-property check + defineProperty: names like "constructor" or "__proto__" must not hit the prototype.
    if (!Object.prototype.hasOwnProperty.call(kills, playername)) {
        Object.defineProperty(kills, playername, { value: 0, writable: true, enumerable: true, configurable: true });
    }
}

// Nomes podem conter "by" ou "killed" (ex.: "Bobby"); ancora na estrutura da linha e na MOD final.
const KILL_PARSE = /Kill: \d+ \d+ \d+: (.+?) killed (.+) by \S+\s*$/;

function kill(round, x) {
    const match = KILL_PARSE.exec(x);
    if (!match) return;
    round.total_kills++;
    getKills(round.kills, match[1], match[2]);
}

function getKills(kills, killer, killed) {
    instanceKills(kills, killed);

    // Suícidio
    if (killer === '<world>') {
        kills[killed]--;
        return;
    }

    instanceKills(kills, killer);
    if (killer !== killed)
        kills[killer]++;
}
