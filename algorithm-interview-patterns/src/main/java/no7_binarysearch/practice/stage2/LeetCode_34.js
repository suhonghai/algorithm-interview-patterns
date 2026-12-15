/**
 * @ClassName LeetCode_34
 * @Description 在排序数组中查找元素的第一个和最后一个位置
 * 题目: 给你一个按照非递减顺序排列的整数数组 nums，和一个目标值 target。请你找出给定目标值在数组中的开始位置和结束位置。
 * 如果数组中不存在目标值 target，返回 [-1, -1]。你必须设计并实现时间复杂度为 O(log n) 的算法。
 * 示例1:
 * 输入：nums = [5,7,7,8,8,10], target = 8
 * 输出：[3,4]
 * <p>
 * 示例2:
 * 输入：nums = [5,7,7,8,8,10], target = 6
 * 输出：[-1,-1]
 * <p>
 * 提示:
 * 0 <= nums.length <= 10^5;
 * -10^9 <= nums[i] <= 10^9; nums 是一个非递减数组;
 * -10^9 <= target <= 10^9
 * @Author gm
 * @Date 2026/4/2 15:30
 */

/**
 * 找到第一个大于等于 target 的位置。
 * @param {number[]} nums
 * @param {number} target
 * @return {number}
 */
var lowerBound = function (nums, target) {
  let low = 0;
  let high = nums.length - 1;
  while (low <= high) {
    const mid = low + Math.floor((high - low) / 2);
    if (nums[mid] < target) {
      low = mid + 1;
    } else {
      high = mid - 1;
    }
  }
  return low;
};

/**
 * 找到第一个大于 target 的位置。
 * @param {number[]} nums
 * @param {number} target
 * @return {number}
 */
var upperBound = function (nums, target) {
  let low = 0;
  let high = nums.length - 1;
  while (low <= high) {
    const mid = low + Math.floor((high - low) / 2);
    if (nums[mid] <= target) {
      low = mid + 1;
    } else {
      high = mid - 1;
    }
  }
  return low;
};

/**
 * 标准二分边界解：左边界 = 第一个 >= target 的位置，右边界 = 第一个 > target 的位置 - 1。
 * 不做“命中后左右线性扩散”，所以整体复杂度是 O(log n)。
 * @param {number[]} nums
 * @param {number} target
 * @return {number[]}
 */
var searchRange = function (nums, target) {
  const left = lowerBound(nums, target);
  if (left === nums.length || nums[left] !== target) {
    return [-1, -1];        // 越界或值不匹配，说明 target 不存在
  }

  const right = upperBound(nums, target) - 1;
  return [left, right];
};
