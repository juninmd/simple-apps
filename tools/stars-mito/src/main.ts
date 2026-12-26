import './style.css'
import Phaser from 'phaser'
import { BootScene, TitleScene, GameScene, HangarScene, SectorScene, DossierScene, PauseScene } from './scenes'
import { VoiceService } from './services/voice.service';

VoiceService.init();

const config: Phaser.Types.Core.GameConfig = {
    type: Phaser.AUTO,
    // Optimize for mobile vertical orientation (9:16 aspect ratio base)
    width: 1080,
    height: 1920,
    parent: 'game-container',
    physics: {
        default: 'arcade',
        arcade: {
            gravity: { y: 0, x: 0 },
            debug: false
        }
    },
    backgroundColor: '#000000',
    scene: [BootScene, TitleScene, HangarScene, SectorScene, GameScene, DossierScene, PauseScene],
    scale: {
        // Use FIT to ensure the game scales to fit the screen while maintaining aspect ratio
        mode: Phaser.Scale.FIT,
        autoCenter: Phaser.Scale.CENTER_BOTH,
    }
};

(window as any).game = new Phaser.Game(config);
