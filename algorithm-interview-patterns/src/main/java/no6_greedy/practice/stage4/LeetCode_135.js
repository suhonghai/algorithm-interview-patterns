/**
 * @ClassName LeetCode_135
 * @Description 分发糖果
 * 题目: n 个孩子站成一排。给你一个整数数组 ratings 表示每个孩子的评分。
 * 你需要按照以下要求给孩子们分发糖果：每个孩子至少分配到 1 个糖果；
 * 相邻两个孩子评分更高的孩子会获得更多的糖果。请你给每个孩子分发糖果，计算并返回需要准备的最少糖果数目。
 * <p>
 * 示例1: 输入：ratings = [1,0,2] 输出：5
 * 示例2: 输入：ratings = [1,2,2] 输出：4
 * <p>
 * 提示: n == ratings.length; 1 <= n <= 2 * 10^4; 0 <= ratings[i] <= 2 * 10^4
 * @Author gm
 * @Date 2026/4/2 15:30
 */

/**
 * 多方向贪心（两次遍历）：先从左到右满足"右边比左边高则糖果更多"，
 * 再从右到左满足"左边比右边高则糖果更多"，取两者较大值，最后求和得到最少糖果数。
 * 时间复杂度 O(n)，空间复杂度 O(n)
 * @param {number[]} ratings 每个孩子的评分
 * @return {number} 需要准备的最少糖果数目
 */
var candy = function (ratings) {
  const n = ratings.length;
  const candies = new Array(n).fill(1);  // 每个孩子至少 1 个糖果

  // 从左到右：保证右边评分更高时，右边的糖果数更多
  for (let i = 1; i < n; i++) {
    if (ratings[i] > ratings[i - 1]) {
      candies[i] = candies[i - 1] + 1;
    }
  }

  // 从右到左：保证左边评分更高时，左边的糖果数更多（与已有结果取较大值）
  for (let i = n - 2; i >= 0; i--) {
    if (ratings[i] > ratings[i + 1]) {
      candies[i] = Math.max(candies[i], candies[i + 1] + 1);
    }
  }

  return candies.reduce((sum, c) => sum + c, 0);
};
