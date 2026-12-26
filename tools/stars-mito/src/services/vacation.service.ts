import Phaser from 'phaser';

export class VacationService {
    static activateVacation(scene: Phaser.Scene, player: any) {
        if ((scene as any).isVacationing) return;

        (scene as any).isVacationing = true;
        (scene as any).isUnbreakable = true;

        // Hide player
        player.setAlpha(0);

        // Stop movement
        player.setVelocity(0, 0);

        (scene as any).createFloatingText(player.x, player.y, "OUTER RIM RETREAT!", '#ffcc00', 30);
        scene.cameras.main.flash(500, 255, 204, 0);

        // Visual indicator that they are away (e.g. an airplane/ship emoji or text)
        const vacationIndicator = scene.add.text(player.x, player.y, "✈️", { fontSize: '40px' }).setOrigin(0.5).setDepth(20);

        scene.tweens.add({
            targets: vacationIndicator,
            y: player.y - 100,
            duration: 8000,
            ease: 'Sine.inOut'
        });

        scene.time.delayedCall(8000, () => {
            if (player && player.active) {
                (scene as any).isVacationing = false;

                if (!(scene as any).isTitanMode && !(scene as any).isHitchhiking && !(scene as any).isImponderable) {
                     (scene as any).isUnbreakable = false;
                }

                player.setAlpha(1);
                vacationIndicator.destroy();

                // Fully restore Truth Meter
                (scene as any).truthMeter = 100;

                (scene as any).createFloatingText(player.x, player.y, "RETURNED REFRESHED!", '#00ff00', 25);
            }
        });
    }
}
