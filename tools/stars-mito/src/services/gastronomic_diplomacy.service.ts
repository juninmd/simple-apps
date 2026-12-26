import Phaser from 'phaser';
import { GameScene } from '../scenes/game.scene';

export class GastronomicDiplomacyService {
    /**
     * Activates the Gastronomic Diplomacy mechanic (Hamburger allegory).
     * @param scene The GameScene instance.
     * @param player The player sprite.
     * @param patties Group to hold the kyber patties.
     */
    static activate(scene: GameScene, player: Phaser.Physics.Arcade.Sprite, patties: Phaser.Physics.Arcade.Group): void {
        const text = scene.add.text(player.x, player.y - 30, "GASTRONOMIC DIPLOMACY!", {
            fontSize: '20px',
            color: '#ff4500',
            fontStyle: 'bold',
            stroke: '#000000',
            strokeThickness: 3
        }).setOrigin(0.5);

        scene.tweens.add({
            targets: text,
            y: player.y - 60,
            alpha: 0,
            duration: 1500,
            onComplete: () => text.destroy()
        });

        // Spawn 3 orbiting patties
        for (let i = 0; i < 3; i++) {
            const patty = patties.get(player.x, player.y, 'kyber_patty');
            if (patty) {
                patty.setActive(true);
                patty.setVisible(true);
                patty.body.enable = true;
                patty.setData('angleOffset', (Math.PI * 2 / 3) * i);
                patty.setData('isOrbiting', true);
                patty.setData('fireTime', scene.time.now + 5000); // Orbit for 5s then fire
            }
        }
    }

    /**
     * Updates the orbiting patties.
     * @param scene The GameScene instance.
     * @param patties The group of kyber patties.
     * @param player The player sprite.
     * @param time Current game time.
     */
    static update(scene: GameScene, patties: Phaser.Physics.Arcade.Group, player: Phaser.Physics.Arcade.Sprite, time: number): void {
        const orbitRadius = 60;
        const orbitSpeed = 0.003;

        patties.children.each((patty: any) => {
            if (patty && patty.active) {
                if (patty.getData('isOrbiting')) {
                    const angleOffset = patty.getData('angleOffset');
                    const currentAngle = (time * orbitSpeed) + angleOffset;

                    patty.x = player.x + Math.cos(currentAngle) * orbitRadius;
                    patty.y = player.y + Math.sin(currentAngle) * orbitRadius;

                    if (time > patty.getData('fireTime')) {
                        patty.setData('isOrbiting', false);

                        // Calculate vector moving away from center
                        const vx = Math.cos(currentAngle) * 400;
                        const vy = Math.sin(currentAngle) * 400;

                        patty.setVelocity(vx, vy);
                    }
                }

                // Destroy if far off screen
                if (patty.y < -100 || patty.y > scene.scale.height + 100 || patty.x < -100 || patty.x > scene.scale.width + 100) {
                    patty.destroy();
                }
            }
            return true;
        });
    }

    /**
     * Handle hit on enemy.
     * @param scene GameScene instance.
     * @param patty The patty projectile.
     * @param enemy The enemy hit.
     */
    static hitEnemy(scene: GameScene, patty: Phaser.Physics.Arcade.Sprite, enemy: Phaser.Physics.Arcade.Sprite): void {
        if (patty.active && enemy.active) {
            enemy.destroy();
            patty.destroy();
            scene.score += 150;
            if (scene.scoreText) scene.scoreText.setText(`SCORE: ${scene.score}`);
        }
    }
}
