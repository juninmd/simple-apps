import Phaser from 'phaser';

export class ApathyProtocolService {
    static activate(scene: Phaser.Scene, player: any) {
        const anyScene = scene as any;

        if (anyScene.isApathetic || anyScene.isSeekingAsylum || anyScene.isExiled || anyScene.isGatorMode || anyScene.isSpeederMode) return;

        anyScene.isApathetic = true;
        anyScene.isUnbreakable = true;
        anyScene.isSilenced = true;

        anyScene.createFloatingText(player.x, player.y - 40, "APATHY PROTOCOL ACTIVE!", '#557799', 30);
        scene.cameras.main.flash(300, 100, 150, 200);

        // Force Ghost effect
        player.setTint(0x88aabb);
        player.setAlpha(0.6);

        scene.time.delayedCall(12000, () => {
            if (player && player.active) {
                anyScene.isApathetic = false;

                if (!anyScene.isTitanMode && !anyScene.isHitchhiking && !anyScene.isImponderable && !anyScene.isSeekingAsylum) {
                    anyScene.isUnbreakable = false;
                }

                if (!anyScene.isSeekingAsylum) {
                    anyScene.isSilenced = false;
                }

                player.clearTint();
                player.setAlpha(1);

                anyScene.createFloatingText(player.x, player.y - 40, "APATHY CONCLUDED", '#aaaaaa', 20);
            }
        });
    }

    static handleEnemyEscape(scene: Phaser.Scene, enemyX: number, enemyY: number) {
        const anyScene = scene as any;
        if (anyScene.isApathetic) {
            anyScene.score += 200;
            if (anyScene.scoreText) {
                anyScene.scoreText.setText(`SCORE: ${anyScene.score}`);
            }
            if (anyScene.createFloatingText) {
                anyScene.createFloatingText(enemyX, enemyY, "SO WHAT?", '#ffffff', 16);
                anyScene.createFloatingText(enemyX, enemyY - 20, "+200", '#557799', 14);
            }
        }
    }
}
