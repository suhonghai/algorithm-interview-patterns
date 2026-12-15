/**
 * @ClassName LeetCode_394
 * @Description 字符串解码
 * <p>
 * 题目：给定一个经过编码的字符串，返回它解码后的字符串。
 * 编码规则为：k[encoded_string]，表示其中方括号内部的 encoded_string 正好重复 k 次。
 * <p>
 * 示例1：输入：s = "3[a]2[bc]" 输出："aaabcbc"
 * 示例2：输入：s = "3[a2[c]]" 输出："accaccacc"
 * 示例3：输入：s = "2[abc]3[cd]ef" 输出："abcabccdcdcdef"
 * <p>
 * 提示：1 <= s.length <= 30；s 由小写英文字母、数字和方括号 '[]' 组成；保证输入是有效的
 * @Author gm
 * @Date 2026/4/2 15:30
 */

/**
 * 标准双栈解。
 * 数字栈保存“这一层要重复多少次”，字符串栈保存“进入这一层前已经拼好的内容”。
 * 本质是手动模拟递归层级：
 * 1. 数字：累积 repeatTimes（支持多位数，repeatTimes * 10 + digit）。
 * 2. 字母：直接拼到当前层字符串后面。
 * 3. '['：进入新的一层，把旧字符串和重复次数压栈，再重置当前层状态。
 * 4. ']'：当前层结束，把当前层重复 k 次后拼回上一层。
 * 时间复杂度 O(n + 解码后长度)，空间复杂度 O(n + 解码后长度)。
 * @param {string} s
 * @return {string}
 */
var decodeString = function (s) {
  const countStack = [];    // 每层的重复次数
  const stringStack = [];   // 进入每层前已拼好的内容
  let current = '';         // 当前层正在构造的字符串
  let repeatTimes = 0;     // 当前层读到的重复次数

  for (let i = 0; i < s.length; i++) {
    const ch = s[i];

    if (ch >= '0' && ch <= '9') {
      // 解析重复次数，支持多位数："23[a]" 先读到 2 再读到 3
      repeatTimes = repeatTimes * 10 + (ch.charCodeAt(0) - 48);
      continue;
    }

    if (ch === '[') {
      // 开始新的一层，保存旧状态
      countStack.push(repeatTimes);
      stringStack.push(current);
      repeatTimes = 0;
      current = '';
      continue;
    }

    if (ch === ']') {
      // 当前层结束，执行“上一层 + 当前层重复 k 次”
      const k = countStack.pop();
      const previous = stringStack.pop();
      let repeated = '';
      for (let j = 0; j < k; j++) {
        repeated += current;
      }
      current = previous + repeated;
      continue;
    }

    current += ch;   // 普通字母，拼到当前层
  }

  return current;
};
