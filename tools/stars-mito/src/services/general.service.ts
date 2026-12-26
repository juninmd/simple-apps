import Phaser from 'phaser';

export class GeneralService {
    static activateMourningStar(scene: Phaser.Scene, player: any, enemiesGroup: Phaser.Physics.Arcade.Group) {
        (scene as any).createFloatingText(player.x, player.y - 40, "THE GENERAL'S COMMAND!", '#ffff00', 30);
        scene.cameras.main.flash(500, 255, 255, 0);

        // Turn all currently active enemies into "allies"
        enemiesGroup.children.each((enemy: any) => {
            if (enemy.active && enemy.y > 0 && enemy.y < scene.scale.height) {
                this.convertEnemyToAlly(scene, enemy);
            }
            return true;
        });

        // Add a temporary aura/effect to the player
        player.setTint(0xffff00);
        player.setData('isSpecialTinted', true);

        scene.time.delayedCall(5000, () => {
            player.setData('isSpecialTinted', false);
            if (!(scene as any).isUnbreakable && !(scene as any).invertedControls) {
                player.clearTint();
            }
        });
    }

    private static convertEnemyToAlly(scene: Phaser.Scene, enemy: any) {
        // Change appearance
        enemy.setTint(0x00ff00);

        // Reverse direction
        enemy.setVelocityY(-300);

        // Tag as converted so it doesn't hurt the player (handled in GameScene overlap logic by checking this flag or we can just change its physics group,
        // but easier to just add a flag for the 150 line limit approach).
        enemy.setData('isAlly', true);

        // Let it shoot upwards once or twice
        scene.time.delayedCall(500, () => {
            if (enemy.active) {
                const bullet = (scene as any).bullets.get(enemy.x, enemy.y - 20, 'bullet');
                if (bullet) {
                    bullet.setActive(true);
                    bullet.setVisible(true);
                    bullet.setVelocityY(-600);
                    bullet.setTint(0x00ff00);
                }
            }
        });

        // Destroy after it leaves the screen
        scene.time.delayedCall(3000, () => {
            if (enemy.active) {
                enemy.destroy();
                (scene as any).score += 50;
                if ((scene as any).scoreText) (scene as any).scoreText.setText(`SCORE: ${(scene as any).score}`);
            }
        });
    }
}
