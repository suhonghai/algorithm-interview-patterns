/**
 * @ClassName LeetCode_724
 * @Description 寻找数组的中心下标
 * 题目：给你一个整数数组 nums，请计算数组的中心下标。
 * 数组中心下标是数组的一个下标，其左侧所有元素相加的和等于右侧所有元素相加的和。
 * 如果中心下标位于数组最左端，那么左侧数之和视为 0。如果不存在返回 -1。
 * <p>
 * 示例1：
 * 输入：nums = [1,7,3,6,5,6]
 * 输出：3
 * <p>
 * 示例2：
 * 输入：nums = [1,2,3]
 * 输出：-1
 * <p>
 * 提示：
 * 1 <= nums.length <= 10^4
 * -1000 <= nums[i] <= 1000
 * @Author gm
 * @Date 2026/4/2 15:30
 */

/**
 * 寻找数组的中心下标。
 * 核心思路：先求总和 total，遍历时维护左侧和 leftSum，
 * 当前下标 i 的右侧和为 total - leftSum - nums[i]，相等则 i 就是中心下标。
 * 从左往右遍历，天然返回最左侧的中心下标。
 * @param {number[]} nums
 * @return {number}
 */
var pivotIndex = function (nums) {
  let total = 0;
  for (const num of nums) {
    total += num;
  }

  let leftSum = 0;
  for (let i = 0; i < nums.length; i++) {
    const rightSum = total - leftSum - nums[i];  // i 右侧所有元素之和
    if (leftSum === rightSum) {
      return i;
    }
    leftSum += nums[i];  // 把当前元素划入左侧
  }
  return -1;
};
