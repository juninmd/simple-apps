import Phaser from 'phaser';
import { DecoyService } from './decoy.service';

export class CrimsonService {
    static spawnLeviathan(scene: Phaser.Scene, leviathanGroup: Phaser.Physics.Arcade.Group, player: any) {
        if (leviathanGroup.countActive(true) > 0) return;

        const x = Phaser.Math.Between(100, scene.scale.width - 100);
        const leviathan = leviathanGroup.get(x, -100, 'crimson_leviathan');
        if (leviathan) {
            leviathan.setActive(true);
            leviathan.setVisible(true);
            leviathan.setVelocityY(50);
            leviathan.body.enable = true;
            (leviathan as any).hp = 9; // 9 lives/hits

            (scene as any).createFloatingText(x, 50, "THE NINE-ARMED MENACE!", '#ff0000', 30);
            scene.cameras.main.shake(500, 0.02);

            // Fire Tax Orbs
            (leviathan as any).fireEvent = scene.time.addEvent({
                delay: 2000,
                loop: true,
                callback: () => {
                    if (!leviathan.active) {
                        (leviathan as any).fireEvent.remove();
                        return;
                    }
                    if ((scene as any).taxOrbs) {
                        const orb = (scene as any).taxOrbs.get(leviathan.x, leviathan.y + 50, 'tax_orb');
                        if (orb) {
                            orb.setActive(true);
                            orb.setVisible(true);
                            const target = DecoyService.getTarget(scene, player);
                            scene.physics.moveToObject(orb, target, 250);
                        }
                    }
                }
            });

            // Retreat after a while
            scene.time.delayedCall(20000, () => {
                if (leviathan && leviathan.active) {
                    leviathan.setVelocityY(-150);
                }
            });
        }
    }

    static spawnTriCore(scene: Phaser.Scene, triCoreGroup: Phaser.Physics.Arcade.Group) {
        if (triCoreGroup.countActive(true) > 0) return;

        const x = Phaser.Math.Between(100, scene.scale.width - 100);
        const core = triCoreGroup.get(x, -50, 'tri_core');
        if (core) {
            core.setActive(true);
            core.setVisible(true);
            core.setVelocityY(80);
            core.body.enable = true;
            (core as any).hp = 3; // 3 floors/hits

            (scene as any).createFloatingText(x, 50, "MYSTERIOUS TRIPLEX DETECTED!", '#aaaaaa', 20);
        }
    }

    static hitLeviathan(scene: Phaser.Scene, leviathan: any, projectile: any) {
        if (projectile && !(projectile as any).isTitanBeam) {
            projectile.destroy();
        }

        if (leviathan && leviathan.active) {
            (leviathan as any).hp -= 1;
            (scene as any).createFloatingText(leviathan.x, leviathan.y, "-1 APPENDAGE", '#ffff00', 16);

            if ((leviathan as any).hp <= 0) {
                if ((leviathan as any).fireEvent) (leviathan as any).fireEvent.remove();
                leviathan.destroy();
                (scene as any).score += 2000;
                if ((scene as any).scoreText) (scene as any).scoreText.setText(`SCORE: ${(scene as any).score}`);
                (scene as any).createFloatingText(leviathan.x, leviathan.y, "LEVIATHAN DEFEATED!", '#00ff00', 30);
                scene.cameras.main.flash(500, 255, 0, 0);
            } else {
                leviathan.setTint(0xffffff);
                scene.time.delayedCall(100, () => {
                    if (leviathan.active) leviathan.clearTint();
                });
            }
        }
    }

    static hitTriCore(scene: Phaser.Scene, triCore: any, projectile: any) {
        if (projectile && !(projectile as any).isTitanBeam) {
            projectile.destroy();
        }

        if (triCore && triCore.active) {
            (triCore as any).hp -= 1;

            if ((triCore as any).hp <= 0) {
                triCore.destroy();
                (scene as any).createFloatingText(triCore.x, triCore.y, "NO OWNER FOUND!", '#ff0000', 30);

                // Drop lots of points/credits
                for(let i=0; i<5; i++) {
                    if ((scene as any).coins) {
                        const drop = (scene as any).coins.get(triCore.x + Phaser.Math.Between(-30, 30), triCore.y + Phaser.Math.Between(-30, 30), 'golden_drop');
                        if (drop) {
                            drop.setActive(true);
                            drop.setVisible(true);
                            drop.setVelocityY(150);
                            drop.body.enable = true;
                        }
                    }
                }
            } else {
                triCore.setTint(0xff0000);
                scene.time.delayedCall(100, () => {
                    if (triCore.active) triCore.clearTint();
                });
            }
        }
    }

    static hitPlayerTaxOrb(scene: Phaser.Scene, player: any, orb: any) {
        orb.destroy();
        if ((scene as any).isExiled || (scene as any).isUnbreakable || (scene as any).isTitanMode || (scene as any).isGatorMode) return;

        (scene as any).creditsScore = Math.max(0, (scene as any).creditsScore - 500);
        if ((scene as any).creditsText) (scene as any).creditsText.setText(`CREDITS: ${(scene as any).creditsScore}`);
        (scene as any).score = Math.max(0, (scene as any).score - 500);
        if ((scene as any).scoreText) (scene as any).scoreText.setText(`SCORE: ${(scene as any).score}`);

        (scene as any).createFloatingText(player.x, player.y, "TAXED!", '#ff0000', 30);
        scene.cameras.main.shake(200, 0.05);
    }
}
