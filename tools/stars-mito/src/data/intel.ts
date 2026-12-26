import { getMap } from './maps';

export interface IntelFile {
    id: string;
    title: string;
    text: string;
    /** Map where a good run unlocks the file; null: beat the boss anywhere. */
    map: string | null;
}

/** Points a run needs on the file's map. The boss shows up at 2000. */
export const INTEL_SCORE = 1000;

export const INTEL: IntelFile[] = [
    { id: 'intel_0', map: 'map_amazonia', title: 'PROJETO CLOROFILA', text: 'A tentativa de transformar leite condensado em arma falhou. As cobaias ficaram invencíveis, mas muito grudentas.' },
    { id: 'intel_1', map: 'map_brasilia', title: 'O INCIDENTE DA EMA', text: 'Batedores garantem que as aves gigantes são drones biológicos vigiando a malha rodoviária.' },
    { id: 'intel_2', map: 'map_rio', title: 'FICHA DA CANETA DOURADA', text: 'A caneta é mais forte que a espada, ainda mais quando dispara jatos de tinta em alta velocidade.' },
    { id: 'intel_3', map: 'map_iguacu', title: 'PROTOCOLO TERRA PLANA', text: 'O horizonte não é plano. Só tem poucos polígonos, para poupar o processador da simulação.' },
    { id: 'intel_5', map: 'map_sp', title: 'APAGÃO DE DADOS', text: 'Se a pesquisa vier ruim, é só desligar a tela. Problema resolvido.' },
    { id: 'intel_4', map: null, title: 'O MITO', text: 'Dizem que o Capitão nunca recua: ele só avança em outra direção.' },
];

export const intelHint = (f: IntelFile): string =>
    f.map ? `Faça ${INTEL_SCORE} pontos em ${getMap(f.map).name}` : 'Vença o chefe em qualquer mapa';

/** Files that a finished run gives the player. */
export const intelEarned = (map: string, score: number, bossBeaten: boolean): string[] =>
    INTEL.filter(f => f.map ? f.map === map && score >= INTEL_SCORE : bossBeaten).map(f => f.id);
