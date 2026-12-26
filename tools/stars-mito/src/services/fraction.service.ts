import Phaser from 'phaser';

export class FractionService {
    static activate(scene: Phaser.Scene, player: any, droneGroup: Phaser.Physics.Arcade.Group) {
        (scene as any).createFloatingText(player.x, player.y, "FRACTIONAL DRIVE ONLINE!", '#00ff00', 25);
        (scene as any).playSound('powerup');

        // Check if a drone is already active
        if ((scene as any).activeFractionDrone && (scene as any).activeFractionDrone.active) {
             return;
        }

        const drone = droneGroup.get(player.x, player.y + 50, 'fraction_drone');
        if (drone) {
            drone.setActive(true);
            drone.setVisible(true);
            drone.setDepth(20);
            drone.body.enable = true;
            (drone as any).siphonedAmount = 0;
            (scene as any).activeFractionDrone = drone;
        }
    }

    static siphon(scene: Phaser.Scene, drone: any, points: number): number {
        if (!drone || !drone.active) return points;

        const siphoned = Math.floor(points * 0.4); // 40% goes to the "rachadinha"
        const remaining = points - siphoned;

        (drone as any).siphonedAmount += siphoned;

        // Visual indicator of siphoning
        const text = scene.add.text(drone.x, drone.y - 20, `+${siphoned}`, {
             fontSize: '12px', color: '#ff00ff', stroke: '#000000', strokeThickness: 2
        }).setOrigin(0.5).setDepth(25);

        scene.tweens.add({
             targets: text,
             y: drone.y - 40,
             alpha: 0,
             duration: 800,
             onComplete: () => text.destroy()
        });

        // Change tint to indicate fullness
        if ((drone as any).siphonedAmount > 300) {
             drone.setTint(0xff00ff);
        } else if ((drone as any).siphonedAmount > 150) {
             drone.setTint(0x00ffff);
        }

        if ((drone as any).siphonedAmount >= 500) {
             this.triggerPayoff(scene, drone, (scene as any).player);
        }

        return remaining;
    }

    static triggerPayoff(scene: Phaser.Scene, drone: any, player: any) {
        if (!drone.active) return;

        scene.cameras.main.flash(500, 255, 0, 255);
        (scene as any).createFloatingText(drone.x, drone.y, "LAUNDERED BURST!", '#ff00ff', 35);

        // Grant temporary invincibility
        if (player && player.active) {
            (scene as any).isUnbreakable = true;
            player.setTint(0xff00ff);
            scene.time.delayedCall(8000, () => {
                if (player.active && !(scene as any).isTitanMode && !(scene as any).isGatorMode && !(scene as any).isImponderable) {
                    (scene as any).isUnbreakable = false;
                    player.clearTint();
                }
            });
        }

        // Spawn a lot of golden drops
        if ((scene as any).coins) {
            for (let i = 0; i < 15; i++) {
                 const drop = (scene as any).coins.get(drone.x, drone.y, 'golden_drop');
                 if (drop) {
                     drop.setActive(true);
                     drop.setVisible(true);
                     drop.body.enable = true;
                     const angle = Phaser.Math.Between(0, 360);
                     const speed = Phaser.Math.Between(100, 300);
                     scene.physics.velocityFromAngle(angle, speed, drop.body.velocity);
                     drop.setTint(0xff00ff); // Make them unique looking
                 }
            }
        }

        (scene as any).activeFractionDrone = null;
        drone.destroy();
    }

    static update(scene: Phaser.Scene, drone: any, player: any, time: number) {
        if (!drone || !drone.active || !player || !player.active) return;

        // Smooth follow the player
        scene.physics.moveTo(drone, player.x, player.y + 60, 200);

        // Hover effect
        drone.y += Math.sin(time / 200) * 2;
    }
}
