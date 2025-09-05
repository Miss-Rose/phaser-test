import {scaleManager} from "./ScaleManager";
import Phaser from 'phaser';

export interface IResizeData {
    width: number;
    height: number;
    orientation: 'landscape' | 'portrait';
}

export class ResizeManager {
    private game: Phaser.Game;

    constructor(game: Phaser.Game) {
        this.game = game;
        this.game.scale.on(Phaser.Scale.Events.RESIZE, this.onResize, this);
    }

    private onResize(gameSize: Phaser.Structs.Size): void {
        const { width, height } = gameSize;

        scaleManager.setScreenSize(width, height);

        const orientation = width > height ? 'landscape' : 'portrait';

        const resizeData: IResizeData = {
            width,
            height,
            orientation,
        };

        this.game.events.emit('gameResized', resizeData);
    }

    public triggerResize(): void {
        this.onResize(this.game.scale.gameSize);
    }
}

