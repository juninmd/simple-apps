import Phaser from 'phaser';

export class CetaceanService {
    static spawnWhale(scene: Phaser.Scene, whaleGroup: Phaser.Physics.Arcade.Group) {
        const x = Phaser.Math.Between(100, scene.scale.width - 100);
        const whale = whaleGroup.get(x, -150, 'nebula_whale');

        if (whale) {
            whale.setActive(true);
            whale.setVisible(true);
            whale.setDepth(15);
            whale.setScale(1.5); // Make it large

            // Slow, majestic drift downwards
            whale.setVelocityY(40);

            // Gentle side-to-side drift
            scene.tweens.add({
                targets: whale,
                x: whale.x + Phaser.Math.Between(-50, 50),
                duration: 4000,
                yoyo: true,
                repeat: -1,
                ease: 'Sine.easeInOut'
            });

            // Cleanup when off screen
            scene.time.delayedCall(30000, () => {
                if (whale && whale.active) {
                    whale.destroy();
                }
            });
        }
    }

    static interact(scene: Phaser.Scene, player: any, whale: any, wardensGroup: Phaser.Physics.Arcade.Group, ambersGroup: Phaser.Physics.Arcade.Group) {
        if (!whale.active) return;

        whale.destroy(); // Whale flees/vanishes upon contact

        const anyScene = scene as any;

        if (anyScene.isSpeederMode) {
            // "Whale Harassment" - Spawn Cosmic Wardens
            if (anyScene.createFloatingText) {
                anyScene.createFloatingText(player.x, player.y - 40, "COSMIC HARASSMENT DETECTED!", '#ff0000', 25);
            }
            scene.cameras.main.flash(300, 255, 0, 0);

            // Spawn 3 Wardens that home in on the player
            for (let i = 0; i < 3; i++) {
                const warden = wardensGroup.get(whale.x + Phaser.Math.Between(-50, 50), whale.y - 100, 'warden_ship');
                if (warden) {
                    warden.setActive(true);
                    warden.setVisible(true);
                    warden.setTint(0xff0000);

                    // Delay before they start chasing
                    scene.time.delayedCall(500, () => {
                        if (warden.active && player.active) {
                            scene.physics.moveToObject(warden, player, 350);
                            warden.rotation = Phaser.Math.Angle.Between(warden.x, warden.y, player.x, player.y) + Math.PI / 2;
                        }
                    });
                }
            }
        } else {
            // Peaceful encounter - drop Kyber Amber
            if (anyScene.createFloatingText) {
                anyScene.createFloatingText(player.x, player.y - 40, "PEACEFUL ENCOUNTER", '#00ff00', 20);
            }

            const amber = ambersGroup.get(whale.x, whale.y, 'kyber_amber');
            if (amber) {
                amber.setActive(true);
                amber.setVisible(true);
                amber.setVelocityY(100);

                // Add a small rotation to the amber
                scene.tweens.add({
                    targets: amber,
                    angle: 360,
                    duration: 2000,
                    repeat: -1
                });
            }
        }
    }

    static collectAmber(scene: Phaser.Scene, player: any, amber: any) {
        if (!amber.active) return;
        amber.destroy();

        const anyScene = scene as any;
        anyScene.score += 500;
        if (anyScene.scoreText) {
            anyScene.scoreText.setText(`SCORE: ${anyScene.score}`);
        }

        if (anyScene.createFloatingText) {
            anyScene.createFloatingText(player.x, player.y, "KYBER AMBER +500", '#ffd700');
        }

        // Small heal/flash
        scene.cameras.main.flash(200, 255, 215, 0);
    }
}