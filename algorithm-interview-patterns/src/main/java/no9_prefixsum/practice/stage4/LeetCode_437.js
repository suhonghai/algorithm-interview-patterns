/**
 * @ClassName LeetCode_437
 * @Description 路径总和 III
 * 题目：给定一个二叉树的根节点 root 和一个整数 targetSum，求该二叉树里节点值之和等于 targetSum 的路径的数目。
 * 路径不需要从根节点开始，也不需要在叶子节点结束，但是路径方向必须是向下的（只能从父节点到子节点）。
 * <p>
 * 示例1：输入：root = [10,5,-3,3,2,null,11,3,-2,null,1], targetSum = 8 输出：3
 * 示例2：输入：root = [5,4,8,11,null,13,4,7,2,null,null,5,1], targetSum = 22 输出：3
 * <p>
 * 提示：
 * 二叉树的节点个数在 [0, 1000] 范围内
 * -10^9 <= Node.val <= 10^9
 * -1000 <= targetSum <= 1000
 * @Author gm
 * @Date 2026/4/2 15:30
 */

/**
 * 路径总和 III：统计二叉树中「自上向下」路径和等于 targetSum 的路径数量。
 * 核心思路：DFS 维护从根到当前节点的路径前缀和，用哈希表记录路径上每个前缀和出现的次数。
 * 当前前缀和为 cur 时，若 cur - targetSum 在路径上出现过，就说明存在一条合法路径。
 * 回溯时要把当前前缀和的计数减回去，避免污染兄弟分支。
 * @param {Object} root 二叉树根节点，结构为 { val, left, right }
 * @param {number} targetSum
 * @return {number}
 */
var pathSum = function (root, targetSum) {
  const prefixCount = new Map();
  prefixCount.set(0, 1);  // 空前缀（根节点之前）出现 1 次，用于统计“从根开始”的路径

  let count = 0;

  const dfs = (node, sum) => {
    if (!node) {
      return;
    }
    const cur = sum + node.val;  // 从根到当前节点的前缀和
    count += prefixCount.get(cur - targetSum) || 0;

    prefixCount.set(cur, (prefixCount.get(cur) || 0) + 1);  // 进入当前节点
    dfs(node.left, cur);
    dfs(node.right, cur);
    prefixCount.set(cur, prefixCount.get(cur) - 1);        // 回溯，撤销当前节点
  };

  dfs(root, 0);
  return count;
};
