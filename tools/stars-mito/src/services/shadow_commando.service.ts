import Phaser from 'phaser';

export class ShadowCommandoService {
    static activate(scene: Phaser.Scene, player: Phaser.Physics.Arcade.Sprite, commandos: Phaser.Physics.Arcade.Group) {
        scene.cameras.main.flash(300, 139, 0, 0); // Dark red flash

        // Add floating text directly since we can't easily reference createFloatingText statically without casting
        const t = scene.add.text(player.x, player.y - 30, "THE PHANTOM COMMANDO!", {
            fontSize: '25px', color: '#ff0000', fontStyle: 'bold', stroke: '#000', strokeThickness: 3
        }).setOrigin(0.5);

        scene.tweens.add({
            targets: t,
            y: player.y - 80,
            alpha: 0,
            duration: 1500,
            onComplete: () => t.destroy()
        });

        // Spawn 2 commandos
        for (let i = 0; i < 2; i++) {
            const sideOffset = i === 0 ? -50 : 50;
            const commando = commandos.get(player.x + sideOffset, player.y + 50, 'shadow_commando');
            if (commando) {
                commando.setActive(true);
                commando.setVisible(true);
                commando.body.enable = true;

                // State properties
                (commando as any).sideOffset = sideOffset;
                (commando as any).lastShot = 0;
                (commando as any).expiresAt = scene.time.now + 15000; // 15 seconds
                (commando as any).sweepPhase = i * Math.PI; // Offset phase
            }
        }
    }

    static update(scene: Phaser.Scene, commandos: Phaser.Physics.Arcade.Group, player: Phaser.Physics.Arcade.Sprite, blasters: Phaser.Physics.Arcade.Group, time: number) {
        commandos.getChildren().slice().forEach((commandoObj) => {
            const commando = commandoObj as Phaser.Physics.Arcade.Sprite;
            if (commando.active) {
                const cAny = commando as any;

                // Check expiration
                if (time > cAny.expiresAt) {
                    commando.destroy();
                    return;
                }

                // Movement: Hover ahead of player and sweep horizontally
                const targetY = player.y - 150;
                // Sweep using a sine wave
                cAny.sweepPhase += 0.003 * scene.game.loop.delta;
                const sweepOffset = Math.sin(cAny.sweepPhase) * 100;
                const targetX = player.x + cAny.sideOffset + sweepOffset;

                // Smooth follow
                scene.physics.moveTo(commando, targetX, targetY, 300);

                // Firing logic
                if (time > cAny.lastShot) {
                    const blaster = blasters.get(commando.x, commando.y - 20, 'shadow_blaster');
                    if (blaster) {
                        blaster.setActive(true);
                        blaster.setVisible(true);
                        blaster.body.enable = true;

                        // Slightly angle the shots outwards or straight up
                        // We will shoot straight up for easier piercing mechanics
                        blaster.setVelocityY(-600);
                        blaster.setVelocityX(Math.sin(cAny.sweepPhase) * 100);
                        // Rotate to match velocity
                        blaster.rotation = Math.atan2(blaster.body.velocity.y, blaster.body.velocity.x) + Math.PI/2;
                    }
                    cAny.lastShot = time + 400; // Fast fire rate
                }
            }
            return true;
        });

        // Cleanup blasters off-screen
        // Cleanup blasters off-screen
        blasters.getChildren().slice().forEach((blasterObj) => {
            const blaster = blasterObj as Phaser.Physics.Arcade.Sprite;
            if (blaster.active && blaster.y < -50) {
                blaster.destroy();
            }
        });
    }

    static hitEnemy(scene: Phaser.Scene, blaster: Phaser.Physics.Arcade.Sprite, enemy: Phaser.Physics.Arcade.Sprite) {
        if (blaster.active && enemy.active) {
            enemy.destroy();
            // Blaster pierces, so we don't destroy it here

            // Add a small hit effect or text
            const t = scene.add.text(enemy.x, enemy.y, "PURGED", {
                fontSize: '12px', color: '#ff0000', fontStyle: 'bold', stroke: '#000', strokeThickness: 2
            }).setOrigin(0.5);
            scene.tweens.add({ targets: t, y: enemy.y - 20, alpha: 0, duration: 500, onComplete: () => t.destroy() });

            // Note: score incrementing could be done here if we pass the GameScene instance,
            // but typical piercing logic in this game often relies on GameScene handling the score directly.
            // For modularity, we just destroy the enemy. GameScene can handle points via a specific overlap if needed.
        }
    }
}
