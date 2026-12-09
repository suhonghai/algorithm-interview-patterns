/**
 * @ClassName LeetCode_11
 * @Description 题目: 给定一个长度为 n 的整数数组 height。有 n 条垂线，第 i 条线的两个端点是 (i, 0) 和 (i, height[i])。
 * 找出其中的两条线，使得它们与 x 轴共同构成的容器可以容纳最多的水。返回容器可以储存的最大水量。
 * <p>
 * 示例 1：
 * <p>
 * 输入：height = [1,8,6,2,5,4,8,3,7]
 * 输出：49
 * 解释：选择第 2 条线（高度8）和第 9 条线（高度7），容器宽度为 7，水量 = 7 * 7 = 49。
 * <p>
 * 示例 2：
 * <p>
 * 输入：height = [1,1]
 * 输出：1
 * <p>
 * 提示：
 * n == height.length
 * 2 <= n <= 10^5
 * 0 <= height[i] <= 10^4
 * @Author gm
 * @Date 2026/4/2 15:00
 */
/**
 * @param {number[]} height
 * @return {number}
 */
var maxArea = function (height) {
  let i = 0, j = height.length - 1;
  let best = 0;

  while (i < j) {
    const h = Math.min(height[i], height[j]);   // 容器高度由矮的那根决定
    const area = h * (j - i);                   // 宽度 = 下标差
    if (area > best) best = area;

    if (height[i] < height[j]) i++;             // 移动矮的那一根
    else j--;
  }
  return best;
};
