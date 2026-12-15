/**
 * @ClassName LeetCode_455
 * @Description 分发饼干
 * 题目: 假设你是一位很棒的家长，想要给你的孩子们一些小饼干。每个孩子最多只能给一块饼干。
 * 每个孩子 i 都有一个胃口值 g[i]；每块饼干 j 都有一个尺寸 s[j]。
 * 如果 s[j] >= g[i]，可以满足孩子。你的目标是尽可能满足越多数量的孩子，并输出这个最大数值。
 * <p>
 * 示例1:
 * 输入：g = [1,2,3], s = [1,1]
 * 输出：1
 * 示例2:
 * 输入：g = [1,2], s = [1,2,3]
 * 输出：2
 * <p>
 * 提示: 1 <= g.length <= 3 * 10^4; 0 <= s.length <= 3 * 10^4; 1 <= g[i], s[j] <= 2^31 - 1
 * @Author gm
 * @Date 2026/4/2 15:30
 */

/**
 * 贪心 + 双指针：把孩子胃口和饼干尺寸都升序排序，
 * 用尽可能小的饼干去满足胃口最小的孩子（小饼干优先喂小胃口），不浪费大饼干。
 * 时间复杂度 O(n log n + m log m)，空间复杂度 O(n + m)（拷贝排序）
 * @param {number[]} g 孩子的胃口值
 * @param {number[]} s 饼干的尺寸
 * @return {number} 最多能满足的孩子数量
 */
var findContentChildren = function (g, s) {
  const children = g.slice().sort((a, b) => a - b);  // 孩子胃口升序
  const cookies = s.slice().sort((a, b) => a - b);   // 饼干尺寸升序

  let child = 0;   // 指向当前待满足的孩子
  let cookie = 0;  // 指向当前饼干

  while (child < children.length && cookie < cookies.length) {
    if (cookies[cookie] >= children[child]) {
      child++;  // 当前饼干能满足当前孩子，孩子指针前进
    }
    // 无论是否满足，饼干指针都前进（不满足说明这块饼干太小，跳过）
    cookie++;
  }
  return child;  // child 即为被满足的孩子数量
};
