import Phaser from 'phaser';

export class ChancellorService {
    static activateSash(scene: Phaser.Scene, player: Phaser.Physics.Arcade.Sprite, enemiesGroup: Phaser.Physics.Arcade.Group) {
        scene.cameras.main.flash(500, 255, 255, 0); // Yellow flash
        (scene as any).createFloatingText(player.x, player.y - 40, "THE CHANCELLOR's SASH!", '#ffff00', 30);

        let convertedCount = 0;

        // Convert visible enemies
        enemiesGroup.children.each((enemy: any) => {
            if (enemy.active) {
                // Check if on screen
                if (enemy.y > 0 && enemy.y < scene.scale.height && enemy.x > 0 && enemy.x < scene.scale.width) {
                    // Mark as ally
                    enemy.setData('isAlly', true);
                    enemy.setTint(0x00ff00); // Green

                    // Fly upwards
                    enemy.setVelocityY(-Math.abs(enemy.body.velocity.y) - 200);

                    // Optional: remove collisions with player
                    // In game.scene.ts we will add a check: if(enemy.getData('isAlly')) return;

                    convertedCount++;

                    // Grant some score
                    (scene as any).score += 200;
                }
            }
            return true;
        });

        if (convertedCount > 0) {
            (scene as any).scoreText.setText(`SCORE: ${(scene as any).score}`);
            (scene as any).createFloatingText(scene.scale.width/2, scene.scale.height/2, `${convertedCount} ALLIES GAINED!`, '#00ff00', 40);
        }
    }
}
