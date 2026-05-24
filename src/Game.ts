import { Player } from './Player.js';
import { Enemy } from './Enemy.js';
import { GameMap } from './Map.js';

export class Game {
  player: Player;
  enemies: Enemy[];
  map: GameMap;
  isGameOver: boolean;
  messageLog: string[];
  logLimit: number;

  constructor(width: number = 80, height: number = 25) {
    this.map = new GameMap(width, height);
    this.player = new Player(10, 10);
    this.enemies = [];
    this.isGameOver = false;
    this.messageLog = [];
    this.logLimit = 10;
    
    // Add some initial enemies
    this.spawnEnemy('slime', 15, 10);
    this.spawnEnemy('goblin', 20, 10);
    this.spawnEnemy('skeleton', 15, 15);
    
    this.log("Welcome to the Roguelike! Use WASD or arrow keys to move.");
  }

  spawnEnemy(type: 'slime' | 'goblin' | 'skeleton' | 'orc', x?: number, y?: number): void {
    const enemy = new Enemy(x ?? 25, y ?? 15, type);
    this.enemies.push(enemy);
  }

  log(message: string): void {
    this.messageLog.push(message);
    if (this.messageLog.length > this.logLimit) {
      this.messageLog.shift();
    }
  }

  update(): void {
    if (this.isGameOver) return;

    // Remove dead enemies
    this.enemies = this.enemies.filter(enemy => enemy.isAlive());

    // Spawn new enemies periodically
    if (this.enemies.length < 3 && Math.random() < 0.1) {
      this.spawnEnemy('slime');
    }
  }

  handleInput(key: string): void {
    if (this.isGameOver) return;

    let dx = 0;
    let dy = 0;

    switch (key) {
      case 'ArrowUp':
      case 'w':
      case 'W':
        dy = -1;
        break;
      case 'ArrowDown':
      case 's':
      case 'S':
        dy = 1;
        break;
      case 'ArrowLeft':
      case 'a':
      case 'A':
        dx = -1;
        break;
      case 'ArrowRight':
      case 'd':
      case 'D':
        dx = 1;
        break;
      case ' ':
        // Wait turn
        this.log("You wait...");
        this.update();
        return;
      default:
        return;
    }

    const newX = this.player.position.x + dx;
    const newY = this.player.position.y + dy;

    // Check if move is valid
    if (this.map.isWalkable(newX, newY)) {
      this.player.move(dx, dy);
      
      // Check for enemy combat
      this.checkCombat(newX, newY);
      
      this.log(`Moved to (${newX}, ${newY})`);
    } else {
      this.log("You bump into a wall.");
    }

    this.update();
  }

  checkCombat(x: number, y: number): void {
    for (const enemy of this.enemies) {
      if (enemy.position.x === x && enemy.position.y === y) {
        this.combat(this.player, enemy);
        break;
      }
    }
  }

  combat(attacker: Player | Enemy, target: Player | Enemy): void {
    const damage = Math.max(1, attacker.attack - Math.floor(Math.random() * 3));
    target.takeDamage(damage);
    
    if (attacker instanceof Player) {
      this.log(`You hit ${target.name} for ${damage} damage!`);
      if (!target.isAlive()) {
        const xpValue = (target as Enemy).xpValue || 0;
        this.log(`You defeated ${target.name}! (+${xpValue} XP)`);
        this.player.gainXp(xpValue);
      }
    } else {
      this.log(`${attacker.name} hits you for ${damage} damage!`);
      if (!this.player.isAlive()) {
        this.isGameOver = true;
        this.log("GAME OVER! You have been defeated.");
      }
    }
  }

  getScreenLines(): string[] {
    const lines: string[] = [];
    
    // Clear screen simulation
    for (let y = 0; y < this.map.height; y++) {
      let line = '';
      for (let x = 0; x < this.map.width; x++) {
        let symbol = this.map.getTileSymbol(x, y);

        // Check for entity at this position
        if (this.player.position.x === x && this.player.position.y === y) {
          symbol = this.player.symbol;
        } else {
          for (const enemy of this.enemies) {
            if (enemy.position.x === x && enemy.position.y === y) {
              symbol = enemy.symbol;
              break;
            }
          }
        }

        line += symbol;
      }
      lines.push(line);
    }

    return lines;
  }

  getStats(): string {
    return `HP: ${this.player.hp}/${this.player.maxHp} | Lvl: ${this.player.level} | XP: ${this.player.xp} | ATK: ${this.player.attack}`;
  }

  getMessages(): string[] {
    return this.messageLog;
  }
}