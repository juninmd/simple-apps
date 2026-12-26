import Phaser from 'phaser';

export class NiobiumService {
    static activate(scene: Phaser.Scene, player: any, item: any) {
        item.destroy();

        // Prevent overriding other invulnerability modes
        if ((scene as any).isImmortalMode || (scene as any).isSpeederMode || (scene as any).isUntraceable) {
            (scene as any).createFloatingText(player.x, player.y, "+1000 NIOBIUM CREDIT!", '#00ffff');
            (scene as any).score += 1000;
            if ((scene as any).scoreText) (scene as any).scoreText.setText(`SCORE: ${(scene as any).score}`);
            return;
        }

        player.setData('isNiobiumCoated', true);
        player.setData('niobiumDurability', 5);
        player.setTint(0x00ffff); // Cyan/Niobium tint

        (scene as any).createFloatingText(player.x, player.y, "NIOBIUM COATING ACTIVE!", '#00ffff', 25);

        // Save original speed if not already saved
        if (!player.getData('originalSpeed')) {
            player.setData('originalSpeed', (scene as any).playerSpeed);
        }
    }

    static crushEnemy(scene: Phaser.Scene, player: any, enemy: any) {
        if (!enemy.active) return;

        // Destroy the enemy
        (scene as any).createExplosion(enemy.x, enemy.y);
        enemy.destroy();

        // Massive score bonus
        const bonus = 2500;
        (scene as any).score += bonus;
        if ((scene as any).scoreText) (scene as any).scoreText.setText(`SCORE: ${(scene as any).score}`);

        // Show crush text
        (scene as any).createFloatingText(enemy.x, enemy.y, "CRUSHED!", '#00ffff', 20);

        // Play sound if available
        if (scene.sound.get('explosion')) {
            scene.sound.play('explosion');
        }

        // Camera shake for impact
        scene.cameras.main.shake(100, 0.01);

        // Reduce durability
        let durability = player.getData('niobiumDurability');
        durability -= 1;
        player.setData('niobiumDurability', durability);

        if (durability <= 0) {
            this.deactivate(scene, player);
        } else {
            (scene as any).createFloatingText(player.x, player.y + 30, `INTEGRITY: ${durability}/5`, '#ffffff', 16);
        }
    }

    static deactivate(scene: Phaser.Scene, player: any) {
        player.setData('isNiobiumCoated', false);
        player.clearTint();
        (scene as any).createFloatingText(player.x, player.y, "NIOBIUM DEPLETED", '#ff0000', 20);
    }
}
