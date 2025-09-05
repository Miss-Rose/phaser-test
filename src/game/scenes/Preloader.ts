import { ResizeManager} from "../../utils/ResizeManager";
import {Scene} from "phaser";
import {scaleManager} from "../../utils/ScaleManager";

export class Preloader extends Scene
{
    private resizeManager!: ResizeManager;
    private loadingBarContainer!: Phaser.GameObjects.Container;
    private progressBar!: Phaser.GameObjects.Rectangle;

    constructor ()
    {
        super('Preloader');
    }

    preload ()
    {
        this.setupLoadingBar();
        this.resizeManager = new ResizeManager(this.game);
        this.game.events.on('resize', this.handleResize, this);
        this.resizeManager.triggerResize();

        this.load.on('complete', () => {
            this.scene.start('MainScene');
        });

        this.load.setPath('assets');
        this.load.image('logo', 'logo.png');
    }

    private setupLoadingBar(): void {
        const barWidth = 468;
        const barHeight = 32;
        const barX = -(barWidth / 2);
        const barY = 0;

        this.loadingBarContainer = this.add.container(0, 0);

        const border = this.add.graphics();
        border.lineStyle(2, 0xffffff);
        border.strokeRect(barX, barY - barHeight / 2, barWidth, barHeight);

        this.progressBar = this.add.rectangle(
            barX + 4,
            barY,
            4,
            barHeight - 8,
            0xffffff
        ).setOrigin(0, 0.5);

        this.loadingBarContainer.add([border, this.progressBar]);

        this.load.on('progress', (progress: number) => {
            this.progressBar.width = (barWidth - 8) * progress;
        });
    }

    private handleResize (): void {
        this.loadingBarContainer.setPosition(0, 0);
        this.loadingBarContainer.setScale(scaleManager.CONTAIN());
    }

    shutdown() {
        this.game.events.off('resize', this.handleResize, this);
    }
}

