/**
 * @ClassName LeetCode_72
 * @Description 编辑距离
 * 题目：给你两个单词 word1 和 word2，请返回将 word1 转换成 word2 所使用的最少操作数。你可以对一个单词进行三种操作：插入一个字符、删除一个字符、替换一个字符。
 * 示例1：
 * 输入：word1 = "horse", word2 = "ros"
 * 输出：3
 * 解释：horse -> rorse -> rose -> ros
 * 示例2：
 * 输入：word1 = "intention", word2 = "execution"
 * 输出：5
 * 提示：0 <= word1.length, word2.length <= 500; word1 和 word2 由小写英文字母组成
 * @Author gm
 * @Date 2026/4/2 15:30
 */

/**
 * 1.定义状态：dp[i][j] = 把 word1 的前 i 个字符转换成 word2 的前 j 个字符 所需的最少操作数
 * 2.状态转移方程：
 *    若 word1[i-1] === word2[j-1]：dp[i][j] = dp[i-1][j-1]（末尾相同，不用操作）
 *    否则 dp[i][j] = min(dp[i-1][j]   + 1,   // 删除 word1[i-1]
 *                        dp[i][j-1]   + 1,   // 在 word1 中插入 word2[j-1]
 *                        dp[i-1][j-1] + 1)   // 替换 word1[i-1] 为 word2[j-1]
 * 3.边界条件：dp[i][0] = i（全部删除），dp[0][j] = j（全部插入）
 * 4.遍历顺序：从上往下、从左往右
 *
 * @param {string} word1
 * @param {string} word2
 * @return {number}
 */
var minDistance = function (word1, word2) {
  const m = word1.length;
  const n = word2.length;
  const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));

  // 边界：word1 前 i 个字符全删成空串需要 i 步
  for (let i = 0; i <= m; i++) dp[i][0] = i;
  // 边界：空串插入 word2 前 j 个字符需要 j 步
  for (let j = 0; j <= n; j++) dp[0][j] = j;

  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      if (word1[i - 1] === word2[j - 1]) {
        dp[i][j] = dp[i - 1][j - 1]; // 末尾字符相同，无需额外操作
      } else {
        dp[i][j] = Math.min(
          dp[i - 1][j] + 1,   // 删除 word1[i-1]
          dp[i][j - 1] + 1,   // 插入 word2[j-1]
          dp[i - 1][j - 1] + 1 // 替换 word1[i-1] -> word2[j-1]
        );
      }
    }
  }
  return dp[m][n];
};
