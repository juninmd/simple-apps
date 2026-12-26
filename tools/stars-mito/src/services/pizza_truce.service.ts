import Phaser from 'phaser';

export class PizzaTruceService {
    static activate(scene: Phaser.Scene, player: Phaser.Physics.Arcade.Sprite, pizzaSlicesGroup: Phaser.Physics.Arcade.Group, enemyGroups: Phaser.Physics.Arcade.Group[], projectilesGroup: Phaser.Physics.Arcade.Group) {
        (scene as any).createFloatingText(player.x, player.y - 40, "PROTOCOL: ENDS IN PIZZA!", '#ffcc00', 30);
        scene.cameras.main.flash(500, 255, 204, 0);

        let convertedCount = 0;

        // Convert enemies
        for (const group of enemyGroups) {
            if (!group) continue;
            group.children.each((enemyObj) => {
                const enemy = enemyObj as Phaser.Physics.Arcade.Sprite;
                if (enemy && enemy.active) {
                    this.spawnSlice(scene, pizzaSlicesGroup, enemy.x, enemy.y);
                    enemy.destroy();
                    convertedCount++;
                }
                return true;
            });
        }

        // Convert projectiles
        if (projectilesGroup) {
            projectilesGroup.children.each((projObj) => {
                const proj = projObj as Phaser.Physics.Arcade.Sprite;
                if (proj && proj.active) {
                    this.spawnSlice(scene, pizzaSlicesGroup, proj.x, proj.y);
                    proj.destroy();
                    convertedCount++;
                }
                return true;
            });
        }

        if (convertedCount > 0) {
            (scene as any).createFloatingText(player.x, player.y, `CONVERTED ${convertedCount} THREATS!`, '#ffffff', 25);
        }
    }

    private static spawnSlice(scene: Phaser.Scene, group: Phaser.Physics.Arcade.Group, x: number, y: number) {
        const slice = group.get(x, y, 'pizza_slice');
        if (slice) {
            slice.setActive(true);
            slice.setVisible(true);
            scene.physics.add.existing(slice);
            slice.body.enable = true;
            slice.setVelocity(Phaser.Math.Between(-50, 50), Phaser.Math.Between(50, 150));
            // Rotate randomly over time
            scene.tweens.add({
                targets: slice,
                angle: 360,
                duration: 2000,
                repeat: -1
            });
            // Cleanup
            scene.time.delayedCall(10000, () => {
                if (slice && slice.active) slice.destroy();
            });
        }
    }

    static collectSlice(scene: Phaser.Scene, player: Phaser.Physics.Arcade.Sprite, slice: Phaser.Physics.Arcade.Sprite) {
        if (!slice.active || !player.active) return;

        slice.destroy();
        (scene as any).score += 100;
        if ((scene as any).scoreText) {
            (scene as any).scoreText.setText(`SCORE: ${(scene as any).score}`);
        }
        (scene as any).createFloatingText(player.x, player.y - 20, "+100 (TASTY!)", '#ffcc00', 15);
    }
}
