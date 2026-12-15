/**
 * @ClassName LeetCode_684
 * @Description 冗余连接
 * 题目：树可以看成是一个连通且无环的无向图。给定往一棵 n 个节点（节点值 1~n）的树中添加一条边后的图。
 * 返回一条可以删去的边，使得结果图是一个有着 n 个节点的树。如果有多个答案，则返回数组中最后出现的边。
 * <p>
 * 示例1：
 * 输入：edges =
 * [[1,2],
 * [1,3],
 * [2,3]]
 * 输出：[2,3]
 * <p>
 * 示例2：
 * 输入：edges =
 * [[1,2],
 * [2,3],
 * [3,4],
 * [1,4],
 * [1,5]]
 * 输出：[1,4]
 * <p>
 * 提示：
 * n == edges.length
 * 3 <= n <= 1000
 * edges[i].length == 2
 * 1 <= ai < bi <= edges.length
 * ai != bi
 * 没有重复的边
 * 给定的图是连通的
 * @Author gm
 * @Date 2026/4/2 15:30
 */

/**
 * 找出冗余连接。
 * 核心思路：树是“连通 + 无环”的图，多加一条边必然成环。
 * 顺序遍历每条边 [a, b]，若 a 与 b 在加入这条边之前已经属于同一个集合，
 * 说明它们已经连通，这条边就是造成环的冗余边；否则合并两个集合。
 * @param {number[][]} edges
 * @return {number[]}
 */
var findRedundantConnection = function (edges) {
  const n = edges.length;

  // 并查集模板：节点编号 1~n，所以开 n + 1 的空间
  const parent = new Array(n + 1).fill(0).map((_, i) => i);
  const size = new Array(n + 1).fill(1);

  /**
   * 查找代表节点，并做路径压缩。
   * @param {number} node
   * @return {number}
   */
  const find = (node) => {
    if (parent[node] !== node) {
      parent[node] = find(parent[node]);
    }
    return parent[node];
  };

  /**
   * 判断两个节点是否已经属于同一个集合。
   * @param {number} a
   * @param {number} b
   * @return {boolean}
   */
  const isSameSet = (a, b) => {
    return find(a) === find(b);
  };

  /**
   * 合并两个集合，小挂大。
   * @param {number} a
   * @param {number} b
   * @return {void}
   */
  const union = (a, b) => {
    let rootA = find(a);
    let rootB = find(b);
    if (rootA === rootB) {
      return;
    }
    if (size[rootA] < size[rootB]) {
      const temp = rootA;
      rootA = rootB;
      rootB = temp;
    }
    parent[rootB] = rootA;
    size[rootA] += size[rootB];
  };

  for (const edge of edges) {
    const [a, b] = edge;
    if (isSameSet(a, b)) {
      return edge;  // 两端点已连通，当前边成环 → 冗余边
    }
    union(a, b);
  }
  return [];
};
