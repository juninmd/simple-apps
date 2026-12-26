import Phaser from 'phaser';

export class EmergencyAidService {
    static activate(scene: Phaser.Scene, player: Phaser.Physics.Arcade.Sprite, dropsGroup: Phaser.Physics.Arcade.Group) {
        if ((scene as any).isEmergencyAidActive) return;

        (scene as any).isEmergencyAidActive = true;
        (scene as any).createFloatingText(player.x, player.y, "GALACTIC AID DEPLOYED!", '#005bbb', 35);
        scene.cameras.main.flash(500, 0, 91, 187); // Blue flash
        scene.cameras.main.shake(300, 0.01);

        // Spawn a massive shower of drops from the sky
        for (let i = 0; i < 20; i++) {
            scene.time.delayedCall(i * 100, () => {
                if (player && player.active) {
                    const x = Phaser.Math.Between(50, scene.scale.width - 50);
                    const drop = dropsGroup.get(x, -50, 'mythic_drop');
                    if (drop) {
                        drop.setActive(true);
                        drop.setVisible(true);

                        const velX = Phaser.Math.Between(-50, 50);
                        const velY = Phaser.Math.Between(150, 300); // Slower than regular attacks
                        drop.setVelocity(velX, velY);

                        drop.rotation = Math.atan2(velY, velX) + Math.PI / 2;
                        drop.body.enable = true;

                        // Set a tint to make it look like emergency relief money
                        drop.setTint(0xffd500);

                        // Destroy after it goes off screen
                        scene.time.delayedCall(5000, () => {
                            if (drop && drop.active) {
                                drop.destroy();
                            }
                        });
                    }
                }
            });
        }

        // The aid period lasts for 8 seconds
        scene.time.delayedCall(8000, () => {
            (scene as any).isEmergencyAidActive = false;
            if (player && player.active) {
                (scene as any).createFloatingText(player.x, player.y, "AID DEPLETED", '#aaaaaa', 25);
            }
        });
    }
}
