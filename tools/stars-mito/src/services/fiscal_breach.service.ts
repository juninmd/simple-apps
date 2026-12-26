import Phaser from 'phaser';

export class FiscalBreachService {
    static activate(scene: Phaser.Scene, player: Phaser.Physics.Arcade.Sprite) {
        const anyScene = scene as any;
        if (anyScene.isFiscalBreachActive) return;

        anyScene.isFiscalBreachActive = true;
        anyScene.isUnbreakable = true;

        // Massive score penalty (the "cost" of the PEC Kamikaze)
        anyScene.score -= 5000;
        if (anyScene.scoreText) anyScene.scoreText.setText(`SCORE: ${anyScene.score}`);

        anyScene.createFloatingText(player.x, player.y - 40, "FISCAL CEILING BREACHED!", '#ff0000', 30);
        anyScene.createFloatingText(player.x, player.y - 10, "-5000 SCORE (DEBT)", '#ff0000', 25);

        scene.cameras.main.flash(500, 255, 0, 0);
        player.setTint(0xffaa00);

        // Increase speed
        const originalSpeed = anyScene.playerSpeed || 400;
        anyScene.playerSpeed = 600;

        // Fast shooting is handled by anyScene.isImponderable
        const wasImponderable = anyScene.isImponderable;
        anyScene.isImponderable = true; // Gives rapid fire

        scene.time.delayedCall(12000, () => {
            if (player && player.active) {
                anyScene.isFiscalBreachActive = false;
                anyScene.playerSpeed = originalSpeed;
                if (!wasImponderable) anyScene.isImponderable = false;

                // Don't clear unbreakable if in another mode that requires it
                if (!anyScene.isTitanMode && !anyScene.isGatorMode && !anyScene.isHitchhiking && !anyScene.isGravediggerMode) {
                    anyScene.isUnbreakable = false;
                    player.clearTint();
                }
                anyScene.createFloatingText(player.x, player.y, "FISCAL COLLAPSE STABILIZED", '#ffffff', 20);
            }
        });
    }

    static spawnDebtToken(scene: Phaser.Scene, x: number, y: number, debtTokensGroup: Phaser.Physics.Arcade.Group) {
        const token = debtTokensGroup.get(x, y, 'debt_token');
        if (token) {
            token.setActive(true);
            token.setVisible(true);
            token.body.enable = true;

            // Home in on the player to represent inescapable debt!
            const player = (scene as any).player;
            if (player && player.active) {
                scene.physics.moveToObject(token, player, 150);
            } else {
                token.setVelocity(0, 100);
            }

            // Cleanup after a while if not collected
            scene.time.delayedCall(8000, () => {
                if (token && token.active) token.destroy();
            });
        }
    }

    static collectDebtToken(scene: Phaser.Scene, player: any, token: any) {
        token.destroy();
        const anyScene = scene as any;

        anyScene.score -= 500;
        if (anyScene.scoreText) anyScene.scoreText.setText(`SCORE: ${anyScene.score}`);

        anyScene.createFloatingText(player.x, player.y, "DEBT: -500", '#ff0000', 20);
        scene.cameras.main.shake(100, 0.01);
    }
}
