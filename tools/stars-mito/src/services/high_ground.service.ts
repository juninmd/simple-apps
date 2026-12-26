import Phaser from 'phaser';

export class HighGroundService {
    static activate(scene: Phaser.Scene, player: Phaser.Physics.Arcade.Sprite) {
        (scene as any).createFloatingText(player.x, player.y, "I HAVE THE HIGH GROUND!", '#00aaff', 30);

        // Push all enemies down
        const enemyGroups = [
            (scene as any).enemies,
            (scene as any).togas,
            (scene as any).ufoGroup,
            (scene as any).squids,
            (scene as any).tanks,
            (scene as any).heavyTransports,
            (scene as any).nebulaWhales
        ];

        let affected = 0;

        for (const group of enemyGroups) {
            if (!group) continue;
            group.children.each((enemyObj) => {
                const enemy = enemyObj as Phaser.Physics.Arcade.Sprite;
                if (enemy && enemy.active) {
                    if (enemy.y < player.y) {
                        // They tried it...
                        enemy.setVelocityY(Math.max(enemy.body.velocity.y, 400));
                        enemy.setTint(0xff8888);
                        affected++;
                    }
                }
                return true;
            });
        }

        if (affected > 0) {
             scene.time.delayedCall(1000, () => {
                 (scene as any).createFloatingText(player.x, player.y, `DON'T TRY IT!`, '#00aaff', 25);
             });
        }
    }
}
