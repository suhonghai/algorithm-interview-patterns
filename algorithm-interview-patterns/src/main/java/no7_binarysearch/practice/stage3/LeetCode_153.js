/**
 * @ClassName LeetCode_153
 * @Description 寻找旋转排序数组中的最小值
 * 题目: 已知一个长度为 n 的数组，预先按照升序排列，经由 1 到 n 次旋转后，得到输入数组。
 * 给你一个元素值互不相同的数组 nums，它原来是一个升序排列的数组，并按上述情形进行了多次旋转。请你找出并返回数组中的最小元素。你
 * 必须设计一个时间复杂度为 O(log n) 的算法。
 * <p>
 * 示例1:
 * 输入：nums = [3,4,5,1,2]
 * 输出：1
 * <p>
 * 示例2:
 * 输入：nums = [4,5,6,7,0,1,2]
 * 输出：0
 * <p>
 * 示例3:
 * 输入：nums = [11,13,15,17]
 * 输出：11
 * <p>
 * 提示:
 * n == nums.length;
 * 1 <= n <= 5000;
 * -5000 <= nums[i] <= 5000;
 * nums 中的所有整数互不相同
 * @Author gm
 * @Date 2026/4/2 15:30
 */

/**
 * 旋转数组找最小值：nums[mid] 与右端 nums[high] 比较。
 * nums[mid] > nums[high] 说明最小值在 mid 右边；否则最小值在 [low, mid] 内（含 mid）。
 * @param {number[]} nums
 * @return {number}
 */
var findMinInRotatedSortedArray = function (nums) {
  let low = 0;
  let high = nums.length - 1;

  while (low < high) {
    const mid = low + Math.floor((high - low) / 2);
    if (nums[mid] > nums[high]) {
      low = mid + 1;      // 右半段非升序，最小值在 mid 右边
    } else {
      high = mid;         // 最小值在 [low, mid] 内，mid 也可能是答案
    }
  }

  return nums[low];
};
