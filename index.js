// Event listener for all buttons
var buttons = document.querySelectorAll(".board > button");
for (var i = 0; i < buttons.length; i++) {
    buttons[i].addEventListener("click", clicked);
}

// Event listener for restarting the game
document.addEventListener("click",
    function () {
        if (doReset) {
            doReset = false;
            reset();
        }
        else if (gameOver) {
            doReset = true;
        }
    }
)

// Global variable
var board = [
    '', '', '',
    '', '', '',
    '', '', ''
];
var currentPlayer = 'X';
var result = null;
var moveHistory = [];
var gameOver = false;
var winningSet = -1;
var computer = 'O';
var doReset = false;


// Button on clicked
function clicked() {
    // If players turn
    if (currentPlayer !== computer) {
        makeMove(Number(this.classList[0]));
        computerMakeMove();
    }
}

function makeMove(move) {
    // If move is valid and the game is not over
    if (board[move] === '' && !gameOver) {
        moveHistory.push(move);
        board[move] = currentPlayer;

        //Check for game over
        connectionSet = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]]
        for (var i = 0; i < connectionSet.length; i++) {
            if (board[connectionSet[i][0]] !== '' && board[connectionSet[i][0]] === board[connectionSet[i][1]] && board[connectionSet[i][0]] === board[connectionSet[i][2]]) {
                gameOver = true;
                winningSet = i;
                result = currentPlayer;
            }
        }
        if(!gameOver){
            if(!board.includes('')){
                gameOver = true;
                result = "Draw"
            }
        }

        currentPlayer = (currentPlayer === 'X' ? 'O' : 'X');
        drawBoard();

    }
}

function drawBoard() {
    //remove all notations
    for (var i = 0; i < 8; i++) {
        document.querySelector(`.l${i}`).style.visibility = "hidden";
    }
    var buttons = document.querySelectorAll(".board > button");
    for (var i = 0; i < 9; i++) {
        buttons[i].classList.remove('X');
        buttons[i].classList.remove('O');
    }    

    // draw X and O 
    for (var i = 0; i < 9; i++) {
        if (board[i] === '') {
            continue
        }
        buttons[i].classList.add(board[i]);
    }
    
    // draw winning line
    if(gameOver && result !== "Draw"){
        document.querySelector(`.l${winningSet}`).style.visibility = "visible";
    }
}

//resets all variables and removes added class names
function reset() {
    board = [
        '', '', '',
        '', '', '',
        '', '', ''
    ];
    currentPlayer = 'X';
    result = null;
    moveHistory = [];
    gameOver = false;
    winningSet = -1;
    winner = '';
    computer = computer === 'O' ? 'X' : 'O'
    drawBoard()
    computerMakeMove();
}

function computerMakeMove(){
    if(currentPlayer === computer){
        var move = computeMove(board, computer);
        console.log(move)
        makeMove(move.index);
    }
}

//minmax algorithm
function computeMove(board, player){
    // Recursion exit
    var winner = '';
    connectionSet = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]]
    for (var i = 0; i < connectionSet.length; i++) {
        if (board[connectionSet[i][0]] !== '' && board[connectionSet[i][0]] === board[connectionSet[i][1]] && board[connectionSet[i][0]] === board[connectionSet[i][2]]) {
            winner = board[connectionSet[i][0]];
        }
    }

    if (winner === computer) return { score: 1 };
    if (winner !== computer && winner !== '') return { score: -1 };
    if (!board.includes('')) return { score: 0 };

    // Recursive - play evey move and store the score
    let moves = [];

    for (let i = 0; i < 9; i++) {
        if (board[i] === '') {
            //immutable board
            let newBoard = board.slice();
            newBoard[i] = player;

            let result = computeMove(newBoard, player === 'O' ? 'X' : 'O');
            moves.push({
                index: i,
                score: result.score
            });
        }
    }

    //find highes tscore for computer and lowest score for player
    if (player === computer) {
        return moves.reduce((best, m) => m.score > best.score ? m : best);
    } else {
        return moves.reduce((best, m) => m.score < best.score ? m : best);
    }
}