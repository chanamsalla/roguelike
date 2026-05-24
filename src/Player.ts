import { Entity, Position } from './Entity.js';

export class Player implements Entity {
  position: Position;
  symbol: string;
  name: string;
  passable: boolean;
  hp: number;
  maxHp: number;
  attack: number;
  level: number;
  xp: number;

  constructor(startX: number, startY: number) {
    this.position = { x: startX, y: startY };
    this.symbol = '@';
    this.name = 'Player';
    this.passable = false;
    this.hp = 100;
    this.maxHp = 100;
    this.attack = 10;
    this.level = 1;
    this.xp = 0;
  }

  move(dx: number, dy: number): void {
    this.position.x += dx;
    this.position.y += dy;
  }

  takeDamage(amount: number): void {
    this.hp = Math.max(0, this.hp - amount);
  }

  heal(amount: number): void {
    this.hp = Math.min(this.maxHp, this.hp + amount);
  }

  gainXp(amount: number): void {
    this.xp += amount;
    if (this.xp >= this.level * 100) {
      this.levelUp();
    }
  }

  private levelUp(): void {
    this.level++;
    this.xp = 0;
    this.maxHp += 20;
    this.hp = this.maxHp;
    this.attack += 5;
  }

  isAlive(): boolean {
    return this.hp > 0;
  }
}
