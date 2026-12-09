/**
 * @ClassName LeetCode_42
 * @Description
 * 题目: 给定 n 个非负整数表示每个宽度为 1 的柱子的高度图，计算按此排列的柱子，下雨之后能接多少雨水。
 *
 * 示例 1：
 *
 * 输入：height = [0,1,0,2,1,0,1,3,2,1,2,1]
 * 输出：6
 * 解释：上面是由数组 [0,1,0,2,1,0,1,3,2,1,2,1] 表示的高度图，在这种情况下，可以接 6 个单位的雨水。
 *
 * 示例 2：
 *
 * 输入：height = [4,2,0,3,2,5]
 * 输出：9
 *
 * 提示：
 * n == height.length
 * 1 <= n <= 2 * 10^4
 * 0 <= height[i] <= 10^5
 * @Author gm
 * @Date 2026/4/2 15:00
 */
/**
 * @param {number[]} height
 * @return {number}
 */
var trap = function (height) {
  let l = 0, r = height.length - 1;
  let lMax = 0, rMax = 0;     // 当前左/右指针走过范围内的最高柱子
  let ans = 0;

  while (l < r) {
    if (height[l] < height[r]) {          // 左边更矮 → 结算左端这一格
      if (height[l] >= lMax) lMax = height[l];   // 自己就是最高的，接不住水
      else ans += lMax - height[l];
      l++;
    } else {                              // 右边更矮或相等 → 结算右端
      if (height[r] >= rMax) rMax = height[r];
      else ans += rMax - height[r];
      r--;
    }
  }
  return ans;
};
