# tic tac toe game

a simple interactive tic tac toe game built with p5.js, featuring both 2-player and player-vs-computer modes.

## what was implemented

- **2-player mode** - two players can play against each other on the same canvas
- **player vs computer mode** - play against an ai opponent with adjustable difficulty
- **difficulty management** - control how smart the computer plays by changing the search depth
- **visual feedback** - winning line is drawn through the winning combination
- **game states** - clean mode selection, gameplay, and winner announcement

## how the ai works

the computer uses the **minimax algorithm** to make decisions. here's how:

1. **minimax evaluates all possible moves** - for each empty cell, it simulates placing a mark there
2. **recursive search** - it then evaluates what the opponent could do, and what the computer could do after that
3. **scoring system**:
   - computer wins: +10 points
   - player wins: -10 points
   - tie game: 0 points
4. **depth limit** - you can limit how many moves ahead the computer looks:
   - `maxDepth = 1` → easy (looks 1 move ahead)
   - `maxDepth = 2` → medium (looks 2 moves ahead)
   - `maxDepth = 9` → hard (full search, unbeatable)
5. **best move selection** - computer picks the move that gives the highest score

### change difficulty

edit line 15 in `game.js`:
```
let maxDepth = 9;  // change this number
```

## how to play

1. open `index.html` in your browser
2. click "2 Players" or "vs Computer"
3. click empty cells to place your mark
4. first to get 3 in a row wins
5. click "Click to Reset" to play again

## code structure

- `game.js` - main game logic, ai, and rendering
- `index.html` - loads p5.js library

## anyone can fix this

this project is open to improvements! some ideas:

- fix bugs or optimize the minimax algorithm
- add alpha-beta pruning for faster computation
- improve the ui design
- add different board sizes
- add difficulty modes with buttons
- add score tracking across multiple games
- optimize for mobile devices
- add sound effects or animations
- improve comments and documentation

feel free to fork, modify, and enhance this project. errors, bugs, and suggestions are welcome!

## variables explained

- `maxDepth` - controls how far ahead the computer thinks (adjusts difficulty)
- `board` - 3x3 grid storing game state (numbers 1-9 for empty, 'X' or 'O' for moves)
- `gameMode` - tracks if playing '2-player' ('pvp') or 'player-vs-computer' ('pvc')
- `winner` - stores 'X' or 'O' when someone wins
- `winningLine` - stores the coordinates of the winning combination for drawing

## credits

built as a learning project exploring game theory and ai algorithms.
