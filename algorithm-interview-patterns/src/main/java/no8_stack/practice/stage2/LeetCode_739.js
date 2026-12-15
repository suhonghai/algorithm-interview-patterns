/**
 * @ClassName LeetCode_739
 * @Description 每日温度
 * <p>
 * 题目：给定一个整数数组 temperatures 表示每天的温度，返回一个数组 answer，
 * 其中 answer[i] 是指对于第 i 天，下一个更高温度出现在几天后。
 * 如果气温在这之后都不会升高，请在该位置用 0 来代替。
 * <p>
 * 示例1：
 * 输入：temperatures = [73,74,75,71,69,72,76,73]
 * 输出：[1,1,4,2,1,1,0,0]
 * <p>
 * 示例2：
 * 输入：temperatures = [30,40,50,60]
 * 输出：[1,1,1,0]
 * <p>
 * 提示：
 * 1 <= temperatures.length <= 10^5
 * 30 <= temperatures[i] <= 100
 * @Author gm
 * @Date 2026/4/2 15:30
 */

/**
 * 标准单调栈：栈里只存下标。
 * 下标本身就能反查温度，所以不需要再单独维护一个温度栈；
 * 答案直接写进 result，也不需要中间 Map。
 * @param {number[]} temperatures
 * @return {number[]}
 */
var dailyTemperatures = function (temperatures) {
  const result = new Array(temperatures.length).fill(0);
  // 栈里保存“还没找到右侧更高温度”的下标，对应温度从栈顶到栈底是递减的
  const indexStack = [];

  for (let i = 0; i < temperatures.length; i++) {
    // 当前温度更高，就帮前面还没结算的天结算答案
    while (indexStack.length && temperatures[i] > temperatures[indexStack[indexStack.length - 1]]) {
      const preIndex = indexStack.pop();
      result[preIndex] = i - preIndex;   // 等待的天数
    }
    indexStack.push(i);                   // 新的一天入栈，答案还没找到
  }

  return result;
};
