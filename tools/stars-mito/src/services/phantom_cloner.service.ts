import Phaser from 'phaser';

export class PhantomClonerService {
    static activate(scene: Phaser.Scene, player: Phaser.Physics.Arcade.Sprite) {
        if ((scene as any).phantomClonesActive) return;

        (scene as any).phantomClonesActive = true;
        scene.cameras.main.flash(300, 100, 100, 255);
        (scene as any).createFloatingText(player.x, player.y - 40, "PHANTOM STAFF HIRED!", '#88ccff', 25);

        // Create clones
        const cloneLeft = scene.physics.add.sprite(player.x - 60, player.y + 20, 'phantom_clone_ship');
        const cloneRight = scene.physics.add.sprite(player.x + 60, player.y + 20, 'phantom_clone_ship');

        [cloneLeft, cloneRight].forEach((clone, idx) => {
            clone.setActive(true);
            clone.setVisible(true);
            clone.setAlpha(0.5);
            clone.setTint(0x88ccff);
            clone.setDepth(player.depth - 1);
            clone.setData('offsetX', idx === 0 ? -60 : 60);
            clone.setData('offsetY', 20);
        });

        (scene as any).phantomClones = [cloneLeft, cloneRight];

        // Random duration between 10 to 20 seconds, representing sudden 'audits'
        const duration = Phaser.Math.Between(10000, 20000);
        scene.time.delayedCall(duration, () => {
            if ((scene as any).phantomClonesActive) {
                (scene as any).phantomClonesActive = false;
                [cloneLeft, cloneRight].forEach(clone => {
                    if (clone && clone.active) {
                        scene.tweens.add({
                            targets: clone,
                            alpha: 0,
                            duration: 500,
                            onComplete: () => clone.destroy()
                        });
                    }
                });
                (scene as any).phantomClones = [];
                (scene as any).createFloatingText(player.x, player.y, "AUDIT EVADED! PHANTOMS GONE.", '#ff8800', 20);
            }
        });
    }

    static update(scene: Phaser.Scene, player: Phaser.Physics.Arcade.Sprite) {
        if ((scene as any).phantomClonesActive && (scene as any).phantomClones && player.active) {
            const clones = (scene as any).phantomClones;
            clones.forEach((clone: Phaser.Physics.Arcade.Sprite) => {
                if (clone && clone.active) {
                    // Smooth follow with offset
                    const targetX = player.x + clone.getData('offsetX');
                    const targetY = player.y + clone.getData('offsetY');
                    clone.x += (targetX - clone.x) * 0.2;
                    clone.y += (targetY - clone.y) * 0.2;
                }
            });
        } else if (!player.active && (scene as any).phantomClonesActive) {
            // Player destroyed
            (scene as any).phantomClonesActive = false;
            if ((scene as any).phantomClones) {
                 ((scene as any).phantomClones).forEach((c: any) => c.destroy());
            }
            (scene as any).phantomClones = [];
        }
    }

    static fire(scene: Phaser.Scene, bulletsGroup: Phaser.Physics.Arcade.Group) {
         if ((scene as any).phantomClonesActive && (scene as any).phantomClones) {
             const clones = (scene as any).phantomClones;
             clones.forEach((clone: Phaser.Physics.Arcade.Sprite) => {
                 if (clone && clone.active) {
                     const bullet = bulletsGroup.get(clone.x, clone.y - 20, 'bullet');
                     if (bullet) {
                         bullet.setActive(true);
                         bullet.setVisible(true);
                         bullet.body.enable = true;
                         bullet.setVelocityY(-600);
                         bullet.setTint(0x88ccff); // distinct bullet color
                     }
                 }
             });
         }
    }
}
