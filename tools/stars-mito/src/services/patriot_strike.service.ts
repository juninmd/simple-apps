import Phaser from 'phaser';

export class PatriotStrikeService {
    static spawnRallyBeacon(scene: Phaser.Scene, rallyBeacons: Phaser.Physics.Arcade.Group) {
        if (rallyBeacons.countActive(true) >= 1) return;
        const x = Phaser.Math.Between(50, scene.scale.width - 50);
        const beacon = rallyBeacons.get(x, -50, 'rally_beacon');
        if (beacon) {
            beacon.setActive(true);
            beacon.setVisible(true);
            beacon.setVelocityY(150);
            beacon.body.enable = true;
        }
    }

    static triggerStrike(scene: Phaser.Scene, player: Phaser.Physics.Arcade.Sprite, strikers: Phaser.Physics.Arcade.Group) {
        // Visual text effect
        const text = scene.add.text(scene.scale.width / 2, scene.scale.height / 2, "PATRIOT STRIKE!", { fontSize: '40px', color: '#00ff00', fontStyle: 'bold', stroke: '#000000', strokeThickness: 4 }).setOrigin(0.5);
        scene.tweens.add({
            targets: text,
            y: scene.scale.height / 2 - 100,
            alpha: 0,
            duration: 2000,
            onComplete: () => text.destroy()
        });

        scene.cameras.main.flash(500, 0, 255, 0);

        // Spawn a line of "strikers" (allied motociata units that move up fast)
        for (let i = 0; i < 5; i++) {
            const xOffset = (i - 2) * 80;
            const striker = strikers.get(player.x + xOffset, scene.scale.height + 100, 'motociata_unit');
            if (striker) {
                striker.setActive(true);
                striker.setVisible(true);
                striker.setAngle(-90); // point upwards
                striker.setVelocityY(-600); // very fast upwards
                striker.body.enable = true;

                // Cleanup when off screen
                scene.time.delayedCall(3000, () => {
                    if (striker.active) striker.destroy();
                });
            }
        }
    }

    static hitEnemy(striker: Phaser.Physics.Arcade.Sprite, enemy: Phaser.Physics.Arcade.Sprite, scene: any) {
        if (!striker.active || !enemy.active) return;

        enemy.destroy();
        scene.score += 150;
        if (scene.scoreText) scene.scoreText.setText(`SCORE: ${scene.score}`);

        const text = scene.add.text(enemy.x, enemy.y, "CRUSHED!", { fontSize: '20px', color: '#00ff00', fontStyle: 'bold', stroke: '#000000', strokeThickness: 3 }).setOrigin(0.5);
        scene.tweens.add({
            targets: text,
            y: enemy.y - 50,
            alpha: 0,
            duration: 1000,
            onComplete: () => text.destroy()
        });

        // Strikers pierce enemies, so don't destroy striker
    }
}