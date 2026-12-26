import Phaser from 'phaser';

export class FiscalParadiseService {
    static activate(scene: Phaser.Scene, player: Phaser.Physics.Arcade.Sprite, shields: Phaser.Physics.Arcade.Group) {
        if ((scene as any).isFiscalParadiseActive) return;

        (scene as any).isFiscalParadiseActive = true;
        (scene as any).createFloatingText(player.x, player.y, "FISCAL PARADISE SECURED!", '#00aaff', 30);
        scene.cameras.main.flash(500, 0, 170, 255);

        // Spawn orbiting tax haven shields
        for (let i = 0; i < 3; i++) {
            const shield = shields.get(player.x, player.y, 'tax_haven_shield');
            if (shield) {
                shield.setActive(true);
                shield.setVisible(true);
                shield.setData('angle', i * (Math.PI * 2 / 3));
                shield.setData('radius', 60);
                shield.body.enable = true;
            }
        }

        scene.time.delayedCall(12000, () => {
            (scene as any).isFiscalParadiseActive = false;
            shields.clear(true, true);
            (scene as any).createFloatingText(player.x, player.y, "ACCOUNTS AUDITED!", '#ff0000', 25);
        });
    }

    static update(scene: Phaser.Scene, player: Phaser.Physics.Arcade.Sprite, shields: Phaser.Physics.Arcade.Group, time: number) {
        if (!(scene as any).isFiscalParadiseActive) return;

        shields.children.each((shield: any) => {
            if (shield && shield.active) {
                const angle = shield.getData('angle') + 0.05;
                shield.setData('angle', angle);
                const radius = shield.getData('radius');
                shield.x = player.x + Math.cos(angle) * radius;
                shield.y = player.y + Math.sin(angle) * radius;
            }
            return true;
        });
    }

    static hitProjectile(scene: Phaser.Scene, shield: Phaser.Physics.Arcade.Sprite, projectile: Phaser.Physics.Arcade.Sprite, assets: Phaser.Physics.Arcade.Group) {
        if (!shield.active || !projectile.active) return;

        const px = projectile.x;
        const py = projectile.y;

        projectile.destroy();

        const asset = assets.get(px, py, 'unreported_assets');
        if (asset) {
            asset.setActive(true);
            asset.setVisible(true);
            asset.setVelocityY(100);
            asset.body.enable = true;
        }
    }

    static collectAsset(scene: Phaser.Scene, player: Phaser.Physics.Arcade.Sprite, asset: Phaser.Physics.Arcade.Sprite) {
        asset.destroy();
        (scene as any).score += 500 * ((scene as any).isInvertedDimension ? 3 : 1);

        // Decrease truth meter for accepting dirty money
        (scene as any).truthMeter = Math.max(0, (scene as any).truthMeter - 5);

        if (!(scene as any).isCorporateCreditActive && (scene as any).scoreText) {
            (scene as any).scoreText.setText(`SCORE: ${(scene as any).score}`);
        }
        (scene as any).createFloatingText(player.x, player.y, "+500 (SECRET)", '#ffd700');
    }
}
