function gameBoard() {

    const board = [];
    const rows = 3;
    const column = 3;
    let gameEnd = false;

    for (let i = 0; i < rows; i++) {
        board[i] = [];
        for(let j = 0; j < column; j++) {
            board[i].push(" ");
        }
    }

    function addMarker(array1, array2, marker) {
        board[array1][array2] = marker;
    }

    function checkWin(player) {
        if (board[0][0] + board[0][1] + board[0][2] === "xxx") {
            console.log(`${player.name} wins!`)
            return gameEnd = true;
        } else if (board[1][0] + board[1][1] + board[1][2] == "xxx") {
            console.log(`${player.name} wins!`)
            return gameEnd = true;
        } else if (board[2][0] + board[2][1] + board[2][2] == "xxx") {
            console.log(`${player.name} wins!`)
            return gameEnd = true;
        }
    }

    function changePlayer(player1, player2, currentPlayer) {
        if (currentPlayer === player1) {
                return player2;
        } else if (currentPlayer === player2) {
                return player1;
        }
    }

    return {board, addMarker, gameEnd, checkWin, changePlayer};
    
}

function createPlayer(name, marker) {
    return {name, marker};
}

const controlFlow = (() => {
    const david = createPlayer("David", "x");
    const sarah = createPlayer("Sarah", "o");
    let currentPlayer = david;

    const game = gameBoard();
    console.log(game.board);

    for (let i = 0; i < 4; i++) {
        console.log(currentPlayer);
        let pos1 = prompt("What is the 1st pos?");
        let pos2 = prompt("What is the 2nd pos?");
        game.addMarker(pos1, pos2, currentPlayer.marker);
        game.checkWin(currentPlayer);
        currentPlayer = game.changePlayer(david, sarah, currentPlayer);
    }
})();