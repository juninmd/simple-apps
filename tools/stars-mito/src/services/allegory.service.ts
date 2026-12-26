import Phaser from 'phaser';

export class AllegoryService {

    // Picanha Trap - Metaphorical Protein
    static triggerProteinTrap(scene: Phaser.Scene, player: any) {
        // Penalty logic
        (scene as any).score = Math.max(0, (scene as any).score - 500);
        if ((scene as any).scoreText) (scene as any).scoreText.setText(`SCORE: ${(scene as any).score}`);

        // Slow debuff
        (scene as any).gameSpeed = Math.max(50, (scene as any).gameSpeed - 100);

        // Visuals
        player.setTint(0xffa500);
        (scene as any).createFloatingText(player.x, player.y, "METAPHORICAL PROTEIN!", '#ff0000', 20);

        scene.time.delayedCall(3000, () => {
            if (player && player.active) {
                player.clearTint();
                (scene as any).gameSpeed = 200; // Reset to default game speed
                (scene as any).createFloatingText(player.x, player.y, "SPEED RESTORED", '#00ff00', 16);
            }
        });
    }

    // Cadeirada Orbital - Tactical Chair
    static activateOrbitalChair(scene: Phaser.Scene, player: any, activeChairGroup: Phaser.Physics.Arcade.Group) {
        (scene as any).createFloatingText(player.x, player.y, "TACTICAL SEAT DEPLOYED!", '#cccccc', 25);

        // Spawn the orbiting chair in a separate active weapons group, NOT the pickup group
        const chair = activeChairGroup.get(player.x, player.y, 'orbital_chair');
        if (chair) {
            chair.setActive(true);
            chair.setVisible(true);
            chair.setDepth(20);
            chair.body.enable = true; // Make sure physics is on for damage
            (chair as any).orbitAngle = 0;
            (chair as any).isOrbiting = true;

            // Track player for 10 seconds
            const orbitEvent = scene.time.addEvent({
                delay: 16, // ~60fps
                loop: true,
                callback: () => {
                    if (!player.active || !chair.active) {
                        orbitEvent.remove();
                        if (chair.active) chair.destroy();
                        return;
                    }
                    (chair as any).orbitAngle += 0.1;
                    const radius = 60;
                    chair.x = player.x + Math.cos((chair as any).orbitAngle) * radius;
                    chair.y = player.y + Math.sin((chair as any).orbitAngle) * radius;
                    chair.rotation += 0.2; // Spin the chair
                }
            });

            scene.time.delayedCall(10000, () => {
                orbitEvent.remove();
                if (chair && chair.active) chair.destroy();
            });
        }
    }

    // Sigilo de 100 Anos - Classified Archive
    static activateCenturySecrecy(scene: Phaser.Scene, player: any) {
        (scene as any).createFloatingText(player.x, player.y, "CENTURY SECRECY INITIATED!", '#555555', 25);

        // Fog of war effect (UI/mask)
        // We'll use a large black sprite with a hole via render texture.
        const rt = scene.add.renderTexture(0, 0, scene.scale.width, scene.scale.height).setDepth(99);
        rt.fill(0x000000, 0.95);

        // Update function to erase circle around player
        if (!scene.textures.exists('erase_brush')) {
            const eraseBrush = scene.make.graphics({ x: 0, y: 0, add: false } as any);
            eraseBrush.fillStyle(0xffffff, 1);
            eraseBrush.fillCircle(120, 120, 120); // Center in the 240x240 texture
            eraseBrush.generateTexture('erase_brush', 240, 240);
        }

        const updateEvent = scene.time.addEvent({
            delay: 16,
            loop: true,
            callback: () => {
                if (!player.active) {
                    updateEvent.remove();
                    rt.destroy();
                    return;
                }
                rt.clear();
                rt.fill(0x000000, 0.95);
                rt.erase('erase_brush', player.x - 120, player.y - 120);
            }
        });

        // Buffs
        (scene as any).isImponderableMode = true; // High fire rate

        scene.time.delayedCall(10000, () => {
            updateEvent.remove();
            rt.destroy();
            (scene as any).isImponderableMode = false;
            (scene as any).createFloatingText(player.x, player.y, "SECRECY LIFTED!", '#00ff00', 20);
        });
    }

    // General Melancia - Melon Vanguard update
    static hitMelonVanguard(scene: Phaser.Scene, vanguard: any) {
        if ((vanguard as any).isRed) {
            // Take damage
            (vanguard as any).hp -= 1;
            if ((vanguard as any).hp <= 0) {
                (scene as any).createExplosion(vanguard.x, vanguard.y);
                vanguard.destroy();
                (scene as any).score += 500;
                if ((scene as any).scoreText) (scene as any).scoreText.setText(`SCORE: ${(scene as any).score}`);
            }
        } else {
            // Turn red
            (vanguard as any).isRed = true;
            vanguard.setTexture('red_vanguard');
            (scene as any).createFloatingText(vanguard.x, vanguard.y, "CORE REVEALED!", '#ff0000', 20);

            // Start aggressive firing
            (vanguard as any).fireEvent = scene.time.addEvent({
                delay: 800,
                loop: true,
                callback: () => {
                    if (!vanguard.active) {
                        (vanguard as any).fireEvent.remove();
                        return;
                    }
                    const bullet = (scene as any).disinfoPulses.get(vanguard.x, vanguard.y + 20, 'disinfo_pulse');
                    if (bullet) {
                        bullet.setActive(true);
                        bullet.setVisible(true);
                        bullet.setTint(0xff0000);
                        // Aim at player
                        if ((scene as any).player && (scene as any).player.active) {
                            scene.physics.moveToObject(bullet, (scene as any).player, 300);
                        } else {
                            bullet.setVelocityY(300);
                        }
                    }
                }
            });
        }
    }
}