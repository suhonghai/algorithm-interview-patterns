/**
 * @ClassName LeetCode_560
 * @Description 和为 K 的子数组
 * 题目：给你一个整数数组 nums 和一个整数 k，请你统计并返回该数组中和为 k 的子数组的个数。
 * 子数组是数组中元素的连续非空序列。
 * <p>
 * 示例1：
 * 输入：nums = [1,1,1], k = 2
 * 输出：2
 * <p>
 * 示例2：
 * 输入：nums = [1,2,3], k = 3
 * 输出：2
 * <p>
 * 提示：
 * 1 <= nums.length <= 2 * 10^4
 * -1000 <= nums[i] <= 1000
 * -10^7 <= k <= 10^7
 * @Author gm
 * @Date 2026/4/2 15:30
 */

/**
 * 统计和为 k 的子数组个数。
 * 核心思路：子数组和 = 两个前缀和之差，即 preSum[i] - preSum[j] == k，
 * 等价于“历史上有多少个前缀和等于 preSum[i] - k”，用哈希表统计前缀和出现次数即可。
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var subarraySum = function (nums, k) {
  const preSumCountMap = new Map();
  preSumCountMap.set(0, 1);  // 前 0 个元素的前缀和为 0，出现 1 次

  let preSum = 0;
  let count = 0;

  for (const num of nums) {
    preSum += num;
    count += preSumCountMap.get(preSum - k) || 0;  // 每个合法左端点贡献一个区间
    preSumCountMap.set(preSum, (preSumCountMap.get(preSum) || 0) + 1);
  }
  return count;
};
