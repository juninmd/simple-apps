export class AvianService {
    static spawnStrider(scene: any, player: any, striderGroup: any) {
        // Spawn from left or right edge randomly
        const isLeft = Math.random() < 0.5;
        const startX = isLeft ? -50 : scene.scale.width + 50;

        // Spawn at random height
        const startY = Phaser.Math.Between(50, scene.scale.height - 50);

        const strider = striderGroup.get(startX, startY, 'desert_strider');
        if (!strider) return;

        strider.setActive(true);
        strider.setVisible(true);
        strider.setDepth(15);
        strider.setFlipX(!isLeft); // Face the direction it's moving

        // Very fast movement across screen
        const speedX = isLeft ? 600 : -600;

        // Use physics if it has a body, otherwise add one
        if (!strider.body) {
            scene.physics.add.existing(strider);
        }

        strider.body.setAllowGravity(false);
        strider.setVelocity(speedX, 0);

        // Cleanup after a few seconds when it's off-screen
        scene.time.delayedCall(4000, () => {
            if (strider && strider.active) {
                strider.destroy();
            }
        });
    }

    static handleCollision(scene: any, player: any, strider: any) {
        if (!player || !player.active || !strider || !strider.active) return;

        // Strider isn't destroyed, it just keeps running

        if (scene.createFloatingText) {
            scene.createFloatingText(player.x, player.y - 20, "STRIDER PECK!", '#ff0000');
        }

        // Apply knockback
        const isLeft = strider.body.velocity.x > 0;
        const knockbackX = isLeft ? 300 : -300;
        player.setVelocity(knockbackX, Phaser.Math.Between(-100, 100));

        // Strip shields
        if (scene.hasCloroShield) scene.hasCloroShield = false;
        if (player.isImmune) player.isImmune = false;

        // Use GameScene's hitPlayer logic directly (we'll call it if it exists)
        if (scene.hitPlayer) {
            scene.hitPlayer(player, null);
        }
    }
}
