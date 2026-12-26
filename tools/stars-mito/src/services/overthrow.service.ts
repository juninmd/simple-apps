import Phaser from 'phaser';

export class OverthrowService {
    static triggerOverthrow(scene: Phaser.Scene, player: any) {
        (scene as any).createFloatingText(player.x, player.y - 40, "SCOUT JEEP DEPLOYED!", '#00ff00', 30);
        scene.cameras.main.shake(500, 0.02);

        // Spawn Scout Jeep
        const jeep = scene.physics.add.sprite(player.x, scene.scale.height + 50, 'scout_jeep');
        jeep.setVelocityY(-400); // Fast upwards
        jeep.setDepth(25);

        // Emit EMP Shockwaves
        const shockwaveEvent = scene.time.addEvent({
            delay: 200, // Frequent shockwaves
            loop: true,
            callback: () => {
                if (!jeep.active || jeep.y < -50) {
                    shockwaveEvent.remove();
                    if (jeep.active) jeep.destroy();
                    return;
                }

                // Visual Shockwave
                const circle = scene.add.circle(jeep.x, jeep.y, 10, 0x00ffff, 0.5);
                circle.setDepth(24);
                scene.tweens.add({
                    targets: circle,
                    scale: 20, // Huge radius
                    alpha: 0,
                    duration: 500,
                    onComplete: () => circle.destroy()
                });

                // Destroy Enemies (Silencing)
                (scene as any).enemies.getChildren().slice().forEach((enemy: any) => {
                    if (enemy.active && Phaser.Math.Distance.Between(jeep.x, jeep.y, enemy.x, enemy.y) < 200) {
                        (scene as any).createExplosion(enemy.x, enemy.y);
                        enemy.destroy();
                        (scene as any).score += 50;
                        if ((scene as any).scoreText) (scene as any).scoreText.setText(`SCORE: ${(scene as any).score}`);
                    }
                });

                // Destroy "Supreme" obstacles if any (like STF probes or similar)
                if ((scene as any).stfProbes) {
                     (scene as any).stfProbes.getChildren().slice().forEach((probe: any) => {
                         if (probe.active && Phaser.Math.Distance.Between(jeep.x, jeep.y, probe.x, probe.y) < 200) {
                            (scene as any).createExplosion(probe.x, probe.y);
                            probe.destroy();
                            (scene as any).score += 200;
                            if ((scene as any).scoreText) (scene as any).scoreText.setText(`SCORE: ${(scene as any).score}`);
                            (scene as any).createFloatingText(probe.x, probe.y, "OVERTHROWN!", '#ffff00', 20);
                         }
                     });
                }
            }
        });
    }
}
