/**
 * @ClassName LeetCode_84
 * @Description 柱状图中最大的矩形
 * <p>
 * 题目：给定 n 个非负整数，用来表示柱状图中各个柱子的高度。每个柱子彼此相邻，且宽度为 1。
 * 求在该柱状图中，能够勾勒出来的矩形的最大面积。
 * <p>
 * 示例1：
 * 输入：heights = [2,1,5,6,2,3]
 * 输出：10
 * 解释：最大的矩形为图中红色区域，面积为 10
 * <p>
 * 示例2：
 * 输入：heights = [2,4]
 * 输出：4
 * <p>
 * 提示：
 * 1 <= heights.length <= 10^5
 * 0 <= heights[i] <= 10^4
 * @Author gm
 * @Date 2026/4/2 15:30
 */

/**
 * 标准单调栈：栈里存下标，对应的高度保持递增。
 * 遇到更矮的柱子时，栈顶柱子的右边界出现，立即结算：
 * 宽度 = right - left - 1，其中 left 是弹出后新的栈顶（左边界），right 是当前下标。
 * 遍历结束后补一个高度 0 的哨兵，强制清算栈中剩余元素。
 * @param {number[]} heights
 * @return {number}
 */
var largestRectangleInHistogram = function (heights) {
  let maxArea = 0;
  const indexStack = [];   // 存下标，对应高度从栈底到栈顶递增

  for (let i = 0; i <= heights.length; i++) {
    // 高度为 0 的哨兵（i === heights.length），强制清算剩余元素
    const currentHeight = i === heights.length ? 0 : heights[i];

    while (indexStack.length && currentHeight < heights[indexStack[indexStack.length - 1]]) {
      const mid = indexStack.pop();
      const left = indexStack.length ? indexStack[indexStack.length - 1] : -1;
      const right = i;
      const width = right - left - 1;
      maxArea = Math.max(maxArea, heights[mid] * width);
    }

    indexStack.push(i);
  }

  return maxArea;
};
