// --- SELECCIÓN DE ELEMENTOS ---
const setupScreen = document.querySelector('#setup-screen') as HTMLElement;
const gameScreen = document.querySelector('#game-screen') as HTMLElement;
const inputPlayerX = document.querySelector('#playerXName') as HTMLInputElement;
const inputPlayerO = document.querySelector('#playerOName') as HTMLInputElement;
const startBtn = document.querySelector('#startBtn') as HTMLButtonElement;
const restartBtn = document.querySelector('#restartBtn') as HTMLButtonElement;
const statusDisplay = document.querySelector('#status') as HTMLElement;
const cells = document.querySelectorAll('.cell');

// --- VARIABLES ---
let gameActive: boolean = false;
let currentPlayer: string = "X";
let gameState: string[] = ["", "", "", "", "", "", "", "", ""];
let nameX: string = "";
let nameO: string = "";

const winningConditions: number[][] = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8],
    [0, 4, 8], [2, 4, 6]
];

// --- MENSAJES ---
const currentPlayerTurn = () => {
    const name = currentPlayer === "X" ? nameX : nameO;
    return `Turno de: <span style="color: ${currentPlayer === 'X' ? '#00fff5' : '#ff2e63'}">${name}</span>`;
};

const winningMessage = () => {
    const name = currentPlayer === "X" ? nameX : nameO;
    return `¡Ganó ${name}! 🎉`;
};

const drawMessage = () => `¡Empate! 🤝`;

// --- FUNCIONES ---
function handleStartGame() {
    nameX = inputPlayerX.value || "Jugador X";
    nameO = inputPlayerO.value || "Jugador O";
    setupScreen.classList.add('hidden');
    gameScreen.classList.remove('hidden');
    gameActive = true;
    statusDisplay.innerHTML = currentPlayerTurn();
}

function handleCellPlayed(clickedCell: HTMLElement, clickedCellIndex: number) {
    gameState[clickedCellIndex] = currentPlayer;
    clickedCell.innerHTML = currentPlayer;
    
    // NUEVO: Agregamos una clase para el color (playerX o playerO)
    clickedCell.classList.add(`player${currentPlayer}`);
}

function handlePlayerChange() {
    currentPlayer = currentPlayer === "X" ? "O" : "X";
    statusDisplay.innerHTML = currentPlayerTurn();
}

function handleResultValidation() {
    let roundWon: boolean = false;
    for (let i = 0; i <= 7; i++) {
        const winCondition = winningConditions[i];
        let a = gameState[winCondition[0]];
        let b = gameState[winCondition[1]];
        let c = gameState[winCondition[2]];
        if (a === '' || b === '' || c === '') continue;
        if (a === b && b === c) {
            roundWon = true;
            break;
        }
    }

    if (roundWon) {
        statusDisplay.innerHTML = winningMessage();
        gameActive = false;
        return;
    }

    // Recuerda compilar con: tsc main.ts --target es2016
    let roundDraw = !gameState.includes("");
    if (roundDraw) {
        statusDisplay.innerHTML = drawMessage();
        gameActive = false;
        return;
    }

    handlePlayerChange();
}

function handleCellClick(clickedCellEvent: Event) {
    const clickedCell = clickedCellEvent.target as HTMLElement;
    const clickedCellIndex = parseInt(clickedCell.getAttribute('data-cell-index') || "");

    if (gameState[clickedCellIndex] !== "" || !gameActive) return;

    handleCellPlayed(clickedCell, clickedCellIndex);
    handleResultValidation();
}

function handleRestartGame() {
    gameActive = true;
    currentPlayer = "X";
    gameState = ["", "", "", "", "", "", "", "", ""];
    statusDisplay.innerHTML = currentPlayerTurn();
    
    // Limpiamos el texto Y las clases de colores
    cells.forEach(cell => {
        cell.innerHTML = "";
        cell.classList.remove('playerX', 'playerO');
    });
}

// --- EVENT LISTENERS ---
cells.forEach(cell => cell.addEventListener('click', handleCellClick));
restartBtn.addEventListener('click', handleRestartGame);
startBtn.addEventListener('click', handleStartGame);