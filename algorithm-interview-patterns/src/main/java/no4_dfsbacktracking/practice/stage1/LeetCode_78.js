/**
 * @ClassName LeetCode_78
 * @Description 子集
 * 题目: 给你一个整数数组 nums，数组中的元素互不相同。返回该数组所有可能的子集（幂集）。解集不能包含重复的子集。
 * 示例:
 * 输入：nums = [1,2,3]
 * 输出：[[],[1],[2],[1,2],[3],[1,3],[2,3],[1,2,3]]
 * 提示:
 * 1 <= nums.length <= 10
 * -10 <= nums[i] <= 10
 * nums 中的所有元素互不相同
 */
var subsets = function (nums) {
  const res = [];
  const path = [];
  const n = nums.length;

  const dfs = (start) => {
    res.push([...path]);          // ① 每进来一个节点就收（关键）
    for (let i = start; i < n; i++) {
      path.push(nums[i]);         // ② 做选择：选 nums[i]
      dfs(i + 1);                 // ③ 只能从 i+1 往后选 → 天然不回头
      path.pop();                 // ④ 撤销选择
    }
  };

  dfs(0);
  return res;
};
