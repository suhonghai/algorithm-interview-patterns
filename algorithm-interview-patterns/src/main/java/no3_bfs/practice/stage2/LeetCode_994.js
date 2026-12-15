/**
 * @ClassName LeetCode_994
 * @Description 腐烂的橘子
 * 题目：在给定的 m x n 网格 grid 中，每个单元格可以有三个值之一：
 * 0 空单元格；1 新鲜橘子；2 腐烂橘子。
 * 每分钟，腐烂的橘子周围4个方向上相邻的新鲜橘子都会腐烂。
 * 返回直到单元格中没有新鲜橘子为止所必须经过的最小分钟数。如果不可能，返回 -1。
 * <p>
 * 示例1：输入：grid = [[2,1,1],[1,1,0],[0,1,1]] 输出：4
 * 示例2：输入：grid = [[2,1,1],[0,1,1],[1,0,1]] 输出：-1
 * <p>
 * 提示：
 * m == grid.length
 * n == grid[i].length
 * 1 <= m, n <= 10
 * grid[i][j] 仅为 0、1 或 2
 * @Author gm
 * @Date 2026/4/2 15:30
 */

var orangesRotting = function (grid) {
  const m = grid.length, n = grid[0].length;
  const dirs = [[-1, 0], [1, 0], [0, -1], [0, 1]];

  const q = [];
  let head = 0;
  let fresh = 0;

  // 1. 多源入队：所有腐烂橘子作为同一批起点
  for (let i = 0; i < m; i++) {
    for (let j = 0; j < n; j++) {
      if (grid[i][j] === 2) q.push([i, j]);
      else if (grid[i][j] === 1) fresh++;
    }
  }

  if (fresh === 0) return 0;          // 没有新鲜橘子，0 分钟

  let minutes = 0;
  while (head < q.length) {
    minutes++;
    const size = q.length - head;     // 当前层 = 这一分钟要扩散的橘子数
    for (let k = 0; k < size; k++) {
      const [x, y] = q[head++];
      for (const [dx, dy] of dirs) {
        const nx = x + dx, ny = y + dy;
        if (nx < 0 || nx >= m || ny < 0 || ny >= n) continue;
        if (grid[nx][ny] !== 1) continue;   // 空格 或 已腐烂
        grid[nx][ny] = 2;                   // 入队前就变腐烂，防重复入队
        fresh--;
        q.push([nx, ny]);
      }
    }
    if (fresh === 0) return minutes;  // 全烂完了，立即返回
  }

  return -1;                          // 队列空了还有新鲜橘子 → 被空格隔开
};
