import Phaser from 'phaser';

export class SurpriseService {
    static init(scene: Phaser.Scene) {
        // Attach to the scene's update loop or provide helper functions
    }

    static triggerCloroShield(scene: Phaser.Scene, player: any, duration: number = 8000) {
        // Subtle nod: A preventative green shield that provides invincibility
        player.setTint(0x00ff00);
        scene.cameras.main.flash(300, 0, 255, 0);

        (scene as any).isUnbreakable = true;
        (scene as any).createFloatingText(player.x, player.y, "SHIELD IMMUNITY!", '#00ff00', 30);

        // Emit healing pulses during the duration
        const pulseEvent = scene.time.addEvent({
            delay: 1000,
            repeat: Math.floor(duration / 1000) - 1,
            callback: () => {
                if (!player.active) return;
                // Minor heal or score bump
                (scene as any).score += 50;
                if ((scene as any).scoreText) (scene as any).scoreText.setText(`SCORE: ${(scene as any).score}`);

                // Visual pulse
                const circle = scene.add.circle(player.x, player.y, 10, 0x00ff00, 0.5);
                scene.tweens.add({
                    targets: circle,
                    scale: 5,
                    alpha: 0,
                    duration: 500,
                    onComplete: () => circle.destroy()
                });
            }
        });

        scene.time.delayedCall(duration, () => {
            player.clearTint();
            (scene as any).isUnbreakable = false;
            pulseEvent.remove();
        });
    }

    static spawnTalkey(scene: Phaser.Scene, enemiesGroup: Phaser.Physics.Arcade.Group, x: number) {
        // Subtle nod: A communicator drone that emits disruptive waves
        const enemy = enemiesGroup.get(x, -50, 'talkey');
        if (enemy) {
            enemy.setActive(true);
            enemy.setVisible(true);
            enemy.setVelocityY(150);
            (enemy as any).isTalkey = true;
            (enemy as any).lastShot = scene.time.now + Phaser.Math.Between(500, 2000);
        }
    }

    static updateTalkeys(scene: Phaser.Scene, enemiesGroup: Phaser.Physics.Arcade.Group, soundwaves: Phaser.Physics.Arcade.Group, player: any) {
        enemiesGroup.children.each((enemy: any) => {
            if (enemy.active && enemy.isTalkey) {
                // Sway horizontally
                enemy.setVelocityX(Math.sin(scene.time.now / 300) * 100);

                // Shoot soundwaves
                if (scene.time.now > enemy.lastShot) {
                    const wave = soundwaves.get(enemy.x, enemy.y + 20, 'soundwave');
                    if (wave) {
                        wave.setActive(true);
                        wave.setVisible(true);
                        scene.physics.moveToObject(wave, player, 250);
                        // Rotate wave to face player
                        wave.rotation = Phaser.Math.Angle.Between(enemy.x, enemy.y, player.x, player.y) + Math.PI / 2;
                    }
                    enemy.lastShot = scene.time.now + 2500;
                    (scene as any).createFloatingText(enemy.x, enemy.y - 30, "AFFIRMATIVE?", '#00ffff', 16);
                }
            }
            return true;
        });
    }

    static hitSoundwave(scene: Phaser.Scene, player: any, wave: any) {
        wave.destroy();
        // Push the player backwards
        player.y += 50;
        if (player.y > scene.scale.height - 50) {
            player.y = scene.scale.height - 50;
        }
        scene.cameras.main.shake(100, 0.01);
        (scene as any).createFloatingText(player.x, player.y, "DISRUPTED!", '#ff0000', 20);
    }

    static fireGoldenShower(scene: Phaser.Scene, boss: any, projectilesGroup: Phaser.Physics.Arcade.Group) {
        // Subtle nod: A widespread burst of golden energy
        (scene as any).createFloatingText(boss.x, boss.y + 50, "AURORA BURST!", '#ffd700', 30);
        scene.cameras.main.flash(200, 255, 215, 0);

        for (let i = 0; i < 15; i++) {
            const angle = Phaser.Math.Between(45, 135); // Shoot downwards
            const speed = Phaser.Math.Between(200, 400);

            const proj = projectilesGroup.get(boss.x, boss.y + 50, 'golden_drop');
            if (proj) {
                proj.setActive(true);
                proj.setVisible(true);
                proj.setTint(0xffd700);
                scene.physics.velocityFromAngle(angle, speed, proj.body.velocity);
            }
        }
    }

    static spawnTractor(scene: Phaser.Scene, tractorGroup: Phaser.Physics.Arcade.Group, player: any) {
        // Subtle nod: A massive harvester sweeps the area
        (scene as any).createFloatingText(scene.scale.width / 2, scene.scale.height / 2, "HEAVY MACHINERY INBOUND!", '#00ff00', 40);

        const tractor = tractorGroup.get(-100, player.y, 'tractor');
        if (tractor) {
            tractor.setActive(true);
            tractor.setVisible(true);
            tractor.setScale(2); // Make it big
            tractor.setVelocityX(300);
            tractor.setDepth(20);

            // It will be cleaned up when it leaves screen
            scene.time.delayedCall(10000, () => {
                if (tractor.active) tractor.destroy();
            });
        }
    }

    static summonAlliedCruiser(scene: Phaser.Scene, player: any, enemiesGroup: Phaser.Physics.Arcade.Group, powerupsGroup: Phaser.Physics.Arcade.Group) {
        // Subtle nod: A Star Destroyer shaped ally summoned by signaling the sky
        (scene as any).createFloatingText(scene.scale.width / 2, scene.scale.height / 2, "EXTRATERRESTRIAL CONTACT ESTABLISHED!", '#00ff00', 30);
        scene.cameras.main.flash(500, 0, 255, 0);

        const cruiser = scene.add.sprite(scene.scale.width / 2, -150, 'allied_cruiser');
        cruiser.setDepth(30);

        scene.tweens.add({
            targets: cruiser,
            y: 150,
            duration: 3000,
            ease: 'Power2',
            onComplete: () => {
                // Drop rations
                for (let i = 0; i < 3; i++) {
                    const ration = powerupsGroup.get(cruiser.x + Phaser.Math.Between(-50, 50), cruiser.y, 'condensed_milk');
                    if (ration) {
                        ration.setActive(true);
                        ration.setVisible(true);
                        ration.body.reset(cruiser.x + Phaser.Math.Between(-50, 50), cruiser.y);
                        ration.setVelocityY(100);
                        ration.type = 'ration';
                    }
                }

                // Destroy all enemies on screen
                scene.cameras.main.shake(500, 0.05);
                enemiesGroup.children.each((enemy: any) => {
                    if (enemy.active) {
                        (scene as any).createExplosion(enemy.x, enemy.y);
                        enemy.setActive(false);
                        enemy.setVisible(false);
                        enemy.body.enable = false;
                    }
                    return true;
                });

                scene.tweens.add({
                    targets: cruiser,
                    y: -200,
                    duration: 2000,
                    delay: 2000,
                    ease: 'Power2',
                    onComplete: () => {
                        cruiser.destroy();
                    }
                });
            }
        });
    }
}
