"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Player = void 0;
class Player {
    constructor(startX, startY) {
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
        Object.defineProperty(this, "level", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: void 0
        });
        Object.defineProperty(this, "xp", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: void 0
        });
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
    move(dx, dy) {
        this.position.x += dx;
        this.position.y += dy;
    }
    takeDamage(amount) {
        this.hp = Math.max(0, this.hp - amount);
    }
    heal(amount) {
        this.hp = Math.min(this.maxHp, this.hp + amount);
    }
    gainXp(amount) {
        this.xp += amount;
        if (this.xp >= this.level * 100) {
            this.levelUp();
        }
    }
    levelUp() {
        this.level++;
        this.xp = 0;
        this.maxHp += 20;
        this.hp = this.maxHp;
        this.attack += 5;
    }
    isAlive() {
        return this.hp > 0;
    }
}
exports.Player = Player;
//# sourceMappingURL=Player.js.map