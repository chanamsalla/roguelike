# Roguelike Game

A basic roguelike game built with TypeScript and Node.js.

## Features

- ASCII-based graphics with a tile map
- Player movement using WASD or arrow keys
- Combat system with enemies (Slime, Goblin, Skeleton, Orc)
- XP and leveling system
- Health points and damage mechanics

## Building and Running

### Prerequisites

- Node.js (v16 or higher)
- npm

### Installation

```bash
cd Roguelike
npm install
```

### Build

```bash
npm run build
```

### Run

```bash
npm start
```

Or run in development mode:

```bash
npm run dev
```

## Controls

- **WASD** or **Arrow Keys**: Move
- **Space**: Wait a turn
- **Esc** or **Ctrl+C**: Quit

## Game Info

- **@** = Player
- **s** = Slime (weak, fast)
- **g** = Goblin (moderate)
- **k** = Skeleton (stronger)
- **O** = Orc (boss)
- **#** = Wall
- **.** = Floor

## Project Structure

```
Roguelike/
├── src/
│   ├── Entity.ts    # Entity interface and types
│   ├── Player.ts    # Player class
│   ├── Enemy.ts     # Enemy class
│   ├── Map.ts       # Game map generation
│   ├── Game.ts      # Main game logic
│   └── index.ts     # Entry point
├── dist/            # Compiled JavaScript output
├── package.json
└── tsconfig.json
```

## Setting up Remote Repository

To push to a remote repository:

```bash
git remote add origin <your-repository-url>
git push -u origin master
```

## License

ISC