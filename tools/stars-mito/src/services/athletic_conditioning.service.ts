import Phaser from 'phaser';

export class AthleticConditioningService {
    static activate(scene: Phaser.Scene, player: any) {
        if ((scene as any).isAthleticMode) return;

        (scene as any).isAthleticMode = true;
        (scene as any).athleticDrain = 0;

        (scene as any).createFloatingText(player.x, player.y - 40, "ATHLETIC CONDITIONING!", '#00ff00', 25);
        scene.cameras.main.flash(300, 0, 255, 0);

        player.setTint(0x00ff00);

        // Effect lasts for 15 seconds
        scene.time.delayedCall(15000, () => {
            (scene as any).isAthleticMode = false;
            (scene as any).athleticDrain = 0;
            if (player && player.active) {
                player.clearTint();
                (scene as any).createFloatingText(player.x, player.y - 40, "CONDITIONING FADED", '#ff0000', 20);
            }
        });
    }

    static handleHit(scene: Phaser.Scene, player: any): boolean {
        if (!(scene as any).isAthleticMode) return false;

        // Player is hit, but survives due to athletic history
        // Trigger a "little flu" (gripezinha) minor debuff instead of death

        (scene as any).createFloatingText(player.x, player.y, "MINOR SNIFFLE!", '#ffaa00', 20);

        // Increase score drain penalty temporarily
        (scene as any).athleticDrain = 5; // Drain 5 points per update frame for a short duration

        // Shake camera mildly
        scene.cameras.main.shake(100, 0.01);

        // Minor debuff lasts 2 seconds per hit
        scene.time.delayedCall(2000, () => {
            (scene as any).athleticDrain = 0;
        });

        // Flash orange/yellow
        player.setTintFill(0xffaa00);
        scene.time.delayedCall(150, () => {
            if (player && player.active && (scene as any).isAthleticMode) {
                player.setTint(0x00ff00); // Back to athletic green
            } else if (player && player.active) {
                player.clearTint();
            }
        });

        return true; // Indicates hit was handled and player should not die
    }

    static update(scene: Phaser.Scene, player: any) {
        if ((scene as any).isAthleticMode && (scene as any).athleticDrain > 0 && player && player.active) {
            (scene as any).score = Math.max(0, (scene as any).score - (scene as any).athleticDrain);
            if ((scene as any).scoreText) {
                (scene as any).scoreText.setText(`SCORE: ${(scene as any).score}`);
            }

            // Randomly create "cough" or "sniffle" visual particles/text rarely
            if (Math.random() < 0.05) {
                (scene as any).createFloatingText(player.x + Phaser.Math.Between(-20, 20), player.y + Phaser.Math.Between(-20, 20), "*cough*", '#888888', 10);
            }
        }
    }
}
