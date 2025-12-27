const game = document.getElementById('game');
const width = 20;
const height = 20;
const layout = [
  // 0 = dot, 1 = wall
  1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,
  1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,
  1,0,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,0,1,
  1,0,1,0,0,0,0,0,1,0,1,0,0,0,0,0,1,1,0,1,
  1,0,1,0,1,1,1,0,1,0,1,0,1,1,1,0,1,1,0,1,
  1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,1,0,1,
  1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,1,0,1,
  1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,1,0,1,
  1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,1,0,1,
  1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,1,0,1,
  1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,1,0,1,
  1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,1,0,1,
  1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,1,0,1,
  1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,1,0,1,
  1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,1,0,1,
  1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,1,0,1,
  1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,1,0,1,
  1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,
  1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1
];

const tiles = [];
let pacmanIndex = 21;

function createBoard() {
  for (let i = 0; i < layout.length; i++) {
    const tile = document.createElement('div');
    tile.classList.add('tile');
    if (layout[i] === 1) {
      tile.classList.add('wall');
    } else {
      tile.classList.add('dot');
    }
    game.appendChild(tile);
    tiles.push(tile);
  }
  tiles[pacmanIndex].classList.add('pacman');
}

function movePacman(e) {
  tiles[pacmanIndex].classList.remove('pacman');
  let nextIndex = pacmanIndex;

  switch (e.key) {
    case 'ArrowUp':
      nextIndex -= width;
      break;
    case 'ArrowDown':
      nextIndex += width;
      break;
    case 'ArrowLeft':
      nextIndex -= 1;
      break;
    case 'ArrowRight':
      nextIndex += 1;
      break;
  }

  if (layout[nextIndex] !== 1) {
    pacmanIndex = nextIndex;
  }

  tiles[pacmanIndex].classList.add('pacman');
  tiles[pacmanIndex].classList.remove('dot');
}

document.addEventListener('keydown', movePacman);
createBoard();