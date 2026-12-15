/**
 * @ClassName LeetCode_33
 * @Description 搜索旋转排序数组
 * 题目: 整数数组 nums 按升序排列，数组中的值互不相同。在传递给函数之前，nums 在预先未知的某个下标 k 上进行了旋转。
 * 给你旋转后的数组 nums 和一个整数 target，如果 nums 中存在这个目标值，则返回它的下标，否则返回 -1。
 * 你必须设计一个时间复杂度为 O(log n) 的算法。
 * <p>
 * 示例1:
 * 输入：nums = [4,5,6,7,0,1,2], target = 0
 * 输出：4
 * <p>
 * 示例2:
 * 输入：nums = [4,5,6,7,0,1,2], target = 3
 * 输出：-1
 * <p>
 * 提示:
 * 1 <= nums.length <= 5000;
 * -10^4 <= nums[i] <= 10^4;
 * nums 中的每个值都独一无二;
 * nums 肯定会在某个点上旋转
 * @Author gm
 * @Date 2026/4/2 15:30
 */

/**
 * 旋转数组二分：每轮先判断哪一半有序，再判断 target 是否落在这段有序区间内。
 * 决策依据是“有序半边 + target 是否在该区间”，而不是单纯比较几个数的大小。
 * @param {number[]} nums
 * @param {number} target
 * @return {number}
 */
var search = function (nums, target) {
  let low = 0;
  let high = nums.length - 1;

  while (low <= high) {
    const mid = low + Math.floor((high - low) / 2);
    if (nums[mid] === target) {
      return mid;
    }

    if (nums[low] <= nums[mid]) {
      // 左半边 [low, mid] 有序
      if (nums[low] <= target && target < nums[mid]) {
        high = mid - 1;      // target 落在左半边有序区间内
      } else {
        low = mid + 1;       // 否则答案必在右半边
      }
    } else {
      // 右半边 [mid, high] 有序
      if (nums[mid] < target && target <= nums[high]) {
        low = mid + 1;       // target 落在右半边有序区间内
      } else {
        high = mid - 1;      // 否则答案必在左半边
      }
    }
  }

  return -1;
};
