/**
 * @ClassName LeetCode_4
 * @Description 寻找两个正序数组的中位数
 * 题目: 给定两个大小分别为 m 和 n 的正序（从小到大）数组 nums1 和 nums2。请你找出并返回这两个正序数组的中位数。算法的时间复杂度应该为 O(log (m+n))。
 * 示例1: 输入：nums1 = [1,3], nums2 = [2] 输出：2.00000
 * 示例2: 输入：nums1 = [1,2], nums2 = [3,4] 输出：2.50000
 * 提示: nums1.length == m; nums2.length == n; 0 <= m <= 1000; 0 <= n <= 1000; 1 <= m + n <= 2000; -10^6 <= nums1[i], nums2[i] <= 10^6
 * @Author gm
 * @Date 2026/4/2 15:30
 */

/**
 * 在较短的数组上二分切割点。
 * 记 i 为 nums1 的左半部分个数，j 为 nums2 的左半部分个数，
 * 满足 i + j = (m + n + 1) / 2，保证左半部分比右半部分多一个（奇数长度时中位数落在左半）。
 * 只需满足：左半的最大值 <= 右半的最小值，即可保证整体有序。
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @return {number}
 */
var findMedianSortedArrays = function (nums1, nums2) {
  // 保证在较短的数组上做二分，复杂度 O(log(min(m, n)))
  if (nums1.length > nums2.length) {
    const tmp = nums1;
    nums1 = nums2;
    nums2 = tmp;
  }

  const m = nums1.length;
  const n = nums2.length;
  const half = Math.floor((m + n + 1) / 2);   // 左半部分应有的元素个数

  let low = 0;
  let high = m;

  while (low <= high) {
    const i = low + Math.floor((high - low) / 2);   // nums1 左半部分个数
    const j = half - i;                            // nums2 左半部分个数

    // 边界用 ±Infinity 处理空数组的情况
    const left1 = i === 0 ? -Infinity : nums1[i - 1];
    const right1 = i === m ? Infinity : nums1[i];
    const left2 = j === 0 ? -Infinity : nums2[j - 1];
    const right2 = j === n ? Infinity : nums2[j];

    if (left1 <= right2 && left2 <= right1) {
      // 左半部分整体有序，中位数已经确定
      if ((m + n) % 2 === 1) {
        return Math.max(left1, left2);          // 奇数：左半最大值
      }
      return (Math.max(left1, left2) + Math.min(right1, right2)) / 2;  // 偶数：取中间两个的平均
    } else if (left1 > right2) {
      high = i - 1;   // nums1 取多了，切割点左移
    } else {
      low = i + 1;    // nums1 取少了，切割点右移
    }
  }

  return 0;
};
