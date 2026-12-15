/**
 * @ClassName LeetCode_704
 * @Description 二分查找
 * 题目: 给定一个 n 个元素有序的（升序）整型数组 nums 和一个目标值 target，
 * 写一个函数搜索 nums 中的 target，如果目标值存在返回下标，否则返回 -1。
 * 示例1:
 * 输入：nums = [-1,0,3,5,9,12], target = 9
 * 输出：4
 * <p>
 * 示例2:
 * 输入：nums = [-1,0,3,5,9,12], target = 2
 * 输出：-1
 * <p>
 * 提示:
 * 1 <= nums.length <= 10^4;
 * -10^4 < nums[i], target < 10^4;
 * nums 中的所有元素是不重复的; nums 按升序排列
 * @Author gm
 * @Date 2026/4/2 15:30
 */

/**
 * 标准二分查找：找具体值，命中即返回。
 * 注意与“找边界/插入位置”的二分区分：这里相等时直接 return mid。
 * @param {number[]} nums
 * @param {number} target
 * @return {number}
 */
var search = function (nums, target) {
  let low = 0;
  let high = nums.length - 1;

  while (low <= high) {
    const mid = low + Math.floor((high - low) / 2);   // 安全中间值
    if (nums[mid] === target) {
      return mid;          // 命中，直接返回下标
    } else if (nums[mid] > target) {
      high = mid - 1;      // mid 偏大，答案在左半边
    } else {
      low = mid + 1;       // mid 偏小，答案在右半边
    }
  }

  return -1;               // 区间收缩完仍未命中
};
