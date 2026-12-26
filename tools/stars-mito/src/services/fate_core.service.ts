import Phaser from 'phaser';

export class FateCoreService {
    static activate(scene: Phaser.Scene, player: Phaser.Physics.Arcade.Sprite, enemyGroups: Phaser.Physics.Arcade.Group[]) {
        const anyScene = scene as any;

        if (anyScene.isFateDeciding || anyScene.isTitanMode || anyScene.isExiled) return;

        anyScene.isFateDeciding = true;

        if (anyScene.createFloatingText) {
            anyScene.createFloatingText(scene.scale.width / 2, scene.scale.height / 2, "DESTINY PROTOCOL INITIATED...", '#ff00ff', 35);
        }
        scene.cameras.main.flash(500, 255, 0, 255);

        // Pause player input but don't disable completely (visual lock)
        player.setVelocity(0, 0);
        player.setTint(0xff00ff);

        // We use the scene's time scale to freeze everything else
        scene.physics.world.timeScale = 0; // completely stop physics update temporarily

        scene.time.delayedCall(2000, () => {
            // Restore physics timescale
            scene.physics.world.timeScale = 1;
            anyScene.isFateDeciding = false;
            player.clearTint();

            // 1 in 3 chance for each outcome
            const roll = Math.random();

            if (roll < 0.33) {
                // Arrest (Detention Ray)
                this.outcomeArrest(scene, player);
            } else if (roll < 0.66) {
                // Defeat (Martyrdom)
                this.outcomeDefeat(scene, player, enemyGroups);
            } else {
                // Victory (Ascension)
                this.outcomeVictory(scene, player);
            }
        });
    }

    private static outcomeArrest(scene: Phaser.Scene, player: Phaser.Physics.Arcade.Sprite) {
        const anyScene = scene as any;
        if (anyScene.createFloatingText) {
            anyScene.createFloatingText(player.x, player.y, "POLITICAL PERSECUTION!", '#0000ff', 30);
        }
        scene.cameras.main.flash(300, 0, 0, 255);

        // Slowed down, silenced, scaled down (Handcuffed/Jailed)
        anyScene.isSilenced = true;
        player.setTint(0x0000ff);
        player.setScale(0.5);

        // But massive points!
        anyScene.score += 5000;
        if (anyScene.scoreText) anyScene.scoreText.setText(`SCORE: ${anyScene.score}`);

        scene.time.delayedCall(5000, () => {
            if (player && player.active) {
                anyScene.isSilenced = false;
                player.setScale(1); // Assuming 1 is default scale
                if (!anyScene.isImponderable && !anyScene.isTitanMode && !anyScene.isGatorMode) {
                    player.clearTint();
                }
                if (anyScene.createFloatingText) {
                    anyScene.createFloatingText(player.x, player.y, "RELEASED ON HABEAS CORPUS!", '#00ff00', 20);
                }
            }
        });
    }

    private static outcomeDefeat(scene: Phaser.Scene, player: Phaser.Physics.Arcade.Sprite, enemyGroups: Phaser.Physics.Arcade.Group[]) {
        const anyScene = scene as any;
        if (anyScene.createFloatingText) {
            anyScene.createFloatingText(player.x, player.y, "MARTYRDOM!", '#ff0000', 40);
        }

        scene.cameras.main.shake(1000, 0.05);
        scene.cameras.main.flash(800, 255, 0, 0);

        // Player takes a hit
        if (anyScene.hitPlayer) {
            anyScene.hitPlayer(player, null);
        }

        // Wipe the screen of enemies
        enemyGroups.forEach(group => {
            if (group) {
                group.getChildren().slice().forEach((enemy: any) => {
                    if (enemy && enemy.active) {
                        if (anyScene.createExplosion) {
                            anyScene.createExplosion(enemy.x, enemy.y);
                        }
                        enemy.destroy();
                        anyScene.score += 50;
                    }
                });
            }
        });
        if (anyScene.scoreText) anyScene.scoreText.setText(`SCORE: ${anyScene.score}`);
    }

    private static outcomeVictory(scene: Phaser.Scene, player: Phaser.Physics.Arcade.Sprite) {
        const anyScene = scene as any;
        if (anyScene.createFloatingText) {
            anyScene.createFloatingText(player.x, player.y, "GLORIOUS ASCENSION!", '#ffd700', 40);
        }

        scene.cameras.main.flash(500, 255, 215, 0);

        anyScene.isUnbreakable = true;
        anyScene.isAscended = true; // Flag for GameScene to double fire rate
        player.setTint(0xffd700);

        const aura = scene.add.circle(player.x, player.y, 60, 0x00ffff, 0.4);
        aura.setDepth(10);

        const updateEvent = scene.time.addEvent({
            delay: 16,
            loop: true,
            callback: () => {
                if (player && player.active) {
                    aura.setPosition(player.x, player.y);
                } else {
                    aura.destroy();
                    updateEvent.remove();
                }
            }
        });

        scene.time.delayedCall(10000, () => {
            if (player && player.active) {
                anyScene.isUnbreakable = false;
                anyScene.isAscended = false;
                if (!anyScene.isTitanMode && !anyScene.isImponderable) {
                    player.clearTint();
                }
            }
            aura.destroy();
            updateEvent.remove();
        });
    }
}
