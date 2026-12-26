import Phaser from 'phaser';

export class SpectralAideService {
    static activateAide(scene: Phaser.Scene, player: any, aidesGroup: Phaser.Physics.Arcade.Group) {
        const anyScene = scene as any;
        const aide = aidesGroup.get(player.x, player.y - 50, 'spectral_aide');
        if (!aide) return;

        aide.setActive(true);
        aide.setVisible(true);
        aide.setAlpha(0.6); // Ghostly
        aide.setTint(0xaa00ff); // Purple ghost

        if (anyScene.createFloatingText) {
            anyScene.createFloatingText(player.x, player.y, "GHOST EMPLOYEE HIRED!", '#aa00ff', 25);
        }

        // Orbit logic variables attached to the sprite
        aide.setData('orbitAngle', 0);
        aide.setData('orbitRadius', 60);

        // Setup the passive income timer attached to the scene, tied to this specific aide
        const incomeTimer = scene.time.addEvent({
            delay: 2000,
            loop: true,
            callback: () => {
                if (aide && aide.active && player && player.active) {
                    anyScene.score += 50;
                    if (anyScene.scoreText) {
                        anyScene.scoreText.setText(`SCORE: ${anyScene.score}`);
                    }
                    anyScene.createFloatingText(aide.x, aide.y, "+50 PASSIVE", '#00ff00', 15);

                    // 20% chance to spawn Audit Drone
                    if (Math.random() < 0.20 && anyScene.auditDrones) {
                        const audit = anyScene.auditDrones.get(aide.x, -50, 'audit_drone');
                        if (audit) {
                            audit.setActive(true);
                            audit.setVisible(true);
                            audit.body.enable = true;
                            anyScene.createFloatingText(audit.x, audit.y + 20, "AUDIT DETECTED GHOST!", '#ff0000', 20);
                        }
                    }
                } else {
                    incomeTimer.remove(); // Clean up if aide or player dies
                }
            }
        });

        // Cleanup timer - lasts 20 seconds, or until player dies
        scene.time.delayedCall(20000, () => {
            if (aide && aide.active) {
                aide.destroy();
                incomeTimer.remove();
            }
        });
    }

    static update(scene: Phaser.Scene, player: any, aidesGroup: Phaser.Physics.Arcade.Group) {
        if (!player.active) return;

        aidesGroup.children.each((aide: any) => {
            if (aide && aide.active) {
                let angle = aide.getData('orbitAngle') || 0;
                let radius = aide.getData('orbitRadius') || 60;

                angle += 0.05;
                aide.setData('orbitAngle', angle);

                aide.x = player.x + Math.cos(angle) * radius;
                aide.y = player.y + Math.sin(angle) * radius;
            }
            return true;
        });
    }
}
