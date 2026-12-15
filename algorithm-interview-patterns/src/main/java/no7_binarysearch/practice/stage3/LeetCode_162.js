/**
 * @ClassName LeetCode_162
 * @Description 寻找峰值
 * 题目: 峰值元素是指其值严格大于左右相邻值的元素。给你一个整数数组 nums，找到峰值元素并返回其索引。数组可能包含多个峰值，返回任何一个峰值所在位置即可。你必须实现时间复杂度为 O(log n) 的算法。
 * 示例1: 输入：nums = [1,2,3,1] 输出：2
 * 示例2: 输入：nums = [1,2,1,3,5,6,4] 输出：5
 * 提示: 1 <= nums.length <= 1000; -2^31 <= nums[i] <= 2^31 - 1; 对于所有有效的 i 都有 nums[i] != nums[i + 1]
 * @Author gm
 * @Date 2026/4/2 15:30
 */

/**
 * 找峰值的二分：看 mid 与 mid + 1 的大小关系。
 * nums[mid] < nums[mid + 1] 说明右半段存在峰值，向右收缩；否则峰值在左半边（含 mid）。
 * @param {number[]} nums
 * @return {number}
 */
var findPeakElement = function (nums) {
  let low = 0;
  let high = nums.length - 1;

  while (low < high) {
    const mid = low + Math.floor((high - low) / 2);
    if (nums[mid] < nums[mid + 1]) {
      low = mid + 1;   // 上升段，右侧必有峰值
    } else {
      high = mid;      // 下降段，峰值在左侧（含 mid）
    }
  }

  return low;
};
