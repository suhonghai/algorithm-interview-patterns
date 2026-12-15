/**
 * @ClassName LeetCode_45
 * @Description 跳跃游戏 II
 * 题目: 给定一个长度为 n 的 0 索引整数数组 nums。初始位置为 nums[0]。
 * 每个元素 nums[i] 表示从索引 i 向前跳转的最大长度。返回到达 nums[n - 1] 的最小跳跃次数。
 * <p>
 * 示例1: 输入：nums = [2,3,1,1,4] 输出：2
 * 示例2: 输入：nums = [2,3,0,1,4] 输出：2
 * <p>
 * 提示: 1 <= nums.length <= 10^4; 0 <= nums[i] <= 1000; 保证可以到达 nums[n - 1]
 * @Author gm
 * @Date 2026/4/2 15:30
 */

/**
 * 标准贪心（按层推进区间）：不预先选定某一跳的具体落点，而是把"当前这一步能到达的所有位置"
 * 视为同一层。扫描当前层并持续更新 farthest（下一层最远边界），
 * 当扫描到当前层右边界 currentEnd 时，说明这一层已扫完，必须再跳一次，然后进入下一层。
 * 时间复杂度 O(n)，空间复杂度 O(1)
 * @param {number[]} nums 每个位置能向前跳转的最大长度
 * @return {number} 到达最后一个下标的最少跳跃次数
 */
var jump = function (nums) {
  if (!nums || nums.length <= 1) {
    return 0;
  }

  let minCount = 0;    // 跳跃次数，扫描完当前层才加 1
  let currentEnd = 0;  // 这一步最远能覆盖到哪里（当前层的右边界）
  let farthest = 0;    // 当前覆盖区间内继续尝试后，下一步最远能到哪里

  for (let i = 0; i < nums.length - 1; i++) {
    farthest = Math.max(farthest, i + nums[i]);

    if (i === currentEnd) {
      minCount++;         // 当前层扫描完毕，必须再跳一次
      currentEnd = farthest;  // 进入下一层
    }
  }
  return minCount;
};
