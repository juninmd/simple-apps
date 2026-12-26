import Phaser from 'phaser';

export class CursedJewelService {
    static collectJewel(scene: Phaser.Scene, player: Phaser.Physics.Arcade.Sprite, jewel: Phaser.Physics.Arcade.Sprite, customsInquisitors: Phaser.Physics.Arcade.Group) {
        jewel.destroy();
        const anyScene = scene as any;

        anyScene.score += 10000;
        if (anyScene.scoreText) {
            anyScene.scoreText.setText(`SCORE: ${anyScene.score}`);
        }

        if (anyScene.createFloatingText) {
            anyScene.createFloatingText(player.x, player.y, "SMUGGLED WEALTH (+10K)!", '#00ffff', 25);
        }

        scene.cameras.main.flash(300, 0, 255, 255);

        // Spawn the Customs Inquisitor (Receita Federal / Auditor)
        const inquisitor = customsInquisitors.get(scene.scale.width / 2, -100, 'customs_inquisitor');
        if (inquisitor) {
            inquisitor.setActive(true);
            inquisitor.setVisible(true);
            inquisitor.body.enable = true;
            inquisitor.setDepth(20);

            // Inquisitor lives for 20 seconds
            (inquisitor as any).expirationTime = scene.time.now + 20000;

            if (anyScene.createFloatingText) {
                anyScene.createFloatingText(inquisitor.x, 50, "CUSTOMS INQUISITOR DISPATCHED!", '#ff0000', 30);
            }
        }
    }

    static updateInquisitors(scene: Phaser.Scene, customsInquisitors: Phaser.Physics.Arcade.Group, player: Phaser.Physics.Arcade.Sprite) {
        customsInquisitors.children.each((inqObj: any) => {
            const inquisitor = inqObj as Phaser.Physics.Arcade.Sprite;
            if (inquisitor && inquisitor.active) {
                if (scene.time.now > (inquisitor as any).expirationTime) {
                    inquisitor.destroy();
                    const anyScene = scene as any;
                    if (anyScene.createFloatingText) {
                        anyScene.createFloatingText(player.x, player.y, "EVADED CUSTOMS!", '#00ff00', 20);
                    }
                } else {
                    // Relentlessly pursue the player
                    scene.physics.moveToObject(inquisitor, player, 150); // Slow but inevitable
                }
            }
            return true;
        });
    }

    static hitInquisitor(scene: Phaser.Scene, player: Phaser.Physics.Arcade.Sprite, inquisitor: Phaser.Physics.Arcade.Sprite) {
        if (!inquisitor.active) return;

        inquisitor.destroy();
        const anyScene = scene as any;

        // Devastating penalty
        anyScene.score -= 15000;
        if (anyScene.scoreText) {
            anyScene.scoreText.setText(`SCORE: ${anyScene.score}`);
        }

        if (anyScene.createFloatingText) {
            anyScene.createFloatingText(player.x, player.y, "ASSETS SEIZED! (-15K)", '#ff0000', 35);
        }
        scene.cameras.main.shake(500, 0.05);

        // Also do some damage to player if hitPlayer exists
        if (anyScene.hitPlayer) {
            anyScene.hitPlayer(player, inquisitor);
        }
    }
}
