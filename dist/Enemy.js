"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Enemy = void 0;
class Enemy {
    constructor(x, y, type) {
        Object.defineProperty(this, "position", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: void 0
        });
        Object.defineProperty(this, "symbol", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: void 0
        });
        Object.defineProperty(this, "name", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: void 0
        });
        Object.defineProperty(this, "passable", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: void 0
        });
        Object.defineProperty(this, "hp", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: void 0
        });
        Object.defineProperty(this, "maxHp", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: void 0
        });
        Object.defineProperty(this, "attack", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: void 0
        });
        Object.defineProperty(this, "xpValue", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: void 0
        });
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
    takeDamage(amount) {
        this.hp = Math.max(0, this.hp - amount);
    }
    isAlive() {
        return this.hp > 0;
    }
}
exports.Enemy = Enemy;
//# sourceMappingURL=Enemy.js.map