window.addEventListener('DOMContentLoaded', () => {
    const playerDisplay = document.querySelector('.display-player');
    const resetButton = document.querySelector('#reset');
    const announcer = document.querySelector('.announcer');

    let board = Array(100).fill('');
    let currentPlayer = 'X';
    let isGameActive = true;

    const PLAYERX_WON = 'PLAYERX_WON';
    const PLAYERO_WON = 'PLAYERO_WON';
    const TIE = 'TIE';

    const container = document.querySelector('#board');

    for (let i=0; i < 100; i++) {
        const tile = document.createElement('div');
        tile.classList.add('tile');
        container.appendChild(tile)
    }
    const tiles = Array.from(document.querySelectorAll('.tile'));

    const winningConditions = [];
    // Horizontal
    for (let row=0; row < 10; row++) {
        for (let col=0; col <= 5; col++) {
            let start = row * 10 + col;

            winningConditions.push([
                start,
                start+1,
                start+2,
                start+3,
                start+4
            ]);
        }
    }
    // Vertical
    for (let row=0; row <= 5; row++) {
        for (let col=0; col < 10; col++) {
            let start = row * 10 + col;

            winningConditions.push([
                start,
                start+10,
                start+20,
                start+30,
                start+40
            ]);
        }
    }
    // Cross (left to right)
    for (let row=0; row <= 5; row++) {
        for (let col=0; col <= 5; col++) {
            let start = row * 10 + col;

            winningConditions.push([
                start,
                start+11,
                start+22,
                start+33,
                start+44
            ]);
        }
    }
    // Cross (right to left)
    for (let row=0; row <= 5; row++) {
        for (let col=4; col < 10; col++) {
            let start = row * 10 + col;

            winningConditions.push([
                start,
                start+9,
                start+18,
                start+27,
                start+36
            ]);
        }
    }

    function handleResultValidation() {
        let roundWon = false;
        for (let i=0; i < winningConditions.length; i++) {
            const winCondition = winningConditions[i];
            const a = board[winCondition[0]];
            const b = board[winCondition[1]];
            const c = board[winCondition[2]];
            const d = board[winCondition[3]];
            const e = board[winCondition[4]];
            if (a === '' || b === '' || c === '' || d === '' || e === '') {
                continue;
            }
            if (a === b && b === c && c === d && d === e) {
                roundWon = true;
                break;
            }
        }
        if (roundWon) {
            announce(currentPlayer === 'X' ? PLAYERX_WON : PLAYERO_WON);
            isGameActive = false;
            return;
        }
        if (!board.includes('')) {
            announce(TIE);
            isGameActive = false;
        }
    }

    const announce = (type) => {
        switch(type){
            case PLAYERO_WON:
                announcer.innerHTML = 'Player <span class="playerO">O</span> Won';
                break;
            case PLAYERX_WON:
                announcer.innerHTML = 'Player <span class="playerX">X</span> Won';
                break;
            case TIE:
                announcer.innerText = 'Tie';
        }
        announcer.classList.remove('hide');
    };

    const isValidAction = (tile) => {
        if (tile.innerText === 'X' || tile.innerText === 'O') {
            return false;
        }
        return true;
    };
    
    const updateBoard = (index) => {
        board[index] = currentPlayer;
    };

    const changePlayer = () => {
        playerDisplay.classList.remove(`player${currentPlayer}`);
        currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
        playerDisplay.innerText = currentPlayer;
        playerDisplay.classList.add(`player${currentPlayer}`);
    };

    const userAction = (tile, index) => {
        if(isValidAction(tile) && isGameActive) {
            tile.innerText = currentPlayer;
            tile.classList.add(`player${currentPlayer}`);
            updateBoard(index);
            handleResultValidation();
            if (isGameActive) {
                changePlayer();
            }
        }
    };
    
    const resetBoard = () => {
        board = Array(100).fill('')
        isGameActive = true;
        announcer.classList.add('hide');

        if (currentPlayer === 'O') {
            changePlayer();
        }
        tiles.forEach(tile => {
            tile.innerText = '';
            tile.classList.remove('playerX');
            tile.classList.remove('playerO');
        });
    };

    tiles.forEach( (tile, index) => {
        tile.addEventListener('click', () => userAction(tile, index));
    });

    resetButton.addEventListener('click', resetBoard);
});