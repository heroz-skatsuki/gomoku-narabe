// ゲーム状態
const BOARD_SIZE = 15;
const EMPTY = 0;
const YELLOW = 1;
const GREEN = 2;

let board = [];
let currentPlayer = YELLOW;
let gameOver = false;
let scores = {
    yellow: 0,
    green: 0
};

// DOM要素
const boardElement = document.getElementById('board');
const currentPlayerElement = document.getElementById('current-player');
const messageElement = document.getElementById('message');
const resetBtn = document.getElementById('reset-btn');
const newGameBtn = document.getElementById('new-game-btn');
const yellowScoreElement = document.getElementById('yellow-score');
const greenScoreElement = document.getElementById('green-score');

// 初期化
function initBoard() {
    board = [];
    for (let i = 0; i < BOARD_SIZE; i++) {
        board[i] = [];
        for (let j = 0; j < BOARD_SIZE; j++) {
            board[i][j] = EMPTY;
        }
    }
    currentPlayer = YELLOW;
    gameOver = false;
    messageElement.textContent = '';
    renderBoard();
    updateCurrentPlayer();
}

// ボードを描画
function renderBoard() {
    boardElement.innerHTML = '';
    for (let i = 0; i < BOARD_SIZE; i++) {
        for (let j = 0; j < BOARD_SIZE; j++) {
            const cell = document.createElement('div');
            cell.className = 'cell';
            cell.dataset.row = i;
            cell.dataset.col = j;

            if (board[i][j] !== EMPTY) {
                cell.classList.add('occupied');
                const stone = document.createElement('div');
                stone.className = 'stone';
                stone.classList.add(board[i][j] === YELLOW ? 'yellow' : 'green');
                cell.appendChild(stone);
            }

            cell.addEventListener('click', handleCellClick);
            boardElement.appendChild(cell);
        }
    }
}

// セルクリックハンドラ
function handleCellClick(e) {
    if (gameOver) return;

    const cell = e.currentTarget;
    const row = parseInt(cell.dataset.row);
    const col = parseInt(cell.dataset.col);

    if (board[row][col] !== EMPTY) return;

    // 石を置く
    board[row][col] = currentPlayer;
    renderBoard();

    // 勝利判定
    if (checkWin(row, col)) {
        gameOver = true;
        const winner = currentPlayer === YELLOW ? '黄色' : '緑';
        messageElement.textContent = `${winner}の勝ち！`;
        messageElement.className = 'winner-message';

        // スコア更新
        if (currentPlayer === YELLOW) {
            scores.yellow++;
            yellowScoreElement.textContent = scores.yellow;
        } else {
            scores.green++;
            greenScoreElement.textContent = scores.green;
        }
        return;
    }

    // 引き分け判定
    if (checkDraw()) {
        gameOver = true;
        messageElement.textContent = '引き分け！';
        return;
    }

    // プレイヤー交代
    currentPlayer = currentPlayer === YELLOW ? GREEN : YELLOW;
    updateCurrentPlayer();
}

// 現在のプレイヤー表示を更新
function updateCurrentPlayer() {
    if (currentPlayer === YELLOW) {
        currentPlayerElement.textContent = '黄色';
        currentPlayerElement.className = 'player-yellow';
    } else {
        currentPlayerElement.textContent = '緑';
        currentPlayerElement.className = 'player-green';
    }
}

// 勝利判定
function checkWin(row, col) {
    const directions = [
        [[0, 1], [0, -1]],   // 横
        [[1, 0], [-1, 0]],   // 縦
        [[1, 1], [-1, -1]],  // 斜め（右下）
        [[1, -1], [-1, 1]]   // 斜め（左下）
    ];

    for (let direction of directions) {
        let count = 1; // 現在の石を含む

        // 各方向にカウント
        for (let [dx, dy] of direction) {
            let r = row + dx;
            let c = col + dy;

            while (r >= 0 && r < BOARD_SIZE && c >= 0 && c < BOARD_SIZE && board[r][c] === currentPlayer) {
                count++;
                r += dx;
                c += dy;
            }
        }

        if (count >= 5) {
            return true;
        }
    }

    return false;
}

// 引き分け判定
function checkDraw() {
    for (let i = 0; i < BOARD_SIZE; i++) {
        for (let j = 0; j < BOARD_SIZE; j++) {
            if (board[i][j] === EMPTY) {
                return false;
            }
        }
    }
    return true;
}

// リセットボタン（同じゲームをやり直す）
resetBtn.addEventListener('click', () => {
    initBoard();
});

// 新しいゲームボタン（スコアもリセット）
newGameBtn.addEventListener('click', () => {
    scores.yellow = 0;
    scores.green = 0;
    yellowScoreElement.textContent = 0;
    greenScoreElement.textContent = 0;
    initBoard();
});

// ゲーム開始
initBoard();
