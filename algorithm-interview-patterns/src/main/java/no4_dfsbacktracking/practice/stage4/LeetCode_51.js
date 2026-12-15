/**
 * @ClassName LeetCode_51
 * @Description N皇后
 * 题目: 按照国际象棋的规则，皇后可以攻击与之处在同一行或同一列或同一斜线上的棋子。n 皇后问题研究的是如何将 n 个皇后放置在 n×n 的棋盘上，并且使皇后彼此之间不能相互攻击。给你一个整数 n，返回所有不同的 n 皇后问题的解决方案。
 * 示例:
 *   输入：n = 4
 *   输出：[[".Q..","...Q","Q...","..Q."],["..Q.","Q...","...Q",".Q.."]]
 * 提示:
 *   1 <= n <= 9
 * @Author gm
 * @Date 2026/4/2 15:30
 */
var solveNQueens = function (n) {
  const res = [];
  const board = Array.from({ length: n }, () => new Array(n).fill('.'));
  const cols = new Set();       // 已占用的列
  const d1 = new Set();         // 已占用的"↘"对角线（r - c）
  const d2 = new Set();         // 已占用的"↙"对角线（r + c）

  const dfs = (r) => {          // r = 正在放第几行
    if (r === n) {              // n 行都放完了 → 一个解
      res.push(board.map(row => row.join('')));
      return;
    }
    for (let c = 0; c < n; c++) {
      if (cols.has(c) || d1.has(r - c) || d2.has(r + c)) continue;  // 冲突就跳过

      board[r][c] = 'Q';
      cols.add(c); d1.add(r - c); d2.add(r + c);

      dfs(r + 1);

      board[r][c] = '.';                                   // 撤销
      cols.delete(c); d1.delete(r - c); d2.delete(r + c);
    }
  };

  dfs(0);
  return res;
};
