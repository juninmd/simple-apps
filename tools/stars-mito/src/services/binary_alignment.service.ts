import Phaser from 'phaser';

export class BinaryAlignmentService {
    public static activate(scene: Phaser.Scene, player: any, cyanLasers: Phaser.Physics.Arcade.Group, magentaLasers: Phaser.Physics.Arcade.Group) {
        if ((scene as any).isBinaryAlignmentActive) return;
        (scene as any).isBinaryAlignmentActive = true;

        // Visual feedback
        player.setTint(0x00ffff);
        scene.cameras.main.flash(500, 255, 255, 255);

        if ((scene as any).createFloatingText) {
            (scene as any).createFloatingText(player.x, player.y - 40, "BINARY FORCE ALIGNMENT!", '#ff00ff', 25);
        }

        const tintEvent = scene.time.addEvent({
            delay: 100,
            callback: () => {
                if (player.active) {
                    player.setTint(player.tintTopLeft === 0x00ffff ? 0xff00ff : 0x00ffff);
                }
            },
            loop: true
        });

        scene.time.delayedCall(10000, () => {
            (scene as any).isBinaryAlignmentActive = false;
            if (player && player.active && !(scene as any).isTitanMode && !(scene as any).isGatorMode) {
                player.clearTint();
            }
            tintEvent.destroy();
            if ((scene as any).createFloatingText) {
                (scene as any).createFloatingText(player.x, player.y - 40, "ALIGNMENT FADING...", '#ffffff', 20);
            }
        });
    }

    public static fire(scene: Phaser.Scene, player: Phaser.Physics.Arcade.Sprite, cyanLasers: Phaser.Physics.Arcade.Group, magentaLasers: Phaser.Physics.Arcade.Group, time: number) {
        const cyan = cyanLasers.get(player.x - 15, player.y - 40, 'bullet');
        const magenta = magentaLasers.get(player.x + 15, player.y - 40, 'bullet');

        if (cyan && magenta) {
            cyan.setActive(true).setVisible(true);
            magenta.setActive(true).setVisible(true);

            cyan.body.enable = true;
            magenta.body.enable = true;

            cyan.setTint(0x00ffff);
            magenta.setTint(0xff00ff);

            cyan.setScale(1.5);
            magenta.setScale(1.5);

            cyan.setVelocityY(-800);
            magenta.setVelocityY(-800);

            cyan.setData('startX', cyan.x);
            magenta.setData('startX', magenta.x);
            cyan.setData('spawnTime', time);
            magenta.setData('spawnTime', time);

            // They pierce through enemies, so we don't destroy them on hit
            (cyan as any).isPiercing = true;
            (magenta as any).isPiercing = true;
        }
    }

    public static update(scene: Phaser.Scene, cyanLasers: Phaser.Physics.Arcade.Group, magentaLasers: Phaser.Physics.Arcade.Group, time: number) {
        const updateHelix = (laser: any) => {
            if (laser && laser.active) {
                const elapsed = time - laser.getData('spawnTime');
                const startX = laser.getData('startX');
                // Sine wave motion for helix effect
                laser.x = startX + Math.sin(elapsed * 0.01) * 30;

                if (laser.y < -50) {
                    laser.destroy();
                }
            }
        };

        cyanLasers.children.each((laser: any) => {
            updateHelix(laser);
            return true;
        });

        magentaLasers.children.each((laser: any) => {
            updateHelix(laser);
            return true;
        });
    }

    public static hitEnemy(scene: Phaser.Scene, projectile: any, enemy: any) {
        if (enemy.active && projectile.active) {
            enemy.destroy();
            // Piercing weapon, don't destroy projectile
            scene.cameras.main.shake(50, 0.01);
            if ((scene as any).createFloatingText) {
                (scene as any).createFloatingText(enemy.x, enemy.y, "BINARY STRIKE!", projectile.tintTopLeft === 0x00ffff ? '#00ffff' : '#ff00ff');
            }
            (scene as any).score += 200 * ((scene as any).isInvertedDimension ? 3 : 1);
            if (!(scene as any).isCorporateCreditActive && (scene as any).scoreText) {
                (scene as any).scoreText.setText(`SCORE: ${(scene as any).score}`);
            }
        }
    }

    public static hitProjectile(scene: Phaser.Scene, laser: any, proj: any) {
        if (proj && proj.active && laser && laser.active) {
            proj.destroy();
        }
    }
}
