"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const Game_js_1 = require("./Game.js");
// Clear screen function
function clearScreen() {
    console.clear();
}
// Hide cursor
function hideCursor() {
    process.stdout.write('\x1B[?25l');
}
// Show cursor
function showCursor() {
    process.stdout.write('\x1B[?25h');
}
// Main game loop
function runGame() {
    const game = new Game_js_1.Game(80, 25);
    let gameActive = true;
    hideCursor();
    // Setup terminal for raw input
    process.stdin.setRawMode(true);
    process.stdin.setEncoding('utf8');
    process.stdin.resume();
    // Initial render
    render(game);
    // Handle input
    process.stdin.on('data', (key) => {
        if (!gameActive)
            return;
        // Handle escape key
        if (key === '\u001B') {
            gameActive = false;
            showCursor();
            process.stdin.pause();
            console.log('\nThanks for playing!');
            process.exit(0);
            return;
        }
        // Handle Ctrl+C
        if (key === '\u0003') {
            gameActive = false;
            showCursor();
            process.stdin.pause();
            console.log('\nThanks for playing!');
            process.exit(0);
            return;
        }
        // Handle Ctrl+D
        if (key === '\u0004') {
            gameActive = false;
            showCursor();
            process.stdin.pause();
            console.log('\nThanks for playing!');
            process.exit(0);
            return;
        }
        game.handleInput(key);
        render(game);
        if (game.isGameOver) {
            gameActive = false;
            render(game);
            showCursor();
            process.stdin.pause();
            console.log('\nPress any key to exit...');
        }
    });
}
function render(game) {
    clearScreen();
    const screenLines = game.getScreenLines();
    const messages = game.getMessages();
    // Print map
    screenLines.forEach((line) => {
        console.log(line);
    });
    // Print separator
    console.log('-'.repeat(80));
    // Print stats
    console.log(game.getStats());
    // Print messages
    messages.forEach(msg => console.log(`> ${msg}`));
}
// Start the game
runGame();
//# sourceMappingURL=index.js.map