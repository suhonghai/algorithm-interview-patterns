/**
 * @ClassName LeetCode_77
 * @Description 组合
 * 题目: 给定两个整数 n 和 k，返回范围 [1, n] 中所有可能的 k 个数的组合。
 * 示例:
 * 输入：n = 4, k = 2
 * 输出：[[1,2],[1,3],[1,4],[2,3],[2,4],[3,4]]
 * 提示:
 * 1 <= n <= 20
 * 1 <= k <= n
 * @Author gm
 * @Date 2026/4/2 15:30
 */
var combine = function (n, k) {
  const res = [];
  const path = [];

  const dfs = (start) => {
    if (path.length === k) {          // 凑够 k 个
      res.push([...path]);
      return;
    }
    // 还需要 need 个，可选范围是 [i, n] 共 n-i+1 个
    // 必须 n-i+1 >= need → i <= n - need + 1
    const need = k - path.length;
    const max = n - need + 1;

    for (let i = start; i <= max; i++) {
      path.push(i);
      dfs(i + 1);                     // 往后选，不回头 → 不需要 used
      path.pop();
    }
  };

  dfs(1);                             // 题目是 1..n，从 1 开始
  return res;
};
