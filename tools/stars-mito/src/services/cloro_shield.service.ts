import Phaser from 'phaser';

export class CloroShieldService {
    static activate(scene: Phaser.Scene, player: any) {
        if ((scene as any).cloroShieldHits > 0) return;

        (scene as any).cloroShieldHits = 3;

        (scene as any).createFloatingText(player.x, player.y, "PROPHYLACTIC DOSE ACQUIRED!", '#ffff00', 30);
        scene.cameras.main.flash(300, 255, 255, 0);

        player.setTint(0xffff00); // Yellow/gold tint

        // Add a shield aura
        if (player.getData('cloroAura')) {
            player.getData('cloroAura').destroy();
        }

        const aura = scene.add.circle(player.x, player.y, 45, 0xffff00, 0.3);
        aura.setStrokeStyle(2, 0xffff00, 0.8);
        aura.setDepth(player.depth - 1);
        player.setData('cloroAura', aura);

        // Keep aura attached to player
        const updateEvent = scene.time.addEvent({
            delay: 16,
            loop: true,
            callback: () => {
                if (player.active && (scene as any).cloroShieldHits > 0) {
                    aura.setPosition(player.x, player.y);
                } else {
                    aura.destroy();
                    updateEvent.remove();
                }
            }
        });
    }

    static handleHit(scene: Phaser.Scene, player: any): boolean {
        const anyScene = scene as any;
        if (anyScene.cloroShieldHits && anyScene.cloroShieldHits > 0) {
            anyScene.cloroShieldHits--;

            anyScene.createFloatingText(player.x, player.y, `DOSE REMAINS! (${anyScene.cloroShieldHits})`, '#ffff00', 20);
            scene.cameras.main.shake(100, 0.01);

            // Temporary flash
            player.setAlpha(0.5);
            scene.time.delayedCall(200, () => {
                if (player.active) player.setAlpha(1);
            });

            if (anyScene.cloroShieldHits <= 0) {
                anyScene.createFloatingText(player.x, player.y - 20, "IMMUNITY LOST!", '#ff0000', 25);
                player.clearTint();
                if (player.getData('cloroAura')) {
                    player.getData('cloroAura').destroy();
                    player.setData('cloroAura', null);
                }
            }
            return true; // Shield absorbed the hit
        }
        return false;
    }
}
