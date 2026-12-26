import Phaser from 'phaser';

export class RebelHelmetService {
    static activate(scene: Phaser.Scene, player: Phaser.Physics.Arcade.Sprite) {
        if ((scene as any).invertedControls) return;

        (scene as any).invertedControls = true;

        (scene as any).createFloatingText(player.x, player.y, "REBEL HELMET: AUTHENTICITY BONUS!", '#00ff00', 25);
        scene.cameras.main.flash(300, 0, 255, 0);

        (scene as any).score += 500;
        if ((scene as any).scoreText) {
            (scene as any).scoreText.setText(`SCORE: ${(scene as any).score}`);
        }

        scene.time.delayedCall(8000, () => {
            if (player && player.active) {
                (scene as any).invertedControls = false;
                (scene as any).createFloatingText(player.x, player.y, "HELMET ADJUSTED!", '#ffffff', 20);
            }
        });
    }
}
