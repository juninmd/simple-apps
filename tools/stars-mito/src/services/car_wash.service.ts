import Phaser from 'phaser';

export class CarWashService {
    private static tempRect = new Phaser.Geom.Rectangle();
    private static beamRect = new Phaser.Geom.Rectangle();

    static activate(scene: Phaser.Scene, player: Phaser.Physics.Arcade.Sprite) {
        if ((scene as any).isCarWashActive) return;

        (scene as any).createFloatingText(player.x, player.y, "OPERATION CAR WASH INITIATED!", '#00aaff', 30);

        // Add beam sprite
        const beam = scene.add.sprite(player.x, player.y - 500, 'car_wash_wave');
        beam.setDepth(player.depth - 1);
        beam.setBlendMode(Phaser.BlendModes.SCREEN);
        (beam as any).isCarWashBeam = true; // Flag for hitEnemy logic

        (scene as any).activeCarWashBeam = beam;
        (scene as any).isCarWashActive = true;
        (scene as any).isCleanRecordActive = true; // Player buff

        player.setTint(0x00aaff); // Watery tint

        // Timer to deactivate
        scene.time.delayedCall(10000, () => {
            (scene as any).isCarWashActive = false;
            (scene as any).isCleanRecordActive = false;

            if (!(scene as any).isUnbreakable && !(scene as any).isTitanMode && !(scene as any).isGatorMode) {
                player.clearTint();
            }

            if (beam && beam.active) {
                scene.tweens.add({
                    targets: beam,
                    alpha: 0,
                    duration: 1000,
                    onComplete: () => {
                        beam.destroy();
                        if ((scene as any).activeCarWashBeam === beam) {
                            (scene as any).activeCarWashBeam = null;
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
        const beam = (scene as any).activeCarWashBeam;

        // Clean Record buff handling against corruption/projectiles
        if ((scene as any).isCleanRecordActive) {
             projectileGroups.forEach(group => {
                if (!group) return;
                group.children.each((proj: any) => {
                    if (proj && proj.active) {
                        const dist = Phaser.Math.Distance.Between(player.x, player.y, proj.x, proj.y);
                        if (dist < 100) { // Repulse range
                             proj.destroy();
                             (scene as any).createFloatingText(proj.x, proj.y, "CLEANSED!", '#00aaff', 12);
                        }
                    }
                    return true;
                });
             });
        }


        if (!beam || !beam.active || !(scene as any).isCarWashActive) return;

        // Follow player (centered above them)
        beam.x = player.x;
        beam.y = player.y - 500; // 1000 height

        const beamRect = CarWashService.beamRect.setTo(beam.x - 75, beam.y - 500, 150, 1000);

        // "Clean" (destroy) enemies and turn to score
        enemiesGroups.forEach(group => {
            if (!group) return;
            group.children.each((enemy: any) => {
                if (enemy && enemy.active) {
                    if (Phaser.Geom.Intersects.RectangleToRectangle(beamRect, enemy.getBounds(CarWashService.tempRect))) {
                        // Tick damage or insta-kill
                        if (!enemy.lastWashDamage || time > enemy.lastWashDamage) {
                            enemy.lastWashDamage = time + 100; // fast damage rate
                            if (enemy.hp !== undefined) {
                                enemy.hp -= 2;
                                if (enemy.hp <= 0) {
                                     (scene as any).score += 500;
                                    (scene as any).hitEnemy(beam, enemy);
                                }
                            } else {
                                // Insta kill small enemies
                                (scene as any).score += 500;
                                (scene as any).hitEnemy(beam, enemy);
                            }
                        }
                    }
                }
                return true;
            });
        });
    }
}
