import Phaser from 'phaser';

export class ExileService {
    static activate(scene: Phaser.Scene, player: Phaser.Physics.Arcade.Sprite) {
        const anyScene = scene as any;
        // Don't overlap with other major transformations if possible
        if (anyScene.isExiled || anyScene.isGatorMode || anyScene.isTitanMode) return;

        anyScene.isExiled = true;

        // Visual change to look like a Force Ghost
        player.setAlpha(0.5);
        player.setTint(0x88ccff);
        scene.cameras.main.flash(500, 136, 204, 255);

        if (anyScene.createFloatingText) {
            anyScene.createFloatingText(player.x, player.y, "THE UNSEEN STRATEGIST!\n(EXILE MODE)", '#88ccff', 25);
        }

        // Revert after 8 seconds
        scene.time.delayedCall(8000, () => {
            if (player && player.active) {
                anyScene.isExiled = false;
                // Carefully restore alpha/tint considering other possible active states
                if (!anyScene.isStealthMode) {
                    player.setAlpha(1);
                }
                if (!anyScene.isHitchhiking && !anyScene.isUnbreakable && !anyScene.isImponderable && !anyScene.isSilenced) {
                    player.clearTint();
                }
                if (anyScene.createFloatingText) {
                    anyScene.createFloatingText(player.x, player.y, "RETURN FROM EXILE", '#00ff00', 20);
                }
            }
        });
    }
}
