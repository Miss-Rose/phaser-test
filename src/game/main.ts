import { Boot } from './scenes/Boot';
import { MainScene } from './scenes/MainScene';
import { AUTO, Game } from 'phaser';
import {GAME_HEIGHT, GAME_WIDTH} from "../GameConfig";
import {Preloader} from "./scenes/Preloader";

const config: Phaser.Types.Core.GameConfig = {
    type: AUTO,
    width: GAME_WIDTH,
    height: GAME_HEIGHT,
    backgroundColor: '#000',
    scale: {
        mode: Phaser.Scale.RESIZE,
        autoCenter: Phaser.Scale.CENTER_BOTH
    },
    scene: [
        Boot,
        Preloader,
        MainScene,
    ]
};

const StartGame = (parent: string) => {

    return new Game({ ...config, parent });

}

export default StartGame;
