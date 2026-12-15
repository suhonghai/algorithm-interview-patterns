/**
 * @ClassName LeetCode_35
 * @Description 搜索插入位置
 * 题目: 给定一个排序数组和一个目标值，在数组中找到目标值，并返回其索引。如果目标值不存在于数组中，返回它将会被按顺序插入的位置。
 * 请必须使用时间复杂度为 O(log n) 的算法。
 * 示例1:
 * 输入：nums = [1,3,5,6], target = 5
 * 输出：2
 * <p>
 * 示例2:
 * 输入：nums = [1,3,5,6], target = 2
 * 输出：1
 * <p>
 * 示例3:
 * 输入：nums = [1,3,5,6], target = 7
 * 输出：4
 * <p>
 * 提示:
 * 1 <= nums.length <= 10^4;
 * -10^4 <= nums[i] <= 10^4;
 * nums 为无重复元素的升序排列数组;
 * -10^4 <= target <= 10^4
 * @Author gm
 * @Date 2026/4/2 15:30
 */

/**
 * 二分边界：找第一个大于等于 target 的位置。
 * nums[mid] < target 时答案一定在右边，low = mid + 1；
 * nums[mid] >= target 时 mid 可能就是答案，但左边还可能有更靠前的位置，high = mid - 1。
 * 循环结束后 low 正好落在“第一个 >= target 的位置”，直接返回即可。
 * @param {number[]} nums
 * @param {number} target
 * @return {number}
 */
var search = function (nums, target) {
  let low = 0;
  let high = nums.length - 1;

  while (low <= high) {
    const mid = low + Math.floor((high - low) / 2);   // 安全中间值，避免溢出
    if (nums[mid] < target) {
      low = mid + 1;      // mid 及左边都太小，答案在右半边
    } else {
      high = mid - 1;     // mid 可能就是答案，继续向左压边界
    }
  }

  return low;   // 第一个大于等于 target 的位置，即插入位置
};
