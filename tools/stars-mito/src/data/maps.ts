export type Ambient = 'birds' | 'dust' | 'rain' | 'fireflies' | 'mist';

export interface BrazilMap {
    id: string;
    name: string;
    place: string;
    desc: string;
    threat: string;
    accent: number;
    ambient: Ambient;
    /** Camera background while the scenery loads, and vertical crop (px) of the selection thumbnail. */
    bg: string;
    thumbY: number;
}

export const MAPS: BrazilMap[] = [
    { id: 'map_rio', name: 'BAÍA DA GUANABARA', place: 'Rio de Janeiro · RJ', desc: 'Orla de Copacabana, Pão de Açúcar e Cristo Redentor vistos do alto',
      threat: 'Drones de praia', accent: 0xffb347, ambient: 'birds', bg: '#1b5a7a', thumbY: 700 },
    { id: 'map_brasilia', name: 'PRAÇA DOS TRÊS PODERES', place: 'Brasília · DF', desc: 'Eixo Monumental, Congresso Nacional e Catedral em voo rasante',
      threat: 'Burocratas blindados', accent: 0x4da3ff, ambient: 'dust', bg: '#8a8a50', thumbY: 760 },
    { id: 'map_sp', name: 'AVENIDA PAULISTA', place: 'São Paulo · SP', desc: 'Avenida Paulista e o MASP no meio de milhares de prédios',
      threat: 'Enxame urbano', accent: 0xff4f8b, ambient: 'rain', bg: '#3a3a3e', thumbY: 760 },
    { id: 'map_amazonia', name: 'FLORESTA AMAZÔNICA', place: 'Manaus · AM', desc: 'Encontro das Águas e o Teatro Amazonas na clareira',
      threat: 'Sentinelas da mata', accent: 0x39e07a, ambient: 'mist', bg: '#1d5a2a', thumbY: 700 },
    { id: 'map_iguacu', name: 'CATARATAS DO IGUAÇU', place: 'Foz do Iguaçu · PR', desc: 'Garganta do Diabo e arco-íris na neblina',
      threat: 'Corredeira hostil', accent: 0x41d6ff, ambient: 'mist', bg: '#1d5a2a', thumbY: 740 },
];

export const DEFAULT_MAP = MAPS[0].id;
export const getMap = (id: string): BrazilMap => MAPS.find(m => m.id === id) ?? MAPS[0];
