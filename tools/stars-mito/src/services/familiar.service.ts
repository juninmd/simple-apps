import Phaser from 'phaser';

export class FamiliarService {
    static triggerFamiliarMode(scene: Phaser.Scene, player: any) {
        if ((scene as any).isFamiliarMode || (scene as any).isGatorMode || (scene as any).isTitanMode || (scene as any).isSpeederMode) return;

        (scene as any).isFamiliarMode = true;

        // Save original texture and size to restore later
        const originalTexture = player.texture.key;
        const originalWidth = player.body.width;
        const originalHeight = player.body.height;

        player.setTexture('familiar_pet');
        player.body.setSize(40, 40); // Size of the familiar pet

        (scene as any).createFloatingText(player.x, player.y - 40, "CORE PET!", '#ff69b4', 30);
        scene.cameras.main.flash(300, 255, 105, 180); // Pinkish flash

        // Visual Aura
        const aura = scene.add.circle(player.x, player.y, 80, 0xff69b4, 0.3);
        scene.physics.add.existing(aura);

        const auraEvent = scene.time.addEvent({
            delay: 16,
            loop: true,
            callback: () => {
                if (!player.active) {
                    auraEvent.remove();
                    aura.destroy();
                    return;
                }
                aura.x = player.x;
                aura.y = player.y;

                // Pacify nearby enemies
                (scene as any).enemies.getChildren().forEach((enemy: any) => {
                    if (enemy.active) {
                        const dist = Phaser.Math.Distance.Between(player.x, player.y, enemy.x, enemy.y);
                        if (dist < 100 && !enemy.isPacified) {
                            enemy.isPacified = true;
                            enemy.setTint(0xff69b4); // Turn them pink

                            // Make them drop credits instead of doing damage or moving aggressively
                            const dropCredits = scene.time.addEvent({
                                delay: 500,
                                loop: true,
                                callback: () => {
                                    if (enemy.active && player.active) {
                                        (scene as any).creditsScore += 10;
                                        if ((scene as any).creditsText) (scene as any).creditsText.setText(`CREDITS: ${(scene as any).creditsScore}`);
                                        (scene as any).createFloatingText(enemy.x, enemy.y, "+10", '#ffd700', 14);
                                    } else {
                                        dropCredits.remove();
                                    }
                                }
                            });

                            // Slow them down and make them drift away
                            enemy.setVelocityY(50);
                            enemy.setVelocityX((enemy.x > player.x ? 1 : -1) * 20);
                        }
                    }
                });
            }
        });

        scene.time.delayedCall(10000, () => {
            if (player && player.active) {
                player.setTexture(originalTexture);
                player.body.setSize(originalWidth, originalHeight);
                (scene as any).isFamiliarMode = false;
                (scene as any).createFloatingText(player.x, player.y - 40, "MODE ENDED", '#aaaaaa', 20);
            }
            auraEvent.remove();
            aura.destroy();
        });
    }
}
