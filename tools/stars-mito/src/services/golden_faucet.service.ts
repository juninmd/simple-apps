import Phaser from 'phaser';

export class GoldenFaucetService {
    static activate(scene: Phaser.Scene, player: Phaser.Physics.Arcade.Sprite, taxOrbsGroup: Phaser.Physics.Arcade.Group) {
        if ((scene as any).isGoldenDripActive) return;

        (scene as any).isGoldenDripActive = true;
        (scene as any).createFloatingText(player.x, player.y, "GOLDEN FAUCET INITIATED!", '#ffd700', 30);
        scene.cameras.main.flash(500, 255, 215, 0); // Gold flash

        player.setTint(0xffd700);

        // Spawn the tracking tax orb
        const taxOrb = taxOrbsGroup.get(scene.scale.width / 2, -50, 'tax_orb');
        if (taxOrb) {
            taxOrb.setActive(true);
            taxOrb.setVisible(true);
            taxOrb.body.enable = true;
            (taxOrb as any).isTaxOrb = true;
            (scene as any).activeTaxOrb = taxOrb;
        }

        scene.time.delayedCall(12000, () => {
            if (player && player.active) {
                (scene as any).isGoldenDripActive = false;

                if (!(scene as any).isUnbreakable && !(scene as any).isTitanMode && !(scene as any).isGatorMode) {
                    player.clearTint();
                }

                (scene as any).createFloatingText(player.x, player.y, "FAUCET EMPTY", '#ffd700', 25);
            }
            if ((scene as any).activeTaxOrb && (scene as any).activeTaxOrb.active) {
                 scene.tweens.add({
                    targets: (scene as any).activeTaxOrb,
                    alpha: 0,
                    duration: 1000,
                    onComplete: () => {
                        if ((scene as any).activeTaxOrb) {
                             (scene as any).activeTaxOrb.destroy();
                             (scene as any).activeTaxOrb = null;
                        }
                    }
                 });
            }
        });
    }

    static update(scene: Phaser.Scene, player: Phaser.Physics.Arcade.Sprite, goldenDropsGroup: Phaser.Physics.Arcade.Group, time: number) {
        if (!(scene as any).isGoldenDripActive || !player.active) return;

        // Passive drop logic
        if (!(scene as any).lastGoldenDropTime || time > (scene as any).lastGoldenDropTime) {
            (scene as any).lastGoldenDropTime = time + 300; // Drop every 300ms

            const drop = goldenDropsGroup.get(player.x, player.y + 20, 'golden_drop');
            if (drop) {
                drop.setActive(true);
                drop.setVisible(true);
                drop.body.enable = true;
                drop.setVelocity(0, 50); // Fall down slowly relative to scrolling

                // Set lifespan so they don't last forever
                scene.time.delayedCall(5000, () => {
                    if (drop && drop.active) {
                        drop.destroy();
                    }
                });
            }
        }

        // Tax Orb logic
        const taxOrb = (scene as any).activeTaxOrb;
        if (taxOrb && taxOrb.active) {
            // Slowly track player
            scene.physics.moveToObject(taxOrb, player, 40);
        }
    }

    static hitEnemy(scene: Phaser.Scene, drop: Phaser.Physics.Arcade.Sprite, enemy: any) {
        if (!drop.active || !enemy.active) return;

        drop.destroy();
        enemy.destroy();

        // Spawn small truth explosion effect (using golden drops conceptually)
        scene.cameras.main.flash(100, 255, 215, 0);
        (scene as any).createFloatingText(enemy.x, enemy.y, "TRUTH BURST!", '#ffd700', 20);

        (scene as any).score += 200;
        if ((scene as any).scoreText) {
             (scene as any).scoreText.setText(`SCORE: ${(scene as any).score}`);
        }
    }
}