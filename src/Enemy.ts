import { Entity, Position } from './Entity.js';

export class Enemy implements Entity {
  position: Position;
  symbol: string;
  name: string;
  passable: boolean;
  hp: number;
  maxHp: number;
  attack: number;
  xpValue: number;

  constructor(x: number, y: number, type: 'slime' | 'goblin' | 'skeleton' | 'orc') {
    this.position = { x, y };
    this.passable = false;
    
    switch (type) {
      case 'slime':
        this.symbol = 's';
        this.name = 'Slime';
        this.hp = 20;
        this.maxHp = 20;
        this.attack = 5;
        this.xpValue = 20;
        break;
      case 'goblin':
        this.symbol = 'g';
        this.name = 'Goblin';
        this.hp = 40;
        this.maxHp = 40;
        this.attack = 10;
        this.xpValue = 40;
        break;
      case 'skeleton':
        this.symbol = 'k';
        this.name = 'Skeleton';
        this.hp = 60;
        this.maxHp = 60;
        this.attack = 15;
        this.xpValue = 60;
        break;
      case 'orc':
        this.symbol = 'O';
        this.name = 'Orc';
        this.hp = 100;
        this.maxHp = 100;
        this.attack = 25;
        this.xpValue = 100;
        break;
    }
  }

  takeDamage(amount: number): void {
    this.hp = Math.max(0, this.hp - amount);
  }

  isAlive(): boolean {
    return this.hp > 0;
  }
}