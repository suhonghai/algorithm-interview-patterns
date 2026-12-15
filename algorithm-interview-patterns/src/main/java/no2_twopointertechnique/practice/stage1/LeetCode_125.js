/**
 * @ClassName LeetCode_125
 * @Description 题目: 如果在将所有大写字符转换为小写字符、并移除所有非字母数字字符之后，
 * 短语正着读和反着读都一样，则认为该短语是一个回文串。返回 true 或 false。
 * <p>
 * 示例 1：
 * <p>
 * 输入：s = "A man, a plan, a canal: Panama"
 * 输出：true
 * 解释："amanaplanacanalpanama" 是回文串。
 * <p>
 * 示例 2：
 * <p>
 * 输入：s = "race a car"
 * 输出：false
 * 解释："raceacar" 不是回文串。
 * <p>
 * 示例 3：
 * <p>
 * 输入：s = " "
 * 输出：true
 * 解释：在移除非字母数字字符之后，s 是一个空字符串 "" 。空字符串正着反着读都一样，所以是回文串。
 * <p>
 * 提示：
 * 1 <= s.length <= 2 * 10^5
 * s 仅由可打印的 ASCII 字符组成
 * @Author gm
 * @Date 2026/4/2 15:00
 */

const isAlnum = (c) => {
  const code = c.charCodeAt(0);
  return '0'.charCodeAt(0)<=code &&code <= '9'.charCodeAt(0) ||
  'a'.charCodeAt(0)<=code&&code<= 'z'.charCodeAt(0) ||
  'A'.charCodeAt(0)<=code&&code<= 'Z'.charCodeAt(0)

  // return (
  //   (48 <= code && code <= 57) ||
  //   (65 <= code && code <= 90) ||
  //   (97 <= code && code <= 122)
  // );
};

var isPalindrome = function (s) {
  let left = 0;
  let right = s.length - 1;
  while (left < right) {
    while (left < right && !isAlnum(s[left])) left++;
    while (left < right && !isAlnum(s[right])) right--;
    if (s[left].toLowerCase() !== s[right].toLowerCase()) {
      return false;
    } else {
      left++;
      right--;
    }
  }
  return true;
};
