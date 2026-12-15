/**
 * @ClassName LeetCode_605
 * @Description 种花问题
 * 题目: 假设有一个很长的花坛，一部分地块种了花，另一部分没有。花不能种在相邻的地块上。
 * 给定一个花坛 flowerbed（0/1数组）和一个数 n，能否在不打破种植规则的情况下种入 n 朵花？
 * <p>
 * 示例1:
 * 输入：flowerbed = [1,0,0,0,1], n = 1
 * 输出：true
 * 示例2:
 * 输入：flowerbed = [1,0,0,0,1], n = 2
 * 输出：false
 * <p>
 * 提示:
 * 1 <= flowerbed.length <= 2 * 10^4;
 * flowerbed[i] 为 0 或 1;
 * flowerbed 中不存在相邻的两朵花;
 * 0 <= n <= flowerbed.length
 * @Author gm
 * @Date 2026/4/2 15:30
 */

/**
 * 逐步扫描 + 局部最优决策：遍历每个位置，当前位置为空且左右邻居都为空（或处于边界）就种花。
 * 技巧：把边界条件统一 —— 位置 0 的"左边"视为空，最后一个位置的"右边"视为空。
 * 时间复杂度 O(n)，空间复杂度 O(n)（拷贝一份数组，避免修改入参）
 * @param {number[]} flowerbed 花坛，0 表示空地，1 表示已有花
 * @param {number} n 需要种入的花朵数
 * @return {boolean} 是否能种下 n 朵花
 */
var canPlaceFlowers = function (flowerbed, n) {
  const bed = flowerbed.slice();  // 拷贝一份，避免修改调用方的数组
  let count = 0;                  // 已种下的花数

  for (let i = 0; i < bed.length; i++) {
    if (bed[i] !== 0) continue;  // 已有花，不能种

    // 能种的条件：当前位置空 且 左边空 且 右边空（边界视为空）
    const leftEmpty = (i === 0) || (bed[i - 1] === 0);
    const rightEmpty = (i === bed.length - 1) || (bed[i + 1] === 0);

    if (leftEmpty && rightEmpty) {
      bed[i] = 1;              // 种花
      count++;
      if (count >= n) return true;  // 提前返回，已经够了
    }
  }
  return count >= n;
};
