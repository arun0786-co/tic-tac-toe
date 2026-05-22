let board = [ [1, 2, 3],
              [4, 5, 6],
              [7, 8, 9] ];

let plyrs = ['X','O'];
let currentplayer;
let gameMode = null; // 'pvp' or 'pvc' (player vs computer)
let winner = null;
let gameOver = false;
let winningLine = null; // stores winning combination
let computerThinking = false;
let computerDelay = 0;


let maxDepth = 9;

function setup() { 
  createCanvas(400, 400);
  currentplayer = 'X';
}

function resetGame() {
  board = [ [1, 2, 3],
            [4, 5, 6],
            [7, 8, 9] ];
  currentplayer = 'X';
  gameMode = null;
  winner = null;
  gameOver = false;
  winningLine = null;
  computerThinking = false;
  computerDelay = 0;
}

function checkWinner(){
  // Check all winning combinations and return the line
  let winCombos = [
    // rows
    [[0,0],[0,1],[0,2]], [[1,0],[1,1],[1,2]], [[2,0],[2,1],[2,2]],
    // cols
    [[0,0],[1,0],[2,0]], [[0,1],[1,1],[2,1]], [[0,2],[1,2],[2,2]],
    // diagonals
    [[0,0],[1,1],[2,2]], [[0,2],[1,1],[2,0]]
  ];
  
  for (let combo of winCombos) {
    let [a, b, c] = combo;
    if ((board[a[0]][a[1]] == 'X' || board[a[0]][a[1]] == 'O') && 
        board[a[0]][a[1]] == board[b[0]][b[1]] && 
        board[b[0]][b[1]] == board[c[0]][c[1]]) {
      winner = board[a[0]][a[1]];
      winningLine = combo;
      gameOver = true;
      return;
    }
  }
  
  // Check for tie
  if (board.flat().every(cell => cell == 'X' || cell == 'O')) {
    gameOver = true;
  }
}

// Check winner without modifying global state
function getWinner(b) {
  let winCombos = [
    [[0,0],[0,1],[0,2]], [[1,0],[1,1],[1,2]], [[2,0],[2,1],[2,2]],
    [[0,0],[1,0],[2,0]], [[0,1],[1,1],[2,1]], [[0,2],[1,2],[2,2]],
    [[0,0],[1,1],[2,2]], [[0,2],[1,1],[2,0]]
  ];
  
  for (let combo of winCombos) {
    let [a, b_idx, c] = combo;
    if ((b[a[0]][a[1]] == 'X' || b[a[0]][a[1]] == 'O') && 
        b[a[0]][a[1]] == b[b_idx[0]][b_idx[1]] && 
        b[b_idx[0]][b_idx[1]] == b[c[0]][c[1]]) {
      return b[a[0]][a[1]];
    }
  }
  return null;
}


function minimax(b, depth, isComputer) {
  let w = getWinner(b);
  
  if (w == 'O') return 10 - depth;  // Computer won (higher score for faster wins)
  if (w == 'X') return depth - 10;  // Player won (negative)
  if (b.flat().every(cell => cell == 'X' || cell == 'O')) return 0; // Tie
  

  if (depth >= maxDepth) return 0;
  
  if (isComputer) {
    let bestScore = -Infinity;
    for (let i = 0; i < 3; i++) {
      for (let j = 0; j < 3; j++) {
        if (typeof b[i][j] == 'number') {
          let temp = b[i][j];
          b[i][j] = 'O';
          let score = minimax(b, depth + 1, false);
          b[i][j] = temp;
          bestScore = max(bestScore, score);
        }
      }
    }
    return bestScore;
  } else {
    let bestScore = Infinity;
    for (let i = 0; i < 3; i++) {
      for (let j = 0; j < 3; j++) {
        if (typeof b[i][j] == 'number') {
          let temp = b[i][j];
          b[i][j] = 'X';
          let score = minimax(b, depth + 1, true);
          b[i][j] = temp;
          bestScore = min(bestScore, score);
        }
      }
    }
    return bestScore;
  }
}

// Computer makes the best move
function computerMove() {
  let bestScore = -Infinity;
  let bestMove = null;
  
  for (let i = 0; i < 3; i++) {
    for (let j = 0; j < 3; j++) {
      if (typeof board[i][j] == 'number') {
        let temp = board[i][j];
        board[i][j] = 'O';
        let score = minimax(board, 0, false);
        board[i][j] = temp;
        
        if (score > bestScore) {
          bestScore = score;
          bestMove = [i, j];
        }
      }
    }
  }
  
  if (bestMove) {
    board[bestMove[0]][bestMove[1]] = 'O';
    checkWinner();
    if (!gameOver) {
      currentplayer = 'X';
    }
  }
}


function mousePressed() {
  let w = width / 3;
  let h = height / 3;
  

  if (gameMode == null) {
    if (mouseX < 150 && mouseY < 60) {
      gameMode = 'pvp';
      return;
    }
    if (mouseX > 250 && mouseY < 60) {
      gameMode = 'pvc';
      return;
    }
  }
  

  if (gameOver && mouseX > width/2 - 80 && mouseX < width/2 + 80 && mouseY > height/2 + 30 && mouseY < height/2 + 80) {
    resetGame();
    return;
  }
  
  if (gameOver || gameMode == null) return;
  

  if (gameMode == 'pvc' && currentplayer != 'X') return;
  
  let col = floor(mouseX / w);
  let row = floor(mouseY / h);
  
  if (col >= 0 && col < 3 && row >= 0 && row < 3 && typeof board[row][col] == 'number') {
    board[row][col] = currentplayer;
    checkWinner();
    
    if (!gameOver) {
      currentplayer = currentplayer == 'X' ? 'O' : 'X';
    }
  }
}

function draw() {
  background(250);
  let w = width / 3;
  let h = height / 3;
  

  if (gameMode == null) {
    fill(0);
    textSize(16);
    text('Choose Mode:', 10, 25);
    fill(200);
    rect(10, 35, 120, 30);
    fill(0);
    text('2 Players', 25, 60);
    
    fill(200);
    rect(270, 35, 120, 30);
    fill(0);
    text('vs Computer', 275, 60);
    return;
  }
  

  line(0, 0, width, 0);
  line(0, 0, 0, height);
  line(width, 0, width, height);
  line(0, height, width, height);
  line(w, 0, w, height);
  line(w*2, 0, 2*w, height);
  line(0, h, width, h);
  line(0, h*2, width, 2*h);

  for (let i = 0; i < 3; i++) {
    for (let j = 0; j < 3; j++) {
       let x = w * j;
       let y = h * i;
       textSize(32);
       strokeWeight(4);
       let spot = board[i][j];
       
       if (spot == 'O') {
        stroke(0);
        noFill();
        ellipse(x+h/2, y+h/2, w/1.5);
       } else if (spot == 'X') {
        stroke(0);
        line (x+w/6 , y+w/6, x+w-w/6 , y + h-w/6);
        line (x + w-w/6, y+w/6, x+w/6 , y + h-w/6);
       }
    }
  }

  if (winningLine) {
    stroke(0);
    strokeWeight(4);
    let w1 = width / 3;
    let h1 = height / 3;
    let [start, mid, end] = winningLine;
    let x1 = start[1] * w1 + w1/2;
    let y1 = start[0] * h1 + h1/2;
    let x2 = end[1] * w1 + w1/2;
    let y2 = end[0] * h1 + h1/2;
    line(x1, y1, x2, y2);
  }
  

  if (gameOver) {

    noStroke();
    fill(0, 0, 0, 150);
    rect(0, 0, width, height);
    

    fill(255);
    textSize(48);
    textAlign(CENTER);
    if (winner) {
      text(winner + ' WINS!', width/2, height/2 - 30);
    } else {
      text('TIE GAME!', width/2, height/2 - 30);
    }
    

    strokeWeight(1);
    stroke(0);
    fill(100, 200, 100);
    rect(width/2 - 80, height/2 + 30, 160, 50);
    noStroke();
    fill(0);
    textSize(20);
    text('Click to Reset', width/2, height/2 + 65);
    textAlign(LEFT);
  }
  
//computer moves 
  if (gameMode == 'pvc' && currentplayer == 'O' && !gameOver && !computerThinking) {
    computerThinking = true;
    computerDelay = 30; // frames to wait
  }
  
  if (computerThinking) {
    computerDelay--;
    if (computerDelay <= 0) {
      computerMove();
      computerThinking = false;
    }
  }
}
