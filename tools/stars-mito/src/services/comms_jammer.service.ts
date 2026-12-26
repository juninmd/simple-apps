import Phaser from 'phaser';

export class CommsJammerService {
    static activate(scene: Phaser.Scene, player: Phaser.Physics.Arcade.Sprite) {
        // Subtle nod: The Patriot's Cellphone blocking signals
        (scene as any).createFloatingText(player.x, player.y - 40, "SIGNAL INTERCEPTED!", '#00ff00', 30);
        scene.cameras.main.flash(300, 0, 255, 0);

        // Slow down time slightly for dramatic effect
        (scene as any).physics.world.timeScale = 0.5;

        // Visual EMP shockwave effect
        const shockwave = scene.add.circle(player.x, player.y, 10, 0x00ff00, 0.4);
        scene.tweens.add({
            targets: shockwave,
            scale: 50,
            alpha: 0,
            duration: 1000,
            onComplete: () => shockwave.destroy()
        });

        // Push enemies back and stun them
        const enemiesGroup = (scene as any).enemies as Phaser.Physics.Arcade.Group;
        if (enemiesGroup) {
            enemiesGroup.getChildren().forEach((enemy: any) => {
                if (enemy && enemy.active) {
                    enemy.setVelocityY(-200); // Push back up
                    enemy.setTint(0x00ff00); // Matrix/hacked effect

                    // Remove hack tint after some time
                    scene.time.delayedCall(3000, () => {
                        if (enemy && enemy.active) {
                            enemy.clearTint();
                            enemy.setVelocityY((scene as any).gameSpeed); // Restore normal speed
                        }
                    });
                }
            });
        }

        // Convert existing hazardous projectiles into score drops
        const convertToScore = (group: Phaser.Physics.Arcade.Group) => {
            if (!group) return;
            const activeHazards = group.getChildren().filter((hazard: any) => hazard.active);
            activeHazards.forEach((hazard: any) => {
                if (hazard && hazard.active) {
                    const drop = (scene as any).coins.get(hazard.x, hazard.y, 'golden_drop');
                    if (drop) {
                        drop.setActive(true);
                        drop.setVisible(true);
                        drop.setVelocityY(100);
                        drop.body.enable = true;
                    }
                    hazard.destroy();
                }
            });
        };

        convertToScore((scene as any).fakeNewsGroup);
        convertToScore((scene as any).gavels);
        convertToScore((scene as any).soundwaves);
        convertToScore((scene as any).disinfoPulses);
        convertToScore((scene as any).rockets);

        // Restore normal time scale
        scene.time.delayedCall(1500, () => {
            if ((scene as any).physics && (scene as any).physics.world) {
                (scene as any).physics.world.timeScale = 1.0;
            }
        });
    }
}
