import Phaser from 'phaser';

export class MarketForceService {
    static activateGrip(scene: Phaser.Scene, player: Phaser.Physics.Arcade.Sprite) {
        (scene as any).isInvisibleGripActive = true;
        (scene as any).createFloatingText(player.x, player.y, "THE INVISIBLE HAND!", '#ffd700', 30);

        // Visual feedback
        scene.cameras.main.flash(500, 255, 215, 0); // Golden flash
        player.setTint(0xffd700);

        // Deactivate after 10 seconds
        scene.time.delayedCall(10000, () => {
            (scene as any).isInvisibleGripActive = false;
            // Only clear tint if no other mode is overriding it (e.g. Titan Mode is golden too)
            if (!(scene as any).isTitanMode && !(scene as any).isGatorMode && !(scene as any).isStealthMode && !(scene as any).isImponderable) {
                player.clearTint();
            }
            (scene as any).createFloatingText(player.x, player.y, "GRIP FADED", '#aaaaaa', 20);
        });
    }

    static updateAura(scene: Phaser.Scene, player: Phaser.Physics.Arcade.Sprite, enemyGroups: Phaser.Physics.Arcade.Group[], projectileGroups: Phaser.Physics.Arcade.Group[], time: number) {
        if (!player.active) return;

        const auraRadius = 150;
        const pushForce = 400;

        // Visual pulsing ring around the player (cheap effect using a temporary graphic or particle)
        if (time % 200 < 20) {
            const circle = scene.add.circle(player.x, player.y, auraRadius, 0xffd700, 0.2);
            circle.setDepth(5);
            scene.tweens.add({
                targets: circle,
                scale: 1.2,
                alpha: 0,
                duration: 500,
                onComplete: () => circle.destroy()
            });
        }

        // Push enemies
        enemyGroups.forEach(group => {
            if (!group) return;
            group.children.each((enemy: any) => {
                if (enemy && enemy.active) {
                    const dist = Phaser.Math.Distance.Between(player.x, player.y, enemy.x, enemy.y);
                    if (dist < auraRadius) {
                        const angle = Phaser.Math.Angle.Between(player.x, player.y, enemy.x, enemy.y);
                        // Push away
                        enemy.setVelocityX(Math.cos(angle) * pushForce);
                        enemy.setVelocityY(Math.abs(Math.sin(angle) * pushForce) * -1); // Mostly push up or away
                    }
                }
                return true;
            });
        });

        // Reflect projectiles
        projectileGroups.forEach(group => {
             if (!group) return;
             group.children.each((proj: any) => {
                 if (proj && proj.active) {
                     const dist = Phaser.Math.Distance.Between(player.x, player.y, proj.x, proj.y);
                     if (dist < auraRadius && proj.body.velocity.y > 0) {
                         // Reflect projectile back upwards and turn it friendly/green
                         proj.setVelocityY(-proj.body.velocity.y * 1.5);
                         proj.setTint(0x00ff00);

                         // In a more robust system, we would change its collision group so it hits enemies instead of player
                         // But for simplicity, we can just destroy it if it gets too close again or convert it to a friendly bullet

                         // Spawn a friendly bullet at its place
                         const bullet = (scene as any).bullets.get(proj.x, proj.y, 'bullet');
                         if (bullet) {
                             bullet.setActive(true);
                             bullet.setVisible(true);
                             bullet.setVelocityY(-800);
                             bullet.setTint(0xffd700); // Golden bullet
                         }
                         proj.destroy(); // Destroy original

                         (scene as any).score += 50; // Bonus for reflection
                     }
                 }
                 return true;
             });
        });
    }
}
