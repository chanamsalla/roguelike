export declare class GameMap {
    width: number;
    height: number;
    tiles: number[][];
    constructor(width: number, height: number);
    private generateDungeon;
    isWalkable(x: number, y: number): boolean;
    getTileSymbol(x: number, y: number): string;
}
//# sourceMappingURL=Map.d.ts.map