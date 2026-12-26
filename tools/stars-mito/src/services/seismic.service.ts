import Phaser from 'phaser';
import { VoiceService } from './voice.service';

export class SeismicService {
    static triggerAnomaly(scene: Phaser.Scene, seismicBeams: Phaser.Physics.Arcade.Group) {
        if (!scene || !(scene as any).player || !(scene as any).player.active) return;

        // Random chance to occur every time the timer hits
        if (Math.random() > 0.4) return; // 40% chance

        (scene as any).createFloatingText(scene.scale.width / 2, scene.scale.height / 2, "SEISMIC ANOMALY!", '#ff0000', 40);
        scene.cameras.main.shake(1000, 0.01);
        VoiceService.speak('decree'); // Reusing voice for alert

        // Warn the player of the upcoming tremor lane
        const laneY = Phaser.Math.Between(150, scene.scale.height - 150);

        // Visual warning line
        const warningLine = scene.add.rectangle(scene.scale.width / 2, laneY, scene.scale.width, 60, 0xff0000, 0.3);
        scene.tweens.add({
            targets: warningLine,
            alpha: 0.8,
            duration: 200,
            yoyo: true,
            repeat: 7 // Flash for about 1.5 seconds
        });

        scene.time.delayedCall(1500, () => {
            warningLine.destroy();

            // Spawn the massive asphalt/beam tremor horizontally
            scene.cameras.main.shake(500, 0.05); // Stronger shake

            // Subtly referencing 'O Minhocão' or massive infrastructure collapse
            const direction = Math.random() > 0.5 ? 1 : -1;
            const startX = direction === 1 ? -400 : scene.scale.width + 400; // Start off screen

            const beam = seismicBeams.get(startX, laneY, 'seismic_beam');
            if (beam) {
                beam.setActive(true);
                beam.setVisible(true);
                beam.setDepth(20);
                beam.body.enable = true;

                // Move very fast across the screen
                beam.setVelocityX(1000 * direction);

                // Clean up when it leaves the screen
                scene.time.delayedCall(2000, () => {
                    if (beam && beam.active) {
                        beam.destroy();
                    }
                });
            }
        });
    }

    static hitEnemy(scene: Phaser.Scene, beam: Phaser.Physics.Arcade.Sprite, enemy: Phaser.Physics.Arcade.Sprite) {
        if (enemy && enemy.active) {
            enemy.destroy();
            (scene as any).score += 200;
            if ((scene as any).scoreText) (scene as any).scoreText.setText(`SCORE: ${(scene as any).score}`);
            (scene as any).createFloatingText(enemy.x, enemy.y, "CRUSHED!", '#ff0000', 16);
        }
    }

    static hitPlayer(scene: Phaser.Scene, beam: Phaser.Physics.Arcade.Sprite, player: Phaser.Physics.Arcade.Sprite) {
        if (!(scene as any).isUnbreakable && !(scene as any).isLegendMode && !(scene as any).isGatorMode && !(scene as any).isExiled) {
            // Massive hit, acts as a normal death collision
            (scene as any).hitPlayer(player, beam);
        }
    }
}
