import Phaser from 'phaser';

export class GloDirectiveService {
    static activate(scene: Phaser.Scene, player: any, cruisersGroup: Phaser.Physics.Arcade.Group) {
        const gameScene = scene as any;

        // Display activation text
        gameScene.createFloatingText(player.x, player.y - 40, "GLO DIRECTIVE SIGNED!", '#ffff00', 30);
        gameScene.createFloatingText(player.x, player.y - 20, "AWAITING SALVATION...", '#00ff00', 25);
        scene.cameras.main.flash(1000, 255, 255, 0);
        scene.cameras.main.shake(1500, 0.01);

        // Apply player buffs and debuffs
        const wasUnbreakable = gameScene.isUnbreakable;
        const wasSilenced = gameScene.isSilenced;

        gameScene.isUnbreakable = true;
        gameScene.isSilenced = true;
        player.setTintFill(0xffff00); // Glowing aura

        // Spawn 3 massive GLO cruisers
        const spawns = [
            { x: scene.scale.width * 0.2, y: scene.scale.height + 200 },
            { x: scene.scale.width * 0.5, y: scene.scale.height + 250 },
            { x: scene.scale.width * 0.8, y: scene.scale.height + 200 }
        ];

        const activeCruisers: any[] = [];

        spawns.forEach(pos => {
            const cruiser = cruisersGroup.get(pos.x, pos.y, 'glo_cruiser');
            if (cruiser) {
                cruiser.setActive(true);
                cruiser.setVisible(true);
                cruiser.setDepth(5); // Under most things but visible
                cruiser.body.enable = true;
                // Important: they do NO damage. We just let them fly.
                cruiser.setVelocityY(-30); // Very slow imposing flight
                activeCruisers.push(cruiser);
            }
        });

        // 8 seconds wait... "72 hours"
        scene.time.delayedCall(8000, () => {
            // Restore player state
            if (player && player.active) {
                player.clearTint();
                if (!wasUnbreakable) gameScene.isUnbreakable = false;
                if (!wasSilenced) gameScene.isSilenced = false;
            }

            gameScene.createFloatingText(scene.scale.width / 2, scene.scale.height / 2, "SALVATION CANCELED.", '#ff0000', 40);
            gameScene.createFloatingText(scene.scale.width / 2, scene.scale.height / 2 + 40, "FLEET RETIRING TO GARRISON.", '#ff0000', 30);

            scene.cameras.main.shake(500, 0.02);

            // Cruisers accelerate away
            activeCruisers.forEach(cruiser => {
                if (cruiser && cruiser.active) {
                    cruiser.setVelocityY(-800); // Zoom away
                    // Clean up shortly after
                    scene.time.delayedCall(2000, () => {
                        if (cruiser.active) cruiser.destroy();
                    });
                }
            });
        });
    }
}
