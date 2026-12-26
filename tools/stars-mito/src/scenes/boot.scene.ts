import Phaser from 'phaser';
import { generateCharacterArt } from '../art/character_art';
import { generateMapArt } from '../art/map_backdrop';
import { applySkin } from '../art/ship_art';
import { StorageService } from '../services/storage.service';

export class BootScene extends Phaser.Scene {
    constructor() {
        super('BootScene');
    }

    create() {
        // Restraining Bolt (Tornozeleira Eletrônica)
        const restrainingBoltGraphics = this.make.graphics({ x: 0, y: 0, add: false } as any);
        restrainingBoltGraphics.fillStyle(0x333333, 1);
        restrainingBoltGraphics.fillRoundedRect(0, 0, 16, 24, 4);
        restrainingBoltGraphics.fillStyle(0xff0000, 1);
        restrainingBoltGraphics.fillCircle(8, 12, 4); // Blinking red light
        restrainingBoltGraphics.generateTexture('restraining_bolt', 16, 24);

        // Rebel Helmet (Motociata sem capacete)
        const rebelHelmetGraphics = this.make.graphics({ x: 0, y: 0, add: false } as any);
        rebelHelmetGraphics.fillStyle(0x008000, 1); // Green helmet
        rebelHelmetGraphics.beginPath();
        rebelHelmetGraphics.arc(15, 15, 12, Math.PI, 0, false);
        rebelHelmetGraphics.fillPath();
        rebelHelmetGraphics.fillStyle(0x000000, 0.5); // Visor
        rebelHelmetGraphics.fillRect(8, 8, 14, 5);
        rebelHelmetGraphics.generateTexture('rebel_helmet', 30, 20);

        // Phone Beacon (SOS Lantern)
        const phoneBeaconGraphics = this.make.graphics({ x: 0, y: 0, add: false } as any);
        phoneBeaconGraphics.fillStyle(0x333333, 1); // Phone body
        phoneBeaconGraphics.fillRect(0, 0, 16, 28);
        phoneBeaconGraphics.fillStyle(0x00ffff, 1); // Screen/Flashlight
        phoneBeaconGraphics.fillRect(2, 2, 12, 10);
        phoneBeaconGraphics.generateTexture('phone_beacon', 16, 28);

        // Satellite Link (Billionaire Shield)
        const satelliteLinkGraphics = this.make.graphics({ x: 0, y: 0, add: false } as any);
        satelliteLinkGraphics.fillStyle(0x888888, 1); // Body
        satelliteLinkGraphics.fillRect(10, 0, 10, 20);
        satelliteLinkGraphics.fillStyle(0x00aaff, 1); // Solar panels
        satelliteLinkGraphics.fillRect(0, 5, 10, 10);
        satelliteLinkGraphics.fillRect(20, 5, 10, 10);
        satelliteLinkGraphics.generateTexture('satellite_link', 30, 20);

        // Draft Document (Coup Draft)
        const draftDocumentGraphics = this.make.graphics({ x: 0, y: 0, add: false } as any);
        draftDocumentGraphics.fillStyle(0xfffdd0, 1); // Sepia paper
        draftDocumentGraphics.fillRect(0, 0, 20, 26);
        draftDocumentGraphics.fillStyle(0x000000, 1); // Text lines
        draftDocumentGraphics.fillRect(4, 4, 12, 2);
        draftDocumentGraphics.fillRect(4, 8, 12, 2);
        draftDocumentGraphics.fillRect(4, 12, 12, 2);
        draftDocumentGraphics.fillStyle(0xff0000, 1); // Top secret stamp
        draftDocumentGraphics.fillRect(4, 18, 12, 4);
        draftDocumentGraphics.generateTexture('draft_document', 20, 26);

        // The Imponderable "Blue Pill" (Subtle Bolso reference)
        const bluePillGraphics = this.make.graphics({ x: 0, y: 0, add: false } as any);
        bluePillGraphics.fillStyle(0x0000ff, 1);
        bluePillGraphics.fillEllipse(10, 10, 8, 12);
        bluePillGraphics.generateTexture('blue_pill', 20, 20);

        const azureCondensateGraphics = this.make.graphics({ x: 0, y: 0, add: false } as any);
        azureCondensateGraphics.fillStyle(0x00bfff, 1); // Deep sky blue
        azureCondensateGraphics.fillRoundedRect(0, 0, 16, 24, 6);
        azureCondensateGraphics.fillStyle(0xffffff, 0.8);
        azureCondensateGraphics.fillRect(0, 10, 16, 4); // White band in middle
        azureCondensateGraphics.generateTexture('azure_condensate', 16, 24);

        // Scrap Permit (Orbital Extension collectible)
        const scrapPermitGraphics = this.make.graphics({ x: 0, y: 0, add: false } as any);
        scrapPermitGraphics.fillStyle(0xd2b48c, 1); // Tan paper color
        scrapPermitGraphics.fillRect(0, 0, 16, 20);
        scrapPermitGraphics.lineStyle(1, 0x000000, 1);
        scrapPermitGraphics.strokeRect(0, 0, 16, 20);
        scrapPermitGraphics.fillStyle(0x000000, 1);
        scrapPermitGraphics.fillRect(2, 4, 12, 2); // Text lines
        scrapPermitGraphics.fillRect(2, 8, 12, 2);
        scrapPermitGraphics.fillRect(2, 12, 8, 2);
        scrapPermitGraphics.fillStyle(0xff0000, 1); // Red stamp
        scrapPermitGraphics.fillCircle(12, 16, 3);
        scrapPermitGraphics.generateTexture('scrap_permit', 16, 20);

        // Scrap Turret (Orbital Extension module)
        const scrapTurretGraphics = this.make.graphics({ x: 0, y: 0, add: false } as any);
        scrapTurretGraphics.fillStyle(0x888888, 1); // Grey metal base
        scrapTurretGraphics.fillRect(0, 4, 16, 12);
        scrapTurretGraphics.fillStyle(0xffa500, 1); // Orange accent
        scrapTurretGraphics.fillRect(6, 0, 4, 6); // Turret barrel
        scrapTurretGraphics.lineStyle(1, 0x000000, 1);
        scrapTurretGraphics.strokeRect(0, 4, 16, 12);
        scrapTurretGraphics.generateTexture('scrap_turret', 16, 16);

        // Kyber Ink (Powerup for Phantom Pen)
        // Resistance Band (Athletic Conditioning)
        const resistanceBandGraphics = this.make.graphics({ x: 0, y: 0, add: false } as any);
        resistanceBandGraphics.lineStyle(4, 0x00ff00, 1);
        resistanceBandGraphics.strokeEllipse(15, 10, 12, 6);
        resistanceBandGraphics.fillStyle(0x333333, 1);
        resistanceBandGraphics.fillRect(0, 7, 6, 6); // Handles
        resistanceBandGraphics.fillRect(24, 7, 6, 6);
        resistanceBandGraphics.generateTexture('resistance_band', 30, 20);

        const kyberInkGraphics = this.make.graphics({ x: 0, y: 0, add: false } as any);
        kyberInkGraphics.fillStyle(0x00ffff, 1); // Neon blue/cyan
        kyberInkGraphics.fillCircle(10, 10, 8);
        kyberInkGraphics.lineStyle(2, 0xffffff, 1);
        kyberInkGraphics.strokeCircle(10, 10, 8);
        kyberInkGraphics.generateTexture('kyber_ink', 20, 20);

        // Phantom Pen (Telekinetic weapon)
        const phantomPenGraphics = this.make.graphics({ x: 0, y: 0, add: false } as any);
        phantomPenGraphics.fillStyle(0x000000, 1); // Black pen body
        phantomPenGraphics.fillRect(8, 2, 4, 16);
        phantomPenGraphics.fillStyle(0x00ffff, 1); // Glowing tip (kyber/bic blue)
        phantomPenGraphics.fillTriangle(8, 2, 12, 2, 10, 0);
        phantomPenGraphics.fillStyle(0xcccccc, 1); // Silver detail
        phantomPenGraphics.fillRect(8, 18, 4, 2);
        phantomPenGraphics.generateTexture('phantom_pen', 20, 20);

        // Quadrant Map (Four Lines Service)
        const quadrantGraphics = this.make.graphics({ x: 0, y: 0, add: false } as any);
        quadrantGraphics.lineStyle(2, 0x00ff00, 1);
        quadrantGraphics.strokeRect(2, 2, 26, 26);
        quadrantGraphics.fillStyle(0x004400, 0.8);
        quadrantGraphics.fillRect(4, 4, 22, 22);
        // Small target dot in middle
        quadrantGraphics.fillStyle(0x00ff00, 1);
        quadrantGraphics.fillCircle(15, 15, 3);
        quadrantGraphics.generateTexture('quadrant_map', 30, 30);

        // The Reptilian Mutagen (Vacina do Jacaré)
        const mutagenVial = this.make.graphics({ x: 0, y: 0, add: false } as any);
        mutagenVial.fillStyle(0x00ff00, 1);
        mutagenVial.fillRoundedRect(5, 5, 10, 20, 4);
        mutagenVial.fillStyle(0xcccccc, 1);
        mutagenVial.fillRect(6, 2, 8, 4);
        mutagenVial.generateTexture('mutagen_vial', 20, 30);

        // Reptilian Ship (Swamp Beast)
        const reptilianShip = this.make.graphics({ x: 0, y: 0, add: false } as any);
        reptilianShip.fillStyle(0x004400, 1); // Dark green base
        reptilianShip.beginPath();
        reptilianShip.moveTo(35, 0);
        reptilianShip.lineTo(70, 35);
        reptilianShip.lineTo(70, 70);
        reptilianShip.lineTo(0, 70);
        reptilianShip.lineTo(0, 35);
        reptilianShip.closePath();
        reptilianShip.fillPath();
        reptilianShip.fillStyle(0x00ff00, 1); // Bright green scales/details
        reptilianShip.fillRect(10, 40, 50, 10);
        reptilianShip.fillRect(20, 55, 30, 5);
        reptilianShip.generateTexture('reptilian_ship', 70, 70);

        // Acid Spit Projectile
        const acidSpit = this.make.graphics({ x: 0, y: 0, add: false } as any);
        acidSpit.fillStyle(0x00ff00, 1);
        acidSpit.fillCircle(10, 10, 10);
        acidSpit.fillStyle(0x00cc00, 1);
        acidSpit.fillCircle(10, 10, 6);
        acidSpit.generateTexture('acid_spit', 20, 20);

        // --- WEAPONS ---
        const saberGraphics = this.make.graphics({ x: 0, y: 0, add: false } as any);
        saberGraphics.fillStyle(0xffffff, 1);
        saberGraphics.fillRoundedRect(0, 2, 80, 6, 3);
        saberGraphics.fillStyle(0xadff2f, 0.4);
        saberGraphics.fillRoundedRect(-2, 0, 84, 10, 5);
        saberGraphics.fillStyle(0x333333, 1);
        saberGraphics.fillRect(70, 0, 20, 10);
        saberGraphics.fillStyle(0xffd700, 1);
        saberGraphics.fillRect(68, -2, 4, 14);
        saberGraphics.generateTexture('mythic_saber', 90, 14);
        saberGraphics.generateTexture('chainsaw', 90, 20);

        // Bananas Saber (Luminous Bananas Protocol)
        const bananaSaberGraphics = this.make.graphics({x: 0, y: 0, add: false} as any);
        bananaSaberGraphics.fillStyle(0xffff00, 1); // Yellow blade
        bananaSaberGraphics.fillRect(0, 0, 80, 8);
        bananaSaberGraphics.fillStyle(0x000000, 1); // Handle
        bananaSaberGraphics.fillRect(80, -2, 20, 12);
        bananaSaberGraphics.generateTexture('bananas_saber', 100, 12);

        // --- ENEMIES ---
        const phantomGraphics = this.make.graphics({ x: 0, y: 0, add: false } as any);
        phantomGraphics.fillStyle(0x00ffff, 0.3);
        phantomGraphics.fillCircle(20, 20, 15);
        phantomGraphics.lineStyle(1, 0xffffff, 0.5);
        for(let i=5; i<35; i+=4) {
            phantomGraphics.moveTo(5, i);
            phantomGraphics.lineTo(35, i);
        }
        phantomGraphics.strokePath();
        phantomGraphics.fillStyle(0x00ffff, 0.5);
        phantomGraphics.fillTriangle(20, 0, 15, 10, 25, 10);
        phantomGraphics.fillTriangle(20, 40, 15, 30, 25, 30);
        phantomGraphics.generateTexture('phantom_enemy', 40, 40);

        // --- NEW ASSETS ---
        // Cabinet Drones
        const makeDrone = (color: number, key: string) => {
            const g = this.make.graphics({x:0, y:0, add: false} as any);
            g.fillStyle(color, 1); g.fillRoundedRect(0, 0, 30, 30, 5);
            g.fillStyle(0xffffff, 1); g.fillCircle(15, 10, 5);
            g.generateTexture(key, 30, 30);
        };
        makeDrone(0xffd700, 'drone_treasurer');
        makeDrone(0xff8c00, 'drone_engineer');
        makeDrone(0x000000, 'drone_enforcer');
        makeDrone(0x0000ff, 'drone_research');

        // Items
        const gavelGraphics = this.make.graphics({x:0, y:0, add: false} as any);
        gavelGraphics.fillStyle(0x8b4513, 1); gavelGraphics.fillRect(10, 0, 10, 30); // Handle
        gavelGraphics.fillStyle(0x000000, 1); gavelGraphics.fillRect(0, 0, 30, 10); // Head
        gavelGraphics.generateTexture('gavel', 30, 30);

        const rocketGraphics = this.make.graphics({x:0, y:0, add: false} as any);
        rocketGraphics.fillStyle(0xff0000, 1); rocketGraphics.fillRect(5, 0, 10, 30);
        rocketGraphics.fillStyle(0xffff00, 1); rocketGraphics.fillTriangle(5, 30, 15, 30, 10, 40);
        rocketGraphics.generateTexture('rocket', 20, 40);

        const pulseGraphics = this.make.graphics({x:0, y:0, add: false} as any);
        pulseGraphics.lineStyle(2, 0xff00ff, 1); pulseGraphics.strokeCircle(15, 15, 10);
        pulseGraphics.lineStyle(2, 0xff00ff, 0.5); pulseGraphics.strokeCircle(15, 15, 14);
        pulseGraphics.generateTexture('disinfo_pulse', 30, 30);

        const broadcastWaveGraphics = this.make.graphics({x:0, y:0, add: false} as any);
        broadcastWaveGraphics.lineStyle(2, 0x00ffff, 1);
        broadcastWaveGraphics.beginPath(); broadcastWaveGraphics.arc(20, 20, 15, Phaser.Math.DegToRad(220), Phaser.Math.DegToRad(320)); broadcastWaveGraphics.strokePath();
        broadcastWaveGraphics.beginPath(); broadcastWaveGraphics.arc(20, 20, 10, Phaser.Math.DegToRad(220), Phaser.Math.DegToRad(320)); broadcastWaveGraphics.strokePath();
        broadcastWaveGraphics.generateTexture('soundwave', 40, 40);

        const radioGraphics = this.make.graphics({x:0, y:0, add: false} as any);
        radioGraphics.fillStyle(0x333333, 1); radioGraphics.fillRect(0, 10, 30, 20);
        radioGraphics.lineStyle(2, 0x888888, 1); radioGraphics.moveTo(5, 10); radioGraphics.lineTo(5, 0); radioGraphics.strokePath();
        radioGraphics.generateTexture('radio', 30, 30);
        radioGraphics.generateTexture('talkey', 30, 30); // Reuse for enemy talkey

        const micGraphics = this.make.graphics({x:0, y:0, add: false} as any);
        micGraphics.fillStyle(0x888888, 1); micGraphics.fillCircle(10, 10, 8);
        micGraphics.fillStyle(0x333333, 1); micGraphics.fillRect(8, 18, 4, 12);
        micGraphics.generateTexture('microphone', 20, 30);

        const barGraphics = this.make.graphics({x:0, y:0, add: false} as any);
        barGraphics.fillStyle(0x000000, 1); barGraphics.fillRect(0, 0, 100, 20);
        barGraphics.generateTexture('censorship_bar', 100, 20);

        const togaGraphics = this.make.graphics({x:0, y:0, add: false} as any);
        togaGraphics.fillStyle(0xffffff, 1);
        togaGraphics.fillTriangle(20, 0, 0, 40, 40, 40);
        togaGraphics.generateTexture('toga', 40, 40);

        const clockGraphics = this.make.graphics({x:0, y:0, add: false} as any);
        clockGraphics.lineStyle(2, 0xffffff, 1); clockGraphics.strokeCircle(20, 20, 18);
        clockGraphics.lineStyle(2, 0xff0000, 1); clockGraphics.moveTo(20, 20); clockGraphics.lineTo(20, 5); clockGraphics.strokePath();
        clockGraphics.generateTexture('filibuster', 40, 40);

        const briefcaseGraphics = this.make.graphics({x:0, y:0, add: false} as any);
        briefcaseGraphics.fillStyle(0x3e2723, 1); briefcaseGraphics.fillRect(0, 5, 30, 20);
        briefcaseGraphics.fillStyle(0xffd700, 1); briefcaseGraphics.fillRect(12, 5, 6, 4);
        briefcaseGraphics.generateTexture('briefcase', 30, 25);

        const tractorGraphics = this.make.graphics({x:0, y:0, add: false} as any);
        tractorGraphics.fillStyle(0x00ff00, 1); tractorGraphics.fillRect(0, 0, 40, 30);
        tractorGraphics.fillStyle(0x000000, 1); tractorGraphics.fillCircle(10, 30, 8); tractorGraphics.fillCircle(30, 30, 8);
        tractorGraphics.generateTexture('tractor', 40, 40);

        // Budget Datapad (Secret Budget / Orçamento Secreto collectible)
        // Nautical Lanyard (Jet-Ski Key)
        const nauticalLanyardGraphics = this.make.graphics({x:0, y:0, add: false} as any);
        nauticalLanyardGraphics.fillStyle(0xff0000, 1); // Red lanyard
        nauticalLanyardGraphics.fillRect(4, 0, 4, 20); // Strap
        nauticalLanyardGraphics.fillStyle(0xcccccc, 1); // Silver clip
        nauticalLanyardGraphics.fillCircle(6, 22, 4);
        nauticalLanyardGraphics.fillStyle(0x333333, 1); // Key
        nauticalLanyardGraphics.fillRect(5, 26, 2, 8);
        nauticalLanyardGraphics.generateTexture('nautical_lanyard', 12, 35);

        // Aqua Speeder (Jet-Ski / Speeder)
        const aquaSpeederGraphics = this.make.graphics({x:0, y:0, add: false} as any);
        aquaSpeederGraphics.fillStyle(0x0055ff, 1); // Blue body
        aquaSpeederGraphics.fillEllipse(20, 30, 15, 30);
        aquaSpeederGraphics.fillStyle(0x222222, 1); // Seat
        aquaSpeederGraphics.fillRect(16, 20, 8, 15);
        aquaSpeederGraphics.fillStyle(0xdddddd, 1); // Front nose
        aquaSpeederGraphics.beginPath();
        aquaSpeederGraphics.moveTo(20, 0);
        aquaSpeederGraphics.lineTo(25, 10);
        aquaSpeederGraphics.lineTo(15, 10);
        aquaSpeederGraphics.closePath();
        aquaSpeederGraphics.fillPath();
        aquaSpeederGraphics.fillStyle(0xffaa00, 1); // Yellow accent
        aquaSpeederGraphics.fillRect(18, 10, 4, 10);
        aquaSpeederGraphics.generateTexture('aqua_speeder', 40, 60);

        // Water Wake (Trail)
        const waterWakeGraphics = this.make.graphics({x:0, y:0, add: false} as any);
        waterWakeGraphics.fillStyle(0x00ffff, 0.6); // Cyan semi-transparent water
        waterWakeGraphics.fillCircle(10, 10, 10);
        waterWakeGraphics.fillStyle(0xffffff, 0.8); // White foam
        waterWakeGraphics.fillCircle(10, 10, 4);
        waterWakeGraphics.generateTexture('water_wake', 20, 20);

        const budgetDatapadGraphics = this.make.graphics({x:0, y:0, add: false} as any);
        budgetDatapadGraphics.fillStyle(0x555555, 1); // Dark grey datapad base
        budgetDatapadGraphics.fillRoundedRect(0, 0, 20, 30, 4);
        budgetDatapadGraphics.fillStyle(0x00ff00, 1); // Green glowing screen
        budgetDatapadGraphics.fillRect(2, 2, 16, 20);
        budgetDatapadGraphics.fillStyle(0x222222, 1); // Text lines
        budgetDatapadGraphics.fillRect(4, 6, 12, 2);
        budgetDatapadGraphics.fillRect(4, 10, 12, 2);
        budgetDatapadGraphics.fillRect(4, 14, 8, 2);
        budgetDatapadGraphics.fillStyle(0xff0000, 1); // Red top secret seal
        budgetDatapadGraphics.fillCircle(10, 25, 3);
        budgetDatapadGraphics.generateTexture('budget_datapad', 20, 30);

        const rainGraphics = this.make.graphics({x:0, y:0, add: false} as any);
        rainGraphics.fillStyle(0x00ff00, 1); // Acid rain
        rainGraphics.fillCircle(5, 5, 5);
        rainGraphics.generateTexture('rain_drop', 10, 10);

        // Allocation Cruiser (O Centrão / The Syndicate)
        const allocationGraphics = this.make.graphics({ x: 0, y: 0, add: false } as any);
        allocationGraphics.fillStyle(0x444444, 1); // Dark grey base
        allocationGraphics.fillRoundedRect(10, 10, 160, 60, 10);
        allocationGraphics.fillStyle(0x888888, 1); // Plating
        allocationGraphics.fillRoundedRect(20, 20, 140, 40, 5);
        allocationGraphics.fillStyle(0x222222, 1); // Engines/Ports
        allocationGraphics.fillRect(30, 0, 20, 10);
        allocationGraphics.fillRect(130, 0, 20, 10);
        allocationGraphics.fillStyle(0xffd700, 1); // Gold accents (money/budget)
        allocationGraphics.fillRect(80, 25, 20, 30); // Center gold block
        allocationGraphics.fillStyle(0x00ff00, 1); // Green signal lights
        allocationGraphics.fillCircle(40, 40, 5);
        allocationGraphics.fillCircle(140, 40, 5);
        allocationGraphics.generateTexture('allocation_cruiser', 180, 80);

        // --- POWERUPS & ITEMS ---
        const niobiumGraphics = this.make.graphics({ x: 0, y: 0, add: false } as any);
        niobiumGraphics.fillStyle(0x00ffff, 0.8);
        niobiumGraphics.beginPath();
        niobiumGraphics.moveTo(15, 0); niobiumGraphics.lineTo(30, 15); niobiumGraphics.lineTo(15, 30); niobiumGraphics.lineTo(0, 15);
        niobiumGraphics.closePath();
        niobiumGraphics.fillPath();
        niobiumGraphics.lineStyle(2, 0xffffff, 1);
        niobiumGraphics.strokePath();
        niobiumGraphics.generateTexture('niobium', 30, 30);

        const fuelGraphics = this.make.graphics({ x: 0, y: 0, add: false } as any);
        fuelGraphics.fillStyle(0x0000ff, 1);
        fuelGraphics.fillRoundedRect(5, 5, 20, 30, 4);
        fuelGraphics.fillStyle(0x00ffff, 1);
        fuelGraphics.fillRect(12, 10, 6, 20);
        fuelGraphics.generateTexture('fuel', 30, 40);

        const milkGraphics = this.make.graphics({ x: 0, y: 0, add: false } as any);
        milkGraphics.fillStyle(0xffffff, 1);
        milkGraphics.fillRect(0, 0, 20, 30);
        milkGraphics.fillStyle(0xffd700, 1);
        milkGraphics.fillRect(0, 20, 20, 5);
        milkGraphics.generateTexture('condensed_milk', 20, 30);

        const ballotGraphics = this.make.graphics({ x: 0, y: 0, add: false } as any);
        ballotGraphics.fillStyle(0x333333, 1);
        ballotGraphics.fillCircle(12, 12, 12);
        ballotGraphics.fillStyle(0x00ff00, 1);
        ballotGraphics.strokeCircle(12, 12, 8);
        ballotGraphics.strokeCircle(12, 12, 4);
        ballotGraphics.generateTexture('paper_ballot', 25, 25);

        const decreeGraphics = this.make.graphics({ x: 0, y: 0, add: false } as any);
        decreeGraphics.fillStyle(0x00008b, 1);
        decreeGraphics.fillRoundedRect(0, 0, 30, 40, 4);
        decreeGraphics.fillStyle(0x00ffff, 1);
        decreeGraphics.fillRect(4, 4, 22, 25);
        decreeGraphics.fillStyle(0xffffff, 1);
        decreeGraphics.fillRect(6, 8, 18, 2);
        decreeGraphics.fillRect(6, 12, 18, 2);
        decreeGraphics.fillRect(6, 16, 10, 2);
        decreeGraphics.generateTexture('decree_scroll', 30, 40);

        const orangeGraphics = this.make.graphics({ x: 0, y: 0, add: false } as any);
        orangeGraphics.fillStyle(0xff8c00, 1);
        orangeGraphics.fillCircle(15, 15, 12);
        orangeGraphics.lineStyle(2, 0xffffff, 1);
        orangeGraphics.strokeEllipse(15, 15, 20, 8);
        orangeGraphics.generateTexture('orange_drone', 30, 30);

        const penGraphics = this.make.graphics({ x: 0, y: 0, add: false } as any);
        penGraphics.fillStyle(0x000000, 1); // Cap
        penGraphics.fillRect(8, 0, 4, 5);
        penGraphics.fillStyle(0xadd8e6, 0.8); // Transparent body
        penGraphics.fillRect(8, 5, 4, 25);
        penGraphics.fillStyle(0x0000ff, 1); // Ink tube inside
        penGraphics.fillRect(9, 6, 2, 20);
        penGraphics.fillStyle(0x0000ff, 1); // Tip
        penGraphics.fillTriangle(8, 30, 12, 30, 10, 35);
        penGraphics.generateTexture('golden_pen', 20, 40);

        const tireGraphics = this.make.graphics({ x: 0, y: 0, add: false } as any);
        tireGraphics.fillStyle(0x222222, 1);
        tireGraphics.fillCircle(20, 20, 20);
        tireGraphics.fillStyle(0x000000, 1);
        tireGraphics.fillCircle(20, 20, 10);
        tireGraphics.lineStyle(2, 0x555555, 1);
        for(let i=0; i<8; i++) {
            tireGraphics.beginPath(); tireGraphics.arc(20, 20, 15, i*Math.PI/4, (i+0.5)*Math.PI/4); tireGraphics.strokePath();
        }
        tireGraphics.generateTexture('sacred_tire', 40, 40);

        const inkGraphics = this.make.graphics({ x: 0, y: 0, add: false } as any);
        inkGraphics.fillStyle(0x0000ff, 1);
        inkGraphics.fillCircle(8, 8, 6);
        inkGraphics.fillStyle(0xffffff, 1);
        inkGraphics.fillCircle(8, 8, 3);
        inkGraphics.generateTexture('ink_blob', 16, 16);

        const tapeGraphics = this.make.graphics({ x: 0, y: 0, add: false } as any);
        tapeGraphics.fillStyle(0xff0000, 0.4);
        tapeGraphics.fillRect(0, 0, 800, 20);
        tapeGraphics.fillStyle(0xffffff, 0.8);
        tapeGraphics.fillRect(0, 8, 800, 4);
        tapeGraphics.generateTexture('red_tape', 800, 20);

        const truckGraphics = this.make.graphics({ x: 0, y: 0, add: false } as any);
        truckGraphics.fillStyle(0x556b2f, 1);
        truckGraphics.fillRect(10, 0, 40, 80);
        truckGraphics.fillStyle(0x2f4f4f, 1);
        truckGraphics.fillRect(10, 80, 40, 20);
        truckGraphics.fillStyle(0x32cd32, 1);
        truckGraphics.fillCircle(20, 20, 5);
        truckGraphics.fillCircle(40, 20, 5);
        truckGraphics.fillCircle(30, 40, 5);
        truckGraphics.generateTexture('melon_truck', 60, 100);

        const patriotTruckGraphics = this.make.graphics({ x: 0, y: 0, add: false } as any);
        patriotTruckGraphics.fillStyle(0x00008b, 1); // Dark blue cabin
        patriotTruckGraphics.fillRect(10, 70, 40, 30);
        patriotTruckGraphics.fillStyle(0x006400, 1); // Green trailer
        patriotTruckGraphics.fillRect(5, 0, 50, 70);
        patriotTruckGraphics.fillStyle(0xadd8e6, 0.5); // Windshield
        patriotTruckGraphics.fillRect(15, 80, 30, 10);
        patriotTruckGraphics.fillStyle(0xffff00, 1); // Headlights
        patriotTruckGraphics.fillRect(12, 95, 5, 5);
        patriotTruckGraphics.fillRect(43, 95, 5, 5);
        patriotTruckGraphics.generateTexture('patriot_truck', 60, 100);

        const convoyGraphics = this.make.graphics({ x: 0, y: 0, add: false } as any);
        convoyGraphics.fillStyle(0x333333, 1);
        convoyGraphics.fillRoundedRect(0, 10, 50, 10, 5);
        convoyGraphics.fillStyle(0xffd700, 1);
        convoyGraphics.fillCircle(5, 15, 3);
        convoyGraphics.fillStyle(0x006400, 1);
        convoyGraphics.fillCircle(30, 10, 6);
        convoyGraphics.fillStyle(0x00ff00, 0.8);
        convoyGraphics.fillRect(45, 12, 10, 6);
        convoyGraphics.generateTexture('convoy_unit', 60, 30);

        const emaGraphics = this.make.graphics({ x: 0, y: 0, add: false } as any);
        emaGraphics.fillStyle(0xaaaaaa, 1);
        emaGraphics.fillEllipse(20, 25, 15, 10);
        emaGraphics.lineStyle(2, 0xaaaaaa, 1);
        emaGraphics.beginPath();
        emaGraphics.moveTo(25, 20); emaGraphics.lineTo(30, 10);
        emaGraphics.strokePath();
        emaGraphics.fillStyle(0xffa500, 1);
        emaGraphics.fillTriangle(30, 8, 34, 10, 30, 12);
        emaGraphics.fillStyle(0xff0000, 1);
        emaGraphics.fillCircle(30, 8, 3);
        emaGraphics.generateTexture('ema', 40, 40);

        const stanceGraphics = this.make.graphics({ x: 0, y: 0, add: false } as any);
        stanceGraphics.fillStyle(0x00ff00, 1);
        stanceGraphics.slice(25, 25, 25, Phaser.Math.DegToRad(270), Phaser.Math.DegToRad(90), false);
        stanceGraphics.fillPath();
        stanceGraphics.fillStyle(0xff0000, 1);
        stanceGraphics.slice(25, 25, 25, Phaser.Math.DegToRad(90), Phaser.Math.DegToRad(270), false);
        stanceGraphics.fillPath();
        stanceGraphics.lineStyle(2, 0xffffff, 1);
        stanceGraphics.strokeCircle(25, 25, 25);
        stanceGraphics.generateTexture('stance_icon', 50, 50);

        const shieldGraphics = this.make.graphics({ x: 0, y: 0, add: false } as any);
        shieldGraphics.lineStyle(2, 0x00ffff, 1);
        shieldGraphics.strokeCircle(30, 30, 28);
        shieldGraphics.lineStyle(1, 0x00ffff, 0.5);
        shieldGraphics.strokeCircle(30, 30, 24);
        shieldGraphics.generateTexture('shield', 60, 60);

        const flagGraphics = this.make.graphics({ x: 0, y: 0, add: false } as any);
        flagGraphics.fillStyle(0x00ff00, 1);
        flagGraphics.fillRect(0, 0, 8, 4);
        flagGraphics.fillStyle(0xffff00, 1);
        flagGraphics.fillRect(2, 1, 4, 2);
        flagGraphics.generateTexture('flag', 8, 4);

        const starGraphics = this.make.graphics({ x: 0, y: 0, add: false } as any);
        starGraphics.fillStyle(0xffffff, 1);
        starGraphics.fillCircle(2, 2, 2);
        starGraphics.generateTexture('star', 4, 4);

        const liveGraphics = this.make.graphics({ x: 0, y: 0, add: false } as any);
        liveGraphics.fillStyle(0xff0000, 1); liveGraphics.fillRoundedRect(0, 0, 60, 30, 4);
        liveGraphics.fillStyle(0xffffff, 1); liveGraphics.fillCircle(10, 15, 4);
        liveGraphics.generateTexture('live_badge', 60, 30);

        const heartGraphics = this.make.graphics({ x: 0, y: 0, add: false } as any);
        heartGraphics.fillStyle(0xff0000, 1);
        heartGraphics.fillCircle(10, 10, 10); heartGraphics.fillCircle(25, 10, 10);
        heartGraphics.fillTriangle(0, 12, 35, 12, 17.5, 35);
        heartGraphics.generateTexture('heart_like', 35, 35);

        const thumbGraphics = this.make.graphics({ x: 0, y: 0, add: false } as any);
        thumbGraphics.fillStyle(0xff0000, 1);
        thumbGraphics.fillRect(10, 10, 20, 20);
        thumbGraphics.fillRect(30, 20, 10, 5);
        thumbGraphics.generateTexture('thumb_down', 40, 40);

        const recGraphics = this.make.graphics({ x: 0, y: 0, add: false } as any);
        recGraphics.lineStyle(4, 0xff0000, 1);
        recGraphics.strokeRect(0, 0, 800, 600);
        recGraphics.generateTexture('rec_overlay', 800, 600);

        const pixGraphics = this.make.graphics({ x: 0, y: 0, add: false } as any);
        pixGraphics.fillStyle(0x00ffff, 1); pixGraphics.fillTriangle(0, 30, 30, 30, 15, 0);
        pixGraphics.generateTexture('credits_crystal', 30, 30);

        const powerupGraphics = this.make.graphics({ x: 0, y: 0, add: false } as any);
        powerupGraphics.fillStyle(0xffd700, 1); powerupGraphics.fillCircle(15, 15, 15);
        powerupGraphics.generateTexture('powerup', 30, 30);

        const beamGraphics = this.make.graphics({ x: 0, y: 0, add: false } as any);
        beamGraphics.fillStyle(0x00ffff, 1); beamGraphics.fillRect(10, 0, 30, 100);
        beamGraphics.generateTexture('titan_beam', 50, 100);

        const titanGraphics = this.make.graphics({ x: 0, y: 0, add: false } as any);
        titanGraphics.fillStyle(0xffd700, 1); titanGraphics.fillRoundedRect(0, 0, 100, 120, 10);
        titanGraphics.generateTexture('titan', 100, 120);

        const fourLinesGraphics = this.make.graphics({ x: 0, y: 0, add: false } as any);
        fourLinesGraphics.fillStyle(0x000033, 1);
        fourLinesGraphics.fillRoundedRect(0, 0, 40, 50, 5);
        fourLinesGraphics.lineStyle(2, 0x00ff00, 1);
        fourLinesGraphics.strokeRoundedRect(0, 0, 40, 50, 5);
        fourLinesGraphics.fillStyle(0x00ff00, 1);
        fourLinesGraphics.fillRect(5, 10, 30, 4);
        fourLinesGraphics.fillRect(5, 20, 30, 4);
        fourLinesGraphics.fillRect(5, 30, 30, 4);
        fourLinesGraphics.fillRect(5, 40, 30, 4);
        fourLinesGraphics.generateTexture('four_lines_core', 40, 50);

        // Rally Beacon (Patriot Strike)
        const rallyGraphics = this.make.graphics({x:0, y:0, add: false} as any);
        rallyGraphics.fillStyle(0x008000, 1);
        rallyGraphics.fillRect(10, 20, 10, 20); // pole
        rallyGraphics.fillStyle(0xffff00, 1);
        rallyGraphics.fillTriangle(10, 20, 30, 10, 10, 0); // flag
        rallyGraphics.generateTexture('rally_beacon', 30, 40);

        // --- NEW SURPRISE ASSETS ---
        // Fake News
        const fnGraphics = this.make.graphics({x:0, y:0, add: false} as any);
        fnGraphics.fillStyle(0x800080, 0.8); fnGraphics.fillRect(0, 0, 60, 20);
        fnGraphics.fillStyle(0x00ffff, 0.9); fnGraphics.fillRect(5, 5, 20, 10);
        fnGraphics.fillStyle(0xff00ff, 0.9); fnGraphics.fillRect(35, 2, 15, 15);
        fnGraphics.generateTexture('fake_news', 60, 20);

        // Vote
        const voteGraphics = this.make.graphics({x:0, y:0, add: false} as any);
        voteGraphics.fillStyle(0xffffff, 1); voteGraphics.fillRect(0, 0, 20, 25);
        voteGraphics.lineStyle(3, 0x008000, 1);
        voteGraphics.beginPath(); voteGraphics.moveTo(5, 12); voteGraphics.lineTo(10, 18); voteGraphics.lineTo(18, 5); voteGraphics.strokePath();
        voteGraphics.generateTexture('vote', 20, 25);

        // Fate Core (Doomsday Clock / Sith Wayfinder)
        const fateCoreGraphics = this.make.graphics({x: 0, y: 0, add: false} as any);
        fateCoreGraphics.fillStyle(0x444444, 1); // Dark base
        fateCoreGraphics.fillTriangle(20, 0, 0, 35, 40, 35);
        fateCoreGraphics.lineStyle(2, 0x00ffff, 1); // Cyan glow lines
        fateCoreGraphics.strokeTriangle(20, 0, 0, 35, 40, 35);
        fateCoreGraphics.fillStyle(0xffd700, 1); // Golden center core
        fateCoreGraphics.fillCircle(20, 22, 6);
        fateCoreGraphics.generateTexture('fate_core', 40, 40);

        // Motociata Unit (distinct from convoy)
        const motoGraphics = this.make.graphics({x:0, y:0, add: false} as any);
        motoGraphics.fillStyle(0x333333, 1); motoGraphics.fillRoundedRect(5, 10, 30, 8, 4); // Body
        motoGraphics.fillStyle(0x00ffff, 1); motoGraphics.fillCircle(10, 10, 4); // Pilot head
        motoGraphics.fillStyle(0x00ffff, 0.5); motoGraphics.fillTriangle(0, 14, -10, 20, 5, 20); // Thruster
        motoGraphics.generateTexture('motociata_unit', 40, 20);

        // --- NEW FEATURES ---

        // Binary Prism (Boys wear blue, girls wear pink)
        const prismGraphics = this.make.graphics({x:0, y:0, add: false} as any);
        prismGraphics.fillStyle(0x00ffff, 0.8);
        prismGraphics.fillTriangle(0, 30, 15, 0, 15, 30);
        prismGraphics.fillStyle(0xff00ff, 0.8);
        prismGraphics.fillTriangle(30, 30, 15, 0, 15, 30);
        prismGraphics.lineStyle(2, 0xffffff, 1);
        prismGraphics.strokeTriangle(0, 30, 15, 0, 30, 30);
        prismGraphics.generateTexture('binary_prism', 30, 30);

        // Space Shrimp
        const shrimpGraphics = this.make.graphics({x:0, y:0, add: false} as any);
        shrimpGraphics.fillStyle(0xffa07a, 1); // Light salmon
        shrimpGraphics.beginPath();
        shrimpGraphics.moveTo(5, 5);
        shrimpGraphics.lineTo(25, 10);
        shrimpGraphics.lineTo(15, 25);
        shrimpGraphics.lineTo(5, 5);
        shrimpGraphics.closePath();
        shrimpGraphics.fillPath();
        shrimpGraphics.fillStyle(0x000000, 1); // Eye
        shrimpGraphics.fillCircle(8, 10, 2);
        shrimpGraphics.generateTexture('space_shrimp', 30, 30);

        // Acai Bowl
        const acaiGraphics = this.make.graphics({x:0, y:0, add: false} as any);
        acaiGraphics.fillStyle(0x8b4513, 1); // Wooden bowl
        acaiGraphics.fillEllipse(15, 20, 15, 10);
        acaiGraphics.fillStyle(0x4b0082, 1); // Purple Acai
        acaiGraphics.fillEllipse(15, 15, 12, 6);
        acaiGraphics.fillStyle(0xffff00, 1); // Granola bits
        acaiGraphics.fillRect(10, 13, 2, 2);
        acaiGraphics.fillRect(18, 14, 2, 2);
        acaiGraphics.fillRect(14, 16, 2, 2);
        acaiGraphics.generateTexture('acai_bowl', 30, 30);

        // River Map (Transposição)
        const mapGraphics = this.make.graphics({ x: 0, y: 0, add: false } as any);
        mapGraphics.fillStyle(0xd2b48c, 1); // Tan scroll
        mapGraphics.fillRect(5, 5, 20, 20);
        mapGraphics.lineStyle(2, 0x00aaff, 1); // Blue river line
        mapGraphics.beginPath();
        mapGraphics.moveTo(15, 5);
        mapGraphics.lineTo(10, 15);
        mapGraphics.lineTo(18, 25);
        mapGraphics.strokePath();
        mapGraphics.generateTexture('river_map', 30, 30);

        // Hydro River Stream
        const riverGraphics = this.make.graphics({ x: 0, y: 0, add: false } as any);
        riverGraphics.fillStyle(0x00aaff, 0.5); // Semi-transparent blue
        riverGraphics.fillRect(0, 0, 30, 30);
        riverGraphics.lineStyle(1, 0xffffff, 0.3); // White water lines
        riverGraphics.beginPath();
        riverGraphics.moveTo(10, 0);
        riverGraphics.lineTo(10, 30);
        riverGraphics.moveTo(20, 0);
        riverGraphics.lineTo(20, 30);
        riverGraphics.strokePath();
        riverGraphics.generateTexture('hydro_river', 30, 30);

        // Spectral Aide (Ghost drone)
        const aideGraphics = this.make.graphics({x:0, y:0, add: false} as any);
        aideGraphics.fillStyle(0xffffff, 0.8);
        aideGraphics.beginPath();
        aideGraphics.moveTo(10, 5);
        aideGraphics.lineTo(20, 5);
        aideGraphics.lineTo(25, 20);
        aideGraphics.lineTo(5, 20);
        aideGraphics.closePath();
        aideGraphics.fillPath();
        aideGraphics.fillStyle(0xaa00ff, 1); // Eyes
        aideGraphics.fillCircle(12, 10, 2);
        aideGraphics.fillCircle(18, 10, 2);
        aideGraphics.generateTexture('spectral_aide', 30, 30);

        const pharmaTransmissionGraphics = this.make.graphics({x: 0, y: 0, add: false} as any);
        pharmaTransmissionGraphics.fillStyle(0x00ffff, 0.8);
        pharmaTransmissionGraphics.fillRect(0, 0, 30, 20);
        pharmaTransmissionGraphics.lineStyle(2, 0xffffff, 1);
        pharmaTransmissionGraphics.strokeRect(0, 0, 30, 20);
        pharmaTransmissionGraphics.beginPath();
        pharmaTransmissionGraphics.moveTo(0, 0);
        pharmaTransmissionGraphics.lineTo(15, 10);
        pharmaTransmissionGraphics.lineTo(30, 0);
        pharmaTransmissionGraphics.strokePath();
        pharmaTransmissionGraphics.generateTexture('pharma_transmission', 30, 20);

        // Mythic Speeder (Jet-Ski Mítico) Powerup
        const mythicSpeederGraphics = this.make.graphics({x:0, y:0, add: false} as any);
        mythicSpeederGraphics.fillStyle(0xffff00, 1); // Yellow body
        mythicSpeederGraphics.fillEllipse(20, 15, 15, 10);
        mythicSpeederGraphics.fillStyle(0x0000ff, 1); // Blue seat
        mythicSpeederGraphics.fillRect(15, 10, 10, 5);
        mythicSpeederGraphics.generateTexture('mythic_speeder', 40, 30);

        // Immortality Motorcycle Powerup
        const immortalityKeysGraphics = this.make.graphics({x:0, y:0, add: false} as any);
        immortalityKeysGraphics.fillStyle(0x00ff00, 1);
        immortalityKeysGraphics.fillRect(5, 5, 10, 10);
        immortalityKeysGraphics.fillStyle(0xffff00, 1);
        immortalityKeysGraphics.fillCircle(10, 10, 3);
        immortalityKeysGraphics.generateTexture('immortality_keys', 20, 20);

        // Player Immortality Motorcycle Sprite
        const immortalityMotorcycleGraphics = this.make.graphics({x:0, y:0, add: false} as any);
        immortalityMotorcycleGraphics.fillStyle(0x00ff00, 1);
        immortalityMotorcycleGraphics.fillEllipse(40, 30, 35, 15);
        immortalityMotorcycleGraphics.fillStyle(0x000000, 1);
        immortalityMotorcycleGraphics.fillCircle(20, 40, 10);
        immortalityMotorcycleGraphics.fillCircle(60, 40, 10);
        immortalityMotorcycleGraphics.fillStyle(0xffff00, 1);
        immortalityMotorcycleGraphics.fillRect(35, 5, 15, 15);
        immortalityMotorcycleGraphics.generateTexture('immortality_motorcycle', 80, 50);

        // Player Speeder Sprite
        const playerSpeederGraphics = this.make.graphics({x:0, y:0, add: false} as any);
        // Jet-Ski Base
        playerSpeederGraphics.fillStyle(0xffff00, 1);
        playerSpeederGraphics.fillEllipse(40, 30, 35, 15);
        playerSpeederGraphics.fillStyle(0x0000ff, 1); // Seat
        playerSpeederGraphics.fillRect(30, 20, 20, 10);
        playerSpeederGraphics.fillStyle(0x222222, 1); // Handlebars
        playerSpeederGraphics.fillRect(55, 15, 5, 15);
        playerSpeederGraphics.fillRect(50, 15, 15, 3);
        // Player on top
        playerSpeederGraphics.fillStyle(0x006400, 1); // Green shirt
        playerSpeederGraphics.fillRect(35, 5, 15, 15);
        playerSpeederGraphics.fillStyle(0xffd700, 1); // Face
        playerSpeederGraphics.fillCircle(42, 0, 8);
        playerSpeederGraphics.generateTexture('player_speeder', 80, 50);

        // Supreme Cape (Judicial Cloak)
        const supremeCapeGraphics = this.make.graphics({x:0, y:0, add: false} as any);
        supremeCapeGraphics.fillStyle(0x000000, 1);
        supremeCapeGraphics.beginPath();
        supremeCapeGraphics.moveTo(25, 0);
        supremeCapeGraphics.lineTo(50, 60);
        supremeCapeGraphics.lineTo(0, 60);
        supremeCapeGraphics.closePath();
        supremeCapeGraphics.fillPath();
        supremeCapeGraphics.fillStyle(0xffffff, 1);
        supremeCapeGraphics.beginPath();
        supremeCapeGraphics.moveTo(25, 0);
        supremeCapeGraphics.lineTo(35, 20);
        supremeCapeGraphics.lineTo(15, 20);
        supremeCapeGraphics.closePath();
        supremeCapeGraphics.fillPath();
        supremeCapeGraphics.generateTexture('supreme_cape', 50, 60);

        // Gag Order (Silencing Field)
        const gagOrderGraphics = this.make.graphics({x:0, y:0, add: false} as any);
        gagOrderGraphics.lineStyle(4, 0xff0000, 0.8);
        gagOrderGraphics.strokeCircle(40, 40, 36);
        gagOrderGraphics.lineStyle(2, 0xff0000, 0.5);
        gagOrderGraphics.strokeCircle(40, 40, 24);
        gagOrderGraphics.generateTexture('gag_order', 80, 80);

        // Patriot's Horn (Berrante)
        const hornGraphics = this.make.graphics({x:0, y:0, add: false} as any);
        hornGraphics.fillStyle(0x8b4513, 1);
        hornGraphics.beginPath();
        hornGraphics.arc(20, 20, 15, Phaser.Math.DegToRad(180), Phaser.Math.DegToRad(270));
        hornGraphics.arc(20, 20, 10, Phaser.Math.DegToRad(270), Phaser.Math.DegToRad(180), true);
        hornGraphics.closePath();
        hornGraphics.fillPath();
        hornGraphics.fillStyle(0xd2b48c, 1); // Mouthpiece/End
        hornGraphics.fillCircle(5, 20, 3);
        hornGraphics.fillCircle(20, 5, 5);
        hornGraphics.generateTexture('patriot_horn', 30, 30);

        // Space Cattle (Gado Espacial)
        const cattleGraphics = this.make.graphics({x:0, y:0, add: false} as any);
        cattleGraphics.fillStyle(0x555555, 1); // Armored body
        cattleGraphics.fillRoundedRect(5, 10, 40, 20, 5);
        cattleGraphics.fillStyle(0x333333, 1); // Head
        cattleGraphics.fillRect(35, 15, 15, 15);
        cattleGraphics.fillStyle(0xcccccc, 1); // Horns
        cattleGraphics.beginPath(); cattleGraphics.moveTo(40, 15); cattleGraphics.lineTo(45, 0); cattleGraphics.lineTo(50, 15); cattleGraphics.fillPath();
        cattleGraphics.beginPath(); cattleGraphics.moveTo(35, 15); cattleGraphics.lineTo(30, 0); cattleGraphics.lineTo(40, 15); cattleGraphics.fillPath();
        cattleGraphics.fillStyle(0xff0000, 1); // Cyber eye
        cattleGraphics.fillCircle(45, 22, 2);
        cattleGraphics.generateTexture('space_cattle', 55, 35);

        // Golden Compass (Holographic Navigator)
        const compassGraphics = this.make.graphics({x:0, y:0, add: false} as any);
        compassGraphics.fillStyle(0xffd700, 1);
        compassGraphics.fillCircle(15, 15, 12);
        compassGraphics.lineStyle(2, 0xffffff, 1);
        compassGraphics.strokeCircle(15, 15, 14);
        compassGraphics.fillStyle(0x00ffff, 1);
        compassGraphics.beginPath(); compassGraphics.moveTo(15, 5); compassGraphics.lineTo(20, 15); compassGraphics.lineTo(15, 25); compassGraphics.lineTo(10, 15); compassGraphics.closePath(); compassGraphics.fillPath();
        compassGraphics.generateTexture('golden_compass', 30, 30);

        // Experimental Serum (Gator transformation)
        const serumGraphics = this.make.graphics({x:0, y:0, add: false} as any);
        serumGraphics.fillStyle(0x444444, 1); serumGraphics.fillRect(10, 0, 10, 5); // cap
        serumGraphics.fillStyle(0x00ff00, 0.8); serumGraphics.fillRect(5, 5, 20, 25); // liquid
        serumGraphics.lineStyle(2, 0xffffff, 0.5); serumGraphics.strokeRect(5, 5, 20, 25); // glass
        serumGraphics.generateTexture('serum_vial', 30, 30);

        // Stealth Cloak
        const cloakGraphics = this.make.graphics({x:0, y:0, add: false} as any);
        cloakGraphics.fillStyle(0x1a1a1a, 0.9);
        cloakGraphics.beginPath(); cloakGraphics.moveTo(15, 0); cloakGraphics.lineTo(30, 30); cloakGraphics.lineTo(0, 30); cloakGraphics.closePath(); cloakGraphics.fillPath();
        cloakGraphics.fillStyle(0x333333, 1); cloakGraphics.fillCircle(15, 10, 5);
        cloakGraphics.generateTexture('stealth_cloak', 30, 30);

        // Rogue Blade
        const bladeGraphics = this.make.graphics({x:0, y:0, add: false} as any);
        bladeGraphics.fillStyle(0x8b4513, 1); bladeGraphics.fillRect(0, 10, 10, 4); // handle
        bladeGraphics.fillStyle(0xaaaaaa, 1);
        bladeGraphics.beginPath(); bladeGraphics.moveTo(10, 10); bladeGraphics.lineTo(40, 12); bladeGraphics.lineTo(10, 14); bladeGraphics.closePath(); bladeGraphics.fillPath();
        bladeGraphics.generateTexture('rogue_blade', 40, 24);

        // Star-Gator
        const gatorGraphics = this.make.graphics({x:0, y:0, add: false} as any);
        gatorGraphics.fillStyle(0x004d00, 1); gatorGraphics.fillRoundedRect(10, 0, 30, 80, 5); // body
        gatorGraphics.fillStyle(0x008000, 1); gatorGraphics.fillTriangle(10, 0, 40, 0, 25, -20); // snout
        gatorGraphics.fillStyle(0xffff00, 1); gatorGraphics.fillCircle(15, -5, 3); gatorGraphics.fillCircle(35, -5, 3); // eyes
        gatorGraphics.fillStyle(0x003300, 1); // scales/scutes
        for(let i=0; i<4; i++) { gatorGraphics.fillTriangle(25, 10+i*15, 20, 15+i*15, 30, 15+i*15); }
        gatorGraphics.fillStyle(0x004d00, 1); gatorGraphics.fillRect(0, 20, 10, 5); gatorGraphics.fillRect(40, 20, 10, 5); // arms
        gatorGraphics.fillRect(0, 60, 10, 5); gatorGraphics.fillRect(40, 60, 10, 5); // legs
        gatorGraphics.fillTriangle(15, 80, 35, 80, 25, 110); // tail
        gatorGraphics.generateTexture('star_gator', 50, 110);


        // Truth Ministry Ship (Inimigo)
        const ministryGraphics = this.make.graphics({x:0, y:0, add: false} as any);
        ministryGraphics.fillStyle(0x333333, 1);
        ministryGraphics.beginPath();
        ministryGraphics.moveTo(30, 0); ministryGraphics.lineTo(60, 20); ministryGraphics.lineTo(30, 60); ministryGraphics.lineTo(0, 20);
        ministryGraphics.closePath(); ministryGraphics.fillPath();
        ministryGraphics.fillStyle(0xff0000, 1);
        ministryGraphics.fillCircle(30, 20, 10);
        ministryGraphics.lineStyle(2, 0xff0000, 0.8);
        ministryGraphics.beginPath();
        ministryGraphics.moveTo(30, 20); ministryGraphics.lineTo(15, 60); ministryGraphics.moveTo(30, 20); ministryGraphics.lineTo(45, 60);
        ministryGraphics.strokePath();
        ministryGraphics.generateTexture('truth_ministry_ship', 60, 60);

        // Mourning Star (The General)
        const mourningStarGraphics = this.make.graphics({x:0, y:0, add: false} as any);
        mourningStarGraphics.fillStyle(0xffff00, 1);
        mourningStarGraphics.beginPath();
        for (let i = 0; i < 5; i++) {
            const angle = (Math.PI * 2 / 5) * i - Math.PI / 2;
            const outerX = 20 + Math.cos(angle) * 20;
            const outerY = 20 + Math.sin(angle) * 20;
            const innerAngle = angle + (Math.PI / 5);
            const innerX = 20 + Math.cos(innerAngle) * 8;
            const innerY = 20 + Math.sin(innerAngle) * 8;
            if (i === 0) mourningStarGraphics.moveTo(outerX, outerY);
            else mourningStarGraphics.lineTo(outerX, outerY);
            mourningStarGraphics.lineTo(innerX, innerY);
        }
        mourningStarGraphics.closePath();
        mourningStarGraphics.fillPath();
        mourningStarGraphics.fillStyle(0x000000, 0.5);
        mourningStarGraphics.fillCircle(20, 20, 5); // black center
        mourningStarGraphics.generateTexture('mourning_star', 40, 40);

        // --- SURPRISE ASSETS ---
        const flashdriveGraphics = this.make.graphics({x:0, y:0, add: false} as any);
        flashdriveGraphics.fillStyle(0xcccccc, 1);
        flashdriveGraphics.fillRect(4, 0, 12, 10); // Connector
        flashdriveGraphics.fillStyle(0x000000, 1);
        flashdriveGraphics.fillRect(6, 2, 2, 6);
        flashdriveGraphics.fillRect(12, 2, 2, 6);
        flashdriveGraphics.fillStyle(0x00008b, 1); // Blue body
        flashdriveGraphics.fillRect(2, 10, 16, 20);
        flashdriveGraphics.fillStyle(0x00ff00, 1); // LED indicator
        flashdriveGraphics.fillRect(4, 12, 4, 4);
        flashdriveGraphics.generateTexture('flashdrive', 20, 30);

        const tractorModuleGraphics = this.make.graphics({x:0, y:0, add: false} as any);
        tractorModuleGraphics.lineStyle(4, 0xaaaaaa, 1);
        tractorModuleGraphics.strokeCircle(15, 15, 12);
        tractorModuleGraphics.fillStyle(0x00ffff, 1);
        tractorModuleGraphics.fillCircle(15, 15, 6);
        tractorModuleGraphics.lineStyle(2, 0x00ffff, 0.8);
        tractorModuleGraphics.moveTo(15, 3).lineTo(15, 9);
        tractorModuleGraphics.moveTo(15, 21).lineTo(15, 27);
        tractorModuleGraphics.moveTo(3, 15).lineTo(9, 15);
        tractorModuleGraphics.moveTo(21, 15).lineTo(27, 15);
        tractorModuleGraphics.strokePath();
        tractorModuleGraphics.generateTexture('tractor_module', 30, 30);

        const goldenDropGraphics = this.make.graphics({x:0, y:0, add: false} as any);
        goldenDropGraphics.fillStyle(0xffd700, 1);
        goldenDropGraphics.fillCircle(10, 10, 8);
        goldenDropGraphics.lineStyle(2, 0xffff00, 1);
        goldenDropGraphics.strokeCircle(10, 10, 10);
        goldenDropGraphics.generateTexture('golden_drop', 20, 20);

        // --- NEW SURPRISE ALIEN/SOS ASSETS ---
        const flareGraphics = this.make.graphics({x:0, y:0, add: false} as any);
        flareGraphics.fillStyle(0x00ffff, 1);
        flareGraphics.fillRect(4, 0, 2, 20);
        flareGraphics.fillStyle(0xffffff, 1);
        flareGraphics.fillCircle(5, 5, 4);
        flareGraphics.generateTexture('signal_flare', 10, 20);

        const cruiserGraphics = this.make.graphics({x:0, y:0, add: false} as any);
        cruiserGraphics.fillStyle(0x555555, 1);
        // Star Destroyer shape
        cruiserGraphics.beginPath();
        cruiserGraphics.moveTo(100, 0); // nose
        cruiserGraphics.lineTo(200, 150); // right bottom
        cruiserGraphics.lineTo(0, 150); // left bottom
        cruiserGraphics.closePath();
        cruiserGraphics.fillPath();

        // Add subtle green/yellow stripes
        cruiserGraphics.fillStyle(0x006400, 1);
        cruiserGraphics.fillRect(90, 50, 20, 100);
        cruiserGraphics.fillStyle(0xffd700, 1);
        cruiserGraphics.fillRect(95, 60, 10, 90);

        cruiserGraphics.generateTexture('allied_cruiser', 200, 150);

                // Galactic Aid Box (Auxílio Emergencial)
        const aidBoxGraphics = this.make.graphics({x:0, y:0, add: false} as any);
        aidBoxGraphics.fillStyle(0x005bbb, 1); // Blue
        aidBoxGraphics.fillRect(0, 0, 30, 30);
        aidBoxGraphics.fillStyle(0xffd500, 1); // Yellow cross/logo
        aidBoxGraphics.fillRect(10, 0, 10, 30);
        aidBoxGraphics.fillRect(0, 10, 30, 10);
        aidBoxGraphics.generateTexture('emergency_aid_box', 30, 30);

        // --- NEW ALLEGORY ASSETS ---
        const proteinGraphics = this.make.graphics({x:0, y:0, add: false} as any);
        proteinGraphics.fillStyle(0x8b0000, 1); // Dark red meat
        proteinGraphics.fillRoundedRect(0, 0, 30, 20, 5);
        proteinGraphics.fillStyle(0xffffff, 0.8); // Fat marbling
        proteinGraphics.fillRect(5, 5, 20, 2);
        proteinGraphics.fillRect(8, 12, 15, 2);
        proteinGraphics.generateTexture('synthetic_protein', 30, 20);

        const chairGraphics = this.make.graphics({x:0, y:0, add: false} as any);
        chairGraphics.fillStyle(0xaaaaaa, 1); // Steel frame
        chairGraphics.fillRect(5, 5, 20, 2); // seat
        chairGraphics.fillRect(10, 0, 2, 10); // backrest
        chairGraphics.fillRect(5, 7, 2, 10); // leg
        chairGraphics.fillRect(23, 7, 2, 10); // leg
        chairGraphics.generateTexture('orbital_chair', 30, 30);

        const archiveGraphics = this.make.graphics({x:0, y:0, add: false} as any);
        archiveGraphics.fillStyle(0x111111, 1); // Black folder
        archiveGraphics.fillRect(0, 5, 30, 20);
        archiveGraphics.fillStyle(0x333333, 1); // tab
        archiveGraphics.fillRect(0, 0, 10, 5);
        archiveGraphics.fillStyle(0xff0000, 1); // "100" stamp
        archiveGraphics.fillRect(10, 10, 10, 5);
        archiveGraphics.generateTexture('classified_archive', 30, 25);

        const melonVanguardGraphics = this.make.graphics({x:0, y:0, add: false} as any);
        melonVanguardGraphics.fillStyle(0x006400, 1); // Dark green outer hull
        melonVanguardGraphics.fillCircle(25, 25, 20);
        melonVanguardGraphics.fillStyle(0xffff00, 1); // Yellow inner line
        melonVanguardGraphics.fillCircle(25, 25, 12);
        melonVanguardGraphics.fillStyle(0x228b22, 1); // Green core
        melonVanguardGraphics.fillCircle(25, 25, 8);
        melonVanguardGraphics.generateTexture('melon_vanguard', 50, 50);

        const redVanguardGraphics = this.make.graphics({x:0, y:0, add: false} as any);
        redVanguardGraphics.fillStyle(0x006400, 1); // Dark green outer hull (cracked)
        redVanguardGraphics.fillCircle(25, 25, 20);
        redVanguardGraphics.fillStyle(0xff0000, 1); // Red core revealed
        redVanguardGraphics.fillCircle(25, 25, 15);
        redVanguardGraphics.fillStyle(0x8b0000, 1); // Dark red inner core
        redVanguardGraphics.fillCircle(25, 25, 8);
        redVanguardGraphics.generateTexture('red_vanguard', 50, 50);

        // Astral Pipe (Cachimbo Astral)
        const astralPipeGraphics = this.make.graphics({x:0, y:0, add: false} as any);
        astralPipeGraphics.fillStyle(0x8b4513, 1); // Brown wood stem
        astralPipeGraphics.fillRect(5, 15, 20, 5);
        astralPipeGraphics.fillStyle(0x5c4033, 1); // Darker bowl
        astralPipeGraphics.fillRect(25, 10, 10, 15);
        astralPipeGraphics.fillStyle(0x00ffff, 0.8); // Cyan glowing smoke
        astralPipeGraphics.fillCircle(30, 5, 5);
        astralPipeGraphics.fillCircle(25, 0, 3);
        astralPipeGraphics.generateTexture('astral_pipe', 40, 30);

        // Spectral Philosopher (The Guru Force Ghost)
        const philosopherGraphics = this.make.graphics({x:0, y:0, add: false} as any);
        philosopherGraphics.fillStyle(0x00ffff, 0.5); // Cyan ghost aura
        philosopherGraphics.beginPath();
        philosopherGraphics.moveTo(20, 0);
        philosopherGraphics.lineTo(40, 40);
        philosopherGraphics.lineTo(0, 40);
        philosopherGraphics.closePath();
        philosopherGraphics.fillPath();
        philosopherGraphics.fillStyle(0xffffff, 0.8); // Glowing eyes
        philosopherGraphics.fillCircle(15, 15, 3);
        philosopherGraphics.fillCircle(25, 15, 3);
        philosopherGraphics.lineStyle(2, 0x00ffff, 0.8);
        philosopherGraphics.strokeTriangle(20, 0, 40, 40, 0, 40);
        philosopherGraphics.generateTexture('spectral_philosopher', 40, 40);

        // Holocron (Exile Mode Item)
        const holocronGraphics = this.make.graphics({x:0, y:0, add: false} as any);
        holocronGraphics.fillStyle(0x88ccff, 1);
        holocronGraphics.fillTriangle(15, 0, 30, 30, 0, 30);
        holocronGraphics.lineStyle(2, 0x00ffff, 1);
        holocronGraphics.strokeTriangle(15, 0, 30, 30, 0, 30);
        holocronGraphics.fillStyle(0xffffff, 1);
        holocronGraphics.fillCircle(15, 20, 5);
        holocronGraphics.generateTexture('holocron', 30, 30);

        // Invisible Hand (Mão Invisível da Força)
        const invisibleHandGraphics = this.make.graphics({x:0, y:0, add: false} as any);
        invisibleHandGraphics.fillStyle(0xffd700, 0.8); // Golden glow
        invisibleHandGraphics.fillCircle(20, 20, 15);
        invisibleHandGraphics.lineStyle(2, 0x00ffff, 1); // Cyan aura
        invisibleHandGraphics.strokeCircle(20, 20, 18);
        invisibleHandGraphics.fillStyle(0x00ffff, 1);
        // Hand shape abstract
        invisibleHandGraphics.beginPath();
        invisibleHandGraphics.moveTo(15, 30);
        invisibleHandGraphics.lineTo(15, 10);
        invisibleHandGraphics.lineTo(25, 10);
        invisibleHandGraphics.lineTo(25, 30);
        invisibleHandGraphics.closePath();
        invisibleHandGraphics.fillPath();
        invisibleHandGraphics.generateTexture('invisible_grip', 40, 40);

        // --- CRIMSON ASSETS (Surprise Allegory) ---
        const crimsonLeviathanGraphics = this.make.graphics({x:0, y:0, add: false} as any);
        crimsonLeviathanGraphics.fillStyle(0x8b0000, 1);
        crimsonLeviathanGraphics.fillCircle(40, 30, 25); // Head
        crimsonLeviathanGraphics.fillTriangle(40, 0, 25, 30, 55, 30); // Mantle
        // 9 Appendages
        for (let i = 0; i < 9; i++) {
            const xOffset = (i - 4) * 5;
            crimsonLeviathanGraphics.fillRect(38 + xOffset, 50, 4, 30 + Math.random() * 10);
        }
        crimsonLeviathanGraphics.fillStyle(0xffff00, 1); // Yellow eyes
        crimsonLeviathanGraphics.fillCircle(30, 30, 4);
        crimsonLeviathanGraphics.fillCircle(50, 30, 4);
        crimsonLeviathanGraphics.generateTexture('crimson_leviathan', 80, 100);

        const taxOrbGraphics = this.make.graphics({x:0, y:0, add: false} as any);
        taxOrbGraphics.fillStyle(0xff0000, 0.8);
        taxOrbGraphics.fillCircle(15, 15, 12);
        taxOrbGraphics.lineStyle(2, 0x000000, 1);
        taxOrbGraphics.strokeCircle(15, 15, 14);
        taxOrbGraphics.fillStyle(0xffffff, 1);
        taxOrbGraphics.fillRect(10, 13, 10, 4); // Minus sign
        taxOrbGraphics.generateTexture('tax_orb', 30, 30);

        const triCoreGraphics = this.make.graphics({x:0, y:0, add: false} as any);
        triCoreGraphics.fillStyle(0x555555, 1);
        // Base module
        triCoreGraphics.fillRect(10, 40, 40, 20);
        // Second level
        triCoreGraphics.fillRect(15, 20, 30, 20);
        // Top level (Triplex)
        triCoreGraphics.fillRect(20, 0, 20, 20);
        triCoreGraphics.lineStyle(2, 0x00ffff, 1);
        triCoreGraphics.strokeRect(10, 40, 40, 20);
        triCoreGraphics.strokeRect(15, 20, 30, 20);
        triCoreGraphics.strokeRect(20, 0, 20, 20);
        triCoreGraphics.generateTexture('tri_core', 60, 60);

        // --- INDOMITABLE ASSETS ---
        // Indomitable Core (O Imbrochável)
        const indomitableGraphics = this.make.graphics({x:0, y:0, add: false} as any);
        indomitableGraphics.fillStyle(0xffff00, 1);
        indomitableGraphics.fillCircle(20, 20, 10);
        indomitableGraphics.lineStyle(2, 0xffa500, 1);
        indomitableGraphics.strokeCircle(20, 20, 15);
        indomitableGraphics.lineStyle(1, 0xffd700, 0.8);
        indomitableGraphics.strokeCircle(20, 20, 18);
        indomitableGraphics.generateTexture('indomitable_core', 40, 40);

        // Smuggled Jewel (Joias Contrababandeadas)
        const jewelGraphics = this.make.graphics({x:0, y:0, add: false} as any);
        jewelGraphics.fillStyle(0x00ffff, 1); // Diamond color
        jewelGraphics.beginPath();
        jewelGraphics.moveTo(15, 0); jewelGraphics.lineTo(30, 10); jewelGraphics.lineTo(15, 30); jewelGraphics.lineTo(0, 10);
        jewelGraphics.closePath(); jewelGraphics.fillPath();
        jewelGraphics.lineStyle(2, 0xffffff, 0.8);
        jewelGraphics.strokePath();
        jewelGraphics.generateTexture('smuggled_jewel', 30, 30);

        // Audit Drone (Receita Federal)
        const auditDroneGraphics = this.make.graphics({x:0, y:0, add: false} as any);
        auditDroneGraphics.fillStyle(0x444444, 1);
        auditDroneGraphics.fillRect(5, 5, 30, 30);
        auditDroneGraphics.fillStyle(0xff0000, 1);
        auditDroneGraphics.fillCircle(20, 20, 8); // Red eye
        auditDroneGraphics.lineStyle(2, 0x000000, 1);
        auditDroneGraphics.strokeRect(5, 5, 30, 30);
        auditDroneGraphics.generateTexture('audit_drone', 40, 40);

        // --- FRACTIONAL DRIVE ASSETS (Sith Force Drain + Rachadinha) ---
        const fractionCoreGraphics = this.make.graphics({x:0, y:0, add: false} as any);
        fractionCoreGraphics.fillStyle(0x00ff00, 1); // Green side
        fractionCoreGraphics.beginPath(); fractionCoreGraphics.moveTo(15, 0); fractionCoreGraphics.lineTo(15, 30); fractionCoreGraphics.lineTo(0, 15); fractionCoreGraphics.closePath(); fractionCoreGraphics.fillPath();
        fractionCoreGraphics.fillStyle(0x800080, 1); // Purple side
        fractionCoreGraphics.beginPath(); fractionCoreGraphics.moveTo(15, 0); fractionCoreGraphics.lineTo(30, 15); fractionCoreGraphics.lineTo(15, 30); fractionCoreGraphics.closePath(); fractionCoreGraphics.fillPath();
        fractionCoreGraphics.lineStyle(2, 0xffffff, 1);
        fractionCoreGraphics.strokeTriangle(15, 0, 30, 15, 15, 30);
        fractionCoreGraphics.strokeTriangle(15, 0, 0, 15, 15, 30);
        fractionCoreGraphics.generateTexture('fraction_core', 30, 30);

        const fractionDroneGraphics = this.make.graphics({x:0, y:0, add: false} as any);
        fractionDroneGraphics.fillStyle(0x222222, 1); // Dark metal
        fractionDroneGraphics.fillRoundedRect(0, 0, 20, 20, 4);
        fractionDroneGraphics.fillStyle(0x00ff00, 1); // Green eye
        fractionDroneGraphics.fillRect(4, 4, 12, 12);
        fractionDroneGraphics.fillStyle(0x000000, 1);
        fractionDroneGraphics.fillRect(8, 8, 4, 4); // Pupil
        fractionDroneGraphics.generateTexture('fraction_drone', 20, 20);

        // Galactic Senate Debate Protocol
        const councilPodiumGraphics = this.make.graphics({x: 0, y: 0, add: false} as any);
        councilPodiumGraphics.fillStyle(0x444444, 1);
        councilPodiumGraphics.fillRect(5, 10, 20, 20); // Base
        councilPodiumGraphics.fillStyle(0x0000ff, 1); // Blue screen/hologram
        councilPodiumGraphics.fillRect(8, 0, 14, 10);
        councilPodiumGraphics.generateTexture('council_podium', 30, 30);

        const debatePodGraphics = this.make.graphics({x: 0, y: 0, add: false} as any);
        debatePodGraphics.fillStyle(0x333333, 1);
        debatePodGraphics.fillEllipse(30, 15, 30, 10); // Floating platform
        debatePodGraphics.fillStyle(0x00ffff, 0.5); // Holo rail
        debatePodGraphics.strokeEllipse(30, 15, 28, 8);
        debatePodGraphics.generateTexture('debate_pod', 60, 30);

        // --- SECTOR DEFENSE ASSETS ---
        const keycardGraphics = this.make.graphics({x: 0, y: 0, add: false} as any);
        keycardGraphics.fillStyle(0xffffff, 1);
        keycardGraphics.fillRoundedRect(0, 0, 20, 30, 3);
        keycardGraphics.fillStyle(0xffd700, 1);
        keycardGraphics.fillRect(5, 5, 10, 8); // Gold chip
        keycardGraphics.fillStyle(0x008000, 1);
        // Abstract palm tree
        keycardGraphics.fillRect(9, 18, 2, 8);
        keycardGraphics.fillTriangle(6, 18, 14, 18, 10, 14);
        keycardGraphics.generateTexture('residential_keycard', 20, 30);

        const watchTurretGraphics = this.make.graphics({x: 0, y: 0, add: false} as any);
        watchTurretGraphics.fillStyle(0x333333, 1);
        watchTurretGraphics.fillCircle(10, 10, 10);
        watchTurretGraphics.lineStyle(2, 0x000000, 1);
        watchTurretGraphics.strokeCircle(10, 10, 10);
        watchTurretGraphics.fillStyle(0xff0000, 1);
        watchTurretGraphics.fillRect(10, 8, 10, 4); // Barrel
        watchTurretGraphics.generateTexture('watch_turret', 20, 20);

        const turretLaserGraphics = this.make.graphics({x: 0, y: 0, add: false} as any);
        turretLaserGraphics.fillStyle(0xff0000, 1);
        turretLaserGraphics.fillRect(0, 2, 12, 4);
        turretLaserGraphics.fillStyle(0xffffff, 0.8);
        turretLaserGraphics.fillRect(2, 3, 8, 2);
        turretLaserGraphics.generateTexture('turret_laser', 12, 8);

        // --- NEW NOVELTY ASSETS ---
        // Aqua Drive (Jet-ski module)
        const aquaGraphics = this.make.graphics({x:0, y:0, add: false} as any);
        aquaGraphics.fillStyle(0x0000ff, 1); // Blue body
        aquaGraphics.beginPath(); aquaGraphics.moveTo(5, 20); aquaGraphics.lineTo(25, 5); aquaGraphics.lineTo(35, 20); aquaGraphics.lineTo(20, 35); aquaGraphics.closePath(); aquaGraphics.fillPath();
        aquaGraphics.fillStyle(0x00ffff, 1); // Cyan trim
        aquaGraphics.fillRect(15, 10, 10, 5);
        aquaGraphics.generateTexture('aqua_drive', 40, 40);

        // Siphon Drone (Urna style)
        const siphonGraphics = this.make.graphics({x:0, y:0, add: false} as any);
        siphonGraphics.fillStyle(0xaaaaaa, 1);
        siphonGraphics.fillRect(5, 5, 30, 40); // Base
        siphonGraphics.fillStyle(0x222222, 1); // Screen
        siphonGraphics.fillRect(10, 10, 20, 15);
        siphonGraphics.fillStyle(0xffffff, 1); // Keys
        for(let i=0; i<3; i++) {
            for(let j=0; j<3; j++) {
                siphonGraphics.fillRect(10 + i*7, 28 + j*5, 5, 3);
            }
        }
        siphonGraphics.fillStyle(0x00ff00, 1); // Green 'confirm' button
        siphonGraphics.fillRect(24, 38, 5, 3);
        siphonGraphics.generateTexture('siphon_drone', 40, 50);

        // Thermal Pill (Chloro-grenade)
        const pillGraphics = this.make.graphics({x:0, y:0, add: false} as any);
        pillGraphics.fillStyle(0xffffff, 1); // White half
        pillGraphics.beginPath(); pillGraphics.arc(10, 15, 8, Math.PI/2, 3*Math.PI/2); pillGraphics.fillPath();
        pillGraphics.fillStyle(0xffff00, 1); // Yellow half
        pillGraphics.beginPath(); pillGraphics.arc(10, 15, 8, 3*Math.PI/2, Math.PI/2); pillGraphics.fillPath();
        pillGraphics.generateTexture('thermal_pill', 20, 30);

        // Gas Cloud
        const gasGraphics = this.make.graphics({x:0, y:0, add: false} as any);
        gasGraphics.fillStyle(0xadff2f, 0.4); // Greenyellow transparent
        for(let i=0; i<5; i++) {
            gasGraphics.fillCircle(Phaser.Math.Between(15, 45), Phaser.Math.Between(15, 45), Phaser.Math.Between(10, 20));
        }
        gasGraphics.generateTexture('gas_cloud', 60, 60);

        // Patriot's Cellphone (Comms Jammer)
        const cellGraphics = this.make.graphics({x:0, y:0, add: false} as any);
        cellGraphics.fillStyle(0x333333, 1);
        cellGraphics.fillRoundedRect(5, 0, 20, 35, 4); // Phone body
        cellGraphics.fillStyle(0x00ff00, 1); // Green screen
        cellGraphics.fillRect(7, 2, 16, 25);
        cellGraphics.fillStyle(0x000000, 1); // "Encrypted" lines
        cellGraphics.fillRect(9, 5, 12, 2);
        cellGraphics.fillRect(9, 10, 12, 2);
        cellGraphics.fillRect(9, 15, 8, 2);
        cellGraphics.fillStyle(0x555555, 1); // Home button
        cellGraphics.fillCircle(15, 30, 2);
        cellGraphics.generateTexture('patriot_cell', 30, 40);

        // Seismic Beam / Asphalt Tremor
        const seismicBeamGraphics = this.make.graphics({x:0, y:0, add: false} as any);
        seismicBeamGraphics.fillStyle(0x8b4513, 0.8); // Dirt/Asphalt color
        seismicBeamGraphics.fillRect(0, 10, 800, 40);
        seismicBeamGraphics.fillStyle(0x555555, 0.9); // Darker rock chunks
        for(let i=0; i<20; i++) {
            seismicBeamGraphics.fillTriangle(Phaser.Math.Between(0, 800), Phaser.Math.Between(10, 50), Phaser.Math.Between(0, 800), Phaser.Math.Between(10, 50), Phaser.Math.Between(0, 800), Phaser.Math.Between(10, 50));
        }
        seismicBeamGraphics.lineStyle(2, 0xffa500, 0.8); // Magma/orange cracks
        seismicBeamGraphics.moveTo(0, 30).lineTo(800, 30);
        seismicBeamGraphics.strokePath();
        seismicBeamGraphics.generateTexture('seismic_beam', 800, 60);

        // --- REBELLION ASSETS ---
        // Slicer's Datapad (Transmissões Hackeadas)
        const datapadGraphics = this.make.graphics({x:0, y:0, add: false} as any);
        datapadGraphics.fillStyle(0x222222, 1);
        datapadGraphics.fillRoundedRect(5, 5, 20, 30, 3);
        datapadGraphics.fillStyle(0x00ff00, 1);
        datapadGraphics.fillRect(8, 8, 14, 15);
        datapadGraphics.fillStyle(0x000000, 1);
        datapadGraphics.fillRect(10, 10, 10, 2);
        datapadGraphics.fillRect(10, 14, 8, 2);
        datapadGraphics.fillRect(10, 18, 6, 2);
        datapadGraphics.fillStyle(0xff0000, 1);
        datapadGraphics.fillCircle(15, 28, 3);
        datapadGraphics.generateTexture('slicer_datapad', 30, 40);

        // Rebel Tent Powerup (Tenda da Força)
        const tentPowerupGraphics = this.make.graphics({x:0, y:0, add: false} as any);
        tentPowerupGraphics.fillStyle(0x556b2f, 1); // Olive drab
        tentPowerupGraphics.fillTriangle(15, 5, 25, 25, 5, 25);
        tentPowerupGraphics.lineStyle(2, 0xffff00, 1);
        tentPowerupGraphics.strokeTriangle(15, 5, 25, 25, 5, 25);
        tentPowerupGraphics.generateTexture('tent_powerup', 30, 30);

        // Rebel Tent Base
        const rebelTentGraphics = this.make.graphics({x:0, y:0, add: false} as any);
        rebelTentGraphics.fillStyle(0x556b2f, 1); // Dark olive green (Patriot / Rebel camo)
        rebelTentGraphics.fillTriangle(30, 10, 50, 40, 10, 40); // Tent shape
        rebelTentGraphics.fillStyle(0x000000, 1);
        rebelTentGraphics.fillTriangle(30, 25, 35, 40, 25, 40); // Opening
        rebelTentGraphics.fillStyle(0xffff00, 1); // Yellow flag on top
        rebelTentGraphics.fillTriangle(30, 10, 35, 5, 30, 0);
        rebelTentGraphics.generateTexture('rebel_tent', 60, 50);

        // Resonance Crystal (O Cristal do Gabinete)
        const resonanceCrystalGraphics = this.make.graphics({x:0, y:0, add: false} as any);
        resonanceCrystalGraphics.fillStyle(0xff00ff, 1); // Magenta
        resonanceCrystalGraphics.beginPath();
        resonanceCrystalGraphics.moveTo(15, 0); resonanceCrystalGraphics.lineTo(30, 15); resonanceCrystalGraphics.lineTo(15, 30); resonanceCrystalGraphics.lineTo(0, 15);
        resonanceCrystalGraphics.closePath(); resonanceCrystalGraphics.fillPath();
        resonanceCrystalGraphics.fillStyle(0xffffff, 0.5); // Highlight
        resonanceCrystalGraphics.beginPath(); resonanceCrystalGraphics.moveTo(15, 5); resonanceCrystalGraphics.lineTo(25, 15); resonanceCrystalGraphics.lineTo(15, 25); resonanceCrystalGraphics.closePath(); resonanceCrystalGraphics.fillPath();
        resonanceCrystalGraphics.generateTexture('resonance_crystal', 30, 30);

        // Resonance Drone (O Perfil Amplificador)
        const resonanceDroneGraphics = this.make.graphics({x:0, y:0, add: false} as any);
        resonanceDroneGraphics.fillStyle(0x222222, 1); // Dark body
        resonanceDroneGraphics.fillCircle(15, 15, 10);
        resonanceDroneGraphics.lineStyle(2, 0xff00ff, 1); // Magenta aura
        resonanceDroneGraphics.strokeCircle(15, 15, 12);
        resonanceDroneGraphics.fillStyle(0xff00ff, 1); // Magenta eye
        resonanceDroneGraphics.fillCircle(15, 15, 4);
        resonanceDroneGraphics.generateTexture('resonance_drone', 30, 30);

        // Holo-Gesture (Arminha com a Mão)
        const holoGestureGraphics = this.make.graphics({x: 0, y: 0, add: false} as any);
        holoGestureGraphics.fillStyle(0xffff00, 1); // Yellow/gold aura
        holoGestureGraphics.fillCircle(15, 15, 15);
        holoGestureGraphics.fillStyle(0xffffff, 1); // White hand
        // Draw basic finger gun shape
        holoGestureGraphics.fillRect(5, 15, 15, 5); // Index finger
        holoGestureGraphics.fillRect(5, 10, 8, 10); // Palm/thumb up
        holoGestureGraphics.generateTexture('holo_gesture', 30, 30);

        const holoHandGraphics = this.make.graphics({x: 0, y: 0, add: false} as any);
        holoHandGraphics.fillStyle(0x00ffff, 0.8); // Cyan holo tint
        holoHandGraphics.fillRect(10, 20, 25, 8); // Index finger pointing right
        holoHandGraphics.fillRect(10, 10, 15, 15); // Palm/Thumb up
        holoHandGraphics.generateTexture('holo_hand', 40, 40);

        const kineticPulseGraphics = this.make.graphics({x: 0, y: 0, add: false} as any);
        kineticPulseGraphics.fillStyle(0x00ffff, 1);
        kineticPulseGraphics.fillRoundedRect(0, 0, 30, 10, 5);
        kineticPulseGraphics.fillStyle(0xffffff, 0.8);
        kineticPulseGraphics.fillRect(5, 2, 20, 6);
        kineticPulseGraphics.generateTexture('kinetic_pulse', 30, 10);

        // --- NEW CREATIVE ASSETS ---
        // Family Crest (Numerals Trigger)
        // Veteran Badge (Histórico de Atleta)
        const veteranBadgeGraphics = this.make.graphics({x:0, y:0, add: false} as any);
        veteranBadgeGraphics.fillStyle(0xffd700, 1); // Gold medal
        veteranBadgeGraphics.fillCircle(15, 15, 12);
        veteranBadgeGraphics.fillStyle(0x0000ff, 1); // Blue ribbon
        veteranBadgeGraphics.fillRect(10, 0, 10, 10);
        veteranBadgeGraphics.lineStyle(2, 0xffffff, 1);
        veteranBadgeGraphics.strokeCircle(15, 15, 10);
        veteranBadgeGraphics.generateTexture('veteran_badge', 30, 30);

        // Swamp Nebula (O Sistema)
        const swampNebulaGraphics = this.make.graphics({x:0, y:0, add: false} as any);
        swampNebulaGraphics.fillStyle(0x4b0082, 0.6); // Deep purple/indigo transparent
        for(let i=0; i<8; i++) {
            swampNebulaGraphics.fillCircle(Phaser.Math.Between(20, 60), Phaser.Math.Between(20, 60), Phaser.Math.Between(15, 25));
        }
        swampNebulaGraphics.fillStyle(0x800080, 0.4); // Lighter purple
        for(let i=0; i<5; i++) {
            swampNebulaGraphics.fillCircle(Phaser.Math.Between(10, 70), Phaser.Math.Between(10, 70), Phaser.Math.Between(10, 20));
        }
        swampNebulaGraphics.generateTexture('swamp_nebula', 80, 80);

        // Astral Signal (Patriot's Signal/Lightsaber)
        const astralSignalGraphics = this.make.graphics({x:0, y:0, add: false} as any);
        astralSignalGraphics.fillStyle(0x333333, 1); // Device body
        astralSignalGraphics.fillRect(5, 5, 20, 30);
        astralSignalGraphics.fillStyle(0x00ffff, 1); // Glowing screen
        astralSignalGraphics.fillRect(8, 8, 14, 15);
        astralSignalGraphics.fillStyle(0xffffff, 1); // Flashlight tip
        astralSignalGraphics.fillTriangle(10, 5, 20, 5, 15, 0);
        astralSignalGraphics.generateTexture('astral_signal', 30, 40);

        const astralBeamGraphics = this.make.graphics({x:0, y:0, add: false} as any);
        astralBeamGraphics.fillStyle(0x00ff00, 0.4); // Core beam
        astralBeamGraphics.fillRect(10, 0, 40, 800);
        astralBeamGraphics.fillStyle(0xffffff, 0.6); // Inner core
        astralBeamGraphics.fillRect(20, 0, 20, 800);
        astralBeamGraphics.generateTexture('astral_beam', 60, 800);

        // Evidence Folder (Lava Jato Powerup)
        const folderGraphics = this.make.graphics({x:0, y:0, add: false} as any);
        folderGraphics.fillStyle(0xdddddd, 1); // Light grey folder
        folderGraphics.fillRect(5, 5, 20, 15);
        folderGraphics.fillStyle(0xffffff, 1); // White papers inside
        folderGraphics.fillRect(8, 2, 14, 8);
        folderGraphics.fillStyle(0xff0000, 1); // Red 'CONFIDENTIAL' stamp
        folderGraphics.fillRect(10, 10, 10, 3);
        folderGraphics.generateTexture('evidence_folder', 30, 25);

        // Car Wash Wave (Lava Jato Beam)
        const washGraphics = this.make.graphics({x:0, y:0, add: false} as any);
        washGraphics.fillStyle(0x00aaff, 0.5); // Water blue core
        washGraphics.fillRect(25, 0, 100, 1000);
        washGraphics.fillStyle(0xffffff, 0.4); // White foam edges
        washGraphics.fillRect(10, 0, 15, 1000);
        washGraphics.fillRect(125, 0, 15, 1000);
        washGraphics.generateTexture('car_wash_wave', 150, 1000);

        // Biometric Scanner (Phantom Elector)
        const scannerGraphics = this.make.graphics({x:0, y:0, add: false} as any);
        scannerGraphics.fillStyle(0x222222, 1);
        scannerGraphics.fillRoundedRect(5, 5, 20, 30, 4); // device body
        scannerGraphics.lineStyle(1, 0x00ffff, 1);
        scannerGraphics.strokeRoundedRect(5, 5, 20, 30, 4);
        scannerGraphics.fillStyle(0x00ffff, 1);
        // Fingerprint abstract lines
        for(let i=0; i<4; i++) {
            scannerGraphics.beginPath();
            scannerGraphics.arc(15, 20, 4 + i*2, Math.PI, 2*Math.PI);
            scannerGraphics.strokePath();
        }
        scannerGraphics.generateTexture('biometric_scanner', 30, 40);

        // Flat Disc (Terra Plana)
        const flatDiscGraphics = this.make.graphics({x:0, y:0, add: false} as any);
        flatDiscGraphics.fillStyle(0x87ceeb, 1); // Ice wall border
        flatDiscGraphics.fillEllipse(30, 15, 25, 10);
        flatDiscGraphics.fillStyle(0x228b22, 1); // Green earth
        flatDiscGraphics.fillEllipse(30, 15, 20, 8);
        flatDiscGraphics.fillStyle(0x0000ff, 1); // Blue oceans
        flatDiscGraphics.fillEllipse(30, 15, 15, 6);
        flatDiscGraphics.generateTexture('flat_disc', 60, 30);

        // Proxy Service Assets
        const proxyChipGraphics = this.make.graphics({x:0, y:0, add: false} as any);
        proxyChipGraphics.fillStyle(0xffd700, 1); // Gold chip
        proxyChipGraphics.fillRoundedRect(5, 5, 20, 20, 4);
        proxyChipGraphics.fillStyle(0x00ff00, 1); // Green circuitry
        proxyChipGraphics.fillRect(10, 10, 10, 10);
        proxyChipGraphics.fillStyle(0x000000, 1);
        proxyChipGraphics.fillRect(13, 13, 4, 4);
        proxyChipGraphics.generateTexture('proxy_chip', 30, 30);

        const proxyDroneGraphics = this.make.graphics({x:0, y:0, add: false} as any);
        proxyDroneGraphics.fillStyle(0x444444, 1); // Dark metal body
        proxyDroneGraphics.fillCircle(15, 15, 12);
        proxyDroneGraphics.lineStyle(2, 0xffd700, 1); // Gold trim
        proxyDroneGraphics.strokeCircle(15, 15, 14);
        proxyDroneGraphics.fillStyle(0x00ffff, 1); // Cyan scanner eye
        proxyDroneGraphics.fillRect(5, 13, 20, 4);
        proxyDroneGraphics.generateTexture('proxy_drone', 30, 30);

        // Vacation Service Asset
        const vacationTicketGraphics = this.make.graphics({x:0, y:0, add: false} as any);
        vacationTicketGraphics.fillStyle(0xffffff, 1); // White ticket base
        vacationTicketGraphics.fillRect(0, 5, 40, 20);
        vacationTicketGraphics.fillStyle(0xff0000, 1); // Red accent stripes
        vacationTicketGraphics.fillRect(5, 5, 5, 20);
        vacationTicketGraphics.fillRect(30, 5, 5, 20);
        vacationTicketGraphics.fillStyle(0x000000, 1); // Text lines
        vacationTicketGraphics.fillRect(12, 10, 15, 2);
        vacationTicketGraphics.fillRect(12, 14, 10, 2);
        vacationTicketGraphics.generateTexture('vacation_ticket', 40, 30);

        // Tribunal Warrant (Alexandre de Moraes Banishment)
        const warrantGraphics = this.make.graphics({x:0, y:0, add: false} as any);
        warrantGraphics.fillStyle(0xffffff, 1); // Paper
        warrantGraphics.fillRect(5, 5, 20, 30);
        warrantGraphics.lineStyle(2, 0x000000, 1);
        warrantGraphics.strokeRect(5, 5, 20, 30);
        warrantGraphics.lineStyle(3, 0xff0000, 1); // Red X
        warrantGraphics.moveTo(8, 8).lineTo(22, 32).strokePath();
        warrantGraphics.moveTo(22, 8).lineTo(8, 32).strokePath();
        warrantGraphics.generateTexture('tribunal_warrant', 30, 40);

        // Zealot Drone (Patriota)
        const zealotGraphics = this.make.graphics({x:0, y:0, add: false} as any);
        zealotGraphics.fillStyle(0x006400, 1); // Green body
        zealotGraphics.fillTriangle(15, 0, 30, 20, 0, 20);
        zealotGraphics.fillStyle(0xffff00, 1); // Yellow core
        zealotGraphics.fillCircle(15, 12, 4);
        zealotGraphics.generateTexture('zealot_drone', 30, 20);

        const crestGraphics = this.make.graphics({x:0, y:0, add: false} as any);
        crestGraphics.fillStyle(0xffd700, 1);
        crestGraphics.fillCircle(15, 15, 15);
        crestGraphics.fillStyle(0x000000, 1);
        crestGraphics.fillRect(10, 5, 10, 20); // Roman numeral I
        crestGraphics.generateTexture('family_crest', 30, 30);

        const consularSealGraphics = this.make.graphics({ x: 0, y: 0, add: false } as any);
        consularSealGraphics.lineStyle(4, 0x00ff00, 1);
        consularSealGraphics.strokeCircle(15, 15, 12);
        consularSealGraphics.fillStyle(0x005500, 1);
        consularSealGraphics.fillCircle(15, 15, 8);
        consularSealGraphics.generateTexture('consular_seal', 30, 30);

        const analogReceiptGraphics = this.make.graphics({ x: 0, y: 0, add: false } as any);
        analogReceiptGraphics.fillStyle(0xffffff, 1);
        analogReceiptGraphics.fillRect(0, 0, 20, 30);
        analogReceiptGraphics.lineStyle(2, 0x000000, 1);
        analogReceiptGraphics.strokeRect(0, 0, 20, 30);
        analogReceiptGraphics.fillStyle(0x000000, 1);
        analogReceiptGraphics.fillRect(4, 4, 12, 2);
        analogReceiptGraphics.fillRect(4, 10, 12, 2);
        analogReceiptGraphics.fillRect(4, 16, 12, 2);
        analogReceiptGraphics.generateTexture('analog_receipt', 20, 30);

        // Golden Faucet
        const goldenFaucetGraphics = this.make.graphics({ x: 0, y: 0, add: false } as any);
        goldenFaucetGraphics.fillStyle(0xffd700, 1);
        goldenFaucetGraphics.fillRect(4, 0, 8, 16); // Base
        goldenFaucetGraphics.fillRect(4, 4, 16, 6); // Spout
        goldenFaucetGraphics.fillRect(16, 4, 4, 12); // Drop point
        goldenFaucetGraphics.fillStyle(0x000000, 1);
        goldenFaucetGraphics.fillRect(2, 0, 12, 4); // Handle
        goldenFaucetGraphics.generateTexture('golden_faucet', 24, 16);

        // Mythic Drop
        const mythicDropGraphics = this.make.graphics({ x: 0, y: 0, add: false } as any);
        mythicDropGraphics.fillStyle(0xffd700, 1);
        mythicDropGraphics.fillEllipse(8, 12, 6, 8); // Bottom round
        mythicDropGraphics.fillTriangle(8, 0, 4, 12, 12, 12); // Top pointy
        mythicDropGraphics.generateTexture('mythic_drop', 16, 20);


        // Pizza Slice
        const pizzaGraphics = this.make.graphics({x:0, y:0, add: false} as any);
        pizzaGraphics.fillStyle(0xffaa00, 1);
        pizzaGraphics.fillTriangle(0, 0, 20, 0, 10, 30); // Cheese
        pizzaGraphics.fillStyle(0xcc6600, 1);
        pizzaGraphics.fillRect(0, -5, 20, 5); // Crust
        pizzaGraphics.fillStyle(0xff0000, 1);
        pizzaGraphics.fillCircle(10, 10, 3); // Pepperoni
        pizzaGraphics.fillCircle(6, 18, 2);
        pizzaGraphics.fillCircle(14, 22, 2);
        pizzaGraphics.generateTexture('pizza_slice', 20, 35);


        // Pizza Box
        const pizzaBoxGraphics = this.make.graphics({x:0, y:0, add: false} as any);
        pizzaBoxGraphics.fillStyle(0xffffff, 1);
        pizzaBoxGraphics.fillRect(0, 0, 30, 30);
        pizzaBoxGraphics.lineStyle(2, 0xff0000, 1);
        pizzaBoxGraphics.strokeRect(0, 0, 30, 30);
        pizzaBoxGraphics.fillStyle(0x00aa00, 1);
        pizzaBoxGraphics.fillRect(5, 5, 20, 20);
        pizzaBoxGraphics.generateTexture('pizza_box', 30, 30);

        // High Ground Icon
        const highGroundGraphics = this.make.graphics({x:0, y:0, add: false} as any);
        highGroundGraphics.fillStyle(0x44aa44, 1);
        highGroundGraphics.fillTriangle(0, 30, 40, 30, 20, 0); // Mountain
        highGroundGraphics.fillStyle(0xffffff, 1);
        highGroundGraphics.fillTriangle(13, 10, 27, 10, 20, 0); // Snow cap
        highGroundGraphics.generateTexture('high_ground_icon', 40, 30);

        // Carbonite Block
        const carboniteBlockGraphics = this.make.graphics({ x: 0, y: 0, add: false } as any);
        carboniteBlockGraphics.fillStyle(0x888888, 1);
        carboniteBlockGraphics.fillRect(0, 0, 40, 60); // Block
        carboniteBlockGraphics.lineStyle(2, 0xaaaaaa, 1);
        carboniteBlockGraphics.strokeRect(0, 0, 40, 60);
        carboniteBlockGraphics.fillStyle(0x666666, 1);
        carboniteBlockGraphics.fillRect(8, 10, 24, 40); // Darker middle (person shape roughly)
        carboniteBlockGraphics.generateTexture('carbonite_block', 40, 60);

        // Armament Directive (Legume Crate & Civilian Blaster)
        const legumeGraphics = this.make.graphics({ x: 0, y: 0, add: false } as any);
        legumeGraphics.fillStyle(0x8b4513, 1); // Brown sack/crate
        legumeGraphics.fillRect(0, 0, 24, 24);
        legumeGraphics.lineStyle(2, 0x000000);
        legumeGraphics.strokeRect(0, 0, 24, 24);
        legumeGraphics.fillStyle(0x5c4033, 1);
        legumeGraphics.fillCircle(12, 12, 6);
        legumeGraphics.generateTexture('legume_crate', 24, 24);

        const civilianBlasterGraphics = this.make.graphics({ x: 0, y: 0, add: false } as any);
        civilianBlasterGraphics.fillStyle(0x555555, 1);
        civilianBlasterGraphics.fillRect(0, 4, 20, 6); // barrel
        civilianBlasterGraphics.fillStyle(0x333333, 1);
        civilianBlasterGraphics.fillRect(2, 10, 6, 6); // grip
        civilianBlasterGraphics.generateTexture('civilian_blaster', 20, 16);

        // Diplomatic Asylum Mechanic (Goulash Ration & Embassy Shield)
        const goulashGraphics = this.make.graphics({x: 0, y: 0, add: false} as any);
        goulashGraphics.fillStyle(0x8B4513, 1); // Brown bowl
        goulashGraphics.fillEllipse(15, 20, 15, 10);
        goulashGraphics.fillStyle(0xcd5c5c, 1); // Reddish stew
        goulashGraphics.fillEllipse(15, 18, 12, 6);
        goulashGraphics.generateTexture('goulash_ration', 30, 30);

        // Apathy Holocron Mechanic
        const apathyHolocronGraphics = this.make.graphics({ x: 0, y: 0, add: false } as any);
        apathyHolocronGraphics.fillStyle(0x557799, 1);
        apathyHolocronGraphics.fillPoint(15, 0, 15); // Wait, fillPoint is not a thing. We'll use drawing commands.
        // Let's do a diamond
        apathyHolocronGraphics.beginPath();
        apathyHolocronGraphics.moveTo(15, 0);
        apathyHolocronGraphics.lineTo(30, 15);
        apathyHolocronGraphics.lineTo(15, 30);
        apathyHolocronGraphics.lineTo(0, 15);
        apathyHolocronGraphics.closePath();
        apathyHolocronGraphics.fillPath();
        apathyHolocronGraphics.generateTexture('apathy_holocron', 30, 30);


        const embassyShieldGraphics = this.make.graphics({x: 0, y: 0, add: false} as any);
        embassyShieldGraphics.lineStyle(4, 0xff0000, 0.8); // Red
        embassyShieldGraphics.strokeCircle(50, 50, 48);
        embassyShieldGraphics.lineStyle(4, 0xffffff, 0.8); // White
        embassyShieldGraphics.strokeCircle(50, 50, 44);
        embassyShieldGraphics.lineStyle(4, 0x008000, 0.8); // Green
        embassyShieldGraphics.strokeCircle(50, 50, 40);
        embassyShieldGraphics.fillStyle(0x000000, 0.4); // Dark interior
        embassyShieldGraphics.fillCircle(50, 50, 38);
        embassyShieldGraphics.generateTexture('embassy_shield', 100, 100);

        const diplomatDroneGraphics = this.make.graphics({x: 0, y: 0, add: false} as any);
        diplomatDroneGraphics.fillStyle(0xdddddd, 1);
        diplomatDroneGraphics.fillTriangle(10, 0, 20, 20, 0, 20);
        diplomatDroneGraphics.fillStyle(0xff0000, 1);
        diplomatDroneGraphics.fillRect(8, 10, 4, 10);
        diplomatDroneGraphics.generateTexture('diplomat_drone', 20, 20);



        const zzzGraphics = this.make.graphics({ x: 0, y: 0, add: false } as any);
        zzzGraphics.lineStyle(2, 0xffffff, 1);
        zzzGraphics.beginPath();
        zzzGraphics.moveTo(0, 0);
        zzzGraphics.lineTo(10, 0);
        zzzGraphics.lineTo(0, 10);
        zzzGraphics.lineTo(10, 10);
        zzzGraphics.strokePath();
        zzzGraphics.generateTexture('zzz_particle', 10, 10);

        // Numeral Drones (01, 02, 03)
        const makeNumeralDrone = (color: number, key: string) => {
            const g = this.make.graphics({x:0, y:0, add: false} as any);
            g.fillStyle(color, 1);
            g.fillCircle(15, 15, 15);
            g.fillStyle(0xffffff, 1);
            g.fillCircle(15, 15, 10);
            g.generateTexture(key, 30, 30);
        };
        makeNumeralDrone(0xff0000, 'drone_01'); // Red (Drops coins/info)
        makeNumeralDrone(0x00ff00, 'drone_02'); // Green (Emits stun pulses)
        makeNumeralDrone(0x0000ff, 'drone_03'); // Blue (Shoots bullets)

        // Energy Fence (Cercadinho)
        const fenceGraphics = this.make.graphics({x:0, y:0, add: false} as any);
        fenceGraphics.fillStyle(0xcccccc, 1);
        fenceGraphics.fillRect(5, 10, 20, 10); // Base box
        fenceGraphics.fillStyle(0x00ffff, 1);
        fenceGraphics.fillRect(10, 0, 10, 10); // Antenna
        fenceGraphics.lineStyle(2, 0x00ffff, 0.8);
        fenceGraphics.strokeCircle(15, -5, 10); // Waves
        fenceGraphics.generateTexture('energy_fence', 30, 30);

        // Chancellor Ribbon (A Faixa)
        const ribbonGraphics = this.make.graphics({x:0, y:0, add: false} as any);
        ribbonGraphics.fillStyle(0x006400, 1); // Dark green base
        ribbonGraphics.beginPath();
        ribbonGraphics.moveTo(5, 0); ribbonGraphics.lineTo(25, 0);
        ribbonGraphics.lineTo(15, 30); ribbonGraphics.lineTo(5, 0);
        ribbonGraphics.fillPath();
        ribbonGraphics.fillStyle(0xffff00, 1); // Yellow trim
        ribbonGraphics.fillRect(10, 0, 10, 15);
        ribbonGraphics.fillStyle(0xff0000, 1); // Red emblem
        ribbonGraphics.fillCircle(15, 10, 4);
        ribbonGraphics.generateTexture('chancellor_ribbon', 30, 30);

        // --- NEW PROJECT MECHANICS ASSETS ---

        // Beskar Badge (CAC-dalorians Powerup)
        const beskarGraphics = this.make.graphics({x:0, y:0, add: false} as any);
        beskarGraphics.fillStyle(0xaaaaaa, 1); // Silver base
        beskarGraphics.fillCircle(15, 15, 12);
        beskarGraphics.lineStyle(2, 0xffffff, 1);
        beskarGraphics.strokeCircle(15, 15, 12);
        beskarGraphics.fillStyle(0x555555, 1); // Mandalore/CAC crest proxy
        beskarGraphics.fillTriangle(10, 10, 20, 10, 15, 20);
        beskarGraphics.generateTexture('beskar_badge', 30, 30);

        // CAC Mercenary (Allied Drone)
        const cacMercenaryGraphics = this.make.graphics({x:0, y:0, add: false} as any);
        cacMercenaryGraphics.fillStyle(0x555555, 1); // Silver armor
        cacMercenaryGraphics.fillRoundedRect(5, 5, 20, 20, 5);
        cacMercenaryGraphics.fillStyle(0x000000, 1); // T-Visor
        cacMercenaryGraphics.fillRect(10, 8, 10, 4);
        cacMercenaryGraphics.fillRect(13, 8, 4, 12);
        cacMercenaryGraphics.generateTexture('cac_mercenary', 30, 30);

        // Bic Pen (Executive Saber Powerup)
        const bicPenGraphics = this.make.graphics({x:0, y:0, add: false} as any);
        bicPenGraphics.fillStyle(0xffffff, 0.8); // Transparent body
        bicPenGraphics.fillRect(10, 5, 5, 25);
        bicPenGraphics.fillStyle(0x0000ff, 1); // Blue ink/cap
        bicPenGraphics.fillRect(10, 0, 5, 5);
        bicPenGraphics.fillTriangle(10, 30, 15, 30, 12.5, 35);
        bicPenGraphics.generateTexture('bic_pen', 25, 40);

        // Bic Saber Blade
        const bicSaberGraphics = this.make.graphics({x:0, y:0, add: false} as any);
        bicSaberGraphics.fillStyle(0x0000ff, 0.6); // Blue energy core
        bicSaberGraphics.fillRoundedRect(0, 0, 100, 10, 5);
        bicSaberGraphics.fillStyle(0xffffff, 0.8); // White center
        bicSaberGraphics.fillRoundedRect(10, 2, 80, 6, 3);
        bicSaberGraphics.generateTexture('bic_saber_blade', 100, 10);

        // --- The Herd Bypass (Estouro da Boiada) ---
        const agroTokenGraphics = this.make.graphics({ x: 0, y: 0, add: false } as any);
        agroTokenGraphics.fillStyle(0x8b4513, 1); // Saddle brown
        agroTokenGraphics.fillCircle(15, 15, 15);
        agroTokenGraphics.fillStyle(0xffd700, 1); // Gold coin center
        agroTokenGraphics.fillCircle(15, 15, 8);
        agroTokenGraphics.generateTexture('agro_token', 30, 30);

        const bovineCruiserGraphics = this.make.graphics({ x: 0, y: 0, add: false } as any);
        bovineCruiserGraphics.fillStyle(0x8b4513, 1); // Saddle brown body
        bovineCruiserGraphics.fillRect(10, 10, 40, 60);
        bovineCruiserGraphics.fillStyle(0xffffff, 1); // Horns
        bovineCruiserGraphics.fillRect(0, 5, 60, 10);
        bovineCruiserGraphics.generateTexture('bovine_cruiser', 60, 80);

        // --- The Desert Mirage (Pendrive no Qatar) ---
        const flashDriveGraphics = this.make.graphics({ x: 0, y: 0, add: false } as any);
        flashDriveGraphics.fillStyle(0x333333, 1); // Dark gray body
        flashDriveGraphics.fillRect(5, 10, 20, 30);
        flashDriveGraphics.fillStyle(0xcccccc, 1); // Silver connector
        flashDriveGraphics.fillRect(8, 0, 14, 10);
        flashDriveGraphics.generateTexture('flash_drive', 30, 40);

        const dataByteGraphics = this.make.graphics({ x: 0, y: 0, add: false } as any);
        dataByteGraphics.fillStyle(0x00ffcc, 1); // Cyan data
        dataByteGraphics.fillRect(0, 0, 10, 10);
        dataByteGraphics.generateTexture('data_byte', 10, 10);

        // Privatization Spark
        const sparkGraphics = this.make.graphics({x:0, y:0, add: false} as any);
        sparkGraphics.fillStyle(0xffff00, 1); // Yellow lightning
        sparkGraphics.beginPath();
        sparkGraphics.moveTo(15, 0); sparkGraphics.lineTo(25, 15); sparkGraphics.lineTo(15, 15);
        sparkGraphics.lineTo(20, 30); sparkGraphics.lineTo(5, 10); sparkGraphics.lineTo(15, 10);
        sparkGraphics.closePath(); sparkGraphics.fillPath();
        sparkGraphics.generateTexture('privatization_spark', 30, 30);

        // X-Signal Router (Starlink/Musk Allegory)
        const xRouterGraphics = this.make.graphics({x:0, y:0, add: false} as any);
        xRouterGraphics.fillStyle(0xcccccc, 1); // Silver base
        xRouterGraphics.fillRect(5, 20, 20, 10);
        xRouterGraphics.fillStyle(0x888888, 1); // Dish
        xRouterGraphics.beginPath();
        xRouterGraphics.arc(15, 15, 15, Phaser.Math.DegToRad(200), Phaser.Math.DegToRad(340));
        xRouterGraphics.closePath();
        xRouterGraphics.fillPath();
        xRouterGraphics.lineStyle(2, 0xffffff, 1); // "X" mark
        xRouterGraphics.moveTo(10, 10).lineTo(20, 20).strokePath();
        xRouterGraphics.moveTo(20, 10).lineTo(10, 20).strokePath();
        xRouterGraphics.fillStyle(0x00ffff, 1); // Signal light
        xRouterGraphics.fillCircle(15, 5, 3);
        xRouterGraphics.generateTexture('x_router', 30, 30);

        // Orbital Strike Beam
        const orbitalBeamGraphics = this.make.graphics({x:0, y:0, add: false} as any);
        orbitalBeamGraphics.fillStyle(0x00ffff, 0.7); // Cyan core
        orbitalBeamGraphics.fillRect(20, 0, 60, 1000);
        orbitalBeamGraphics.fillStyle(0xffffff, 0.9); // White inner core
        orbitalBeamGraphics.fillRect(40, 0, 20, 1000);
        orbitalBeamGraphics.generateTexture('orbital_beam', 100, 1000);

        // --- NEW CREATIVE ASSETS (FESTIVE ACOLYTE & MARTYR) ---

        // Orthodox Relic
        const relicGraphics = this.make.graphics({x:0, y:0, add: false} as any);
        relicGraphics.fillStyle(0xd4af37, 1); // Gold
        relicGraphics.fillRect(12, 0, 6, 30); // Vertical beam
        relicGraphics.fillRect(5, 8, 20, 6);  // Horizontal beam
        relicGraphics.fillStyle(0xff0000, 1); // Red gem in center
        relicGraphics.fillCircle(15, 11, 3);
        relicGraphics.generateTexture('orthodox_relic', 30, 30);

        // Festive Acolyte
        const acolyteGraphics = this.make.graphics({x:0, y:0, add: false} as any);
        acolyteGraphics.fillStyle(0x000000, 1); // Black robe body
        acolyteGraphics.fillTriangle(15, 10, 30, 30, 0, 30);
        acolyteGraphics.fillStyle(0xffffff, 1); // Face
        acolyteGraphics.fillCircle(15, 15, 5);
        acolyteGraphics.fillStyle(0xff0000, 1); // Funny red hat (festa junina style)
        acolyteGraphics.fillRect(10, 5, 10, 5);
        acolyteGraphics.fillRect(5, 10, 20, 2);
        acolyteGraphics.generateTexture('festive_acolyte', 30, 30);

        // Fallacy Pulse
        const fallacyGraphics = this.make.graphics({x:0, y:0, add: false} as any);
        fallacyGraphics.lineStyle(3, 0xffa500, 1); // Orange wave
        fallacyGraphics.beginPath();
        fallacyGraphics.arc(15, 15, 10, Phaser.Math.DegToRad(180), Phaser.Math.DegToRad(360));
        fallacyGraphics.strokePath();
        fallacyGraphics.lineStyle(1, 0xffff00, 1); // Inner yellow wave
        fallacyGraphics.beginPath();
        fallacyGraphics.arc(15, 15, 5, Phaser.Math.DegToRad(180), Phaser.Math.DegToRad(360));
        fallacyGraphics.strokePath();
        fallacyGraphics.generateTexture('fallacy_pulse', 30, 30);

        // Assassin Dagger
        const daggerGraphics = this.make.graphics({x:0, y:0, add: false} as any);
        daggerGraphics.fillStyle(0x888888, 1); // Silver blade
        daggerGraphics.beginPath();
        daggerGraphics.moveTo(10, 0);
        daggerGraphics.lineTo(15, 20);
        daggerGraphics.lineTo(5, 20);
        daggerGraphics.closePath();
        daggerGraphics.fillPath();
        daggerGraphics.fillStyle(0x333333, 1); // Dark handle
        daggerGraphics.fillRect(8, 20, 4, 10);
        daggerGraphics.fillStyle(0x8b0000, 1); // Blood drop / red detail
        daggerGraphics.fillCircle(10, 25, 2);
        daggerGraphics.generateTexture('assassin_dagger', 20, 30);

        // --- THE PHANTOM COMMANDO ASSETS (O Comando Fantasma) ---

        // Shadow Medal (A Medalha Sombria)
        const shadowMedalGraphics = this.make.graphics({x:0, y:0, add: false} as any);
        shadowMedalGraphics.fillStyle(0x333333, 1); // Dark base
        shadowMedalGraphics.fillCircle(15, 15, 12);
        shadowMedalGraphics.lineStyle(2, 0xffd700, 1); // Gold rim
        shadowMedalGraphics.strokeCircle(15, 15, 12);
        shadowMedalGraphics.fillStyle(0x8b0000, 1); // Dark red core (militia/sith vibe)
        shadowMedalGraphics.fillTriangle(15, 8, 20, 20, 10, 20);
        shadowMedalGraphics.generateTexture('shadow_medal', 30, 30);

        // Shadow Commando (O Comando Sombrio) - Clone/Militia trooper
        const commandoGraphics = this.make.graphics({x:0, y:0, add: false} as any);
        commandoGraphics.fillStyle(0x111111, 1); // Black armor
        commandoGraphics.fillRoundedRect(5, 5, 20, 20, 5);
        commandoGraphics.fillStyle(0xffffff, 1); // White skull/mask detail
        commandoGraphics.fillTriangle(15, 8, 20, 18, 10, 18);
        commandoGraphics.fillStyle(0xff0000, 1); // Glowing red visor/eyes
        commandoGraphics.fillRect(10, 12, 10, 2);
        commandoGraphics.generateTexture('shadow_commando', 30, 30);

        // Golden Faucet (Torneira Dourada)
        const faucetGraphics = this.make.graphics({x:0, y:0, add: false} as any);
        faucetGraphics.fillStyle(0xffd700, 1);
        faucetGraphics.fillRect(10, 5, 10, 15); // pipe
        faucetGraphics.fillRect(20, 5, 10, 5);  // spout
        faucetGraphics.fillStyle(0xddbb00, 1);
        faucetGraphics.fillCircle(15, 5, 5); // handle
        faucetGraphics.generateTexture('golden_faucet', 40, 30);

        // Breach Token (Jan 8th Allegory)
        const breachTokenGraphics = this.make.graphics({ x: 0, y: 0, add: false } as any);
        breachTokenGraphics.fillStyle(0xff0000, 1);
        breachTokenGraphics.fillRect(4, 4, 16, 20);
        breachTokenGraphics.lineStyle(2, 0xffff00, 1);
        breachTokenGraphics.strokeRect(4, 4, 16, 20);
        breachTokenGraphics.fillStyle(0xffff00, 1);
        breachTokenGraphics.fillCircle(12, 14, 3);
        breachTokenGraphics.generateTexture('breach_token', 24, 28);

        // Swarm Drone (Jan 8th Rioter Allegory)
        const swarmDroneGraphics = this.make.graphics({ x: 0, y: 0, add: false } as any);
        swarmDroneGraphics.fillStyle(0xffff00, 1); // Yellow
        swarmDroneGraphics.fillTriangle(10, 0, 20, 20, 0, 20);
        swarmDroneGraphics.fillStyle(0x00ff00, 1); // Green core
        swarmDroneGraphics.fillCircle(10, 12, 4);
        swarmDroneGraphics.generateTexture('swarm_drone', 20, 20);

        // Mythic Drop (Gota Dourada)
        const dropGraphics = this.make.graphics({x:0, y:0, add: false} as any);
        dropGraphics.fillStyle(0xffd700, 1);
        dropGraphics.fillTriangle(5, 0, 10, 15, 0, 15);
        dropGraphics.fillCircle(5, 15, 5);
        dropGraphics.generateTexture('mythic_drop', 10, 20);

        // Nebula Whale (Space Purrgil / Cetacean Allegory)
        const whaleGraphics = this.make.graphics({x:0, y:0, add: false} as any);
        whaleGraphics.fillStyle(0x4b0082, 0.9); // Indigo/purple body
        whaleGraphics.fillEllipse(40, 20, 35, 15);
        whaleGraphics.fillStyle(0x8a2be2, 0.7); // Glow/spots
        whaleGraphics.fillCircle(20, 15, 4);
        whaleGraphics.fillCircle(30, 25, 3);
        whaleGraphics.fillCircle(50, 10, 5);
        whaleGraphics.fillTriangle(75, 20, 90, 10, 90, 30); // Tail
        whaleGraphics.fillTriangle(40, 35, 30, 45, 50, 45); // Bottom fins
        whaleGraphics.generateTexture('nebula_whale', 90, 50);

        // Warden Ship (Cosmic Police)
        const wardenGraphics = this.make.graphics({x:0, y:0, add: false} as any);
        wardenGraphics.fillStyle(0x222222, 1);
        wardenGraphics.beginPath(); wardenGraphics.moveTo(15, 0); wardenGraphics.lineTo(30, 10); wardenGraphics.lineTo(15, 30); wardenGraphics.lineTo(0, 10); wardenGraphics.closePath(); wardenGraphics.fillPath();
        wardenGraphics.fillStyle(0xff0000, 1); wardenGraphics.fillRect(5, 5, 5, 5); // Red siren
        wardenGraphics.fillStyle(0x0000ff, 1); wardenGraphics.fillRect(20, 5, 5, 5); // Blue siren
        wardenGraphics.generateTexture('warden_ship', 30, 30);

        // Kyber Amber (Healing crystal from whale)
        const amberGraphics = this.make.graphics({x:0, y:0, add: false} as any);
        amberGraphics.fillStyle(0xff8c00, 0.9); // Dark orange
        amberGraphics.beginPath(); amberGraphics.moveTo(10, 0); amberGraphics.lineTo(20, 10); amberGraphics.lineTo(10, 25); amberGraphics.lineTo(0, 10); amberGraphics.closePath(); amberGraphics.fillPath();
        amberGraphics.lineStyle(2, 0xffd700, 1); // Golden glow edge
        amberGraphics.strokePath();
        amberGraphics.generateTexture('kyber_amber', 20, 25);


        // Pizza Slice


        // Pizza Box

        // High Ground Icon

        // Carbonite Block (Bloco de Carbonita / Inelegibilidade)
        const carboniteGraphics = this.make.graphics({x:0, y:0, add: false} as any);
        carboniteGraphics.fillStyle(0x555555, 1);
        carboniteGraphics.fillRoundedRect(0, 0, 40, 60, 5);
        carboniteGraphics.fillStyle(0x777777, 1);
        carboniteGraphics.fillRect(5, 5, 30, 50);
        carboniteGraphics.fillStyle(0x333333, 1);
        carboniteGraphics.fillCircle(20, 20, 8); // face shape
        carboniteGraphics.generateTexture('carbonite_block', 40, 60);

        // Shadow Blaster
        const blasterGraphics = this.make.graphics({x:0, y:0, add: false} as any);
        blasterGraphics.fillStyle(0xff0000, 1); // Red laser
        blasterGraphics.fillRect(0, 5, 20, 4);
        blasterGraphics.fillStyle(0xffffff, 0.8); // White core
        blasterGraphics.fillRect(2, 6, 16, 2);
        blasterGraphics.generateTexture('shadow_blaster', 20, 14);

        // --- Vanguard Transport Assets ---
        const hoodOrnamentGraphics = this.make.graphics({x: 0, y: 0, add: false} as any);
        hoodOrnamentGraphics.fillStyle(0xcccccc, 1);
        hoodOrnamentGraphics.fillCircle(15, 15, 10);
        hoodOrnamentGraphics.fillStyle(0xffd700, 1);
        hoodOrnamentGraphics.fillTriangle(10, 15, 20, 15, 15, 5);
        hoodOrnamentGraphics.generateTexture('hood_ornament', 30, 30);

        const heavyTransportGraphics = this.make.graphics({x: 0, y: 0, add: false} as any);
        heavyTransportGraphics.fillStyle(0x334455, 1);
        heavyTransportGraphics.fillRect(0, 0, 120, 200);
        heavyTransportGraphics.fillStyle(0xffff00, 1);
        heavyTransportGraphics.fillRect(10, 10, 20, 10); // Headlights
        heavyTransportGraphics.fillRect(90, 10, 20, 10);
        heavyTransportGraphics.generateTexture('heavy_transport', 120, 200);

        // Cloro Pill (Prophylactic Dose Powerup)
        const cloroPillGraphics = this.make.graphics({x:0, y:0, add: false} as any);
        cloroPillGraphics.fillStyle(0xffff00, 1); // Yellow half
        cloroPillGraphics.fillRoundedRect(0, 0, 15, 30, 8);
        cloroPillGraphics.fillStyle(0x00ffff, 1); // Cyan half
        cloroPillGraphics.fillRoundedRect(15, 0, 15, 30, 8);
        cloroPillGraphics.generateTexture('cloro_pill', 30, 30);

        const clingerDroneGraphics = this.make.graphics({x: 0, y: 0, add: false} as any);
        clingerDroneGraphics.fillStyle(0x00ff00, 1);
        clingerDroneGraphics.fillCircle(10, 10, 8);
        clingerDroneGraphics.lineStyle(2, 0xffffff, 1);
        clingerDroneGraphics.strokeCircle(10, 10, 8);
        clingerDroneGraphics.generateTexture('clinger_drone', 20, 20);

        // --- Physical Asset Mechanic (51 Real Estate Tokens) ---
        const realEstateDeedGraphics = this.make.graphics({x: 0, y: 0, add: false} as any);
        realEstateDeedGraphics.fillStyle(0x8b4513, 1); // Brown briefcase
        realEstateDeedGraphics.fillRect(5, 5, 20, 15);
        realEstateDeedGraphics.lineStyle(2, 0xffd700, 1); // Gold trim
        realEstateDeedGraphics.strokeRect(5, 5, 20, 15);
        realEstateDeedGraphics.fillStyle(0x000000, 1);
        realEstateDeedGraphics.fillRect(12, 2, 6, 3); // Handle
        realEstateDeedGraphics.generateTexture('real_estate_deed', 30, 25);

        const physicalCreditGraphics = this.make.graphics({x: 0, y: 0, add: false} as any);
        physicalCreditGraphics.fillStyle(0x228b22, 1); // Green cash
        physicalCreditGraphics.fillRect(2, 5, 16, 10);
        physicalCreditGraphics.lineStyle(1, 0x004d00, 1); // Dark green borders
        physicalCreditGraphics.strokeRect(2, 5, 16, 10);
        physicalCreditGraphics.fillStyle(0xffd700, 1); // Gold band
        physicalCreditGraphics.fillRect(8, 5, 4, 10);
        physicalCreditGraphics.generateTexture('physical_credit', 20, 20);

        // --- Echo Chamber Assets ---
        const echoRouterGraphics = this.make.graphics({x: 0, y: 0, add: false} as any);
        echoRouterGraphics.fillStyle(0x333333, 1);
        echoRouterGraphics.fillRect(5, 10, 20, 10);
        echoRouterGraphics.lineStyle(2, 0x00ffff, 1);
        echoRouterGraphics.strokeRect(5, 10, 20, 10);
        // Antennas
        echoRouterGraphics.lineStyle(2, 0xffffff, 1);
        echoRouterGraphics.beginPath();
        echoRouterGraphics.moveTo(10, 10);
        echoRouterGraphics.lineTo(5, 0);
        echoRouterGraphics.moveTo(20, 10);
        echoRouterGraphics.lineTo(25, 0);
        echoRouterGraphics.strokePath();
        echoRouterGraphics.generateTexture('echo_router', 30, 20);

        const botDroneGraphics = this.make.graphics({x: 0, y: 0, add: false} as any);
        botDroneGraphics.fillStyle(0xff0055, 1);
        botDroneGraphics.fillTriangle(10, 0, 20, 20, 0, 20);
        botDroneGraphics.lineStyle(1, 0xffffff, 1);
        botDroneGraphics.strokeTriangle(10, 0, 20, 20, 0, 20);
        botDroneGraphics.generateTexture('bot_drone', 20, 20);

        // --- Rubber Signal Assets ---
        const treadBeaconGraphics = this.make.graphics({x: 0, y: 0, add: false} as any);
        treadBeaconGraphics.fillStyle(0x222222, 1);
        treadBeaconGraphics.fillCircle(15, 15, 12);
        treadBeaconGraphics.fillStyle(0xff0000, 1);
        treadBeaconGraphics.fillCircle(15, 15, 4);
        treadBeaconGraphics.generateTexture('tread_beacon', 30, 30);

        const unknownSaucerGraphics = this.make.graphics({x: 0, y: 0, add: false} as any);
        unknownSaucerGraphics.fillStyle(0x888888, 1);
        unknownSaucerGraphics.fillEllipse(50, 20, 40, 15);
        unknownSaucerGraphics.fillStyle(0x00ffff, 0.8);
        unknownSaucerGraphics.fillCircle(50, 15, 10);
        unknownSaucerGraphics.generateTexture('unknown_saucer', 100, 40);

        const musicalNoteGraphics = this.make.graphics({x: 0, y: 0, add: false} as any);
        musicalNoteGraphics.fillStyle(0xffff00, 1);
        musicalNoteGraphics.fillCircle(5, 15, 5);
        musicalNoteGraphics.fillRect(8, 5, 2, 10);
        musicalNoteGraphics.fillRect(8, 5, 10, 2);
        musicalNoteGraphics.generateTexture('musical_note', 20, 20);

        // --- Revisionism Mechanics Assets ---
        const corruptedDatacronGraphics = this.make.graphics({x: 0, y: 0, add: false} as any);
        corruptedDatacronGraphics.fillStyle(0x8b0000, 1); // Dark red
        corruptedDatacronGraphics.fillRect(5, 5, 20, 20);
        corruptedDatacronGraphics.lineStyle(2, 0xff0000, 1); // Bright red glow
        corruptedDatacronGraphics.strokeRect(5, 5, 20, 20);
        corruptedDatacronGraphics.fillStyle(0xffff00, 1); // Glitchy yellow spots
        corruptedDatacronGraphics.fillRect(8, 8, 4, 4);
        corruptedDatacronGraphics.fillRect(18, 18, 4, 4);
        corruptedDatacronGraphics.generateTexture('corrupted_datacron', 30, 30);

        const esotericCompassGraphics = this.make.graphics({x: 0, y: 0, add: false} as any);
        esotericCompassGraphics.lineStyle(3, 0xffd700, 1); // Gold compass
        esotericCompassGraphics.strokeTriangle(20, 0, 40, 30, 0, 30); // Main square/compass
        esotericCompassGraphics.strokeCircle(20, 15, 8); // Eye/Center
        esotericCompassGraphics.generateTexture('esoteric_compass', 40, 40);

        const glitchFragmentGraphics = this.make.graphics({x: 0, y: 0, add: false} as any);
        glitchFragmentGraphics.fillStyle(0x00ffff, 0.8); // Cyan base
        glitchFragmentGraphics.fillTriangle(10, 0, 20, 20, 0, 20);
        glitchFragmentGraphics.fillStyle(0xff00ff, 0.6); // Magenta glitch offset
        glitchFragmentGraphics.fillTriangle(12, -2, 22, 18, 2, 18);
        glitchFragmentGraphics.generateTexture('glitch_fragment', 24, 24);

        // --- Trade Blockade Mechanics Assets ---
        const blockadeShipGraphics = this.make.graphics({x: 0, y: 0, add: false} as any);
        blockadeShipGraphics.fillStyle(0x555555, 1); // Dark metal base
        blockadeShipGraphics.fillRect(0, 10, 80, 40); // Wide horizontal ship
        blockadeShipGraphics.fillStyle(0xffff00, 1); // Yellow warning stripes
        for (let i = 0; i < 4; i++) {
            blockadeShipGraphics.fillTriangle(10 + i * 20, 10, 20 + i * 20, 10, 15 + i * 20, 20);
        }
        blockadeShipGraphics.fillStyle(0x00ffff, 1); // Shield generator glow
        blockadeShipGraphics.fillCircle(40, 25, 8);
        blockadeShipGraphics.generateTexture('blockade_ship', 80, 60);

        // Forged Pass (Falsified Vaccine Card)
        const forgedPassGraphics = this.make.graphics({ x: 0, y: 0, add: false } as any);
        forgedPassGraphics.fillStyle(0xffffff, 1); // white card
        forgedPassGraphics.fillRoundedRect(0, 0, 30, 40, 4);
        forgedPassGraphics.lineStyle(2, 0xff0000, 1); // red border
        forgedPassGraphics.strokeRoundedRect(0, 0, 30, 40, 4);
        forgedPassGraphics.fillStyle(0x00ff00, 1); // Green glitch cross
        forgedPassGraphics.fillRect(10, 15, 10, 4); // horiz
        forgedPassGraphics.fillRect(13, 12, 4, 10); // vert
        forgedPassGraphics.fillStyle(0x000000, 1); // Data lines
        forgedPassGraphics.fillRect(5, 5, 20, 2);
        forgedPassGraphics.fillRect(5, 30, 20, 2);
        forgedPassGraphics.generateTexture('forged_pass', 30, 40);

        // Corporate Credit Chip (Cartão Corporativo)
        const creditChipGraphics = this.make.graphics({ x: 0, y: 0, add: false } as any);
        creditChipGraphics.fillStyle(0x333333, 1);
        creditChipGraphics.fillRoundedRect(0, 0, 24, 16, 4);
        creditChipGraphics.fillStyle(0xffd700, 1); // Gold chip part
        creditChipGraphics.fillRect(2, 4, 6, 8);
        creditChipGraphics.fillStyle(0xaaaaaa, 1); // Magnetic stripe
        creditChipGraphics.fillRect(10, 6, 12, 2);
        creditChipGraphics.fillRect(10, 10, 8, 2);
        creditChipGraphics.generateTexture('credit_chip', 24, 16);

        // Desert Strider (Ema)
        const striderGraphics = this.make.graphics({ x: 0, y: 0, add: false } as any);
        striderGraphics.fillStyle(0xd2b48c, 1); // Tan body
        striderGraphics.fillEllipse(20, 25, 15, 20);
        striderGraphics.fillStyle(0xa0522d, 1); // Darker wings/back
        striderGraphics.fillEllipse(15, 25, 10, 15);
        striderGraphics.fillStyle(0xd2b48c, 1); // Neck
        striderGraphics.fillRect(25, 5, 6, 20);
        striderGraphics.fillStyle(0xd2b48c, 1); // Head
        striderGraphics.fillCircle(28, 5, 8);
        striderGraphics.fillStyle(0xffa500, 1); // Beak
        striderGraphics.beginPath();
        striderGraphics.moveTo(35, 2);
        striderGraphics.lineTo(45, 6);
        striderGraphics.lineTo(35, 8);
        striderGraphics.fillPath();
        striderGraphics.lineStyle(2, 0x8b4513, 1); // Legs
        striderGraphics.beginPath();
        striderGraphics.moveTo(20, 40);
        striderGraphics.lineTo(15, 55);
        striderGraphics.moveTo(25, 40);
        striderGraphics.lineTo(30, 55);
        striderGraphics.strokePath();
        striderGraphics.fillStyle(0xff0000, 1); // Angry eye
        striderGraphics.fillCircle(30, 3, 2);
        striderGraphics.generateTexture('desert_strider', 50, 60);

        // Kyloro Crystal (Vermifuge Protocol)
        const kyloroGraphics = this.make.graphics({x:0, y:0, add: false} as any);
        kyloroGraphics.fillStyle(0x00ff00, 1); // Bright green
        kyloroGraphics.fillRoundedRect(0, 0, 20, 30, 8); // Pill shape
        kyloroGraphics.fillStyle(0xffffff, 0.5); // Highlight
        kyloroGraphics.fillRoundedRect(2, 2, 8, 12, 4);
        kyloroGraphics.generateTexture('kyloro_crystal', 20, 30);


        // Infinite Ledger Item
        const infiniteLedgerItemGraphics = this.make.graphics({x:0, y:0, add: false} as any);
        infiniteLedgerItemGraphics.fillStyle(0x8B4513, 1); // Saddle brown cover
        infiniteLedgerItemGraphics.fillRoundedRect(0, 0, 30, 40, 4);
        infiniteLedgerItemGraphics.fillStyle(0xffffff, 1); // White pages
        infiniteLedgerItemGraphics.fillRect(25, 2, 5, 36);
        infiniteLedgerItemGraphics.fillStyle(0xffd700, 1); // Gold lock/trim
        infiniteLedgerItemGraphics.fillRect(10, 15, 10, 10);
        infiniteLedgerItemGraphics.generateTexture('infinite_ledger_item', 30, 40);

        // Opaque Datacard (Gag Order)
        const datacardGraphics = this.make.graphics({x:0, y:0, add: false} as any);
        datacardGraphics.fillStyle(0x111111, 1); // Dark grey/black card
        datacardGraphics.fillRoundedRect(0, 0, 40, 25, 4);
        datacardGraphics.lineStyle(2, 0xffd700, 1); // Gold trim
        datacardGraphics.strokeRoundedRect(0, 0, 40, 25, 4);
        datacardGraphics.fillStyle(0xffd700, 1); // Gold chip
        datacardGraphics.fillRect(5, 5, 10, 15);
        datacardGraphics.generateTexture('opaque_datacard', 40, 25);


        // Motorcycle Keys (Motorcade Powerup)
        const keysGraphics = this.make.graphics({x:0, y:0, add: false} as any);
        keysGraphics.fillStyle(0xcccccc, 1); // Silver ring
        keysGraphics.strokeCircle(10, 10, 8);
        keysGraphics.fillStyle(0xffff00, 1); // Gold key base
        keysGraphics.fillRect(15, 8, 15, 4); // Key blade
        keysGraphics.fillRect(20, 12, 2, 4); // Key teeth
        keysGraphics.fillRect(25, 12, 2, 4);
        keysGraphics.generateTexture('motorcycle_keys', 35, 20);
        const coreTreatGraphics = this.make.graphics({ x: 0, y: 0, add: false } as any);
        coreTreatGraphics.fillStyle(0xff69b4, 1); // Pink
        coreTreatGraphics.fillCircle(15, 15, 15);
        coreTreatGraphics.generateTexture('core_treat', 30, 30);

        const familiarPetGraphics = this.make.graphics({ x: 0, y: 0, add: false } as any);
        familiarPetGraphics.fillStyle(0xffb6c1, 1); // Light Pink
        familiarPetGraphics.fillCircle(20, 20, 20);
        familiarPetGraphics.fillStyle(0x000000, 1);
        familiarPetGraphics.fillCircle(12, 15, 4); // Eye
        familiarPetGraphics.fillCircle(28, 15, 4); // Eye
        familiarPetGraphics.generateTexture('familiar_pet', 40, 40);

        // --- Overthrow Mode (Cabo e um Soldado) ---
        const rustyJeepGraphics = this.make.graphics({ x: 0, y: 0, add: false } as any);
        rustyJeepGraphics.fillStyle(0x8b4513, 1); // Brown/Rusty
        rustyJeepGraphics.fillRect(0, 0, 40, 30);
        rustyJeepGraphics.fillStyle(0x556b2f, 1); // Olive
        rustyJeepGraphics.fillRect(10, -10, 20, 10);
        rustyJeepGraphics.generateTexture('rusty_jeep', 40, 30);

        const scoutJeepGraphics = this.make.graphics({ x: 0, y: 0, add: false } as any);
        scoutJeepGraphics.fillStyle(0x556b2f, 1); // Olive
        scoutJeepGraphics.fillRect(0, 0, 60, 40);
        scoutJeepGraphics.fillStyle(0x228b22, 1); // Green
        scoutJeepGraphics.fillCircle(15, 20, 10); // Solider 1
        scoutJeepGraphics.fillCircle(45, 20, 10); // Soldier 2
        scoutJeepGraphics.generateTexture('scout_jeep', 60, 40);

        // --- Anomaly Mode (Gripezinha) ---
        const microSporeGraphics = this.make.graphics({ x: 0, y: 0, add: false } as any);
        microSporeGraphics.fillStyle(0x32cd32, 0.8); // Lime green
        microSporeGraphics.beginPath();
        microSporeGraphics.moveTo(15, 0); microSporeGraphics.lineTo(20, 15); microSporeGraphics.lineTo(30, 15);
        microSporeGraphics.lineTo(22, 22); microSporeGraphics.lineTo(25, 30); microSporeGraphics.lineTo(15, 25);
        microSporeGraphics.lineTo(5, 30); microSporeGraphics.lineTo(8, 22); microSporeGraphics.lineTo(0, 15);
        microSporeGraphics.lineTo(10, 15); microSporeGraphics.closePath();
        microSporeGraphics.fillPath();
        microSporeGraphics.generateTexture('micro_spore', 30, 30);


        // 89k Enigma Protocol Assets
        const phantomChequeGraphics = this.make.graphics({ x: 0, y: 0, add: false } as any);
        phantomChequeGraphics.fillStyle(0xffffff, 1);
        phantomChequeGraphics.fillRect(0, 0, 30, 15);
        phantomChequeGraphics.lineStyle(2, 0x00aaff, 1); // cyan border
        phantomChequeGraphics.strokeRect(0, 0, 30, 15);
        phantomChequeGraphics.fillStyle(0x000000, 1); // text lines
        phantomChequeGraphics.fillRect(5, 5, 10, 2);
        phantomChequeGraphics.fillRect(5, 10, 20, 2);
        phantomChequeGraphics.generateTexture('phantom_cheque', 30, 15);

        const galacticAuditorGraphics = this.make.graphics({ x: 0, y: 0, add: false } as any);
        galacticAuditorGraphics.fillStyle(0x444444, 1); // dark grey armor
        galacticAuditorGraphics.fillRoundedRect(5, 5, 30, 40, 5);
        galacticAuditorGraphics.fillStyle(0x000000, 1); // visor
        galacticAuditorGraphics.fillRect(10, 15, 20, 10);
        galacticAuditorGraphics.fillStyle(0xff0000, 1); // red scanning eye
        galacticAuditorGraphics.fillCircle(20, 20, 4);
        galacticAuditorGraphics.generateTexture('galactic_auditor', 40, 50);

        // Ipiranga Station (Supply Outpost)
        const ipirangaStationGraphics = this.make.graphics({ x: 0, y: 0, add: false } as any);
        ipirangaStationGraphics.fillStyle(0xffff00, 1); // yellow base
        ipirangaStationGraphics.fillRect(10, 20, 40, 30);
        ipirangaStationGraphics.fillStyle(0x0000ff, 1); // blue roof
        ipirangaStationGraphics.fillTriangle(0, 20, 60, 20, 30, 0);
        ipirangaStationGraphics.fillStyle(0xffffff, 1); // white sign
        ipirangaStationGraphics.fillRect(20, 25, 20, 10);
        ipirangaStationGraphics.generateTexture('ipiranga_station', 60, 50);

        // Secret Budget (Orçamento Secreto)
        const secretBudgetGraphics = this.make.graphics({x: 0, y: 0, add: false} as any);
        secretBudgetGraphics.fillStyle(0x00ff00, 0.3); // transparent green
        secretBudgetGraphics.fillRoundedRect(0, 0, 40, 20, 5);
        secretBudgetGraphics.lineStyle(2, 0xffffff, 0.5);
        secretBudgetGraphics.strokeRoundedRect(0, 0, 40, 20, 5);
        secretBudgetGraphics.generateTexture('secret_budget', 40, 20);

        // Shadow Dossier (Abin Paralela)
        const shadowDossierGraphics = this.make.graphics({x: 0, y: 0, add: false} as any);
        shadowDossierGraphics.fillStyle(0x222222, 1);
        shadowDossierGraphics.fillRect(5, 5, 20, 30);
        shadowDossierGraphics.fillStyle(0x8b0000, 1);
        shadowDossierGraphics.fillCircle(15, 20, 5); // Red eye/seal
        shadowDossierGraphics.generateTexture('shadow_dossier', 30, 40);

        // Intel Probe (Abin Probe Droid)
        const intelProbeGraphics = this.make.graphics({x: 0, y: 0, add: false} as any);
        intelProbeGraphics.fillStyle(0x111111, 1);
        intelProbeGraphics.fillCircle(15, 10, 10);
        intelProbeGraphics.fillStyle(0xff0000, 1);
        intelProbeGraphics.fillCircle(15, 10, 3);
        intelProbeGraphics.lineStyle(2, 0x555555, 1);
        intelProbeGraphics.beginPath(); intelProbeGraphics.moveTo(10, 20); intelProbeGraphics.lineTo(5, 30); intelProbeGraphics.strokePath();
        intelProbeGraphics.beginPath(); intelProbeGraphics.moveTo(20, 20); intelProbeGraphics.lineTo(25, 30); intelProbeGraphics.strokePath();
        intelProbeGraphics.generateTexture('intel_probe', 30, 30);

        // Chrono Watch (Smuggled Luxury Watch)
        const chronoWatchGraphics = this.make.graphics({x: 0, y: 0, add: false} as any);
        chronoWatchGraphics.fillStyle(0xffd700, 1); // Gold band
        chronoWatchGraphics.fillRect(10, 0, 10, 30);
        chronoWatchGraphics.fillStyle(0xcccccc, 1); // Silver case
        chronoWatchGraphics.fillCircle(15, 15, 10);
        chronoWatchGraphics.fillStyle(0xffffff, 1); // White face
        chronoWatchGraphics.fillCircle(15, 15, 8);
        chronoWatchGraphics.lineStyle(2, 0x000000, 1); // Hands
        chronoWatchGraphics.beginPath(); chronoWatchGraphics.moveTo(15, 15); chronoWatchGraphics.lineTo(15, 10); chronoWatchGraphics.strokePath();
        chronoWatchGraphics.beginPath(); chronoWatchGraphics.moveTo(15, 15); chronoWatchGraphics.lineTo(20, 15); chronoWatchGraphics.strokePath();
        chronoWatchGraphics.generateTexture('chrono_watch', 30, 30);

        // Teflon Coating (Teflon Armor)
        const teflonCoatingGraphics = this.make.graphics({x: 0, y: 0, add: false} as any);
        teflonCoatingGraphics.fillStyle(0x333333, 1); // Dark pan body
        teflonCoatingGraphics.fillCircle(15, 15, 12);
        teflonCoatingGraphics.lineStyle(2, 0xaaaaaa, 1); // Shiny rim
        teflonCoatingGraphics.strokeCircle(15, 15, 12);
        teflonCoatingGraphics.fillStyle(0xffffff, 0.5); // Reflection glare
        teflonCoatingGraphics.fillEllipse(10, 10, 6, 3);
        teflonCoatingGraphics.generateTexture('teflon_coating', 30, 30);

        // Holo-Projector
        const holoProjectorGraphics = this.make.graphics({x: 0, y: 0, add: false} as any);
        holoProjectorGraphics.fillStyle(0x333333, 1);
        holoProjectorGraphics.fillRoundedRect(5, 10, 20, 10, 3);
        holoProjectorGraphics.fillStyle(0x00ffff, 0.8);
        holoProjectorGraphics.fillCircle(15, 10, 5);
        holoProjectorGraphics.generateTexture('holo_projector', 30, 30);

        // Holo-Tire (Pneu Fantasma)
        const holoTireGraphics = this.make.graphics({x: 0, y: 0, add: false} as any);
        holoTireGraphics.fillStyle(0x00ffff, 0.5); // Cyan ghost aura
        holoTireGraphics.fillCircle(20, 20, 18);
        holoTireGraphics.fillStyle(0x000000, 1);
        holoTireGraphics.fillCircle(20, 20, 10); // inner hole
        holoTireGraphics.lineStyle(2, 0x00ffff, 0.8);
        for(let i=0; i<8; i++) {
            holoTireGraphics.beginPath(); holoTireGraphics.arc(20, 20, 14, i*Math.PI/4, (i+0.5)*Math.PI/4); holoTireGraphics.strokePath();
        }
        holoTireGraphics.generateTexture('holo_tire', 40, 40);

        // Anthem Note
        const anthemNoteGraphics = this.make.graphics({x: 0, y: 0, add: false} as any);
        anthemNoteGraphics.fillStyle(0x00ffff, 1);
        anthemNoteGraphics.fillCircle(5, 15, 5);
        anthemNoteGraphics.fillRect(8, 5, 2, 10);
        anthemNoteGraphics.fillRect(8, 5, 10, 2);
        anthemNoteGraphics.generateTexture('anthem_note', 20, 20);

        // --- ROGUE INQUISITOR ASSETS ---
        const inquisitorHolocronGraphics = this.make.graphics({x: 0, y: 0, add: false} as any);
        inquisitorHolocronGraphics.fillStyle(0x333333, 1);
        inquisitorHolocronGraphics.fillTriangle(15, 0, 30, 30, 0, 30);
        inquisitorHolocronGraphics.lineStyle(2, 0xff0000, 1);
        inquisitorHolocronGraphics.strokeTriangle(15, 0, 30, 30, 0, 30);
        inquisitorHolocronGraphics.fillStyle(0xffffff, 1);
        inquisitorHolocronGraphics.fillCircle(15, 20, 5);
        inquisitorHolocronGraphics.lineStyle(1, 0x000000, 1);
        inquisitorHolocronGraphics.beginPath();
        inquisitorHolocronGraphics.moveTo(15, 0); inquisitorHolocronGraphics.lineTo(20, 10); inquisitorHolocronGraphics.lineTo(10, 20); inquisitorHolocronGraphics.lineTo(15, 30);
        inquisitorHolocronGraphics.strokePath();
        inquisitorHolocronGraphics.generateTexture('inquisitor_holocron', 30, 30);

        const rogueInquisitorGraphics = this.make.graphics({x: 0, y: 0, add: false} as any);
        rogueInquisitorGraphics.fillStyle(0x222222, 1); // Dark body
        rogueInquisitorGraphics.fillRoundedRect(5, 5, 20, 30, 5);
        rogueInquisitorGraphics.fillStyle(0x0000ff, 1); // Blue side (Justice)
        rogueInquisitorGraphics.fillRect(5, 5, 10, 30);
        rogueInquisitorGraphics.fillStyle(0xff0000, 1); // Red side (Sith)
        rogueInquisitorGraphics.fillRect(15, 5, 10, 30);
        rogueInquisitorGraphics.fillStyle(0xffffff, 1); // Visor
        rogueInquisitorGraphics.fillRect(8, 10, 14, 4);
        rogueInquisitorGraphics.generateTexture('rogue_inquisitor', 30, 40);

        // --- INVERTED DIMENSION ASSETS ---
        const dimensionTearGraphics = this.make.graphics({x: 0, y: 0, add: false} as any);
        dimensionTearGraphics.fillStyle(0x800080, 0.5); // Purple aura
        dimensionTearGraphics.fillCircle(20, 20, 18);
        dimensionTearGraphics.fillStyle(0x000000, 1); // Black hole
        dimensionTearGraphics.fillEllipse(20, 20, 10, 25);
        dimensionTearGraphics.lineStyle(2, 0x00ffff, 0.8);
        dimensionTearGraphics.strokeEllipse(20, 20, 12, 27);
        dimensionTearGraphics.generateTexture('dimension_tear', 40, 40);

        // Ancient Scroll
        const scrollGraphics = this.make.graphics({x:0, y:0, add: false} as any);
        scrollGraphics.fillStyle(0xd4af37, 1); // Gold/old paper
        scrollGraphics.fillRect(5, 5, 20, 20);
        scrollGraphics.fillStyle(0x000000, 1); // text
        scrollGraphics.fillRect(8, 8, 14, 2);
        scrollGraphics.fillRect(8, 12, 10, 2);
        scrollGraphics.fillRect(8, 16, 12, 2);
        scrollGraphics.fillStyle(0x8b0000, 1); // Red ribbon/seal
        scrollGraphics.fillCircle(15, 25, 4);
        scrollGraphics.generateTexture('ancient_scroll', 30, 30);

        // Spectral Count (Vampire / Temer / Dooku)
        const countGraphics = this.make.graphics({x:0, y:0, add: false} as any);
        countGraphics.fillStyle(0x111111, 0.9); // Dark cloak
        countGraphics.beginPath();
        countGraphics.moveTo(20, 0);
        countGraphics.lineTo(40, 40);
        countGraphics.lineTo(0, 40);
        countGraphics.closePath();
        countGraphics.fillPath();
        countGraphics.fillStyle(0xcccccc, 1); // Pale face
        countGraphics.fillCircle(20, 10, 6);
        countGraphics.fillStyle(0xff0000, 1); // Red eyes
        countGraphics.fillCircle(18, 9, 2);
        countGraphics.fillCircle(22, 9, 2);
        countGraphics.fillStyle(0x8b0000, 1); // Red collar
        countGraphics.fillTriangle(14, 15, 26, 15, 20, 25);
        countGraphics.generateTexture('spectral_count', 40, 40);

        // Kessel Truffle (Chocolate shop laundering allegory)
        const truffleGraphics = this.make.graphics({ x: 0, y: 0, add: false } as any);
        truffleGraphics.fillStyle(0x4a2e15, 1); // Dark brown
        truffleGraphics.fillCircle(10, 10, 10);
        truffleGraphics.fillStyle(0x2d1c0d, 1); // Darker spots
        truffleGraphics.fillCircle(6, 6, 3);
        truffleGraphics.fillCircle(14, 12, 2);
        truffleGraphics.generateTexture('kessel_truffle', 20, 20);

        // Encrypted Envelope (89k deposit allegory)
        const envelopeGraphics = this.make.graphics({ x: 0, y: 0, add: false } as any);
        envelopeGraphics.fillStyle(0xffffff, 1);
        envelopeGraphics.fillRect(0, 0, 24, 16);
        envelopeGraphics.lineStyle(1, 0x000000, 1);
        envelopeGraphics.strokeRect(0, 0, 24, 16);
        envelopeGraphics.beginPath();
        envelopeGraphics.moveTo(0, 0);
        envelopeGraphics.lineTo(12, 8);
        envelopeGraphics.lineTo(24, 0);
        envelopeGraphics.strokePath();
        envelopeGraphics.fillStyle(0x00ff00, 1); // Green seal
        envelopeGraphics.fillCircle(12, 8, 3);
        envelopeGraphics.generateTexture('encrypted_envelope', 24, 16);

        // Terracotta Filter (Clay filter allegory)
        const filterGraphics = this.make.graphics({ x: 0, y: 0, add: false } as any);
        filterGraphics.fillStyle(0xcc6633, 1); // Terracotta color
        filterGraphics.fillRoundedRect(0, 0, 20, 20, 4); // Top part
        filterGraphics.fillRoundedRect(2, 22, 16, 20, 4); // Bottom part
        filterGraphics.lineStyle(1, 0x000000, 1);
        filterGraphics.beginPath();
        filterGraphics.moveTo(0, 21);
        filterGraphics.lineTo(20, 21); // Separation line
        filterGraphics.strokePath();
        filterGraphics.fillStyle(0xaaaaaa, 1); // Spigot
        filterGraphics.fillRect(8, 35, 4, 6);
        filterGraphics.generateTexture('terracotta_filter', 20, 42);

        // Truth Water (Drop)
        const waterGraphics = this.make.graphics({ x: 0, y: 0, add: false } as any);
        waterGraphics.fillStyle(0x00aaff, 1);
        waterGraphics.beginPath();
        waterGraphics.moveTo(5, 0);
        waterGraphics.lineTo(10, 8);
        waterGraphics.arc(5, 8, 5, 0, Math.PI, false);
        waterGraphics.closePath();
        waterGraphics.fillPath();
        waterGraphics.generateTexture('truth_water', 10, 14);


        // --- Gravedigger Mode Assets ---
        const shovelGraphics = this.make.graphics({ x: 0, y: 0, add: false } as any);
        shovelGraphics.fillStyle(0x8b4513, 1); // Brown handle
        shovelGraphics.fillRect(10, 0, 4, 25);
        shovelGraphics.fillStyle(0xaaaaaa, 1); // Silver blade
        shovelGraphics.fillTriangle(12, 25, 20, 35, 4, 35);
        shovelGraphics.generateTexture('gravedigger_shovel', 24, 35);

        const tombstoneGraphics = this.make.graphics({ x: 0, y: 0, add: false } as any);
        tombstoneGraphics.fillStyle(0x777777, 1); // Grey stone
        tombstoneGraphics.fillRoundedRect(0, 5, 20, 25, 5);
        tombstoneGraphics.fillStyle(0x444444, 1); // Darker base
        tombstoneGraphics.fillRect(0, 25, 20, 5);
        tombstoneGraphics.fillStyle(0x000000, 1); // Cross/Text mark
        tombstoneGraphics.fillRect(8, 10, 4, 10);
        tombstoneGraphics.fillRect(5, 12, 10, 4);
        tombstoneGraphics.generateTexture('space_tombstone', 20, 30);

        // --- Logistics Compass Asset ---
        const logisticsCompassGraphics = this.make.graphics({ x: 0, y: 0, add: false } as any);
        logisticsCompassGraphics.fillStyle(0x000000, 1); // Black base
        logisticsCompassGraphics.fillCircle(15, 15, 15);
        logisticsCompassGraphics.lineStyle(2, 0xff0000, 1); // Red rim
        logisticsCompassGraphics.strokeCircle(15, 15, 14);
        logisticsCompassGraphics.fillStyle(0x00ff00, 1); // Green arrow pointing wrong way
        logisticsCompassGraphics.beginPath(); logisticsCompassGraphics.moveTo(15, 5); logisticsCompassGraphics.lineTo(20, 15); logisticsCompassGraphics.lineTo(10, 15); logisticsCompassGraphics.closePath(); logisticsCompassGraphics.fillPath();
        logisticsCompassGraphics.generateTexture('logistics_compass', 30, 30);

        // Bacta Pouch (Colostomy Bag / Bacta Tank Allegory)
        const bactaPouchGraphics = this.make.graphics({ x: 0, y: 0, add: false } as any);
        bactaPouchGraphics.fillStyle(0xffffff, 0.9); // White plastic bag
        bactaPouchGraphics.fillRoundedRect(5, 5, 20, 25, 4);
        bactaPouchGraphics.fillStyle(0x00ffcc, 0.7); // Bacta fluid inside
        bactaPouchGraphics.fillRoundedRect(7, 10, 16, 18, 2);
        bactaPouchGraphics.lineStyle(1, 0xaaaaaa, 1);
        bactaPouchGraphics.strokeRoundedRect(5, 5, 20, 25, 4);
        bactaPouchGraphics.fillStyle(0xff0000, 1); // Red medical cross/cap
        bactaPouchGraphics.fillRect(13, 0, 4, 5);
        bactaPouchGraphics.generateTexture('bacta_pouch', 30, 35);

        // --- Core Syndicate Assets ---
        const syndicateContractGraphics = this.make.graphics({ x: 0, y: 0, add: false } as any);
        syndicateContractGraphics.fillStyle(0xfff8dc, 1); // Parchment
        syndicateContractGraphics.fillRect(5, 0, 20, 30);
        syndicateContractGraphics.fillStyle(0x8b0000, 1); // Wax seal
        syndicateContractGraphics.fillCircle(20, 25, 4);
        syndicateContractGraphics.fillStyle(0x000000, 1); // Text lines
        syndicateContractGraphics.fillRect(8, 5, 14, 2);
        syndicateContractGraphics.fillRect(8, 10, 10, 2);
        syndicateContractGraphics.fillRect(8, 15, 12, 2);
        syndicateContractGraphics.generateTexture('syndicate_contract', 30, 30);

        const syndicateCruiserGraphics = this.make.graphics({ x: 0, y: 0, add: false } as any);
        syndicateCruiserGraphics.fillStyle(0x333333, 1); // Dark hull
        syndicateCruiserGraphics.beginPath(); syndicateCruiserGraphics.moveTo(25, 0); syndicateCruiserGraphics.lineTo(50, 40); syndicateCruiserGraphics.lineTo(0, 40); syndicateCruiserGraphics.closePath(); syndicateCruiserGraphics.fillPath();
        syndicateCruiserGraphics.fillStyle(0xffd700, 1); // Gold trim (Centrão)
        syndicateCruiserGraphics.fillRect(20, 10, 10, 20);
        syndicateCruiserGraphics.generateTexture('syndicate_cruiser', 50, 40);

        // --- Gastronomic Diplomacy Assets ---
        const skilletGraphics = this.make.graphics({ x: 0, y: 0, add: false } as any);
        skilletGraphics.fillStyle(0x111111, 1); // Black pan
        skilletGraphics.fillCircle(20, 15, 12);
        skilletGraphics.fillRect(0, 12, 10, 4); // Handle
        skilletGraphics.fillStyle(0xff4500, 1); // Thermal glow
        skilletGraphics.fillCircle(20, 15, 6);
        skilletGraphics.generateTexture('thermal_skillet', 35, 30);

        const pattyGraphics = this.make.graphics({ x: 0, y: 0, add: false } as any);
        pattyGraphics.fillStyle(0x4a2e15, 1); // Dark meat color
        pattyGraphics.fillEllipse(15, 10, 12, 8);
        pattyGraphics.fillStyle(0x00ff00, 1); // Kyber green glow inside
        pattyGraphics.fillEllipse(15, 10, 6, 3);
        pattyGraphics.generateTexture('kyber_patty', 30, 20);

        // --- Astro Maintenance Assets (Orbital Painter) ---
        const paintCanGraphics = this.make.graphics({ x: 0, y: 0, add: false } as any);
        paintCanGraphics.fillStyle(0xaaaaaa, 1); // Can body
        paintCanGraphics.fillRect(5, 10, 15, 15);
        paintCanGraphics.fillStyle(0xdddddd, 1); // Label
        paintCanGraphics.fillRect(5, 13, 15, 5);
        paintCanGraphics.fillStyle(0xffffff, 1); // White paint top
        paintCanGraphics.fillEllipse(12, 10, 7, 3);
        paintCanGraphics.generateTexture('astral_paint_can', 25, 30);

        const maintenanceDroneGraphics = this.make.graphics({ x: 0, y: 0, add: false } as any);
        maintenanceDroneGraphics.fillStyle(0x446622, 1); // Olive green drone body (Army vibe)
        maintenanceDroneGraphics.fillRect(5, 5, 20, 15);
        maintenanceDroneGraphics.fillStyle(0x222222, 1); // Base
        maintenanceDroneGraphics.fillRect(7, 20, 16, 5);
        maintenanceDroneGraphics.fillStyle(0xffffff, 1); // Brush
        maintenanceDroneGraphics.fillRect(10, 25, 10, 8);
        maintenanceDroneGraphics.generateTexture('maintenance_drone', 30, 35);

        const laserCurbGraphics = this.make.graphics({ x: 0, y: 0, add: false } as any);
        laserCurbGraphics.fillStyle(0xffffff, 1); // Bright white core
        laserCurbGraphics.fillRect(0, 5, 40, 10);
        laserCurbGraphics.fillStyle(0xdddddd, 0.5); // Outer glow
        laserCurbGraphics.fillRect(0, 0, 40, 20);
        laserCurbGraphics.generateTexture('laser_curb', 40, 20);

        // GLO Decree (Document with yellow/green glow)
        const gloDecreeGraphics = this.make.graphics({x: 0, y: 0, add: false} as any);
        gloDecreeGraphics.fillStyle(0xffff00, 1);
        gloDecreeGraphics.fillRect(5, 0, 20, 30);
        gloDecreeGraphics.lineStyle(2, 0x00ff00, 1);
        gloDecreeGraphics.strokeRect(5, 0, 20, 30);
        gloDecreeGraphics.fillStyle(0x00ff00, 1);
        gloDecreeGraphics.fillRect(8, 5, 14, 2);
        gloDecreeGraphics.fillRect(8, 10, 14, 2);
        gloDecreeGraphics.generateTexture('glo_decree', 30, 30);

        // GLO Cruiser (Massive grey triangle fleet)
        const gloCruiserGraphics = this.make.graphics({x: 0, y: 0, add: false} as any);
        gloCruiserGraphics.fillStyle(0x555555, 1);
        gloCruiserGraphics.fillTriangle(60, 0, 120, 150, 0, 150);
        gloCruiserGraphics.lineStyle(2, 0x00ff00, 1);
        gloCruiserGraphics.strokeTriangle(60, 0, 120, 150, 0, 150);
        gloCruiserGraphics.generateTexture('glo_cruiser', 120, 150);

        // --- Carp Protocol Assets ---
        const royalCarpGraphics = this.make.graphics({ x: 0, y: 0, add: false } as any);
        royalCarpGraphics.fillStyle(0xffa500, 1); // Orange/Gold
        royalCarpGraphics.fillEllipse(15, 10, 15, 8); // Body
        royalCarpGraphics.fillTriangle(0, 10, 5, 5, 5, 15); // Tail
        royalCarpGraphics.fillStyle(0xffffff, 1); // Eye
        royalCarpGraphics.fillCircle(25, 8, 2);
        royalCarpGraphics.generateTexture('royal_carp', 30, 20);

        const monCarpGraphics = this.make.graphics({ x: 0, y: 0, add: false } as any);
        monCarpGraphics.fillStyle(0xff8c00, 1); // Darker Orange
        monCarpGraphics.fillEllipse(20, 15, 20, 12); // Body
        monCarpGraphics.fillTriangle(0, 15, 8, 5, 8, 25); // Tail
        monCarpGraphics.fillStyle(0xffffff, 1); // Eye
        monCarpGraphics.fillCircle(32, 12, 3);
        monCarpGraphics.fillStyle(0x000000, 1); // Pupil
        monCarpGraphics.fillCircle(33, 12, 1);
        monCarpGraphics.generateTexture('mon_carp', 40, 30);


        // Cabinet Dossier (Shadow Cabinet)
        const cabinetDossierGraphics = this.make.graphics({x: 0, y: 0, add: false} as any);
        cabinetDossierGraphics.fillStyle(0x4a0080, 1); // Dark purple folder
        cabinetDossierGraphics.fillRect(5, 5, 20, 25);
        cabinetDossierGraphics.fillStyle(0xffffff, 1); // Paper inside
        cabinetDossierGraphics.fillRect(7, 3, 16, 25);
        cabinetDossierGraphics.lineStyle(1, 0x000000, 1);
        cabinetDossierGraphics.strokeRect(5, 5, 20, 25);
        cabinetDossierGraphics.fillStyle(0xff0000, 1); // Top secret stamp
        cabinetDossierGraphics.fillRect(10, 15, 10, 3);
        cabinetDossierGraphics.generateTexture('cabinet_dossier', 30, 35);

        const goldenCreditGraphics = this.make.graphics({ x: 0, y: 0, add: false } as any);
        goldenCreditGraphics.fillStyle(0xffd700, 1); // Gold
        goldenCreditGraphics.fillCircle(8, 8, 8);
        goldenCreditGraphics.fillStyle(0xdaa520, 1); // Inner rim
        goldenCreditGraphics.fillCircle(8, 8, 5);
        goldenCreditGraphics.generateTexture('golden_credit', 16, 16);

        // Ceiling Breaker / Fiscal Breach
        const breakerGraphics = this.make.graphics({x:0, y:0, add: false} as any);
        breakerGraphics.fillStyle(0xffd700, 1); // Gold base
        breakerGraphics.fillRect(0, 5, 30, 10);
        breakerGraphics.lineStyle(2, 0xff0000, 1); // Red crack
        breakerGraphics.beginPath();
        breakerGraphics.moveTo(5, 0);
        breakerGraphics.lineTo(15, 20);
        breakerGraphics.moveTo(20, 0);
        breakerGraphics.lineTo(25, 20);
        breakerGraphics.strokePath();
        breakerGraphics.generateTexture('ceiling_breaker', 30, 20);

        // Debt Token
        const debtGraphics = this.make.graphics({x:0, y:0, add: false} as any);
        debtGraphics.fillStyle(0xff0000, 1); // Red token
        debtGraphics.fillCircle(10, 10, 10);
        debtGraphics.fillStyle(0xffffff, 1); // White minus sign
        debtGraphics.fillRect(5, 8, 10, 4);
        debtGraphics.generateTexture('debt_token', 20, 20);

        // Phantom Wingman Service Assets
        const phantomLedgerGraphics = this.make.graphics({x:0, y:0, add: false} as any);
        phantomLedgerGraphics.fillStyle(0x444466, 1);
        phantomLedgerGraphics.fillRoundedRect(5, 5, 20, 25, 3);
        phantomLedgerGraphics.fillStyle(0x00ffff, 1);
        phantomLedgerGraphics.fillRect(10, 10, 10, 4);
        phantomLedgerGraphics.fillRect(10, 18, 10, 4);
        phantomLedgerGraphics.generateTexture('phantom_ledger', 30, 35);

        const phantomDroidGraphics = this.make.graphics({x:0, y:0, add: false} as any);
        phantomDroidGraphics.fillStyle(0x222244, 0.8);
        phantomDroidGraphics.fillCircle(15, 15, 12);
        phantomDroidGraphics.lineStyle(2, 0x00ffff, 0.5);
        phantomDroidGraphics.strokeCircle(15, 15, 14);
        phantomDroidGraphics.fillStyle(0x00ffff, 1);
        phantomDroidGraphics.fillCircle(15, 15, 4);
        phantomDroidGraphics.generateTexture('phantom_droid', 30, 30);
        const protocolBadgeGraphics = this.make.graphics({x:0, y:0, add: false} as any);
        protocolBadgeGraphics.fillStyle(0xd4af37, 1);
        protocolBadgeGraphics.fillRect(5, 10, 20, 15);
        protocolBadgeGraphics.fillStyle(0xffffff, 1);
        protocolBadgeGraphics.fillRect(10, 5, 10, 5);
        protocolBadgeGraphics.generateTexture('protocol_badge', 30, 30);

        const protocolInterpreterGraphics = this.make.graphics({x:0, y:0, add: false} as any);
        protocolInterpreterGraphics.fillStyle(0xd4af37, 1);
        protocolInterpreterGraphics.fillCircle(15, 15, 15);
        protocolInterpreterGraphics.fillStyle(0x000000, 1);
        protocolInterpreterGraphics.fillCircle(10, 12, 3);
        protocolInterpreterGraphics.fillCircle(20, 12, 3);
        protocolInterpreterGraphics.generateTexture('protocol_interpreter', 30, 30);

        const untraceableShipGraphics = this.make.graphics({x: 0, y: 0, add: false} as any);
        untraceableShipGraphics.fillStyle(0x333333, 1);
        untraceableShipGraphics.fillTriangle(15, 0, 0, 40, 30, 40); // Stealthy triangle ship
        untraceableShipGraphics.generateTexture('untraceable_ship', 30, 40);

        // --- Burger Flipper Mechanic ---
        const diplomaticBurgerGraphics = this.make.graphics({x: 0, y: 0, add: false} as any);
        diplomaticBurgerGraphics.fillStyle(0x8b4513, 1); // Brown patty
        diplomaticBurgerGraphics.fillCircle(15, 15, 12);
        diplomaticBurgerGraphics.fillStyle(0x00ff00, 1); // Lettuce
        diplomaticBurgerGraphics.fillRect(2, 12, 26, 4);
        diplomaticBurgerGraphics.fillStyle(0xffff00, 1); // Cheese
        diplomaticBurgerGraphics.fillRect(5, 16, 20, 3);
        diplomaticBurgerGraphics.generateTexture('diplomatic_burger', 30, 30);

        const thermalSpatulaGraphics = this.make.graphics({x: 0, y: 0, add: false} as any);
        thermalSpatulaGraphics.fillStyle(0x888888, 1); // Metal blade
        thermalSpatulaGraphics.fillRect(0, 0, 20, 15);
        thermalSpatulaGraphics.fillStyle(0xff4500, 1); // Glowing edge
        thermalSpatulaGraphics.fillRect(0, 0, 20, 3);
        thermalSpatulaGraphics.fillStyle(0x000000, 1); // Handle
        thermalSpatulaGraphics.fillRect(8, 15, 4, 15);
        thermalSpatulaGraphics.generateTexture('thermal_spatula', 20, 30);

        // Vitality Holocron
        const vitalityHolocronGraphics = this.make.graphics({ x: 0, y: 0, add: false } as any);
        vitalityHolocronGraphics.lineStyle(2, 0x00ff00, 1); // Green glowing lines
        vitalityHolocronGraphics.strokeRect(5, 5, 20, 20); // Cube shape
        vitalityHolocronGraphics.fillStyle(0x00ff00, 0.4);
        vitalityHolocronGraphics.fillRect(5, 5, 20, 20);
        vitalityHolocronGraphics.generateTexture('vitality_holocron', 30, 30);

        // Cartel Jewel
        const cartelJewelGraphics = this.make.graphics({ x: 0, y: 0, add: false } as any);
        cartelJewelGraphics.lineStyle(2, 0x00ffff, 1);
        cartelJewelGraphics.strokePoints([{x: 10, y: 0}, {x: 20, y: 10}, {x: 10, y: 20}, {x: 0, y: 10}, {x: 10, y: 0}]);
        cartelJewelGraphics.generateTexture('cartel_jewel', 20, 20);

        // Customs Inquisitor
        const inquisitorGraphics = this.make.graphics({ x: 0, y: 0, add: false } as any);
        inquisitorGraphics.fillStyle(0xff0000, 1);
        inquisitorGraphics.fillCircle(30, 30, 30);
        inquisitorGraphics.fillStyle(0x000000, 1);
        inquisitorGraphics.fillCircle(30, 30, 15);
        inquisitorGraphics.generateTexture('customs_inquisitor', 60, 60);

        // Diplomatic Escort (FAB allegory)
        const diplomaticEscortGraphics = this.make.graphics({ x: 0, y: 0, add: false } as any);
        diplomaticEscortGraphics.fillStyle(0xffffff, 1); // White body
        diplomaticEscortGraphics.fillRoundedRect(0, 10, 50, 15, 5); // Fuselage
        diplomaticEscortGraphics.fillStyle(0x009c3b, 1); // Green stripe
        diplomaticEscortGraphics.fillRect(5, 15, 40, 2);
        diplomaticEscortGraphics.fillStyle(0xffdf00, 1); // Yellow stripe
        diplomaticEscortGraphics.fillRect(5, 17, 40, 2);
        diplomaticEscortGraphics.fillStyle(0x888888, 1); // Wings
        diplomaticEscortGraphics.fillTriangle(20, 10, 30, 0, 35, 10); // Top wing
        diplomaticEscortGraphics.fillTriangle(20, 25, 30, 35, 35, 25); // Bottom wing
        diplomaticEscortGraphics.generateTexture('diplomatic_escort', 50, 35);

        // Spice Canister (39kg allegory)
        const spiceCanisterGraphics = this.make.graphics({ x: 0, y: 0, add: false } as any);
        spiceCanisterGraphics.fillStyle(0xffffff, 1); // White powder block
        spiceCanisterGraphics.fillRect(0, 0, 16, 12);
        spiceCanisterGraphics.lineStyle(1, 0x888888, 1); // Tape lines
        spiceCanisterGraphics.strokeRect(0, 0, 16, 12);
        spiceCanisterGraphics.beginPath();
        spiceCanisterGraphics.moveTo(8, 0);
        spiceCanisterGraphics.lineTo(8, 12);
        spiceCanisterGraphics.strokePath();
        spiceCanisterGraphics.generateTexture('spice_canister', 16, 12);

        // Phantom Cloner (The Clone Army / Funcionário Fantasma Allegory)
        const phantomClonerGraphics = this.make.graphics({ x: 0, y: 0, add: false } as any);
        phantomClonerGraphics.fillStyle(0x88ccff, 1); // Light blue spectral tint
        phantomClonerGraphics.fillCircle(15, 15, 10);
        phantomClonerGraphics.lineStyle(2, 0xffffff, 1);
        phantomClonerGraphics.strokeCircle(15, 15, 12);
        phantomClonerGraphics.fillStyle(0xffffff, 0.8);
        phantomClonerGraphics.fillTriangle(10, 20, 20, 20, 15, 10);
        phantomClonerGraphics.generateTexture('phantom_cloner', 30, 30);

        // Phantom Clone Ship
        const phantomCloneShipGraphics = this.make.graphics({ x: 0, y: 0, add: false } as any);
        // Base triangle shape like the player ship
        phantomCloneShipGraphics.lineStyle(2, 0x88ccff, 1);
        phantomCloneShipGraphics.beginPath();
        phantomCloneShipGraphics.moveTo(20, 5);
        phantomCloneShipGraphics.lineTo(5, 35);
        phantomCloneShipGraphics.lineTo(35, 35);
        phantomCloneShipGraphics.closePath();
        phantomCloneShipGraphics.strokePath();
        phantomCloneShipGraphics.fillStyle(0x88ccff, 0.4);
        phantomCloneShipGraphics.fillPath();
        phantomCloneShipGraphics.fillStyle(0xffffff, 0.8);
        phantomCloneShipGraphics.fillCircle(20, 25, 4);
        phantomCloneShipGraphics.generateTexture('phantom_clone_ship', 40, 40);


        // Satellite Dish
        const satelliteGraphics = this.make.graphics({x:0, y:0, add: false} as any);
        satelliteGraphics.lineStyle(2, 0xaaaaaa);
        satelliteGraphics.strokeCircle(15, 10, 10);
        satelliteGraphics.fillStyle(0xdddddd, 1);
        satelliteGraphics.fillCircle(15, 10, 10);
        satelliteGraphics.fillStyle(0x00ff00, 1);
        satelliteGraphics.fillCircle(15, 10, 3);
        satelliteGraphics.fillStyle(0x888888, 1);
        satelliteGraphics.fillRect(13, 20, 4, 10);
        satelliteGraphics.generateTexture('satellite_dish', 30, 30);

        // Broadcaster Drone
        const droneGraphics = this.make.graphics({x:0, y:0, add: false} as any);
        droneGraphics.fillStyle(0x444444, 1);
        droneGraphics.fillRoundedRect(0, 5, 20, 10, 3);
        droneGraphics.fillStyle(0x00ff00, 1); // Green light
        droneGraphics.fillCircle(10, 10, 3);
        droneGraphics.lineStyle(2, 0x888888);
        droneGraphics.beginPath();
        droneGraphics.moveTo(5, 5);
        droneGraphics.lineTo(0, -5);
        droneGraphics.moveTo(15, 5);
        droneGraphics.lineTo(20, -5);
        droneGraphics.strokePath();
        droneGraphics.generateTexture('broadcaster_drone', 20, 20);

        // Broadcast Wave
        const broadcasterWaveGraphics = this.make.graphics({x:0, y:0, add: false} as any);
        broadcasterWaveGraphics.lineStyle(3, 0x00ff00, 0.5);
        broadcasterWaveGraphics.strokeCircle(50, 50, 48);
        broadcasterWaveGraphics.generateTexture('broadcast_wave', 100, 100);

        // Analog Printer
        const analogPrinterGraphics = this.make.graphics({x:0, y:0, add: false} as any);
        analogPrinterGraphics.fillStyle(0xcccccc, 1);
        analogPrinterGraphics.fillRect(0, 0, 40, 30);
        analogPrinterGraphics.fillStyle(0x888888, 1);
        analogPrinterGraphics.fillRect(5, 5, 30, 20);
        analogPrinterGraphics.fillStyle(0x333333, 1);
        analogPrinterGraphics.fillRect(5, 20, 30, 5); // paper slot
        analogPrinterGraphics.generateTexture('analog_printer', 40, 30);

        // Audit Receipt (very wide to cover the screen)
        const auditReceiptGraphics = this.make.graphics({x:0, y:0, add: false} as any);
        auditReceiptGraphics.fillStyle(0xffffff, 1);
        auditReceiptGraphics.fillRect(0, 0, 1080, 200); // We will stretch it vertically in the service
        auditReceiptGraphics.lineStyle(2, 0xdddddd, 1);
        for(let i=10; i<200; i+=20) {
            auditReceiptGraphics.beginPath();
            auditReceiptGraphics.moveTo(0, i);
            auditReceiptGraphics.lineTo(1080, i);
            auditReceiptGraphics.strokePath();
        }
        auditReceiptGraphics.generateTexture('audit_receipt', 1080, 200);

        // Tatooine Farofa Protocol
        const sandRationGraphics = this.make.graphics({ x: 0, y: 0, add: false } as any);
        sandRationGraphics.fillStyle(0xffff00, 1);
        sandRationGraphics.fillEllipse(15, 15, 15, 10);
        sandRationGraphics.generateTexture('sand_ration', 30, 30);

        const sandParticleGraphics = this.make.graphics({ x: 0, y: 0, add: false } as any);
        sandParticleGraphics.fillStyle(0xffffaa, 1);
        sandParticleGraphics.fillRect(0, 0, 5, 5);
        sandParticleGraphics.generateTexture('sand_particle', 5, 5);

        // Fiscal Paradise (Offshore Account) Allegory
        const offshoreAccountGraphics = this.make.graphics({ x: 0, y: 0, add: false } as any);
        offshoreAccountGraphics.fillStyle(0x00aaff, 1); // Blue folder
        offshoreAccountGraphics.fillRect(5, 5, 20, 15);
        offshoreAccountGraphics.fillStyle(0xffffff, 1); // Document inside
        offshoreAccountGraphics.fillRect(8, 2, 14, 8);
        offshoreAccountGraphics.generateTexture('offshore_account', 30, 30);

        const taxHavenShieldGraphics = this.make.graphics({ x: 0, y: 0, add: false } as any);
        taxHavenShieldGraphics.lineStyle(3, 0x00aaff, 0.8);
        taxHavenShieldGraphics.strokeCircle(15, 15, 12);
        taxHavenShieldGraphics.fillStyle(0x00aaff, 0.3);
        taxHavenShieldGraphics.fillCircle(15, 15, 12);
        taxHavenShieldGraphics.generateTexture('tax_haven_shield', 30, 30);

        const unreportedAssetsGraphics = this.make.graphics({ x: 0, y: 0, add: false } as any);
        unreportedAssetsGraphics.fillStyle(0xffd700, 1); // Gold coin
        unreportedAssetsGraphics.fillCircle(10, 10, 8);
        unreportedAssetsGraphics.fillStyle(0x000000, 1);
        unreportedAssetsGraphics.fillRect(8, 5, 4, 10); // $ sign lines
        unreportedAssetsGraphics.generateTexture('unreported_assets', 20, 20);

        // Militia Enforcer Allegory
        const militiaBadgeGraphics = this.make.graphics({ x: 0, y: 0, add: false } as any);
        militiaBadgeGraphics.fillStyle(0x333333, 1); // Dark badge
        militiaBadgeGraphics.fillCircle(15, 15, 10);
        militiaBadgeGraphics.lineStyle(2, 0xff0000, 1); // Red outline
        militiaBadgeGraphics.strokeCircle(15, 15, 10);
        militiaBadgeGraphics.generateTexture('militia_badge', 30, 30);

        const militiaEnforcerGraphics = this.make.graphics({ x: 0, y: 0, add: false } as any);
        militiaEnforcerGraphics.fillStyle(0x333333, 1); // Dark ship body
        militiaEnforcerGraphics.fillTriangle(20, 0, 0, 40, 40, 40);
        militiaEnforcerGraphics.fillStyle(0xff0000, 1); // Red stripes
        militiaEnforcerGraphics.fillRect(18, 10, 4, 20);
        militiaEnforcerGraphics.generateTexture('militia_enforcer', 40, 40);

        // Credit Relay Allegory (PIX / Quantum Transfer)
        const creditRelayGraphics = this.make.graphics({ x: 0, y: 0, add: false } as any);
        creditRelayGraphics.fillStyle(0x00ff88, 0.2); // Outer glow
        creditRelayGraphics.fillCircle(20, 20, 20);
        creditRelayGraphics.fillStyle(0x00ff88, 1); // Inner diamond
        creditRelayGraphics.beginPath();
        creditRelayGraphics.moveTo(20, 5);
        creditRelayGraphics.lineTo(35, 20);
        creditRelayGraphics.lineTo(20, 35);
        creditRelayGraphics.lineTo(5, 20);
        creditRelayGraphics.closePath();
        creditRelayGraphics.fillPath();
        creditRelayGraphics.lineStyle(2, 0xffffff, 1);
        creditRelayGraphics.strokePath();
        creditRelayGraphics.generateTexture('credit_relay', 40, 40);

        // Procedural art: ships (selected skin), characters and Brazilian maps
        generateCharacterArt(this);
        generateMapArt(this);
        applySkin(this, StorageService.getState().selectedSkin);

        document.getElementById('boot-loader')?.remove();
        this.scene.start('TitleScene');
    }
}
