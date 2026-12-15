/**
 * @ClassName LeetCode_131
 * @Description 分割回文串
 * 题目: 给你一个字符串 s，请你将 s 分割成一些子串，使每个子串都是回文串。返回 s 所有可能的分割方案。
 * 示例:
 *   输入：s = "aab"
 *   输出：[["a","a","b"],["aa","b"]]
 * 提示:
 *   1 <= s.length <= 16
 *   s 仅由小写英文字母组成
 * @Author gm
 * @Date 2026/4/2 15:30
 */
var partition = function (s) {
  const n = s.length;
  const res = [];
  const path = [];

  // 预处理：pal[i][j] = s[i..j] 是否回文
  const pal = Array.from({ length: n }, () => new Array(n).fill(false));
  for (let i = n - 1; i >= 0; i--) {
    for (let j = i; j < n; j++) {
      if (s[i] === s[j] && (j - i < 2 || pal[i + 1][j - 1])) pal[i][j] = true;
    }
  }

  const dfs = (start) => {
    if (start === n) {                    // 切到末尾 → 一种切法
      res.push([...path]);
      return;
    }
    for (let end = start; end < n; end++) {
      if (!pal[start][end]) continue;     // 不是回文，这一段不能切
      path.push(s.slice(start, end + 1));
      dfs(end + 1);                       // 从 end+1 继续切
      path.pop();
    }
  };

  dfs(0);
  return res;
};
