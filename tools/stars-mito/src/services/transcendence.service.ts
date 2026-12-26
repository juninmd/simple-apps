import Phaser from 'phaser';

export class TranscendenceService {
    static checkWaitTime(scene: Phaser.Scene, player: any, delta: number, cursors: any, isFiring: boolean) {
        if (!player || !player.active || (scene as any).bossActive) return;

        // Ensure variables exist on the scene object to track wait time
        if (typeof (scene as any).transcendenceTimer === 'undefined') {
            (scene as any).transcendenceTimer = 0;
            (scene as any).hasTranscended = false;
        }

        if ((scene as any).hasTranscended) return;

        // Check if player is completely still and not firing
        const isMoving = cursors.left.isDown || cursors.right.isDown || cursors.up.isDown || cursors.down.isDown || scene.input.activePointer.isDown;

        if (isMoving || isFiring) {
            // Reset timer
            (scene as any).transcendenceTimer = 0;

            // Cleanup any visual indicators if present
            if ((scene as any).transcendenceText) {
                (scene as any).transcendenceText.destroy();
                (scene as any).transcendenceText = null;
            }
        } else {
            // Increment timer
            (scene as any).transcendenceTimer += delta;

            // Show indicator
            if ((scene as any).transcendenceTimer > 3000) {
                const timeLeft = Math.max(0, 7.2 - ((scene as any).transcendenceTimer / 1000)).toFixed(1);

                if (!(scene as any).transcendenceText) {
                    (scene as any).transcendenceText = scene.add.text(player.x, player.y + 40, '', {
                        fontSize: '16px', color: '#ffffff', stroke: '#000000', strokeThickness: 2
                    }).setOrigin(0.5).setDepth(100);
                }

                (scene as any).transcendenceText.setText(`AWAITING ORDERS... ${timeLeft}s`);
                (scene as any).transcendenceText.setPosition(player.x, player.y + 40);
            }

            // Trigger transcendence at 7.2 seconds
            if ((scene as any).transcendenceTimer >= 7200) {
                this.activateTranscendence(scene, player);
            }
        }
    }

    static activateTranscendence(scene: Phaser.Scene, player: any) {
        (scene as any).hasTranscended = true;

        if ((scene as any).transcendenceText) {
            (scene as any).transcendenceText.destroy();
            (scene as any).transcendenceText = null;
        }

        // Visual flash and text
        scene.cameras.main.flash(1000, 255, 255, 255);
        (scene as any).createFloatingText(scene.scale.width / 2, scene.scale.height / 2, "THE 72-HOUR REVELATION!", '#ffffff', 40);

        // Screen clear
        if ((scene as any).enemies) {
            (scene as any).enemies.getChildren().slice().forEach((enemy: any) => {
                if (enemy && enemy.active) {
                    (scene as any).createExplosion ? (scene as any).createExplosion(enemy.x, enemy.y) : null;
                    enemy.destroy();
                    (scene as any).score += 500;
                }
            });
        }

        // Clear hazards
        const hazards = [(scene as any).fakeNewsGroup, (scene as any).gavels, (scene as any).soundwaves, (scene as any).taxOrbs, (scene as any).rockets];
        hazards.forEach(group => {
            if (group) {
                group.getChildren().slice().forEach((hazard: any) => {
                    if (hazard && hazard.active) hazard.destroy();
                });
            }
        });

        if ((scene as any).scoreText) (scene as any).scoreText.setText(`SCORE: ${(scene as any).score}`);

        // Grants Invincibility buff
        (scene as any).isUnbreakable = true;
        player.setTint(0xffffff);

        scene.time.delayedCall(10000, () => {
            if (player && player.active) {
                (scene as any).isUnbreakable = false;
                player.clearTint();
                (scene as any).hasTranscended = false; // Allow doing it again later
                (scene as any).transcendenceTimer = 0;
            }
        });
    }
}
