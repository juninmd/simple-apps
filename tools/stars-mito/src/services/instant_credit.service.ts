import Phaser from 'phaser';

export class InstantCreditService {
    static activate(scene: Phaser.Scene, player: Phaser.Physics.Arcade.Sprite, enemiesGroup: Phaser.Physics.Arcade.Group) {
        if ((scene as any).isInstantCreditActive) return;

        (scene as any).isInstantCreditActive = true;
        scene.cameras.main.flash(400, 0, 255, 128); // Greenish PIX flash

        (scene as any).createFloatingText(player.x, player.y - 40, "QUANTUM TRANSFER PROTOCOL!", '#00ff88', 25);
        (scene as any).createFloatingText(player.x, player.y - 10, "INSTANT SIPHON INITIATED", '#00ff88', 20);

        const enemies = enemiesGroup.getChildren() as Phaser.Physics.Arcade.Sprite[];
        let totalStolen = 0;

        // Visual "net" effect: draw a quick green grid or pulse
        const graphics = scene.add.graphics();
        graphics.lineStyle(2, 0x00ff88, 0.5);
        graphics.strokeRect(0, 0, scene.scale.width, scene.scale.height);
        scene.time.delayedCall(500, () => graphics.destroy());

        enemies.forEach(enemy => {
            if (enemy.active && enemy.body) {
                // Skip bosses or special unbreakable enemies
                if (enemy.texture.key === 'boss' || enemy.texture.key === 'carbonite_block') return;

                const hp = enemy.getData('hp') || 1;
                totalStolen += hp * 100;

                // Create a green orb from enemy to player
                const orb = scene.add.circle(enemy.x, enemy.y, 5, 0x00ff88);
                scene.physics.add.existing(orb);
                if (orb.body) {
                    (orb.body as Phaser.Physics.Arcade.Body).setAllowGravity(false);
                    scene.physics.moveToObject(orb, player, 400);
                }

                // Destroy enemy
                enemy.destroy();

                // Cleanup orb after it reaches player
                scene.time.delayedCall(600, () => {
                    if (orb) orb.destroy();
                });
            }
        });

        if (totalStolen > 0) {
            scene.time.delayedCall(600, () => {
                (scene as any).score += totalStolen;
                if ((scene as any).scoreText) {
                    (scene as any).scoreText.setText(`SCORE: ${(scene as any).score}`);
                }
                (scene as any).createFloatingText(player.x, player.y - 60, `+${totalStolen} CREDITS!`, '#00ff88', 30);
            });
        }

        scene.time.delayedCall(1000, () => {
            (scene as any).isInstantCreditActive = false;
        });
    }
}
