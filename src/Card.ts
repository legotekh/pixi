import * as PIXI from 'pixi.js';



export class Card extends PIXI.Graphics {
    constructor (
        width: number,
        height: number,
        color: number,
        radius: number)
        {
        super();
        this.roundRect(0, 0, width, height, radius).fill(color);
    }
}