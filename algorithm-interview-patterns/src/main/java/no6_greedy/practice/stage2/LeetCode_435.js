/**
 * @ClassName LeetCode_435
 * @Description 无重叠区间
 * 题目: 给定一个区间的集合 intervals，其中 intervals[i] = [starti, endi]。
 * 返回需要移除区间的最小数量，使剩余区间互不重叠。
 * <p>
 * 示例1:
 * 输入：intervals = [[1,2],[2,3],[3,4],[1,3]]
 * 输出：1 解释：移除 [1,3] 后，剩下的区间没有重叠
 * 示例2:
 * 输入：intervals = [[1,2],[1,2],[1,2]]
 * 输出：2
 * <p>
 * 提示: 1 <= intervals.length <= 10^5; intervals[i].length == 2;
 * -5 * 10^4 <= starti < endi <= 5 * 10^4
 * @Author gm
 * @Date 2026/4/2 15:30
 */

/**
 * 区间贪心：按右端点从小到大排序，贪心地保留能接上的区间（结束最早、留出的空间最多），
 * 与已保留区间重叠的当前区间一律移除。
 * 时间复杂度 O(n log n)（排序主导），空间复杂度 O(n)（拷贝排序）
 * @param {number[][]} intervals 区间集合，每个元素为 [start, end]
 * @return {number} 需要移除的最少区间数量
 */
var eraseOverlapIntervals = function (intervals) {
  // 1. 排序预处理：按右端点升序
  const sorted = intervals.slice().sort((a, b) => a[1] - b[1]);

  let end = sorted[0][1];  // 当前保留区间的右边界
  let count = 0;           // 需要移除的区间数量

  for (let i = 1; i < sorted.length; i++) {
    // 区间有重叠：当前区间的 start < 维护的 end，说明与已保留区间冲突，移除它
    if (sorted[i][0] < end) {
      count++;
    } else {
      end = sorted[i][1];  // 不重叠，保留当前区间并更新右边界
    }
  }
  return count;
};
