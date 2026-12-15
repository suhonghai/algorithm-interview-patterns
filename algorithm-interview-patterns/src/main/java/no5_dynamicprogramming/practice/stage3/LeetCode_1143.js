/**
 * @ClassName LeetCode_1143
 * @Description 最长公共子序列
 * 题目：给定两个字符串 text1 和 text2，返回这两个字符串的最长公共子序列的长度。如果不存在公共子序列，返回 0。
 * 示例1：
 * 输入：text1 = "abcde", text2 = "ace"
 * 输出：3
 * 解释：最长公共子序列是 "ace"
 *
 * 示例2：
 * 输入：text1 = "abc", text2 = "def"
 * 输出：0
 *
 * 提示：1 <= text1.length, text2.length <= 1000; text1 和 text2 仅由小写英文字符组成
 * @Author gm
 * @Date 2026/4/2 15:30
 */

/**
 * 1.定义状态：dp[i][j] = text1 前 i 个字符 与 text2 前 j 个字符 的最长公共子序列长度
 * 2.状态转移方程：
 *    若 text1[i-1] === text2[j-1]：dp[i][j] = dp[i-1][j-1] + 1
 *    否则：dp[i][j] = max(dp[i-1][j], dp[i][j-1])
 * 3.边界条件：i = 0 或 j = 0 时，dp[i][j] = 0
 * 4.遍历顺序：从上往下、从左往右（依赖 dp[i-1][j-1] / dp[i-1][j] / dp[i][j-1]）
 *
 * @param {string} text1
 * @param {string} text2
 * @return {number}
 */
var lengthOfLCS = function (text1, text2) {
  const m = text1.length;
  const n = text2.length;
  // dp[i][j]：text1 前 i 个字符与 text2 前 j 个字符的最长公共子序列长度
  const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));

  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      if (text1[i - 1] === text2[j - 1]) {
        dp[i][j] = dp[i - 1][j - 1] + 1; // 末尾字符相同，可以接在公共子序列后面
      } else {
        dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]); // 至少丢掉一个字符
      }
    }
  }
  return dp[m][n];
};
