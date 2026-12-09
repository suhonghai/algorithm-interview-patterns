/**
 * @ClassName LeetCode_76
 * @Description 给定两个字符串 s 和 t，长度分别是 m 和 n，返回 s 中的 最短窗口 子串，使得该子串包含 t 中的每一个字符（包括重复字符）。如果没有这样的子串，返回空字符串 ""。
 * <p>
 * 测试用例保证答案唯一。
 * <p>
 * 示例 1：
 * <p>
 * 输入：s = "ADOBECODEBANC", t = "ABC"
 * 输出："BANC"
 * 解释：最小覆盖子串 "BANC" 包含来自字符串 t 的 'A'、'B' 和 'C'。
 * 示例 2：
 * <p>
 * 输入：s = "a", t = "a"
 * 输出："a"
 * 解释：整个字符串 s 是最小覆盖子串。
 * 示例 3:
 * <p>
 * 输入: s = "a", t = "aa"
 * 输出: ""
 * 解释: t 中两个字符 'a' 均应包含在 s 的子串中，
 * 因此没有符合条件的子字符串，返回空字符串。
 * <p>
 * 提示：
 * <p>
 * m == s.length
 * n == t.length
 * 1 <= m, n <= 105
 * s 和 t 由英文字母组成
 * <p>
 * <p>
 * 进阶：你能设计一个在 O(m + n) 时间内解决此问题的算法吗？
 * @Author gm
 * @Date 2026/4/1 18:37
 */
/**
 * @param {string} s
 * @param {string} t
 * @return {string}
 */

var minWindow = function (s, t) {
  if (t.length === 0 || t.length > s.length) return "";

  const need = new Int32Array(128);   // 用 ASCII 码当下标，比 Map 快
  let required = 0;                   // t 里有多少种不同的字符
  for (let i = 0; i < t.length; i++) {
    if (need[t.charCodeAt(i)]++ === 0) required++;
  }

  const cnt = new Int32Array(128);    // 当前窗口里各字符的数量
  let matched = 0;                    // 已经"凑够量"的字符种数
  let left = 0, bestStart = 0, bestLen = Infinity;

  for (let right = 0; right < s.length; right++) {
    const rc = s.charCodeAt(right);
    if (need[rc] > 0) {               // 只统计 t 中出现过的字符
      cnt[rc]++;
      if (cnt[rc] === need[rc]) matched++;
    }

    while (matched === required) {    // 窗口已完整覆盖 t，开始尝试缩短
      if (right - left + 1 < bestLen) {
        bestLen = right - left + 1;
        bestStart = left;
      }
      const lc = s.charCodeAt(left);   // 把左端字符踢出窗口
      if (need[lc] > 0) {
        cnt[lc]--;
        if (cnt[lc] < need[lc]) matched--;
      }
      left++;
    }
  }

  return bestLen === Infinity ? "" : s.slice(bestStart, bestStart + bestLen);
};
