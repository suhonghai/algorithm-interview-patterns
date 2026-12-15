/**
 * @ClassName LeetCode_79
 * @Description 单词搜索
 * 题目: 给定一个 m x n 二维字符网格 board 和一个字符串单词 word。如果 word 存在于网格中返回 true，否则返回 false。单词必须按照字母顺序通过相邻的单元格内的字母构成（上下左右相邻）。同一个单元格内的字母不允许被重复使用。
 * 示例:
 *   输入：board = [["A","B","C","E"],["S","F","C","S"],["A","D","E","E"]], word = "ABCCED"
 *   输出：true
 * 提示:
 *   m == board.length
 *   n == board[i].length
 *   1 <= m, n <= 6
 *   1 <= word.length <= 15
 * @Author gm
 * @Date 2026/4/2 15:30
 */
var exist = function (board, word) {
  const m = board.length, n = board[0].length;

  const dfs = (i, j, k) => {                  // k = 正在匹配 word 的第几位
    if (k === word.length) return true;        // 整词匹配完
    if (i < 0 || i >= m || j < 0 || j >= n) return false;
    if (board[i][j] !== word[k]) return false;

    const tmp = board[i][j];
    board[i][j] = '#';                         // 标记已访问
    const found =
      dfs(i - 1, j, k + 1) || dfs(i + 1, j, k + 1) ||
      dfs(i, j - 1, k + 1) || dfs(i, j + 1, k + 1);
    board[i][j] = tmp;                         // 回溯：恢复

    return found;
  };

  for (let i = 0; i < m; i++)
    for (let j = 0; j < n; j++)
      if (dfs(i, j, 0)) return true;           // 找到一条就返回

  return false;
};
