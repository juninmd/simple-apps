import Phaser from 'phaser';

export class PatriotSignalService {
    static activate(scene: Phaser.Scene, player: Phaser.Physics.Arcade.Sprite) {
        const anyScene = scene as any;
        if (anyScene.isSignalActive) return;

        anyScene.isSignalActive = true;

        if (typeof anyScene.createFloatingText === 'function') {
            try {
                anyScene.createFloatingText(player.x, player.y - 40, "S.O.S. BEACON DEPLOYED!", '#00ffff', 25);
            } catch(e) {}
        }

        // Flash screen
        scene.cameras.main.flash(300, 0, 255, 255);

        // Create the light cone graphic
        const lightCone = scene.add.graphics();
        lightCone.setDepth(15);
        lightCone.setBlendMode(Phaser.BlendModes.ADD);
        anyScene.signalLightCone = lightCone;

        anyScene.signalAngle = 0; // Starts facing straight up
        anyScene.signalDirection = 1; // 1 for right, -1 for left

        // Effect lasts for 8 seconds
        scene.time.delayedCall(8000, () => {
            anyScene.isSignalActive = false;
            if (anyScene.signalLightCone) {
                anyScene.signalLightCone.destroy();
                anyScene.signalLightCone = null;
            }
            if (typeof anyScene.createFloatingText === 'function') {
                try {
                    anyScene.createFloatingText(player.x, player.y - 40, "BEACON DEPLETED", '#00ffff', 20);
                } catch(e) {}
            }
        });
    }

    static update(scene: Phaser.Scene, player: Phaser.Physics.Arcade.Sprite, enemiesGroup: Phaser.Physics.Arcade.Group, boss: Phaser.Physics.Arcade.Sprite) {
        const anyScene = scene as any;
        if (!anyScene.isSignalActive || !anyScene.signalLightCone || !player.active) return;

        const lightCone = anyScene.signalLightCone as Phaser.GameObjects.Graphics;
        lightCone.clear();

        // Sway back and forth
        anyScene.signalAngle += 0.05 * anyScene.signalDirection;
        if (anyScene.signalAngle > 0.5) anyScene.signalDirection = -1;
        if (anyScene.signalAngle < -0.5) anyScene.signalDirection = 1;

        const length = 600;
        const width = 150; // Width of the cone at the end

        const baseAngle = -Math.PI / 2 + anyScene.signalAngle; // Upward base direction

        // Calculate cone polygon points
        const p1x = player.x;
        const p1y = player.y;

        const p2x = player.x + Math.cos(baseAngle - 0.2) * length;
        const p2y = player.y + Math.sin(baseAngle - 0.2) * length;

        const p3x = player.x + Math.cos(baseAngle + 0.2) * length;
        const p3y = player.y + Math.sin(baseAngle + 0.2) * length;

        lightCone.fillStyle(0x00ffff, 0.4);
        lightCone.beginPath();
        lightCone.moveTo(p1x, p1y);
        lightCone.lineTo(p2x, p2y);
        lightCone.lineTo(p3x, p3y);
        lightCone.closePath();
        lightCone.fillPath();

        // Triangle for intersection testing
        const triangle = new Phaser.Geom.Triangle(p1x, p1y, p2x, p2y, p3x, p3y);

        // Check intersection with enemies
        enemiesGroup.children.each((enemy: any) => {
            if (enemy && enemy.active && enemy.body) {
                if (Phaser.Geom.Triangle.ContainsPoint(triangle, new Phaser.Geom.Point(enemy.x, enemy.y))) {
                    const ex = enemy.x;
                    const ey = enemy.y;
                    enemy.destroy();

                    anyScene.score += 25;
                    if (anyScene.scoreText) {
                        anyScene.scoreText.setText(`SCORE: ${anyScene.score}`);
                    }

                    if (typeof anyScene.createExplosion === 'function') {
                        anyScene.createExplosion(ex, ey);
                    }
                }
            }
            return true;
        });

        // Damage boss if in cone
        if (boss && boss.active && anyScene.bossActive) {
            if (Phaser.Geom.Triangle.ContainsPoint(triangle, new Phaser.Geom.Point(boss.x, boss.y))) {
                if (anyScene.hitBoss) {
                     // Simulate hitting the boss. Just damage every few frames to avoid instant kill
                     if (scene.time.now % 10 === 0) {
                          anyScene.hitBoss(boss, null);
                     }
                }
            }
        }
    }
}
