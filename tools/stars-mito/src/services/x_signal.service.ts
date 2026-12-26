import Phaser from 'phaser';

export class XSignalService {
    static activate(scene: Phaser.Scene, player: Phaser.Physics.Arcade.Sprite, enemyGroups: Phaser.Physics.Arcade.Group[], projectileGroups: Phaser.Physics.Arcade.Group[]) {
        (scene as any).createFloatingText(player.x, player.y - 30, "X-SIGNAL RESTORED!", '#00ffff', 35);
        scene.cameras.main.flash(500, 0, 255, 255);
        scene.cameras.main.shake(800, 0.03);

        // Massive boost to truth meter
        (scene as any).truthMeter = 100;

        // Spawn orbital beam slightly ahead of player or centered
        const beamX = player.x;
        // The beam sprite is generated with height 1000
        const beam = scene.physics.add.sprite(beamX, scene.scale.height / 2, 'orbital_beam');
        beam.setDepth(20);
        beam.body.setSize(100, 1000); // the whole beam is a hitbox
        (beam.body as Phaser.Physics.Arcade.Body).setAllowGravity(false);
        beam.setVelocity(0, 0);

        // Beam visual effect
        scene.tweens.add({
            targets: beam,
            scaleX: { from: 0.1, to: 2 },
            alpha: { from: 0, to: 1 },
            duration: 300,
            yoyo: true,
            hold: 500,
            onComplete: () => {
                beam.destroy();
            }
        });

        // Add overlap logic inside the service or handle it directly
        // Here we'll handle the overlap during the beam's short life
        const clearEntities = (group: Phaser.Physics.Arcade.Group, isEnemy: boolean) => {
            scene.physics.add.overlap(beam, group, (b: any, entity: any) => {
                if (entity.active) {
                    entity.destroy();
                    if (isEnemy) {
                        (scene as any).score += 200;
                        if ((scene as any).scoreText) {
                            (scene as any).scoreText.setText(`SCORE: ${(scene as any).score}`);
                        }
                        (scene as any).createFloatingText(entity.x, entity.y, "CENSORED NO MORE!", '#00ffff');
                    } else {
                        (scene as any).createFloatingText(entity.x, entity.y, "CLEARED!", '#ffffff', 15);
                    }
                }
            });
        };

        // Apply overlap for enemies
        enemyGroups.forEach(group => clearEntities(group, true));
        // Apply overlap for projectiles/obstacles
        projectileGroups.forEach(group => clearEntities(group, false));

        // Special case: hit Boss
        scene.physics.add.overlap(beam, (scene as any).boss, (b: any, boss: any) => {
            if ((scene as any).bossActive) {
                (scene as any).bossHit(50);
                (scene as any).createFloatingText(boss.x, boss.y, "ORBITAL STRIKE!", '#00ffff', 40);
            }
        });
    }
}
