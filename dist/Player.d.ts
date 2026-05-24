import { Entity, Position } from './Entity.js';
export declare class Player implements Entity {
    position: Position;
    symbol: string;
    name: string;
    passable: boolean;
    hp: number;
    maxHp: number;
    attack: number;
    level: number;
    xp: number;
    constructor(startX: number, startY: number);
    move(dx: number, dy: number): void;
    takeDamage(amount: number): void;
    heal(amount: number): void;
    gainXp(amount: number): void;
    private levelUp;
    isAlive(): boolean;
}
//# sourceMappingURL=Player.d.ts.map