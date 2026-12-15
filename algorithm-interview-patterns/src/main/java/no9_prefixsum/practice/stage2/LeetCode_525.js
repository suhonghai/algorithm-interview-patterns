/**
 * @ClassName LeetCode_525
 * @Description 连续数组
 * 题目：给定一个二进制数组 nums，找到含有相同数量的 0 和 1 的最长连续子数组，并返回该子数组的长度。
 * <p>
 * 示例1：
 * 输入：nums = [0,1]
 * 输出：2
 * <p>
 * 示例2：
 * 输入：nums = [0,1,0]
 * 输出：2
 * <p>
 * 提示：
 * 1 <= nums.length <= 10^5
 * nums[i] 不是 0 就是 1
 * @Author gm
 * @Date 2026/4/2 15:30
 */

/**
 * 找到含有相同数量 0 和 1 的最长连续子数组长度。
 * 核心思路：把 0 记为 -1、1 记为 1，则“0 和 1 数量相同”等价于“某段区间和为 0”；
 * 而区间和为 0 等价于“两端前缀和相等”，所以用哈希表记录每个前缀和第一次出现的位置。
 * @param {number[]} nums
 * @return {number}
 */
var findMaxLength = function (nums) {
  const firstIndexMap = new Map();
  firstIndexMap.set(0, 0);  // 前 0 个元素的前缀和为 0，出现位置 0

  let preSum = 0;
  let maxLength = 0;

  for (let i = 0; i < nums.length; i++) {
    preSum += nums[i] === 0 ? -1 : 1;  // 0 -> -1，1 -> 1
    const currentIndex = i + 1;

    if (firstIndexMap.has(preSum)) {
      // 出现重复前缀和，两次出现之间就是一个和为 0 的区间
      maxLength = Math.max(maxLength, currentIndex - firstIndexMap.get(preSum));
    } else {
      // 只记录第一次出现的位置，才能让区间最长
      firstIndexMap.set(preSum, currentIndex);
    }
  }
  return maxLength;
};
