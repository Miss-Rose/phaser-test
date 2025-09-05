import {IResizeData, ResizeManager} from "../../utils/ResizeManager";
import {Scene} from "phaser";
import {scaleManager} from "../../utils/ScaleManager";

export class MainScene extends Scene
{
    private resizeManager!: ResizeManager;
    private logo!: Phaser.GameObjects.Text;
    background: Phaser.GameObjects.Image;

    constructor() {
        super({ key: 'MainScene' });
    }

    create() {
        this.resizeManager = new ResizeManager(this.game);
        this.background = this.add.image(0, 0, 'background').setOrigin(0.5);

        this.logo = this.add.text(0, 0, 'PHASER', {
            font: '128px Arial',
            color: '#ffffff',
            align: 'center'
        }).setOrigin(0.5);

        this.game.events.on('gameResized', this.handleResize, this);

        this.resizeManager.triggerResize();
    }

    private handleResize(data: IResizeData): void {
        const { width, height } = data;
        console.log('width, height', width, height);

        this.cameras.main.centerOn(0, 0);

        this.background.setPosition(0, 0);
        const bgScale = scaleManager.COVER(this.background);
        this.background.setScale(bgScale);

        this.logo.setPosition(0, 0);
        this.logo.setScale(scaleManager.CONTAIN());
    }

    shutdown() {
        this.game.events.off('resize', this.handleResize, this);
    }
}

