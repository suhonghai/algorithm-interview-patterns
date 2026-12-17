/**
 * @ClassName LeetCode_3
 * @Description 题目: 给定字符串s，找出不含重复字符的最长子串的长度。
    输入: s = "abcabcbb"
    输出: 3 
    解释: 因为无重复字符的最长子串是 "abc"，所以其长度为 3。注意 "bca" 和 "cab" 也是正确答案。
    示例 2:

    输入: s = "bbbbb"
    输出: 1
    解释: 因为无重复字符的最长子串是 "b"，所以其长度为 1。
    示例 3:

    输入: s = "pwwkew"
    输出: 3
    解释: 因为无重复字符的最长子串是 "wke"，所以其长度为 3。
        请注意，你的答案必须是 子串 的长度，"pwke" 是一个子序列，不是子串。

 */

/**
 * @param {string} s
 * @return {number}
 */
var lengthOfLongestSubstring = function(s) {
  let left=0;
  let max = 0;
  let str = new Set();
  for (let right=0;right<s.length;right++){
    while(str.has(s[right])){
      str.delete(s[left])
      left++
    }
    str.add(s[right])
    max = Math.max(max,right-left+1)
  }
  return max
};

console.log(lengthOfLongestSubstring('abcabcbb'))