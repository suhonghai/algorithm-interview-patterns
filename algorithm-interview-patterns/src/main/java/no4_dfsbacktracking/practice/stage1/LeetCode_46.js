/**
 * @ClassName LeetCode_46
 * @Description 全排列
 * 题目: 给定一个不含重复数字的数组 nums，返回其所有可能的全排列。
 * 示例:
 * 输入：nums = [1,2,3]
 * 输出：[[1,2,3],[1,3,2],[2,1,3],[2,3,1],[3,1,2],[3,2,1]]
 * 提示:
 * 1 <= nums.length <= 6
 * -10 <= nums[i] <= 10
 * nums 中的所有整数互不相同
 * @Author gm
 * @Date 2026/4/2 15:30
 */
var permute = function (nums) {
  const res = [];
  const n = nums.length;
  const used = new Array(n).fill(false);
  const path = [];

  const dfs = () => {
    if (path.length === n) {      // 走到底了，收一个答案
      res.push([...path]);        // 必须拷贝！
      return;
    }
    for (let i = 0; i < n; i++) {
      if (used[i]) continue;      // 这个数已经在这条路径上了
      used[i] = true;
      path.push(nums[i]);
      dfs();
      path.pop();                 // 撤销：把位置腾出来给下一个数
      used[i] = false;
    }
  };

  dfs();
  return res;
};
