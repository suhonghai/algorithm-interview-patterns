/**
 * @ClassName LeetCode_111
 * @Description 二叉树的最小深度
 * 题目：给定一个二叉树，找出其最小深度。最小深度是从根节点到最近叶子节点的最短路径上的节点数量。
 * <p>
 * 示例1：输入：root = [3,9,20,null,null,15,7] 输出：2
 * 示例2：输入：root = [2,null,3,null,4,null,5,null,6] 输出：5
 * <p>
 * 提示：
 * 树中节点数目在范围 [0, 10^5] 内
 * -1000 <= Node.val <= 1000
 * @Author gm
 * @Date 2026/4/2 15:30
 */

var minDepth = function (root) {
  if (!root) return 0;

  let queue = [root];
  let depth = 0;

  while (queue.length) {
    depth++;                    // 进入新的一层，深度 +1
    const size = queue.length;  // 固定本层节点数
    const next = [];

    for (let i = 0; i < size; i++) {
      const node = queue[i];
      if (!node.left && !node.right) return depth;  // 第一个叶子，立即返回
      if (node.left) next.push(node.left);
      if (node.right) next.push(node.right);
    }
    queue = next;
  }
  return depth;
};
