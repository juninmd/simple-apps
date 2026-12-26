import Phaser from 'phaser';

export class ExecutivePenService {
    static activate(scene: Phaser.Scene, player: Phaser.Physics.Arcade.Sprite, bladesGroup: Phaser.Physics.Arcade.Group) {
        (scene as any).createFloatingText(player.x, player.y, "EXECUTIVE STRIKE!", '#0000ff', 30);
        scene.cameras.main.flash(200, 0, 0, 255);

        const blade = bladesGroup.get(player.x, player.y, 'bic_saber_blade') as Phaser.Physics.Arcade.Sprite;
        if (blade) {
            blade.setActive(true);
            blade.setVisible(true);
            blade.setDepth(15);

            // Link to player
            (blade as any).playerRef = player;
            (blade as any).lifespan = scene.time.now + 8000; // 8 seconds duration

            // Animate spin
            scene.tweens.add({
                targets: blade,
                angle: 360,
                duration: 500,
                repeat: -1
            });
        }
    }

    static update(scene: Phaser.Scene, bladesGroup: Phaser.Physics.Arcade.Group, time: number) {
        bladesGroup.children.each((bladeObj) => {
            const blade = bladeObj as Phaser.Physics.Arcade.Sprite;
            if (!blade.active) return true;

            const player = (blade as any).playerRef as Phaser.Physics.Arcade.Sprite;
            const lifespan = (blade as any).lifespan as number;

            if (!player || !player.active || time > lifespan) {
                blade.destroy();
                return true;
            }

            // Keep blade positioned in front/around player
            blade.setPosition(player.x, player.y - 40);

            return true;
        });
    }

    static hitEnemy(scene: Phaser.Scene, blade: Phaser.Physics.Arcade.Sprite, enemy: Phaser.Physics.Arcade.Sprite) {
        if (!blade.active || !enemy.active) return;

        enemy.destroy();
        (scene as any).createFloatingText(enemy.x, enemy.y, "VETOED!", '#0000ff', 20);

        // Add score
        (scene as any).score += 150;
        if ((scene as any).scoreText) {
            (scene as any).scoreText.setText(`SCORE: ${(scene as any).score}`);
        }
    }
}
