/**
 * @ClassName LeetCode_416
 * @Description 分割等和子集
 * 题目：给你一个只包含正整数的非空数组 nums。请你判断是否可以将这个数组分割成两个子集，使得两个子集的元素和相等。
 *
 * 示例1：
 * 输入：nums = [1,5,11,5]
 * 输出：true
 * 解释：数组可以分割成 [1,5,5] 和 [11]
 *
 * 示例2：
 * 输入：nums = [1,2,3,5]
 * 输出：false
 *
 * 提示：1 <= nums.length <= 200; 1 <= nums[i] <= 100
 * @Author gm
 * @Date 2026/4/2 15:30
 */

/**
 * 思路：0/1 背包（子集和 DP）
 * 1.定义状态：dp[j] = 能否从已处理的元素中选出若干个，使它们的和恰好为 j
 * 2.状态转移方程：dp[j] = dp[j] || dp[j - nums[i]]（j 从大到小遍历，保证每个元素只用一次）
 * 3.边界条件：dp[0] = true（凑 0 一定可以）
 * 4.遍历顺序：对每个元素 nums[i]，sum 从 target 倒序到 nums[i]
 *
 * 若总和 sum 为奇数则无法均分；否则问题等价于「是否存在子集和为 sum / 2」。
 *
 * @param {number[]} nums
 * @return {boolean}
 */
var canPartition = function (nums) {
  const total = nums.reduce((a, b) => a + b, 0);
  if (total % 2 !== 0) return false; // 总和为奇数，不可能分成两个等和子集
  const target = total / 2;

  // dp[j]：能否用已遍历元素凑出和 j
  const dp = new Array(target + 1).fill(false);
  dp[0] = true; // 凑 0 恒为 true

  for (const num of nums) {
    // 倒序遍历：避免同一个元素被重复使用（0/1 背包）
    for (let j = target; j >= num; j--) {
      dp[j] = dp[j] || dp[j - num];
    }
    if (dp[target]) return true; // 提前结束
  }
  return dp[target];
};
