/**
 * @ClassName LeetCode_300
 * @Description 最长递增子序列
 * 题目：给你一个整数数组 nums，找到其中最长严格递增子序列的长度。
 *
 * 示例1：
 * 输入：
 * nums = [10,9,2,5,3,7,101,18]
 * 输出：
 * 4
 * 解释：最长递增子序列是 [2,3,7,101]
 *
 * 示例2：
 * 输入：
 * nums = [0,1,0,3,2,3]
 * 输出：
 * 4
 *
 * 提示：1 <= nums.length <= 2500; -10^4 <= nums[i] <= 10^4
 * @Author gm
 * @Date 2026/4/2 15:30
 */

/**
 * 1.定义状态：dp[i] = 以 nums[i] 结尾的最长严格递增子序列长度
 * 2.状态转移方程：dp[i] = max(dp[j] + 1)，其中 j < i 且 nums[j] < nums[i]；
 *    若前面没有比它小的元素，则 dp[i] = 1（自己单独一个）
 * 3.边界条件：dp[0] = 1
 * 4.遍历范围：从小到大
 *
 * 举例：
 * nums = [10, 9, 2, 5, 3, 7, 101, 18]
 * dp   = [1,  1, 1, 2, 2, 3,  4,  4]
 *
 * 注意：本题是「子序列」（不要求连续），不能用滑动窗口。
 *
 * @param {number[]} nums
 * @return {number}
 */
var lengthOfLIS = function (nums) {
  const n = nums.length;
  if (n === 0) return 0;
  const dp = new Array(n);
  let maxLen = 0;
  for (let i = 0; i < n; i++) {
    dp[i] = 1; // 至少包含自己
    for (let j = 0; j < i; j++) {
      if (nums[j] < nums[i]) {
        dp[i] = Math.max(dp[i], dp[j] + 1);
      }
    }
    maxLen = Math.max(maxLen, dp[i]);
  }
  return maxLen;
};
