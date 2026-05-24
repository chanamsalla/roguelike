export type Position = {
    x: number;
    y: number;
};
export interface Entity {
    position: Position;
    symbol: string;
    color?: string;
    name: string;
    passable: boolean;
    xpValue?: number;
}
export interface Creature extends Entity {
    hp: number;
    maxHp: number;
    attack: number;
    isAlive(): boolean;
}
//# sourceMappingURL=Entity.d.ts.map