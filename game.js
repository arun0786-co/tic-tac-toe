let board = [ ['', '', ''],
              ['', '', ''],
              ['', '', ''] ];

let plyrs = ['X','O'];
let currentplayer ; 
function setup() { createCanvas(400, 400);
    if (random(1) < 0.5) {
      currentplayer = plyrs[0];
    } else {
      currentplayer = plyrs[1];
    }   
 }
function mousePressed() {
  let w = width / 3;
  let h = height / 3;
  let col = floor(mouseX / w);
  let row = floor(mouseY / h);
  
  //check if click is within bounds and cell is empty
  if (col >= 0 && col < 3 && row >= 0 && row < 3 && board[row][col] == '') {
    board[row][col] = currentplayer;
    currentplayer = currentplayer == 'X' ? 'O' : 'X';
  }
}

function draw() {
  background(250);
  let w = width / 3;
  let h = height / 3;
// for the lines 
line(0, 0, width, 0);
line(0, 0, 0, height);
line(width, 0, width, height);
line(0, height, width, height);
line(w, 0, w, height);
line(w*2, 0, 2*w, height);
line(0, h, width, h);
line(0, h*2, width, 2*h);


// assume a 3x 3 board and x, y are top left of each box 

  for (let i = 0; i < 3; i++) {
    for (let j = 0; j < 3; j++) {
       let x = w * j ; 
       let y = h * i ;
       textSize(32);
       strokeWeight(4);
       let spot = board[i][j];
       if (spot == plyrs[1]) {
        noFill();
        ellipse(x+h/2, y+h/2, w/1.5);
       } else if (spot == plyrs[0]) {
       line (x+w/6 , y+w/6, x+w-w/6 , y + h-w/6);
       line (x + w-w/6, y+w/6, x+w/6 , y + w -w/6);
    }
      

}}}