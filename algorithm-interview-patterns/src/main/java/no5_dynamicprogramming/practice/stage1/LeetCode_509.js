/**
 * @ClassName LeetCode_509
 * @Description 斐波那契数
 * 题目：斐波那契数（通常用 F(n) 表示）形成的序列称为斐波那契数列。F(0) = 0，F(1) = 1，F(n) = F(n - 1) + F(n - 2)（n > 1）。给定 n，计算 F(n)。
 * 示例1：输入：n = 2 输出：1
 * 示例2：输入：n = 4 输出：3
 * 提示：0 <= n <= 30
 * @Author gm
 * @Date 2026/4/2 15:30
 */

/**
 * 1.定义状态：dp[i] 是 斐波那契数 F(n)
 * 2.状态转移方程： dp[i] = dp[i-1] + dp[i-2]  i> 1
 * 3.初始条件：dp[0] = 0 dp[1]=1
 * 4.遍历顺序 从小到大
 *
 * @param {number} n
 * @return {number}
 */
var fib = function (n) {
  if (n <= 1) return n;
  const dp = new Array(n + 1); // n+1 数组大小
  dp[0] = 0;
  dp[1] = 1;
  for (let i = 2; i < n + 1; i++) { // 条件 n+1
    dp[i] = dp[i - 1] + dp[i - 2];
  }
  return dp[n];
};
