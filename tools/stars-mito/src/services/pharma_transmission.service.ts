import Phaser from 'phaser';

export class PharmaTransmissionService {
    static spawn(scene: Phaser.Scene, group: Phaser.Physics.Arcade.Group) {
        const anyScene = scene as any;
        if (anyScene.ignoredPharmaCount === undefined) anyScene.ignoredPharmaCount = 0;

        const x = Phaser.Math.Between(50, scene.scale.width - 50);
        const transmission = group.get(x, -50, 'pharma_transmission');
        if (transmission) {
            transmission.setActive(true);
            transmission.setVisible(true);
            transmission.setVelocityY(100);
            transmission.body.enable = true;
            transmission.setTint(0x00ffff); // cyan holo color

            // Add a subtle pulsing effect
            scene.tweens.add({
                targets: transmission,
                alpha: 0.5,
                duration: 500,
                yoyo: true,
                repeat: -1
            });
        }
    }

    static collectTransmission(scene: Phaser.Scene, player: Phaser.Physics.Arcade.Sprite, transmission: Phaser.Physics.Arcade.Sprite) {
        const anyScene = scene as any;
        transmission.destroy();

        anyScene.ignoredPharmaCount = 0; // Reset combo

        if (anyScene.createFloatingText) {
            anyScene.createFloatingText(player.x, player.y, "TRANSMISSION OPENED!", '#ff0000', 20);
        }

        // Apply a penalty: slow and green.
        if (!anyScene.isGatorMode) {
             if (anyScene.createFloatingText) {
                 anyScene.createFloatingText(player.x, player.y + 20, "EXPERIMENTAL SIDE EFFECTS...", '#00ff00', 15);
             }
             player.setTint(0x00ff00);
             anyScene.isSilenced = true; // Can't shoot

             scene.time.delayedCall(4000, () => {
                 if (player.active) {
                     player.clearTint();
                     anyScene.isSilenced = false;
                 }
             });
        }
    }

    static ignoreTransmission(scene: Phaser.Scene, player: Phaser.Physics.Arcade.Sprite, transmission: Phaser.Physics.Arcade.Sprite) {
        const anyScene = scene as any;
        transmission.destroy();

        if (anyScene.ignoredPharmaCount === undefined) anyScene.ignoredPharmaCount = 0;
        anyScene.ignoredPharmaCount += 1;

        const count = anyScene.ignoredPharmaCount;

        // 5 ignored = Natural Immunity. (In real life 53 emails)
        if (count >= 5) {
            anyScene.ignoredPharmaCount = 0;
            this.triggerNaturalImmunity(scene, player);
        } else {
            if (anyScene.createFloatingText) {
                anyScene.createFloatingText(player.x, scene.scale.height - 40, `IGNORED... (${count}/5)`, '#aaaaaa', 20);
            }
        }
    }

    static triggerNaturalImmunity(scene: Phaser.Scene, player: Phaser.Physics.Arcade.Sprite) {
        const anyScene = scene as any;

        if (anyScene.createFloatingText) {
            anyScene.createFloatingText(player.x, player.y, "NATURAL IMMUNITY ACHIEVED!", '#ffd700', 30);
        }
        scene.cameras.main.flash(500, 255, 215, 0);

        anyScene.isUnbreakable = true;
        player.setTint(0xffd700);

        const aura = scene.add.circle(player.x, player.y, 150, 0xffd700, 0.3);
        aura.setDepth(player.depth - 1);

        const updateEvent = scene.time.addEvent({
            delay: 16,
            loop: true,
            callback: () => {
                if (player && player.active) {
                    aura.x = player.x;
                    aura.y = player.y;

                    // Destroy enemies in aura
                    if (anyScene.enemies) {
                        anyScene.enemies.children.each((enemy: any) => {
                            if (enemy && enemy.active && Phaser.Math.Distance.Between(player.x, player.y, enemy.x, enemy.y) < 150) {
                                enemy.destroy();
                                anyScene.score += 100;
                            }
                            return true;
                        });
                    }
                } else {
                    aura.destroy();
                    updateEvent.remove();
                }
            }
        });

        scene.time.delayedCall(15000, () => {
            if (player && player.active) {
                player.clearTint();
                if (!anyScene.isTitanMode && !anyScene.isGatorMode && !anyScene.isSpeederMode && !anyScene.isCarbonite) {
                    anyScene.isUnbreakable = false;
                }
            }
            if (aura.active) aura.destroy();
            updateEvent.remove();

            if (anyScene.createFloatingText && player && player.active) {
                anyScene.createFloatingText(player.x, player.y, "IMMUNITY WANING...", '#aaaaaa', 20);
            }
        });
    }
}
