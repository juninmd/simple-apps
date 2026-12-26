import Phaser from 'phaser';

export class MicroTransactionService {
    static activate(scene: Phaser.Scene, player: any, auditDronesGroup: Phaser.Physics.Arcade.Group) {
        scene.cameras.main.flash(300, 255, 255, 255);
        (scene as any).createFloatingText(player.x, player.y - 40, "SEQUENTIAL PROCESSING...", '#ffffff', 25);

        // Spawn relentless audit drone
        const drone = auditDronesGroup.get(player.x, -50, 'audit_drone');
        if (drone) {
            drone.setActive(true);
            drone.setVisible(true);
            drone.body.enable = true;
            drone.setTint(0xff0000); // Red angry drone
            // Mark as relentless
            drone.setData('isRelentless', true);
            (scene as any).physics.moveToObject(drone, player, 150);
        }

        let ticks = 0;
        const event = scene.time.addEvent({
            delay: 1000,
            repeat: 19, // 20 times total (initial + 19)
            callback: () => {
                if (!player.active) return;

                ticks++;
                (scene as any).score += 89;
                if ((scene as any).scoreText) {
                    (scene as any).scoreText.setText(`SCORE: ${(scene as any).score}`);
                }

                // Show floating +89
                (scene as any).createFloatingText(player.x + Phaser.Math.Between(-20, 20), player.y + Phaser.Math.Between(-20, 20), "+89", '#00ff00', 15);

                if (ticks === 20) {
                    (scene as any).createFloatingText(player.x, player.y, "PROCESSING COMPLETE", '#00ff00', 20);
                }
            }
        });
    }
}
