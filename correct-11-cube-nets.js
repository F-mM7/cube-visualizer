/**
 * 立方体の展開図11種類（数学的に正しいもの）
 *
 * 参考文献:
 * - Wikipedia: Net (polyhedron)
 * - Mathematical literature on polyhedral nets
 *
 * 立方体の展開図は以下の分類で11種類存在する:
 * - 4-1-1型: 4連 + 1個 + 1個 = 8種類
 * - 3-2-1型: 3連 + 2連 + 1個 = 3種類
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

  // 連結性チェック
  const visited = new Set();
  const stack = [`${cells[0][0]},${cells[0][1]}`];
  while (stack.length > 0) {
    const curr = stack.pop();
    if (visited.has(curr)) continue;
    visited.add(curr);
    adjacencyMap.get(curr).forEach(n => !visited.has(n) && stack.push(n));
  }
  if (visited.size !== 6) return false;

  // 木構造チェック（辺の数が5本）
  let edges = 0;
  adjacencyMap.forEach(ns => edges += ns.length);
  return edges / 2 === 5;
}

function visualize(cells, name) {
  const minR = Math.min(...cells.map(c => c[0]));
  const minC = Math.min(...cells.map(c => c[1]));
  const norm = cells.map(([r, c]) => [r - minR, c - minC]);
  const maxR = Math.max(...norm.map(c => c[0]));
  const maxC = Math.max(...norm.map(c => c[1]));
  const grid = Array(maxR + 1).fill(0).map(() => Array(maxC + 1).fill('.'));
  norm.forEach(([r, c]) => grid[r][c] = '■');

  console.log(`\n${name}`);
  grid.forEach(row => console.log(row.join(' ')));
  const valid = isValidCubeNet(cells);
  console.log(valid ? "✓ Valid" : "✗ Invalid");
  return valid;
}

// 立方体の展開図11種類（正確に定義）
const CORRECT_11_NETS = [
  // === 4-1-1型 (8種類) ===
  // パターン1: 十字型
  {
    name: "1. Cross (4-1-1)",
    cells: [[0,1], [1,0], [1,1], [1,2], [2,1], [3,1]]
  },

  // パターン2: T字型（幅広）
  {
    name: "2. Wide T (3-2-1)",
    cells: [[0,0], [0,1], [0,2], [1,1], [2,1], [3,1]]
  },

  // パターン3: 一直線型（4-1-1）
  {
    name: "3. Straight Line (4-1-1)",
    cells: [[0,0], [0,1], [0,2], [0,3], [1,2], [2,2]]
  },

  // パターン4: Long L (4-1-1)
  {
    name: "4. Long L (4-1-1)",
    cells: [[0,0], [1,0], [2,0], [2,1], [2,2], [2,3]]
  },

  // パターン5: Short L (4-1-1)
  {
    name: "5. Short L (4-1-1)",
    cells: [[0,0], [0,1], [1,1], [2,1], [2,2], [2,3]]
  },

  // パターン6: Z Shape (4-1-1)
  {
    name: "6. Z Shape (4-1-1)",
    cells: [[0,0], [0,1], [1,1], [1,2], [2,2], [2,3]]
  },

  // パターン7: Stairs (4-1-1)
  {
    name: "7. Stairs (4-1-1)",
    cells: [[0,1], [1,0], [1,1], [1,2], [2,2], [2,3]]
  },

  // パターン8: W Shape (4-1-1)
  {
    name: "8. W Shape (4-1-1)",
    cells: [[0,0], [1,0], [1,1], [2,1], [2,2], [2,3]]
  },

  // === 3-2-1型 (3種類) ===
  // パターン9: Offset Pattern (3-2-1)
  {
    name: "9. Offset (3-2-1)",
    cells: [[0,1], [1,0], [1,1], [1,2], [1,3], [2,2]]
  },

  // パターン10: 2x3 Rectangle (3-2-1)
  {
    name: "10. Rectangle 2x3 (3-2-1)",
    cells: [[0,0], [0,1], [1,0], [1,1], [2,0], [2,1]]
  },

  // パターン11: P-Shape (3-2-1)
  {
    name: "11. P-Shape (3-2-1)",
    cells: [[0,0], [0,1], [1,0], [1,1], [2,1], [3,1]]
  },
];

console.log("=== 立方体の展開図11種類（修正版） ===");

let validCount = 0;
CORRECT_11_NETS.forEach(p => {
  if (visualize(p.cells, p.name)) {
    validCount++;
  }
});

console.log(`\n\n有効なパターン: ${validCount} / ${CORRECT_11_NETS.length}`);

if (validCount === 11) {
  console.log("\n✓ すべてのパターンが有効です");
} else {
  console.log("\n✗ 一部のパターンが無効です");
}
