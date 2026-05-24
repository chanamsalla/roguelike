export class GameMap {
  width: number;
  height: number;
  tiles: number[][];

  constructor(width: number, height: number) {
    this.width = width;
    this.height = height;
    this.tiles = this.generateDungeon(width, height);
  }

  private generateDungeon(width: number, height: number): number[][] {
    const tiles: number[][] = [];
    
    // Initialize with walls (1 = wall, 0 = floor)
    for (let y = 0; y < height; y++) {
      const row: number[] = [];
      for (let x = 0; x < width; x++) {
        // Create borders
        if (x === 0 || x === width - 1 || y === 0 || y === height - 1) {
          row.push(1);
        } else {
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

  isWalkable(x: number, y: number): boolean {
    if (x < 0 || x >= this.width || y < 0 || y >= this.height) {
      return false;
    }
    return this.tiles[y][x] === 0;
  }

  getTileSymbol(x: number, y: number): string {
    if (this.tiles[y][x] === 1) {
      return '#';
    }
    return '.';
  }
}