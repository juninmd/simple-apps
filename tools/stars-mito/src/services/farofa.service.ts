import Phaser from 'phaser';

export class FarofaService {
    static activate(scene: Phaser.Scene, player: Phaser.Physics.Arcade.Sprite) {
        if ((scene as any).isFarofaActive) return;

        (scene as any).isFarofaActive = true;
        (scene as any).farofaTimer = scene.time.now + 10000; // 10 seconds duration
        (scene as any).lastFarofaSpawn = 0;

        (scene as any).createFloatingText(player.x, player.y - 40, "STARDUST FAROFA PROTOCOL!", '#ffff00', 25);
        (scene as any).createFloatingText(player.x, player.y - 10, "COARSE AND ROUGH!", '#ffff00', 20);
        scene.cameras.main.flash(300, 255, 255, 0);

        scene.time.delayedCall(10000, () => {
            (scene as any).isFarofaActive = false;
        });
    }

    static update(scene: Phaser.Scene, player: Phaser.Physics.Arcade.Sprite, particlesGroup: Phaser.Physics.Arcade.Group, time: number) {
        if (!(scene as any).isFarofaActive) return;

        // Spawn a sand particle frequently behind the player
        if (time > (scene as any).lastFarofaSpawn) {
            (scene as any).lastFarofaSpawn = time + 50; // Every 50ms (very dense trail)
            const particle = particlesGroup.get(player.x + Phaser.Math.Between(-15, 15), player.y + Phaser.Math.Between(10, 30), 'sand_particle');

            if (particle) {
                particle.setActive(true);
                particle.setVisible(true);
                particle.setVelocityY(100); // Slow drift down
                particle.setVelocityX(Phaser.Math.Between(-20, 20));
                particle.body.enable = true;

                // Lifetime for particles
                scene.time.delayedCall(3000, () => {
                    if (particle.active) {
                        particle.destroy();
                    }
                });
            }
        }
    }

    static hitEnemy(scene: Phaser.Scene, particle: Phaser.Physics.Arcade.Sprite, enemy: Phaser.Physics.Arcade.Sprite) {
        particle.destroy();

        if (enemy.active) {
            // Apply "irritated" effect
            enemy.setVelocityY(Phaser.Math.Between(-50, 50));
            enemy.setVelocityX(Phaser.Math.Between(-100, 100));

            // Increment angle for spinning
            enemy.angle += 25;
            enemy.setTint(0xffff00);

            // Tick damage logic
            if (!enemy.getData('farofaDamageTimer') || scene.time.now > enemy.getData('farofaDamageTimer')) {
                enemy.setData('farofaDamageTimer', scene.time.now + 200);
                let hp = enemy.getData('hp') || 1;
                hp -= 1;

                if (hp <= 0) {
                    enemy.destroy();
                    (scene as any).score += 150;
                    if ((scene as any).scoreText && !(scene as any).isCorporateCreditActive) {
                        (scene as any).scoreText.setText(`SCORE: ${(scene as any).score}`);
                    }
                    (scene as any).createFloatingText(enemy.x, enemy.y, "OVERWHELMED BY DUST!", '#ffff00', 16);
                } else {
                    enemy.setData('hp', hp);
                }
            }
        }
    }

    static hitProjectile(scene: Phaser.Scene, particle: Phaser.Physics.Arcade.Sprite, projectile: Phaser.Physics.Arcade.Sprite) {
        particle.destroy();
        projectile.destroy();
    }
}
