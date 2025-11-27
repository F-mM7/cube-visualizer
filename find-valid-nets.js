/**
 * 有効な立方体の展開図を全探索で見つける
 */

function isValidCubeNet(cells) {
  if (cells.length !== 6) return false;

  const adjacencyMap = new Map();
  cells.forEach(([r, c]) => adjacencyMap.set(`${r},${c}`, []));

  cells.forEach(([r, c]) => {
    const key = `${r},${c}`;
    [[r-1,c], [r+1,c], [r,c-1], [r,c+1]].forEach(([nr, nc]) => {
      const nk = `${nr},${nc}`;
      if (adjacencyMap.has(nk)) adjacencyMap.get(key).push(nk);
    });
  });

  const visited = new Set();
  const stack = [`${cells[0][0]},${cells[0][1]}`];
  while (stack.length > 0) {
    const curr = stack.pop();
    if (visited.has(curr)) continue;
    visited.add(curr);
    adjacencyMap.get(curr).forEach(n => !visited.has(n) && stack.push(n));
  }
  if (visited.size !== 6) return false;

  let edges = 0;
  adjacencyMap.forEach(ns => edges += ns.length);
  return edges / 2 === 5;
}

function normalizeCoordinates(cells) {
  const minR = Math.min(...cells.map(c => c[0]));
  const minC = Math.min(...cells.map(c => c[1]));
  return cells.map(([r, c]) => [r - minR, c - minC]).sort((a, b) =>
    a[0] === b[0] ? a[1] - b[1] : a[0] - b[0]
  );
}

function rotateCoordinates(cells) {
  const rotated = cells.map(([r, c]) => [c, -r]);
  return normalizeCoordinates(rotated);
}

function flipHorizontal(cells) {
  const maxC = Math.max(...cells.map(c => c[1]));
  const flipped = cells.map(([r, c]) => [r, maxC - c]);
  return normalizeCoordinates(flipped);
}

function areEquivalent(cells1, cells2) {
  const transforms = [
    cells1,
    rotateCoordinates(cells1),
    rotateCoordinates(rotateCoordinates(cells1)),
    rotateCoordinates(rotateCoordinates(rotateCoordinates(cells1))),
    flipHorizontal(cells1),
    rotateCoordinates(flipHorizontal(cells1)),
    rotateCoordinates(rotateCoordinates(flipHorizontal(cells1))),
    rotateCoordinates(rotateCoordinates(rotateCoordinates(flipHorizontal(cells1)))),
  ];

  for (const t of transforms) {
    if (JSON.stringify(normalizeCoordinates(t)) === JSON.stringify(normalizeCoordinates(cells2))) {
      return true;
    }
  }
  return false;
}

function visualize(cells) {
  const norm = normalizeCoordinates(cells);
  const maxR = Math.max(...norm.map(c => c[0]));
  const maxC = Math.max(...norm.map(c => c[1]));
  const grid = Array(maxR + 1).fill(0).map(() => Array(maxC + 1).fill('.'));
  norm.forEach(([r, c]) => grid[r][c] = '■');
  return grid.map(row => row.join(' ')).join('\n');
}

// 4x4グリッド内で6個のセルを選ぶ全パターンを生成
console.log("有効な立方体の展開図を探索中...\n");

const validNets = [];
const allCells = [];
for (let r = 0; r < 4; r++) {
  for (let c = 0; c < 4; c++) {
    allCells.push([r, c]);
  }
}

// 6個選ぶ組み合わせを生成（計算量が大きいので制限）
function* combinations(arr, k) {
  if (k === 1) {
    for (const item of arr) yield [item];
    return;
  }
  for (let i = 0; i <= arr.length - k; i++) {
    for (const rest of combinations(arr.slice(i + 1), k - 1)) {
      yield [arr[i], ...rest];
    }
  }
}

let count = 0;
for (const cells of combinations(allCells, 6)) {
  if (isValidCubeNet(cells)) {
    // 既存のパターンと重複していないかチェック
    let isDuplicate = false;
    for (const existing of validNets) {
      if (areEquivalent(cells, existing)) {
        isDuplicate = true;
        break;
      }
    }

    if (!isDuplicate) {
      validNets.push(cells);
      count++;
      console.log(`パターン${count}:`);
      console.log(visualize(cells));
      console.log();

      if (count >= 11) break; // 11個見つかったら終了
    }
  }
}

console.log(`見つかった有効な展開図: ${validNets.length}個`);
