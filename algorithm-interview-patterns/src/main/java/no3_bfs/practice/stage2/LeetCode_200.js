/**
 * @ClassName LeetCode_200
 * @Description 岛屿数量
 * 题目：给你一个由 '1'（陆地）和 '0'（水）组成的二维网格，请你计算网格中岛屿的数量。
 * 岛屿总是被水包围，并且每座岛屿只能由水平方向和/或垂直方向上相邻的陆地连接形成。
 * <p>
 * 示例1：输入：grid = [
 * ["1","1","1","1","0"],
 * ["1","1","0","1","0"],
 * ["1","1","0","0","0"],
 * ["0","0","0","0","0"]
 * ] 输出：1
 * 示例2：输入：grid = [
 * ["1","1","0","0","0"],
 * ["1","1","0","0","0"],
 * ["0","0","1","0","0"],
 * ["0","0","0","1","1"]
 * ] 输出：3
 * <p>
 * 提示：
 * m == grid.length
 * n == grid[i].length
 * 1 <= m, n <= 300
 * grid[i][j] 的值为 '0' 或 '1'
 * @Author gm
 * @Date 2026/4/2 15:30
 */
/**
 * @param {character[][]} grid
 * @return {number}
 */

var numIslands = function (grid) {
  if (!grid || grid.length === 0) return 0;
  const m = grid.length, n = grid[0].length;
  let count = 0;

  const dfs = (i, j) => {
    if (i < 0 || i >= m || j < 0 || j >= n) return; // 越界
    if (grid[i][j] !== '1') return;                  // 水 或 已沉掉的岛
    grid[i][j] = '0';                                // 沉岛 = 标记已访问
    dfs(i - 1, j);
    dfs(i + 1, j);
    dfs(i, j - 1);
    dfs(i, j + 1);
  };

  for (let i = 0; i < m; i++) {
    for (let j = 0; j < n; j++) {
      if (grid[i][j] === '1') {
        count++;
        dfs(i, j);
      }
    }
  }
  return count;
};
