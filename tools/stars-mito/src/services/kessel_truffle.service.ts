import Phaser from 'phaser';

export class KesselTruffleService {
    static activate(scene: Phaser.Scene, player: any, enemiesGroup: Phaser.Physics.Arcade.Group, smuggledJewelsGroup: Phaser.Physics.Arcade.Group) {
        scene.cameras.main.flash(300, 139, 69, 19); // Brown flash
        (scene as any).createFloatingText(player.x, player.y - 40, "SYNDICATE WASHING!", '#8b4513', 30);

        // Convert visible small enemies to smuggled_jewels
        enemiesGroup.children.each((enemy: any) => {
            if (enemy.active && enemy.texture.key !== 'boss' && enemy.texture.key !== 'blockade_ship') {
                if (enemy.y > 0 && enemy.y < scene.scale.height && enemy.x > 0 && enemy.x < scene.scale.width) {
                    const jewel = smuggledJewelsGroup.get(enemy.x, enemy.y, 'smuggled_jewel');
                    if (jewel) {
                        jewel.setActive(true);
                        jewel.setVisible(true);
                        jewel.body.enable = true;
                        jewel.setVelocityY(50);
                    }
                    enemy.destroy();
                }
            }
            return true;
        });

        // Apply temporary score multiplier and speed debuff
        (scene as any).scoreMultiplier = ((scene as any).scoreMultiplier || 1) * 2;
        (scene as any).playerSpeedModifier = 0.5; // Slow down

        const duration = 10000; // 10 seconds
        scene.time.delayedCall(duration, () => {
            (scene as any).scoreMultiplier = ((scene as any).scoreMultiplier || 2) / 2;
            (scene as any).playerSpeedModifier = 1; // Restore speed
            (scene as any).createFloatingText(player.x, player.y, "WASHING COMPLETE", '#8b4513', 20);
        });
    }
}
