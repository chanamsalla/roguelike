"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GameMap = void 0;
class GameMap {
    constructor(width, height) {
        Object.defineProperty(this, "width", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: void 0
        });
        Object.defineProperty(this, "height", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: void 0
        });
        Object.defineProperty(this, "tiles", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: void 0
        });
        this.width = width;
        this.height = height;
        this.tiles = this.generateDungeon(width, height);
    }
    generateDungeon(width, height) {
        const tiles = [];
        // Initialize with walls (1 = wall, 0 = floor)
        for (let y = 0; y < height; y++) {
            const row = [];
            for (let x = 0; x < width; x++) {
                // Create borders
                if (x === 0 || x === width - 1 || y === 0 || y === height - 1) {
                    row.push(1);
                }
                else {
                    // Random walls for interior
                    row.push(Math.random() < 0.15 ? 1 : 0);
                }
            }
            tiles.push(row);
        }
        // Carve out a simple room
        for (let y = 5; y < height - 5; y++) {
            for (let x = 5; x < width - 5; x++) {
                tiles[y][x] = 0;
            }
        }
        return tiles;
    }
    isWalkable(x, y) {
        if (x < 0 || x >= this.width || y < 0 || y >= this.height) {
            return false;
        }
        return this.tiles[y][x] === 0;
    }
    getTileSymbol(x, y) {
        if (this.tiles[y][x] === 1) {
            return '#';
        }
        return '.';
    }
}
exports.GameMap = GameMap;
//# sourceMappingURL=Map.js.map