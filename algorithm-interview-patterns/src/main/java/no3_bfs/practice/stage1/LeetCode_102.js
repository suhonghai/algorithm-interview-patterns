/**
 * @ClassName LeetCode_102
 * @Description 二叉树的层序遍历
 * 题目：给你二叉树的根节点 root，返回其节点值的层序遍历（逐层地，从左到右访问所有节点）。
 * <p>
 * 示例：输入：root = [3,9,20,null,null,15,7] 输出：[[3],[9,20],[15,7]]
 * <p>
 * 提示：
 * 树中节点数目在范围 [0, 2000] 内
 * -1000 <= Node.val <= 1000
 * @Author gm
 * @Date 2026/4/2 15:30
 */
/**
 * Definition for a binary tree node.
 * function TreeNode(val, left, right) {
 *     this.val = (val === undefined ? 0 : val)
 *     this.left = (left === undefined ? null : left)
 *     this.right = (right === undefined ? null : right)
 * }
 */

/**
 * @param {TreeNode} root
 * @return {number[][]}
 */
var levelOrder = function (root) {
    
  const res = [];
  if (!root) return res;

  const queue = [root];
  let head = 0;                            // 用指针当队头，避免 shift() 的 O(n)

  while (head < queue.length) {
    const levelSize = queue.length - head; // 当前层节点数，必须先固定住
    const level = [];

    for (let k = 0; k < levelSize; k++) {
      const node = queue[head++];
      level.push(node.val);
      if (node.left) queue.push(node.left);
      if (node.right) queue.push(node.right);
    }

    res.push(level);
  }
  return res;
};
