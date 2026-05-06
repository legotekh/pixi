import * as PIXI from 'pixi.js';
import { Card } from './Card';

export class Scroller extends PIXI.Container {
    private isDragging: boolean = false;
    private dragStartY: number = 0;
    private dragStartX: number = 0;
    private velocity: number = 0;

    constructor() {
        super();

        for (let i = 0; i < 10; i++) {
            const card = new Card(300, 150, 0x999999, 20);
            card.y = i * (150 + 20);
            this.addChild(card);
        }

        this.eventMode = 'dynamic';
        this.cursor = 'pointer';

        this.on('pointerdown', this.onDragStart, this);
        this.on('pointermove', this.onDragMove, this);
        this.on('pointerup', this.onDragEnd, this);
        this.on('pointerupoutside', this.onDragEnd, this);

        window.addEventListener('wheel', (event) => {
        const isHorizontal = window.innerWidth > window.innerHeight;
        if (isHorizontal) {
            this.x -= (event.deltaX || event.deltaY); 
        } else {
            this.y -= event.deltaY;
        }
    });
    PIXI.Ticker.shared.add(() => {
    if (!this.isDragging && Math.abs(this.velocity) > 0.1) {
        const isHorizontal = window.innerWidth > window.innerHeight;
        
        if (isHorizontal) {
            this.x += this.velocity;
        } else {
            this.y += this.velocity;
        }
        
        this.velocity *= 0.95; 
    }
});
    }

    

    private onDragStart(event: PIXI.FederatedPointerEvent): void {
        this.isDragging = true;
        this.dragStartY = event.global.y;
        this.dragStartX = event.global.x;
        this.velocity = 0;
    }

    private onDragMove(event: PIXI.FederatedPointerEvent): void {
        if(!this.isDragging) return;
        const isHorizontal = window.innerWidth > window.innerHeight;
        if(isHorizontal){
            const newX = event.global.x;
            const deltaX = newX - this.dragStartX;
            this.x += deltaX;
            this.velocity = deltaX;
            this.dragStartX = newX;
        }
        else{
            const newPosition = event.global.y;
            const deltaY = newPosition - this.dragStartY;
            this.y += deltaY;
            this.velocity = deltaY;
            this.dragStartY = newPosition;
        }
    }

    private onDragEnd(): void {
        this.isDragging = false;
    }

    public updateLayout(): void {
    const isHorizontal = window.innerWidth > window.innerHeight;

    this.children.forEach((child, index) => {
        if (isHorizontal) {
            child.x = index * 320;
            child.y = 0;
        } else {
            child.x = 0;
            child.y = index * 170;
        }
    });
}
}