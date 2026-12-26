import Phaser from 'phaser';

export class BillionaireSatelliteService {
    static activate(scene: Phaser.Scene, player: Phaser.Physics.Arcade.Sprite, satellitesGroup: Phaser.Physics.Arcade.Group) {
        const anyScene = scene as any;
        if (anyScene.isSatelliteShieldActive) return;

        anyScene.isSatelliteShieldActive = true;

        if (typeof anyScene.createFloatingText === 'function') {
            try {
                anyScene.createFloatingText(player.x, player.y - 40, "STARLINK SHIELD DEPLOYED!", '#00aaff', 25);
            } catch(e) {}
        }

        // Flash screen
        scene.cameras.main.flash(300, 0, 170, 255);

        // Spawn a row of satellites above the player
        const numSatellites = 7;
        const spacing = 40;
        const startX = player.x - ((numSatellites - 1) * spacing) / 2;

        for (let i = 0; i < numSatellites; i++) {
            const satellite = satellitesGroup.get(startX + (i * spacing), player.y - 80, 'satellite_link');
            if (satellite) {
                satellite.setActive(true);
                satellite.setVisible(true);
                satellite.body.enable = true;
                satellite.body.immovable = true;

                // Track offset from player
                satellite.offsetX = (i * spacing) - ((numSatellites - 1) * spacing) / 2;
                satellite.offsetY = -80;

                // Animate entry
                scene.tweens.add({
                    targets: satellite,
                    y: player.y - 120,
                    duration: 500,
                    yoyo: true,
                    repeat: -1,
                    ease: 'Sine.easeInOut'
                });
            }
        }

        // Effect lasts for 12 seconds
        scene.time.delayedCall(12000, () => {
            anyScene.isSatelliteShieldActive = false;

            // Destroy satellites
            satellitesGroup.children.each((satellite: any) => {
                if (satellite && satellite.active) {
                    scene.tweens.add({
                        targets: satellite,
                        y: -100,
                        duration: 1000,
                        onComplete: () => {
                            satellite.destroy();
                        }
                    });
                }
                return true;
            });

            if (typeof anyScene.createFloatingText === 'function') {
                try {
                    anyScene.createFloatingText(player.x, player.y - 40, "SHIELD RECALLED", '#00aaff', 20);
                } catch(e) {}
            }
        });
    }

    static update(scene: Phaser.Scene, player: Phaser.Physics.Arcade.Sprite, satellitesGroup: Phaser.Physics.Arcade.Group) {
        const anyScene = scene as any;
        if (!anyScene.isSatelliteShieldActive || !player.active) return;

        // Keep satellites relative to player X, but maintain their tweened Y relative base
        satellitesGroup.children.each((satellite: any) => {
            if (satellite && satellite.active) {
                satellite.x = player.x + satellite.offsetX;
                // We let the tween handle the local Y bobbing, but keep it roughly above player
                // Alternatively, just snap X and let Y drift
            }
            return true;
        });
    }

    static handleProjectileCollision(scene: Phaser.Scene, projectile: any, satellite: any) {
        if (!projectile.active || !satellite.active) return;

        const anyScene = scene as any;

        // Destroy projectile
        projectile.destroy();

        // Visual effect on shield
        satellite.setTint(0xffffff);
        scene.time.delayedCall(100, () => {
            if (satellite && satellite.active) satellite.clearTint();
        });

        // Small score for blocking
        anyScene.score += 5;
        if (anyScene.scoreText) {
            anyScene.scoreText.setText(`SCORE: ${anyScene.score}`);
        }

        if (typeof anyScene.createFloatingText === 'function') {
             try {
                 anyScene.createFloatingText(satellite.x, satellite.y - 10, "BLOCKED!", '#00aaff', 12);
             } catch(e) {}
        }
    }
}
