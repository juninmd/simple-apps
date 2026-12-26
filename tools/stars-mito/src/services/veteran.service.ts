import Phaser from 'phaser';

export class VeteranService {
    static applyVeteranBuff(scene: Phaser.Scene, player: Phaser.Physics.Arcade.Sprite) {
        (scene as any).isVeteranMode = true;
        (scene as any).createFloatingText(player.x, player.y, "HISTÓRICO DE ATLETA!", '#ffd700', 30);
        player.setTint(0xffd700);

        scene.time.delayedCall(10000, () => {
            if (player && player.active) {
                (scene as any).isVeteranMode = false;
                if (!(scene as any).isTitanMode && !(scene as any).isHitchhiking && !(scene as any).isImponderable) {
                    player.clearTint();
                }
            }
        });
    }

    static applySwampDebuff(scene: Phaser.Scene, player: Phaser.Physics.Arcade.Sprite, nebula: Phaser.Physics.Arcade.Sprite) {
        if ((scene as any).isVeteranMode || (scene as any).isTitanMode || (scene as any).isUnbreakable) {
             // Immune
             (scene as any).createFloatingText(player.x, player.y, "SISTEMA BYPASSED!", '#00ff00', 20);
             nebula.destroy();
             return;
        }

        if (!(scene as any).isNebulaSlowed) {
             (scene as any).isNebulaSlowed = true;
             (scene as any).createFloatingText(player.x, player.y, "O SISTEMA TE PEGA...", '#800080', 25);
             player.setTint(0x800080);
             scene.cameras.main.shake(200, 0.01);

             scene.time.delayedCall(5000, () => {
                  if (player && player.active) {
                      (scene as any).isNebulaSlowed = false;
                      if (!(scene as any).isVeteranMode && !(scene as any).isTitanMode && !(scene as any).isHitchhiking && !(scene as any).isImponderable) {
                          player.clearTint();
                      }
                      (scene as any).createFloatingText(player.x, player.y, "LIVRE DO SISTEMA!", '#00ff00', 20);
                  }
             });
        }
    }
}
