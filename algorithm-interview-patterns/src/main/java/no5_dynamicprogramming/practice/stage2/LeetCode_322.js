/**
 * @ClassName LeetCode_322
 * @Description 零钱兑换
 * 题目：给你一个整数数组 coins 表示不同面额的硬币和一个整数 amount 表示总金额。计算可以凑成总金额所需的最少的硬币个数。
 * 如果没有任何一种硬币组合能组成总金额，返回 -1。每种硬币的数量是无限的。
 *
 * 示例 1：
 * 输入：coins = [1,2,5], amount = 11
 * 输出：3
 * 解释：11 = 5 + 5 + 1
 *
 * 示例 2：
 * 输入：coins = [2], amount = 3
 * 输出：-1
 *
 * 提示：1 <= coins.length <= 12; 1 <= coins[i] <= 2^31 - 1; 0 <= amount <= 10^4
 * @Author gm
 * @Date 2026/4/2 15:30
 */

/**
 * 1. 定义状态：dp[i] = 凑成金额 i 所需的最少硬币数
 * 2. 状态转移方程：dp[i] = min(dp[i - coin] + 1)，对每个 coin，且 i >= coin
 * 3. 初始条件：dp[0] = 0（凑 0 元需要 0 枚硬币）
 * 4. 遍历顺序：从小到大，i = 1 到 amount
 *
 * 举例推演（coins = [1,2,5], amount = 11）：
 * dp[0]  = 0                          → 0枚
 * dp[1]  = dp[0]+1 = 1                → 1枚(1)
 * dp[2]  = min(dp[1]+1, dp[0]+1) = 1  → 1枚(2)
 * dp[3]  = min(dp[2]+1, dp[1]+1) = 2  → 2枚(1+2)
 * dp[5]  = min(dp[4]+1, dp[3]+1, dp[0]+1) = 1 → 1枚(5)
 * dp[11] = min(dp[10]+1, dp[9]+1, dp[6]+1) = 3 → 3枚(5+5+1)
 *
 * @param {number[]} coins
 * @param {number} amount
 * @return {number}
 */
var coinChange = function (coins, amount) {
  // 关键：dp[i] 表示凑足金额 i 所需的最小硬币数量，数组大小 amount + 1
  const dp = new Array(amount + 1).fill(amount + 1); // 不可能有这么多硬币凑成 amount
  dp[0] = 0; // 起始条件：凑足 0 元需要 0 个硬币
  for (let i = 1; i < amount + 1; i++) {
    for (const coin of coins) {
      // 必须判断 i >= coin，否则 dp[i - coin] 数组越界
      if (i >= coin) {
        dp[i] = Math.min(dp[i], dp[i - coin] + 1);
      }
    }
  }
  return dp[amount] > amount ? -1 : dp[amount];
};
