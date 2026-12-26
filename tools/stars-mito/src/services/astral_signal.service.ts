import Phaser from 'phaser';

export class AstralSignalService {
    private static tempRect = new Phaser.Geom.Rectangle();
    private static beamRect = new Phaser.Geom.Rectangle();

    static activate(scene: Phaser.Scene, player: Phaser.Physics.Arcade.Sprite) {
        if ((scene as any).isSignaling) return;

        (scene as any).createFloatingText(player.x, player.y, "ASTRAL BEACON ACTIVATED!", '#00ff00', 30);

        // Add beam sprite
        const beam = scene.add.sprite(player.x, player.y - 400, 'astral_beam');
        beam.setDepth(player.depth - 1);
        beam.setBlendMode(Phaser.BlendModes.ADD);
        (beam as any).isAstralBeam = true; // Use this flag in hitEnemy to prevent destruction

        (scene as any).activeAstralBeam = beam;
        (scene as any).isSignaling = true;

        // Timer to deactivate
        scene.time.delayedCall(8000, () => {
            (scene as any).isSignaling = false;
            if (beam && beam.active) {
                scene.tweens.add({
                    targets: beam,
                    alpha: 0,
                    duration: 500,
                    onComplete: () => {
                        beam.destroy();
                        if ((scene as any).activeAstralBeam === beam) {
                            (scene as any).activeAstralBeam = null;
                        }
                    }
                });
            }
        });
    }

    static update(
        scene: Phaser.Scene,
        player: Phaser.Physics.Arcade.Sprite,
        enemiesGroups: Phaser.Physics.Arcade.Group[],
        projectileGroups: Phaser.Physics.Arcade.Group[],
        time: number
    ) {
        const beam = (scene as any).activeAstralBeam;
        if (!beam || !beam.active || !(scene as any).isSignaling) return;

        // Follow player (centered above them)
        beam.x = player.x;
        beam.y = player.y - 400; // Assuming 800 height, anchor is center, so bottom is at player.y

        const beamRect = AstralSignalService.beamRect.setTo(beam.x - 30, beam.y - 400, 60, 800);

        // Freeze and damage enemies
        enemiesGroups.forEach(group => {
            if (!group) return;
            group.children.each((enemy: any) => {
                if (enemy && enemy.active) {
                    if (Phaser.Geom.Intersects.RectangleToRectangle(beamRect, enemy.getBounds(AstralSignalService.tempRect))) {
                        enemy.setVelocityY(20); // Severely slowed
                        enemy.setVelocityX(0);
                        enemy.setTint(0x00ff00);

                        // Tick damage
                        if (!enemy.lastSignalDamage || time > enemy.lastSignalDamage) {
                            enemy.lastSignalDamage = time + 200; // damage every 200ms
                            if (enemy.hp !== undefined) {
                                enemy.hp -= 1;
                                if (enemy.hp <= 0) {
                                    (scene as any).hitEnemy(beam, enemy);
                                }
                            } else {
                                // Insta kill small enemies
                                (scene as any).hitEnemy(beam, enemy);
                            }
                        }
                    } else {
                         // They left the beam
                         if (enemy.tintTopLeft === 0x00ff00) {
                             enemy.clearTint();
                             // Restore some speed, or just let Arcade Physics drag handle it if set.
                             // By default enemies move down at gameSpeed.
                             enemy.setVelocityY((scene as any).gameSpeed || 200);
                         }
                    }
                }
                return true;
            });
        });

        // Vaporize projectiles
        projectileGroups.forEach(group => {
            if (!group) return;
            group.children.each((proj: any) => {
                if (proj && proj.active) {
                    if (Phaser.Geom.Intersects.RectangleToRectangle(beamRect, proj.getBounds(AstralSignalService.tempRect))) {
                        proj.destroy();
                        (scene as any).createFloatingText(proj.x, proj.y, "VAPORIZED!", '#00ff00', 12);
                    }
                }
                return true;
            });
        });
    }
}
