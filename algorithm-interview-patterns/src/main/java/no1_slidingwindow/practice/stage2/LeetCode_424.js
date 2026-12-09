/**
 * @ClassName LeetCode_424
 * @Description 给你一个字符串 s 和一个整数 k 。你可以选择字符串中的任一字符，并将其更改为任何其他大写英文字符。该操作最多可执行 k 次。
 * 在执行上述操作后，返回 包含相同字母的最长子字符串的长度。
 * <p>
 * 示例 1：
 * <p>
 * 输入：s = "ABAB", k = 2
 * 输出：4
 * 解释：用两个'A'替换为两个'B',反之亦然。
 * 示例 2：
 * <p>
 * 输入：s = "AABABBA", k = 1
 * 输出：4
 * 解释：
 * 将中间的一个'A'替换为'B',字符串变为 "AABBBBA"。
 * 子串 "BBBB" 有最长重复字母, 答案为 4。
 * 可能存在其他的方法来得到同样的结果。
 * <p>
 */
/**
 * @param {string} s
 * @param {number} k
 * @return {number}
 */
var characterReplacement = function (s, k) {
  const cnt = new Array(26).fill(0); // 只含大写字母，用数组比 Map 快
  let left = 0;
  let maxCnt = 0; // 历史窗口内某字符出现过的最大次数
  let ans = 0;

  for (let right = 0; right < s.length; right++) {
    const idx = s.charCodeAt(right) - 65; // 'A' -> 0
    cnt[idx]++;
    if (cnt[idx] > maxCnt) maxCnt = cnt[idx];

    // 窗口不合法就右移左边界，直到合法
    while (right - left + 1 - maxCnt > k) {
      cnt[s.charCodeAt(left) - 65]--;
      left++;
    }

    if (right - left + 1 > ans) ans = right - left + 1;
  }

  return ans;
};
