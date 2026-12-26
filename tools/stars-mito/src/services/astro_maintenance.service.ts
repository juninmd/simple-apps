import Phaser from 'phaser';

export class AstroMaintenanceService {
    static activate(scene: Phaser.Scene, player: Phaser.Physics.Arcade.Sprite, droneGroup: Phaser.Physics.Arcade.Group) {
        (scene as any).createFloatingText(player.x, player.y, "TACTICAL MAINTENANCE!", '#ffffff', 30);
        scene.cameras.main.flash(300, 255, 255, 255);

        // Spawn 3 drones
        const startY = scene.scale.height - 150;
        for (let i = 0; i < 3; i++) {
            const yPos = startY + (i * 40);
            const drone = droneGroup.get(0, yPos, 'maintenance_drone') as Phaser.Physics.Arcade.Sprite;
            if (drone) {
                drone.setActive(true);
                drone.setVisible(true);
                drone.setVelocityX(150);
                drone.setData('lastPaintX', drone.x);
                // Give them some lifespan
                scene.time.delayedCall(10000, () => {
                    if (drone && drone.active) {
                        drone.setVelocityX(0);
                        scene.tweens.add({
                            targets: drone,
                            alpha: 0,
                            duration: 500,
                            onComplete: () => drone.destroy()
                        });
                    }
                });
            }
        }
    }

    static update(scene: Phaser.Scene, droneGroup: Phaser.Physics.Arcade.Group, curbGroup: Phaser.Physics.Arcade.Group) {
        droneGroup.children.each((droneObj) => {
            const drone = droneObj as Phaser.Physics.Arcade.Sprite;
            if (!drone.active) return true;

            const lastPaintX = drone.getData('lastPaintX');
            // Spawn a curb segment every 30 pixels
            if (drone.x - lastPaintX > 30) {
                const curb = curbGroup.get(drone.x, drone.y, 'laser_curb') as Phaser.Physics.Arcade.Sprite;
                if (curb) {
                    curb.setActive(true);
                    curb.setVisible(true);
                    curb.setAlpha(1);
                    curb.setImmovable(true);
                    // Automatically fade out and destroy curb after 8 seconds
                    scene.time.delayedCall(8000, () => {
                        if (curb && curb.active) {
                            scene.tweens.add({
                                targets: curb,
                                alpha: 0,
                                duration: 500,
                                onComplete: () => curb.destroy()
                            });
                        }
                    });
                }
                drone.setData('lastPaintX', drone.x);
            }
            return true;
        });
    }
}
