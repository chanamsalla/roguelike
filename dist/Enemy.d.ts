import { Entity, Position } from './Entity.js';
export declare class Enemy implements Entity {
    position: Position;
    symbol: string;
    name: string;
    passable: boolean;
    hp: number;
    maxHp: number;
    attack: number;
    xpValue: number;
    constructor(x: number, y: number, type: 'slime' | 'goblin' | 'skeleton' | 'orc');
    takeDamage(amount: number): void;
    isAlive(): boolean;
}
//# sourceMappingURL=Enemy.d.ts.map