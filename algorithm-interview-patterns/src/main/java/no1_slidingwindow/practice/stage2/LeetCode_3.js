/**
 * @ClassName LeetCode_3
 * @Description 题目: 给定字符串s，找出不含重复字符的最长子串的长度。
 * 输入: "abcabcbb"  输出: 3 (abc)
 * @Author gm
 * @Date 2026/4/1 17:41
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