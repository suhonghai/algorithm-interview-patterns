/**
 * @ClassName LeetCode_70
 * @Description 爬楼梯
 * 题目：假设你正在爬楼梯。需要 n 阶你才能到达楼顶。每次你可以爬 1 或 2 个台阶。你有多少种不同的方法可以爬到楼顶？
 * 示例1：输入：n = 2 输出：2 解释：1+1, 2
 * 示例2：输入：n = 3 输出：3 解释：1+1+1, 1+2, 2+1
 * 提示：1 <= n <= 45
 * @Author gm
 * @Date 2026/4/2 15:30
 */

/**
 * DP 解题的 4 个步骤：
 * 1. 定义状态：dp[i] = 爬到第 i 阶楼梯的方法数
 * 2. 状态转移方程：dp[i] = dp[i-1] + dp[i-2]
 *    （到达第 i 阶只有两种方式：从第 i-1 阶爬 1 步，或从第 i-2 阶爬 2 步）
 * 3. 初始条件：dp[1] = 1，dp[2] = 2
 * 4. 遍历顺序：从小到大，i = 3 到 n（dp[i] 依赖更小的 dp，必须先算小的）
 *
 * DP 的核心思想就是把算过的结果存起来，避免重复计算（纯递归是 O(2^n)）。
 *
 * @param {number} n
 * @return {number}
 */
var climbStairs = function (n) {
  if (n <= 2) return n;
  const dp = new Array(n + 1);
  dp[1] = 1;
  dp[2] = 2;
  for (let i = 3; i <= n; i++) {
    dp[i] = dp[i - 1] + dp[i - 2];
  }
  return dp[n];
};
