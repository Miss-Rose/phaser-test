import {GAME_HEIGHT, GAME_WIDTH} from "../GameConfig";

class ScaleManager {
    private gameBigSide: number;
    private gameSmallSide: number;
    private screenBigSide: number;
    private screenSmallSide: number;
    private screenWidth: number;
    private screenHeight: number;

    constructor() {
        this.gameBigSide = Math.max(GAME_WIDTH, GAME_HEIGHT);
        this.gameSmallSide = Math.min(GAME_WIDTH, GAME_HEIGHT);

        this.screenWidth = GAME_WIDTH;
        this.screenHeight = GAME_HEIGHT;
        this.screenBigSide = this.gameBigSide;
        this.screenSmallSide = this.gameSmallSide;
    }

    public setScreenSize(width: number, height: number): void {
        this.screenWidth = width;
        this.screenHeight = height;
        this.screenBigSide = Math.max(width, height);
        this.screenSmallSide = Math.min(width, height);
    }

    public COVER(object: { width: number, height: number }): number {
        const scaleX = this.screenWidth / object.width;
        const scaleY = this.screenHeight / object.height;
        return Math.max(scaleX, scaleY);
    }

    public CONTAIN(): number {
        return Math.min(this.screenBigSide / this.gameBigSide, this.screenSmallSide / this.gameSmallSide);
    }
}

export const scaleManager = new ScaleManager();

