
/**
 * @ClassName LeetCode_39
 * @Description 组合总和
 * 题目: 给你一个无重复元素的整数数组 candidates 和一个目标整数 target，找出 candidates 中可以使数字和为目标数 target 的所有不同组合。同一个数字可以无限制重复被选取。
 * 示例:
 * 输入：candidates = [2,3,6,7], target = 7
 * 输出：[[2,2,3],[7]]
 * 提示:
 * 1 <= candidates.length <= 30
 * 2 <= candidates[i] <= 40
 * 1 <= target <= 40
 * @Author gm
 * @Date 2026/4/2 15:30
 */
var combinationSum = function (candidates, target) {
  const nums = [...candidates].sort((a, b) => a - b);   // 升序，为了能 break
  const res = [];
  const path = [];
  const n = nums.length;

  const dfs = (start, remain) => {          // remain = 距离 target 还差多少
    if (remain === 0) {                     // 正好凑满 → 收
      res.push([...path]);
      return;
    }
    for (let i = start; i < n; i++) {
      if (nums[i] > remain) break;          // 当前就超了，后面更大 → 整枝砍掉
      path.push(nums[i]);
      dfs(i, remain - nums[i]);             // ★ 传 i，可以重复选自己
      path.pop();
    }
  };

  dfs(0, target);
  return res;
};
