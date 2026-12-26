import Phaser from 'phaser';
import { GameScene } from '../scenes/game.scene';

export class CorporateCreditService {
    static activate(scene: GameScene, player: Phaser.Physics.Arcade.Sprite) {
        if ((scene as any).isCorporateCreditActive) return;

        (scene as any).isCorporateCreditActive = true;
        (scene as any).corporateDebt = 0;

        (scene as any).createFloatingText(player.x, player.y - 40, "EXECUTIVE LINE SECURED!", '#ffd700', 25);
        scene.cameras.main.flash(300, 255, 215, 0);

        player.setTint(0xffd700);

        const anyScene = scene as any;

        // Obfuscate score
        if (anyScene.scoreText) {
            anyScene.scoreText.setText("SCORE: CLASSIFIED");
        }

        scene.time.delayedCall(10000, () => {
            if (player && player.active) {
                anyScene.isCorporateCreditActive = false;
                player.clearTint();

                // Subtract debt from score
                const debt = anyScene.corporateDebt || 0;
                anyScene.score -= debt;

                if (anyScene.scoreText) {
                    anyScene.scoreText.setText(`SCORE: ${anyScene.score}`);
                }

                anyScene.createFloatingText(player.x, player.y - 40, `BILL DUE: -${debt}`, '#ff0000', 25);
                scene.cameras.main.shake(300, 0.02);
            }
        });
    }

    static handleShot(scene: GameScene) {
        if ((scene as any).isCorporateCreditActive) {
            (scene as any).corporateDebt += 50; // Each shot costs 50 score
        }
    }
}
