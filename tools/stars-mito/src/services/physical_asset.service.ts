import Phaser from 'phaser';

export class PhysicalAssetService {
    static triggerCashLiquidation(scene: Phaser.Scene, player: Phaser.Physics.Arcade.Sprite, creditsGroup: Phaser.Physics.Arcade.Group) {
        (scene as any).createFloatingText(player.x, player.y - 40, "51 PROPERTIES IN CASH!", '#8b4513', 30);

        // Flash golden/green
        scene.cameras.main.flash(300, 34, 139, 34);

        // Grant small temporary invulnerability or score multiplier effect
        (scene as any).isUntraceable = true;

        scene.time.delayedCall(3000, () => {
            if (player && player.active) {
                // Remove untraceable state unless another buff is active
                if (!(scene as any).isUntraceableSpeed) { // Example condition, might need refinement based on other buffs
                   (scene as any).isUntraceable = false;
                }
                (scene as any).createFloatingText(player.x, player.y, "LIQUIDATION OVER", '#8b4513', 20);
            }
        });

        // Spawn exactly 51 credits
        const numCredits = 51;
        for (let i = 0; i < numCredits; i++) {
            // Circular burst
            const angle = (i / numCredits) * Math.PI * 2;
            const distance = Phaser.Math.Between(10, 40);
            const x = player.x + Math.cos(angle) * distance;
            const y = player.y + Math.sin(angle) * distance;

            const credit = creditsGroup.get(x, y, 'physical_credit');
            if (credit) {
                credit.setActive(true);
                credit.setVisible(true);
                credit.setDepth(15);

                // Set burst velocity outward
                const vx = Math.cos(angle) * Phaser.Math.Between(100, 250);
                const vy = Math.sin(angle) * Phaser.Math.Between(100, 250);
                credit.setVelocity(vx, vy);

                // Add some rotation
                credit.setAngularVelocity(Phaser.Math.Between(-200, 200));

                // Add drag so they slow down
                credit.setDrag(100, 100);

                // Apply a slight downward gravity-like effect over time
                scene.time.addEvent({
                    delay: 500,
                    callback: () => {
                        if (credit.active) {
                            credit.setAccelerationY(100);
                        }
                    }
                });
            }
        }
    }
}
