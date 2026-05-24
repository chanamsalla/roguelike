import { Player } from './Player.js';
import { Enemy } from './Enemy.js';
import { GameMap } from './Map.js';
export declare class Game {
    player: Player;
    enemies: Enemy[];
    map: GameMap;
    isGameOver: boolean;
    messageLog: string[];
    logLimit: number;
    constructor(width?: number, height?: number);
    spawnEnemy(type: 'slime' | 'goblin' | 'skeleton' | 'orc', x?: number, y?: number): void;
    log(message: string): void;
    update(): void;
    handleInput(key: string): void;
    checkCombat(x: number, y: number): void;
    combat(attacker: Player | Enemy, target: Player | Enemy): void;
    getScreenLines(): string[];
    getStats(): string;
    getMessages(): string[];
}
//# sourceMappingURL=Game.d.ts.map