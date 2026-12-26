import Phaser from 'phaser';

export class EightyNineProtocolService {
    static activate(scene: Phaser.Scene, player: Phaser.Physics.Arcade.Sprite, goldenCredits: Phaser.Physics.Arcade.Group, auditors: Phaser.Physics.Arcade.Group) {
        (scene as any).createFloatingText(player.x, player.y, "89K ENIGMA TRIGGERED!", '#ffd700', 30);

        // Spawn 89 golden credits in a spiral
        const numCredits = 89;
        const spiralSpacing = 20;
        let angle = 0;
        let radius = 20;

        for (let i = 0; i < numCredits; i++) {
            const x = player.x + Math.cos(angle) * radius;
            const y = player.y + Math.sin(angle) * radius;

            const credit = goldenCredits.get(x, y, 'golden_credit');
            if (credit) {
                credit.setActive(true);
                credit.setVisible(true);
                credit.body.enable = true;

                // Explode outwards
                credit.setVelocity(Math.cos(angle) * 150, Math.sin(angle) * 150);

                // Slow down
                scene.tweens.add({
                    targets: credit.body.velocity,
                    x: 0,
                    y: 100, // fall down
                    duration: 1000
                });
            }

            angle += 0.5;
            radius += 5;
        }

        // Summon the Galactic Auditor
        const auditor = auditors.get(Phaser.Math.Between(50, scene.scale.width - 50), -50, 'galactic_auditor');
        if (auditor) {
            auditor.setActive(true);
            auditor.setVisible(true);
            auditor.body.enable = true;
            (auditor as any).hp = 5;
            (scene as any).createFloatingText(auditor.x, auditor.y + 20, "AUDITOR DEPLOYED!", '#ff0000', 25);

            // Silence weapons temporarily
            (scene as any).isSilenced = true;
            player.setTint(0xff0000);
            scene.time.delayedCall(3000, () => {
                if (player && player.active && !(scene as any).isHitchhiking && !(scene as any).isUnbreakable) {
                    (scene as any).isSilenced = false;
                    player.clearTint();
                } else {
                     (scene as any).isSilenced = false;
                }
            });
        }
    }

    static update(scene: Phaser.Scene, auditors: Phaser.Physics.Arcade.Group, player: Phaser.Physics.Arcade.Sprite, time: number) {
        auditors.children.each((auditor: any) => {
            if (auditor && auditor.active && player && player.active) {
                // Relentless chase
                scene.physics.moveToObject(auditor, player, 150);

                if (!auditor.lastShot || time > auditor.lastShot) {
                     const gag = (scene as any).gagOrders.get(auditor.x, auditor.y + 20, 'gag_order');
                     if (gag) {
                         gag.setActive(true);
                         gag.setVisible(true);
                         scene.physics.moveToObject(gag, player, 250);
                     }
                     auditor.lastShot = time + 2000;
                }
            }
            return true;
        });
    }

    static hitAuditor(scene: Phaser.Scene, projectile: any, auditor: any) {
        if (projectile.active && auditor.active) {
            if (!projectile.isTitanBeam && !projectile.isFlashdrive) projectile.destroy();
            auditor.hp -= 1;

            auditor.setTint(0xff0000);
            scene.time.delayedCall(100, () => { if (auditor.active) auditor.clearTint(); });

            if (auditor.hp <= 0) {
                (scene as any).createExplosion(auditor.x, auditor.y);
                auditor.destroy();
                (scene as any).score += 5000;
                if ((scene as any).scoreText) (scene as any).scoreText.setText(`SCORE: ${(scene as any).score}`);
                (scene as any).createFloatingText(auditor.x, auditor.y, "AUDIT CLEARED!", '#00ff00');
            }
        }
    }

    static hitPlayer(scene: Phaser.Scene, player: any, auditor: any) {
         if (auditor.active && player.active) {
             auditor.destroy();
             (scene as any).score = Math.max(0, (scene as any).score - 89000);
             if ((scene as any).scoreText) (scene as any).scoreText.setText(`SCORE: ${(scene as any).score}`);
             (scene as any).createFloatingText(player.x, player.y, "-89,000 DEBT!", '#ff0000', 30);
             scene.cameras.main.shake(300, 0.05);
         }
    }
}
