import './style.css';
import * as PIXI from 'pixi.js';
import { Scroller } from './Scroller';

class App {
    public pixiApp: PIXI.Application;

    constructor() {
        this.pixiApp = new PIXI.Application();
    }

    public async init() {
        await this.pixiApp.init({
            resizeTo: window,
            backgroundColor: 0xe0e0e0,
            resolution: window.devicePixelRatio || 1,
            autoDensity: true,
        });

        const appContainer = document.getElementById('app');
        if (appContainer) {
            appContainer.appendChild(this.pixiApp.canvas);
        }

        const scroler = new Scroller();
        scroler.x = (window.innerWidth - 300) / 2;
        scroler.y = 50;

        this.pixiApp.stage.addChild(scroler);

        window.addEventListener('resize', () => {
        scroler.updateLayout();
        });
        scroler.updateLayout();
    }
}

const app = new App();
app.init();