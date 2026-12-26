import Phaser from 'phaser';

export class AnomalyService {
    static triggerMinorAnomaly(scene: Phaser.Scene, player: any) {
        if ((scene as any).isUnderestimating) return;

        (scene as any).isUnderestimating = true;
        (scene as any).createFloatingText(player.x, player.y - 40, "MINOR ANOMALY!", '#00ff00', 30);

        // Player turns slightly greenish/transparent
        player.setTint(0xaaffaa);
        player.setAlpha(0.7);

        scene.time.delayedCall(15000, () => {
            if (player && player.active) {
                player.clearTint();
                player.setAlpha(1);
                (scene as any).isUnderestimating = false;
                (scene as any).createFloatingText(player.x, player.y - 40, "REALITY CHECK", '#aaaaaa', 20);
            }
        });
    }

    static handleCollision(scene: Phaser.Scene, player: any, object: any, isLargeThreat: boolean) {
        if (!(scene as any).isUnderestimating) return false; // Not in this mode, let default handling occur

        if (isLargeThreat) {
            // Fatal damage due to underestimating
            (scene as any).createFloatingText(player.x, player.y, "FATAL MISCALCULATION!", '#ff0000', 30);
            (scene as any).createExplosion(player.x, player.y);
            // Instead of immediate death, take huge damage or trigger game over logic depending on the scene's health system.
            // In stars-mito, usually hitPlayer handles it if there's no shield.
            // We'll bypass other shields for this specific fatal mistake to make it a true penalty.
            (scene as any).isUnbreakable = false; // strip immunity
            (scene as any).isLegendMode = false;
            (scene as any).isVeteranMode = false;
            (scene as any).isGatorMode = false;

            // Trigger standard hit logic
            if (typeof (scene as any).hitPlayer === 'function') {
                 // temporarily turn off isUnderestimating so hitPlayer does its job
                (scene as any).isUnderestimating = false;
                (scene as any).hitPlayer(player, object);
            }
            return true; // We handled it
        } else {
            // Dismiss minor threat
            (scene as any).createFloatingText(object.x, object.y, "JUST A SNIFFLE!", '#00ff00', 16);
            object.destroy();
            return true; // We handled it, player takes no damage
        }
    }
}
