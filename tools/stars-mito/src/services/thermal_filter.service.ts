import Phaser from 'phaser';

export class ThermalFilterService {
    static activate(scene: Phaser.Scene, player: any, terracottaFiltersGroup: Phaser.Physics.Arcade.Group, truthWatersGroup: Phaser.Physics.Arcade.Group) {
        scene.cameras.main.flash(300, 204, 102, 51); // Terracotta color
        (scene as any).createFloatingText(player.x, player.y - 40, "PRISTINE FILTRATION!", '#cc6633', 30);

        // Spawn a stationary filter above the player
        const filter = terracottaFiltersGroup.get(player.x, player.y - 150, 'terracotta_filter');
        if (filter) {
            filter.setActive(true);
            filter.setVisible(true);
            filter.body.enable = true;
            filter.setVelocity(0, 0); // Stationary relative to screen
            // Since everything is scrolling, we might want it to fall slowly or stay in world space
            // Assuming arcade physics without scrolling camera (player stays on bottom)
            filter.body.immovable = true;

            // Health for the filter
            filter.setData('health', 5);

            // Drop water periodically
            const dropEvent = scene.time.addEvent({
                delay: 2000,
                loop: true,
                callback: () => {
                    if (!filter.active) {
                        dropEvent.remove();
                        return;
                    }
                    const water = truthWatersGroup.get(filter.x, filter.y + 20, 'truth_water');
                    if (water) {
                        water.setActive(true);
                        water.setVisible(true);
                        water.body.enable = true;
                        water.setVelocityY(100);
                    }
                }
            });

            // Auto destroy after 20 seconds
            scene.time.delayedCall(20000, () => {
                if (filter.active) {
                    filter.destroy();
                    dropEvent.remove();
                }
            });
        }
    }

    static healPlayer(scene: Phaser.Scene, player: any, water: any) {
        water.destroy();
        scene.cameras.main.flash(200, 0, 170, 255);
        (scene as any).createFloatingText(player.x, player.y, "+ TRUTH RESTORED", '#00aaff', 20);

        // Heal logic
        if ((scene as any).truthMeter !== undefined) {
            (scene as any).truthMeter = Math.max(0, (scene as any).truthMeter - 10);
        }
        (scene as any).score += 50;
        if ((scene as any).scoreText) {
            (scene as any).scoreText.setText(`SCORE: ${(scene as any).score}`);
        }
    }
}
