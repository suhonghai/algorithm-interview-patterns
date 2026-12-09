/**
 * @ClassName LeetCode_16
 * @Description
 * 题目: 给你一个长度为 n 的整数数组 nums 和一个目标值 target。
 * 请你从 nums 中选出三个整数，使它们的和与 target 最接近。返回这三个数的和。
 * 假定每组输入只存在恰好一个解。
 *
 * 示例 1：
 *
 * 输入：nums = [-1,2,1,-4], target = 1
 * 输出：2
 * 解释：与 target 最接近的和是 2（-1 + 2 + 1 = 2）。
 *
 * 示例 2：
 *
 * 输入：nums = [0,0,0], target = 1
 * 输出：0
 * 解释：与 target 最接近的和是 0（0 + 0 + 0 = 0）。
 *
 * 提示：
 * 3 <= nums.length <= 500
 * -1000 <= nums[i] <= 1000
 * -10^4 <= target <= 10^4
 * @Author gm
 * @Date 2026/4/2 15:00
 */
/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number}
 */
var threeSumClosest = function (nums, target) {
  nums.sort((a, b) => a - b);                    // 必须给比较函数，默认 sort 是字典序

  let best = nums[0] + nums[1] + nums[2];         // 用一个真实的三数和初始化
  for (let i = 0; i < nums.length - 2; i++) {
    if (i > 0 && nums[i] === nums[i - 1]) continue;   // 去重（可选）

    let l = i + 1, r = nums.length - 1;
    while (l < r) {
      const sum = nums[i] + nums[l] + nums[r];
      if (Math.abs(sum - target) < Math.abs(best - target)) best = sum;
      if (sum === target) return sum;             // 差值已为 0，不可能更好
      if (sum < target) l++;                      // 和偏小 → 左指针右移，往大处走
      else r--;                                   // 和偏大 → 右指针左移，往小处走
    }
  }
  return best;
};
