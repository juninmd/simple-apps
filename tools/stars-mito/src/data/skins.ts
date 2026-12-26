export interface ShipSkin {
    id: string;
    name: string;
    desc: string;
    cost: number;
    hull: [string, string];
    wing: [string, string];
    trim: string;
    canopy: string;
    engine: string;
    pattern: 'none' | 'spots' | 'stripes' | 'feathers' | 'star';
}

export const SKINS: ShipSkin[] = [
    { id: 'canarinho', name: 'Canarinho', desc: 'Verde e amarelo clássico', cost: 0,
      hull: ['#19b24b', '#006b2b'], wing: ['#ffdf00', '#c9a400'], trim: '#ffdf00', canopy: '#2a6bff', engine: '#7dffb0', pattern: 'star' },
    { id: 'onca', name: 'Onça-Pintada', desc: 'Predadora do Pantanal', cost: 1500,
      hull: ['#ffb629', '#c26a00'], wing: ['#f08a00', '#8a4400'], trim: '#1b1b1b', canopy: '#2b2b2b', engine: '#ffd27a', pattern: 'spots' },
    { id: 'carnaval', name: 'Carnaval', desc: 'Plumas, brilho e samba', cost: 2500,
      hull: ['#c21fd6', '#5a0f8c'], wing: ['#ffdf00', '#ff4fa8'], trim: '#ffdf00', canopy: '#00e5ff', engine: '#ff7be5', pattern: 'feathers' },
    { id: 'boto', name: 'Boto Cor-de-Rosa', desc: 'Lenda do Rio Negro', cost: 3500,
      hull: ['#ff8fc4', '#d6458f'], wing: ['#37d6c8', '#0e8f8a'], trim: '#ffffff', canopy: '#1d4fd8', engine: '#8ffff0', pattern: 'stripes' },
    { id: 'cangaceiro', name: 'Cangaceiro', desc: 'Couro e sol do sertão', cost: 4500,
      hull: ['#a8683a', '#5e3318'], wing: ['#d9a441', '#7a5416'], trim: '#ffe08a', canopy: '#111111', engine: '#ffb347', pattern: 'star' },
    { id: 'tucano', name: 'Tucano Real', desc: 'Bico laranja, asa negra', cost: 6000,
      hull: ['#2b2b34', '#0d0d12'], wing: ['#ff7a00', '#b84400'], trim: '#ffd400', canopy: '#00c8ff', engine: '#ff9a3d', pattern: 'stripes' },
];

export const DEFAULT_SKIN = SKINS[0].id;
export const getSkin = (id: string): ShipSkin => SKINS.find(s => s.id === id) ?? SKINS[0];
