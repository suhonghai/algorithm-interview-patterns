/**
 * @ClassName LeetCode_438
 * @Description 给定两个字符串 s 和 p，找到 s 中所有 p 的 异位词 的子串，返回这些子串的起始索引。不考虑答案输出的顺序。
 * <p>
 * 示例 1:
 * 输入: s = "cbaebabacd", p = "abc"
 * 输出: [0,6]
 * 解释:
 * 起始索引等于 0 的子串是 "cba", 它是 "abc" 的异位词。
 * 起始索引等于 6 的子串是 "bac", 它是 "abc" 的异位词。
 * <p>
 * 示例 2:
 * 输入: s = "abab", p = "ab"
 * 输出: [0,1,2]
 * 解释:
 * 起始索引等于 0 的子串是 "ab", 它是 "ab" 的异位词。
 * 起始索引等于 1 的子串是 "ba", 它是 "ab" 的异位词。
 * 起始索引等于 2 的子串是 "ab", 它是 "ab" 的异位词。
 * <p>
 * 提示:
 * 1 <= s.length, p.length <= 3 * 104
 * s 和 p 仅包含小写字母
 * @Author gm
 * @Date 2026/4/1 18:28
 */
/**
 * @param {string} s
 * @param {string} p
 * @return {number[]}
 */

function findAnagrams(s,p){
  let pLen = p.length;
  let result =[];
  for(let right=0;right<=s.length-pLen;right++){
      let str = s.substring(right,right+pLen);
      let arr = new Array(26).fill(0);
      let base = 'a'.charCodeAt(0);
      for(let i = 0;i<pLen;i++){
        const index = str[i].charCodeAt(0) - base;
        arr[index]++;
      }
      for(let i = 0;i<pLen;i++){
        const index = p[i].charCodeAt(0) - base;
        arr[index]--;
      }
      if(arr.every(item=>item===0)){
        result.push(right)
      }
    }
    return result
}       

console.log(findAnagrams('cbaebabacd','abc'))