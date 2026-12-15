/**
 * @ClassName LeetCode_134
 * @Description 加油站
 * 题目: 在一条环路上有 n 个加油站，其中第 i 个加油站有汽油 gas[i] 升。
 * 你有一辆油箱容量无限的汽车，从第 i 个加油站开往第 i+1 个加油站需要消耗汽油 cost[i] 升。
 * 你从其中的一个加油站出发，开始时油箱为空。给定两个整数数组 gas 和 cost，
 * 如果你可以按顺序绕环路行驶一周，则返回出发时加油站的编号，否则返回 -1。
 * <p>
 * 示例1:
 * 输入：gas = [1,2,3,4,5], cost = [3,4,5,1,2]
 * 输出：3
 * <p>
 * 示例2:
 * 输入：gas = [2,3,4], cost = [3,4,3]
 * 输出：-1
 * <p>
 * 提示:
 *  n == gas.length == cost.length;
 *  1 <= n <= 10^5; 0 <= gas[i], cost[i] <= 10^4
 * @Author gm
 * @Date 2026/4/2 15:30
 */

/**
 * 累计量 + 重置起点（贪心模式四B）：维护总净油量与从候选起点出发的当前净油量，
 * 一旦当前净油量变为负，说明从该起点走不下去，起点重置到 i + 1；
 * 若总净油量 < 0 则一圈都跑不完，返回 -1，否则起点即为答案。
 * 时间复杂度 O(n)，空间复杂度 O(1)
 * @param {number[]} gas 各加油站可获得的汽油量
 * @param {number[]} cost 从各加油站开往下一站所消耗的汽油量
 * @return {number} 出发加油站的编号，无法完成一圈返回 -1
 */
var gasStation = function (gas, cost) {
  let totalSum = 0;  // 全部油量 - 全部消耗
  let curSum = 0;    // 从 start 出发累计的净油量
  let start = 0;     // 当前候选起点

  for (let i = 0; i < gas.length; i++) {
    const diff = gas[i] - cost[i];
    totalSum += diff;
    curSum += diff;

    if (curSum < 0) {
      // 从 start 出发走不到 i+1，说明 start 及其之前都不可能是答案，起点后移
      start = i + 1;
      curSum = 0;
    }
  }
  return totalSum >= 0 ? start : -1;
};
