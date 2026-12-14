function gameBoard() {

    const board = [];
    const rows = 3;
    const column = 3;

    for (let i = 0; i < rows; i++) {
        board[i] = [];
        for(let j = 0; j < column; j++) {
            board[i].push(" ");
        }
    }

    function addMarker(array1, array2, marker) {
        board[array1][array2] = marker;
    }

    return {board, addMarker}
    
}

function createPlayer(name, marker) {
    return {name, marker};
}

const david = createPlayer("David", "x");

const controlFlow = (() => {
    const game = gameBoard();
    console.log(game.board);
})();