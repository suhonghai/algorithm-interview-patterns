/**
 * @ClassName LeetCode_20
 * @Description 有效的括号
 * <p>
 * 题目: 给定一个只包括 '('，')'，'{'，'}'，'['，']' 的字符串 s，判断字符串是否有效。
 * 有效字符串需满足：左括号必须用相同类型的右括号闭合；左括号必须以正确的顺序闭合；
 * 每个右括号都有一个对应的相同类型的左括号。
 * <p>
 * 示例1:
 * 输入：s = "()"
 * 输出：true
 * <p>
 * 示例2:
 * 输入：s = "()[]{}"
 * 输出：true
 * <p>
 * 示例3:
 * 输入：s = "(]"
 * 输出：false
 * <p>
 * 提示:
 * 1 <= s.length <= 10^4;
 * s 仅由括号 '()[]{}' 组成
 * @Author gm
 * @Date 2026/4/2 15:30
 */

/**
 * 判断一对左右括号是否匹配。
 * @param {string} left
 * @param {string} right
 * @return {boolean}
 */
var isMatch = function (left, right) {
  return (left === '(' && right === ')')
    || (left === '[' && right === ']')
    || (left === '{' && right === '}');
};

/**
 * 模板解：左边入栈，右边校验，非法即返，最后判空。
 * @param {string} s
 * @return {boolean}
 */
var isValid = function (s) {
  const stack = [];

  for (let i = 0; i < s.length; i++) {
    const current = s[i];

    if (current === '(' || current === '[' || current === '{') {
      stack.push(current);          // 左括号入栈，等待未来的右括号匹配
      continue;
    }

    if (stack.length === 0) {
      return false;                 // 右括号但栈空，无左括号可配
    }

    const top = stack.pop();
    if (!isMatch(top, current)) {
      return false;                 // 类型不匹配，立即判错
    }
  }

  return stack.length === 0;        // 栈空说明所有括号都成功配对
};
