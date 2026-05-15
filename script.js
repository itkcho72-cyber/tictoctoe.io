// --- Game State Variables ---
let gameBoard = ['', '', '', '', '', '', '', '', '']; // Array representing the 9 cells
let currentPlayer = 'X';
let gameActive = true; // Flag to stop clicks after win/draw

// --- DOM Elements ---
const cells = document.querySelectorAll('.cell');
const statusDisplay = document.getElementById('game-status');
const resetButton = document.getElementById('reset-button');

// --- Winning Conditions ---
// All possible winning combinations (indices of the gameBoard array)
const winningConditions = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8], // Rows
    [0, 3, 6], [1, 4, 7], [2, 5, 8], // Columns
    [0, 4, 8], [2, 4, 6]             // Diagonals
];

// --- Core Functions ---

// 1. Handles a player making a move on a cell
function handleCellClick(clickedCellEvent) {
    const clickedCell = clickedCellEvent.target;
    // Get the index from the data-cell-index attribute
    const clickedCellIndex = parseInt(clickedCell.getAttribute('data-cell-index'));

    // If the cell is already filled OR the game is over, ignore the click
    if (gameBoard[clickedCellIndex] !== '' || !gameActive) {
        return;
    }

    // Update the game state and the UI
    gameBoard[clickedCellIndex] = currentPlayer;
    clickedCell.innerHTML = currentPlayer;

    // Check for win or draw
    handleResultValidation();
}

// 2. Checks if the current move resulted in a win or a draw
function handleResultValidation() {
    let roundWon = false;
    for (let i = 0; i < winningConditions.length; i++) {
        const winCondition = winningConditions[i];
        let a = gameBoard[winCondition[0]];
        let b = gameBoard[winCondition[1]];
        let c = gameBoard[winCondition[2]];

        // Skip if any cell in the condition is empty
        if (a === '' || b === '' || c === '') {
            continue;
        }

        // Check for a match
        if (a === b && b === c) {
            roundWon = true;
            
            // Highlight the winning cells
            cells[winCondition[0]].style.backgroundColor = '#dff9fb';
            cells[winCondition[1]].style.backgroundColor = '#dff9fb';
            cells[winCondition[2]].style.backgroundColor = '#dff9fb';
            
            break;
        }
    }

    if (roundWon) {
        statusDisplay.innerHTML = `Player ${currentPlayer} Wins! 🎉`;
        gameActive = false;
        return;
    }

    // Check for a Draw (if no empty cells left and no winner)
    let roundDraw = !gameBoard.includes('');
    if (roundDraw) {
        statusDisplay.innerHTML = `It's a Draw! 🤝`;
        gameActive = false;
        return;
    }

    // If no win and no draw, change to the next player
    handlePlayerChange();
}

// 3. Switches the current player
function handlePlayerChange() {
    currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
    statusDisplay.innerHTML = `Player ${currentPlayer}'s Turn`;
}

// 4. Resets the game state and UI
function handleRestartGame() {
    gameActive = true;
    currentPlayer = 'X';
    gameBoard = ['', '', '', '', '', '', '', '', ''];
    statusDisplay.innerHTML = `Player ${currentPlayer}'s Turn`;

    cells.forEach(cell => {
        cell.innerHTML = '';
        cell.style.backgroundColor = '#fff'; // Reset background color
    });
}

// --- Event Listeners ---
cells.forEach(cell => cell.addEventListener('click', handleCellClick));
resetButton.addEventListener('click', handleRestartGame);

// Initial display setup
statusDisplay.innerHTML = `Player ${currentPlayer}'s Turn`;