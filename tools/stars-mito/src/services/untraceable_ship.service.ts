import Phaser from 'phaser';

export class UntraceableShipService {
    static activate(scene: Phaser.Scene, player: Phaser.Physics.Arcade.Sprite) {
        if ((scene as any).isUntraceable) return;

        (scene as any).isUntraceable = true;
        (scene as any).isUnbreakable = true; // Stealth makes them invulnerable

        (scene as any).createFloatingText(player.x, player.y - 40, "PARALLEL FLEET ONLINE!", '#555555', 30);
        scene.cameras.main.flash(300, 51, 51, 51); // Dark flash

        // Save original stats
        // High speed modifier flag
        (scene as any).isUntraceableSpeed = true;

        // Visual Transformation
        player.setTexture('untraceable_ship');
        player.body.setSize(30, 40); // Stealthy triangle ship size

        // Timer to revert
        scene.time.delayedCall(12000, () => {
            if (player && player.active) {
                (scene as any).isUntraceable = false;

                // Revert unbreakable unless they have another buff
                if (!(scene as any).isTitanMode && !(scene as any).isHitchhiking && !(scene as any).isImponderable && !(scene as any).isCarbonite && !(scene as any).isSpeederMode && !(scene as any).isVacationing) {
                    (scene as any).isUnbreakable = false;
                }

                (scene as any).isUntraceableSpeed = false;
                player.setTexture('player');
                player.body.setSize(50, 60); // Reset to original size
                (scene as any).createFloatingText(player.x, player.y, "FLEET DISPERSED", '#aaaaaa', 25);
            }
        });
    }

    static hitEnemyPiercing(scene: Phaser.Scene, player: Phaser.Physics.Arcade.Sprite, enemy: Phaser.Physics.Arcade.Sprite) {
        if (!(scene as any).isUntraceable || !enemy.active) return;

        // "Phantom Dossiers" effect: just piercing the enemy
        enemy.destroy();

        (scene as any).score += 200;
        if ((scene as any).scoreText) {
             (scene as any).scoreText.setText(`SCORE: ${(scene as any).score}`);
        }

        (scene as any).createFloatingText(enemy.x, enemy.y, "DOSSIER DELIVERED!", '#555555');
        scene.cameras.main.shake(50, 0.01);
    }
}
