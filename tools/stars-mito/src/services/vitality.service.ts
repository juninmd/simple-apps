import Phaser from 'phaser';

export class VitalityService {
    static activate(scene: Phaser.Scene, player: Phaser.Physics.Arcade.Sprite) {
        if ((scene as any).isVitalityMode) return;

        (scene as any).isVitalityMode = true;

        // Visuals
        (scene as any).createFloatingText(player.x, player.y - 40, "VIGOROUS RESISTANCE!", '#00ff00', 30);
        scene.cameras.main.flash(400, 0, 255, 0); // Green flash
        player.setTint(0x00ff00);

        // Timer to deactivate
        scene.time.delayedCall(10000, () => {
            if (player && player.active) {
                (scene as any).isVitalityMode = false;
                if (!(scene as any).isUnbreakable && !(scene as any).isTitanMode && !(scene as any).isGatorMode && !(scene as any).isAthleticMode) {
                    player.clearTint();
                }
                (scene as any).createFloatingText(player.x, player.y - 40, "VITALITY DEPLETED", '#888888', 20);
            }
        });
    }

    static update(scene: Phaser.Scene, player: Phaser.Physics.Arcade.Sprite) {
        if (!(scene as any).isVitalityMode || !player.active) return;

        // Generate afterimages (ghost trail) if moving
        if (Math.abs(player.body.velocity.x) > 10 || Math.abs(player.body.velocity.y) > 10) {
            // Only generate a ghost every few frames
            if ((scene as any).time.now % 100 < 20) {
                const ghost = scene.add.sprite(player.x, player.y, player.texture.key);
                ghost.setTint(0x00ff00);
                ghost.setAlpha(0.5);
                ghost.setDepth(player.depth - 1);

                scene.tweens.add({
                    targets: ghost,
                    alpha: 0,
                    scale: 1.2,
                    duration: 400,
                    onComplete: () => {
                        ghost.destroy();
                    }
                });
            }
        }
    }

    static handleCollision(scene: Phaser.Scene, player: Phaser.Physics.Arcade.Sprite, threat: Phaser.Physics.Arcade.Sprite) {
        if (!(scene as any).isVitalityMode || !threat.active) return false;

        // Check if threat is a minor projectile/enemy (we can use size, key, or property)
        // If it's a massive threat, maybe don't dodge it
        const isMajorThreat = threat.texture.key === 'stf_probe' || threat.texture.key === 'boss' || threat.texture.key === 'blockade_ship' || threat.texture.key === 'tax_orb' || threat.texture.key === 'desert_strider' || threat.texture.key === 'nebula_whale';

        if (isMajorThreat) {
            return false; // Let the normal hit logic handle it
        }

        // Dodge the threat
        threat.destroy();
        (scene as any).score += 50;
        if ((scene as any).scoreText) {
             (scene as any).scoreText.setText(`SCORE: ${(scene as any).score}`);
        }

        (scene as any).createFloatingText(threat.x, threat.y, "MINOR ANOMALY DISMISSED!", '#00ff00', 16);

        // Return true to indicate the collision was handled and player should not take damage
        return true;
    }
}
