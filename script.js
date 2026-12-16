const game = gameBoard();
let playerOneName = prompt("What is player 1s name? ");
let playerTwoName = prompt("What is player 2s name? ");


const david = createPlayer(playerOneName, "x");
const sarah = createPlayer(playerTwoName, "o");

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

    function checkWin() {
        //1st row
        if (board[0][0] + board[0][1] + board[0][2] === "xxx" || board[0][0] + board[0][1] + board[0][2] === "ooo") {
            return true;
        //2nd row
        } else if (board[1][0] + board[1][1] + board[1][2] == "xxx" || board[1][0] + board[1][1] + board[1][2] == "ooo") {
            return true;
        //3rd row
        } else if (board[2][0] + board[2][1] + board[2][2] == "xxx" || board[2][0] + board[2][1] + board[2][2] == "ooo") {
            return true;
        //1st column
        } else if (board[0][0] + board[1][0] + board[2][0] == "xxx" || board[0][0] + board[1][0] + board[2][0] == "ooo") {
            return true;
        //2nd column
        } else if (board[0][1] + board[1][1] + board[2][1] == "xxx" || board[0][1] + board[1][1] + board[2][1] == "ooo") {
            return true;
        //3rd column
        } else if (board[0][2] + board[1][2] + board[2][2] == "xxx" || board[0][2] + board[1][2] + board[2][2] == "ooo") {
            return true;
        //top left to bottom right
        }  else if (board[0][0] + board[1][1] + board[2][2] == "xxx" || board[0][0] + board[1][1] + board[2][2] == "ooo") {
            return true;
        //top right to bottom left
        }  else if (board[0][2] + board[1][1] + board[2][0] == "xxx" || board[0][2] + board[1][1] + board[2][0] == "ooo") {
            return true;
        } else {
            return false;
        }
    }

    function changePlayer(player1, player2, currentPlayer) {
        if (currentPlayer === player1) {
                return player2;
        } else if (currentPlayer === player2) {
                return player1;
        }
    }

    function findMarkers(marker) {
        if (marker === "x" || marker === "o") {
            return false;
        } else {
            return true;
        }
    }

    return {board, addMarker, gameEnd, checkWin, changePlayer, findMarkers};
}

function createPlayer(name, marker) {
    return {name, marker};
}

const displayLogic = (() => {
    let player = david;
    const holder = document.querySelector(".holder");
    let counter = 0;

    game.board.forEach((items) => {
        const div = document.createElement("div");
        div.classList.add("container");

        for (let item in items) {
            let mainIndex = game.board.indexOf(items);
            const square = document.createElement("div");
            square.classList.add("square");
            
            square.addEventListener("click", () => {
                game.board[mainIndex][item] = player.marker;
                square.textContent = game.board[mainIndex][item];
                counter += 1;
                if (counter == 9) {
                    holder.replaceChildren();
                    let announcement = document.createElement("div");
                    announcement.classList.add("ann");
                    announcement.textContent = `It's a draw`;
                    holder.appendChild(announcement);
                }

                let gameOver = game.checkWin();
                
                if (gameOver == true) {
                    console.log("game is done");
                    holder.replaceChildren();
                    let announcement = document.createElement("div");
                    announcement.classList.add("ann");
                    announcement.textContent = `${player.name} wins the game!`;
                    holder.appendChild(announcement);
                }
                player = game.changePlayer(david, sarah, player);
            });
            div.appendChild(square);
        }
        holder.appendChild(div);
    });
})();