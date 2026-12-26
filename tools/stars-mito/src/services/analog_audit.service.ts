import Phaser from 'phaser';

export class AnalogAuditService {
    static activate(scene: Phaser.Scene, player: Phaser.Physics.Arcade.Sprite, auditReceipts: Phaser.Physics.Arcade.Group) {
        const anyScene = scene as any;
        if (anyScene.createFloatingText) {
            anyScene.createFloatingText(player.x, player.y - 40, "ANALOG AUDITING PROTOCOL!", '#ffffff', 25);
        }

        // Flash screen
        scene.cameras.main.flash(500, 255, 255, 255);

        // Spawn the receipt at the top of the screen
        const receipt = auditReceipts.get(scene.scale.width / 2, 0, 'audit_receipt');

        if (receipt) {
            receipt.setActive(true);
            receipt.setVisible(true);
            receipt.setDepth(15);
            receipt.setAlpha(0.9);

            // It spans the whole width, and initially is small vertically, then grows
            receipt.setDisplaySize(scene.scale.width, 10);

            // Physics
            const body = receipt.body as Phaser.Physics.Arcade.Body;
            body.enable = true;
            body.setImmovable(true);
            // Size the physics body to match the display size
            body.setSize(scene.scale.width, 10);

            receipt.setVelocityY(80); // Move down slowly

            // Setup metadata for update loop
            receipt.setData('isAuditReceipt', true);
            receipt.setData('growthRate', 80); // How fast it grows vertically
            receipt.setData('maxLength', scene.scale.height * 0.8); // Max length
            receipt.setData('expirationTime', scene.time.now + 15000); // 15 seconds duration
        }
    }

    static update(scene: Phaser.Scene, auditReceipts: Phaser.Physics.Arcade.Group, enemies: Phaser.Physics.Arcade.Group, bullets: Phaser.Physics.Arcade.Group, time: number) {
        const anyScene = scene as any;

        auditReceipts.children.each((receipt: any) => {
            if (receipt && receipt.active && receipt.getData('isAuditReceipt')) {
                // Grow the receipt until max length
                const currentHeight = receipt.displayHeight;
                const maxLength = receipt.getData('maxLength');

                if (currentHeight < maxLength) {
                    // Approximate growth to match velocity, so top stays at y=0 roughly
                    receipt.setDisplaySize(scene.scale.width, currentHeight + (receipt.getData('growthRate') / 60));
                    receipt.body.setSize(scene.scale.width, receipt.displayHeight);
                    // Adjust y position to keep top at 0 while it grows
                    receipt.y = receipt.displayHeight / 2;
                }

                // Check expiration
                if (time > receipt.getData('expirationTime')) {
                    // "Tear" the paper - let it fall off
                    receipt.setVelocityY(400);
                    if (receipt.y > scene.scale.height + receipt.displayHeight) {
                        receipt.destroy();
                    }
                    return true;
                }

                // Crush Enemies
                scene.physics.overlap(receipt, enemies, (rec, enemy: any) => {
                    if (enemy.active) {
                        if (anyScene.createExplosion) {
                            anyScene.createExplosion(enemy.x, enemy.y);
                        }
                        if (anyScene.createFloatingText) {
                            anyScene.createFloatingText(enemy.x, enemy.y, "+1 AUDITED", '#00ff00', 16);
                        }
                        anyScene.score += 200;
                        enemy.destroy();
                        if (anyScene.scoreText) {
                            anyScene.scoreText.setText(`SCORE: ${anyScene.score}`);
                        }
                    }
                });

                // Crush Enemy Bullets (we assume 'bullets' passed here is actually enemyBullets or we handle it in GameScene)
                scene.physics.overlap(receipt, bullets, (rec, bullet: any) => {
                    if (bullet.active) {
                        bullet.destroy();
                    }
                });

                // Player Pushback
                // This is handled in GameScene via a collider, but we can do an overlap here
                if (anyScene.player && anyScene.player.active) {
                    scene.physics.overlap(receipt, anyScene.player, (rec, player: any) => {
                        // Push player down without damage
                        player.y += 5;
                        if (player.y > scene.scale.height - 20) {
                            player.y = scene.scale.height - 20;
                        }
                    });
                }
            }
            return true;
        });
    }
}
