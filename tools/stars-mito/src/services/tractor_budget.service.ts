import Phaser from 'phaser';
import { GameScene } from '../scenes/game.scene';

export class TractorBudgetService {
    static activate(scene: GameScene, player: Phaser.Physics.Arcade.Sprite, ghostTractors: Phaser.Physics.Arcade.Group) {
        (scene as any).createFloatingText(player.x, player.y, "SECRET BUDGET AUTHORIZED!", '#00ff00', 25);
        scene.cameras.main.flash(300, 0, 255, 0);

        // Spawn massive ghost hitboxes (Tratoraço / Orçamento Secreto)
        for (let i = 0; i < 3; i++) {
            const x = (scene.scale.width / 4) * (i + 1);
            // using the tractor sprite but scaled massively and slightly transparent
            const tractor = ghostTractors.get(x, scene.scale.height + 200, 'tractor');
            if (tractor) {
                tractor.setActive(true);
                tractor.setVisible(true);
                tractor.setAlpha(0.2); // "Ghost" appearance
                tractor.setScale(10, 20); // Massive scale

                tractor.body.enable = true;
                const body = tractor.body as Phaser.Physics.Arcade.Body;
                body.setAllowGravity(false);
                body.setVelocityY(-400); // Fly upwards fast

                // Cleanup after a while
                scene.time.delayedCall(5000, () => {
                    if (tractor && tractor.active) {
                        tractor.destroy();
                    }
                });
            }
        }
    }

    static updateGhostTractors(scene: GameScene, ghostTractors: Phaser.Physics.Arcade.Group) {
        ghostTractors.children.each((tractor: any) => {
            if (tractor && tractor.active) {
                // If it goes off top screen, destroy
                if (tractor.y < -500) {
                    tractor.destroy();
                }
            }
            return true;
        });
    }

    static hitEnemy(scene: GameScene, tractor: Phaser.Physics.Arcade.Sprite, enemy: any) {
        if (!enemy || !enemy.active) return;

        // Massive ghost fleet instant destroy
        enemy.destroy();
        (scene as any).score += 50;
        if ((scene as any).scoreText) (scene as any).scoreText.setText(`SCORE: ${(scene as any).score}`);

        // Create impact effect
        const explosion = scene.add.circle(enemy.x, enemy.y, 40, 0x00ff00, 0.5);
        scene.tweens.add({
            targets: explosion,
            scale: 2,
            alpha: 0,
            duration: 300,
            onComplete: () => explosion.destroy()
        });
    }
}
