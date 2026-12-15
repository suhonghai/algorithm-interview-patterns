/**
 * @ClassName LeetCode_85
 * @Description 最大矩形
 * <p>
 * 题目: 给定一个仅包含 0 和 1、大小为 rows x cols 的二维二进制矩阵，找出只包含 1 的最大矩形，并返回其面积。
 * <p>
 * 示例1: 输入：matrix = [["1","0","1","0","0"],["1","0","1","1","1"],["1","1","1","1","1"],["1","0","0","1","0"]]
 *        输出：6
 * 示例2: 输入：matrix = [["0"]] 输出：0
 * <p>
 * 提示: rows == matrix.length; cols == matrix[0].length; 1 <= rows, cols <= 200;
 *       matrix[i][j] 为 '0' 或 '1'
 * @Author gm
 * @Date 2026/4/2 15:30
 */

/**
 * 在柱状图中找出矩形并求最大面积。
 * @param {number[]} heights
 * @return {number}
 */
var largestRectangleInHistogram = function (heights) {
  let maxArea = 0;
  const indexStack = [];   // 存下标，对应高度从栈底到栈顶递增

  for (let i = 0; i <= heights.length; i++) {
    // 高度为 0 的哨兵，强制清算栈中剩余元素
    const currentHeight = i === heights.length ? 0 : heights[i];

    while (indexStack.length && currentHeight < heights[indexStack[indexStack.length - 1]]) {
      const mid = indexStack.pop();
      const left = indexStack.length ? indexStack[indexStack.length - 1] : -1;
      const right = i;
      maxArea = Math.max(maxArea, heights[mid] * (right - left - 1));
    }

    indexStack.push(i);
  }

  return maxArea;
};

/**
 * 最大矩形 = 逐行把矩阵转成柱状图高度，再对每一行求柱状图最大矩形。
 * heights[j] 表示第 j 列到当前行为止连续出现的 1 的个数。
 * @param {(string|number)[][]} matrix
 * @return {number}
 */
var maximalRectangle = function (matrix) {
  if (!matrix || matrix.length === 0 || !matrix[0] || matrix[0].length === 0) {
    return 0;
  }

  const cols = matrix[0].length;
  const heights = new Array(cols).fill(0);
  let maxArea = 0;

  for (let i = 0; i < matrix.length; i++) {
    for (let j = 0; j < cols; j++) {
      const cell = matrix[i][j];
      const isOne = cell === '1' || cell === 1;
      heights[j] = isOne ? heights[j] + 1 : 0;   // 当前格子是 1 就累加，否则清零
    }
    // 把当前这行当作柱状图的底边，求一次最大矩形
    maxArea = Math.max(maxArea, largestRectangleInHistogram(heights));
  }

  return maxArea;
};
