/**
 * @ClassName LeetCode_547
 * @Description 省份数量
 * 题目：有 n 个城市，其中一些彼此相连，另一些没有相连。如果城市 a 与城市 b 直接相连，且城市 b 与城市 c 直接相连，
 * 那么城市 a 与城市 c 间接相连。省份是一组直接或间接相连的城市，组内不含其他没有相连的城市。
 * 给你一个 n x n 的矩阵 isConnected，其中 isConnected[i][j] = 1 表示第 i 个城市和第 j 个城市直接相连，返回矩阵中省份的数量。
 * <p>
 * 示例1：
 * 输入：isConnected =
 * [[1,1,0],
 * [1,1,0],
 * [0,0,1]]
 * 输出：2
 * <p>
 * 示例2：
 * 输入：isConnected =
 * [[1,0,0],
 * [0,1,0],
 * [0,0,1]]
 * 输出：3
 * <p>
 * 提示：
 * 1 <= n <= 200
 * n == isConnected.length
 * isConnected[i][j] 为 1 或 0
 * @Author gm
 * @Date 2026/4/2 15:30
 */

/**
 * 统计省份数量（即连通块个数）。
 * 核心思路：初始化时每个城市自成一个集合（sets = n）；
 * 每发现一条连接边就把两个集合合并（sets--）；
 * 最后剩下的集合个数就是省份数量。
 * @param {number[][]} isConnected
 * @return {number}
 */
var findCircleNum = function (isConnected) {
  const cityCount = isConnected.length;

  // 并查集模板：parent[i] 指向父节点，parent[i] === i 表示 i 是集合代表（老大）
  const parent = new Array(cityCount).fill(0).map((_, i) => i);
  const size = new Array(cityCount).fill(1);
  let sets = cityCount;

  /**
   * 查找代表节点，同时做路径压缩（沿途节点直接挂到代表下面）。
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
   * 合并两个集合，小挂大；合并成功一次集合数减一。
   * @param {number} a
   * @param {number} b
   * @return {void}
   */
  const union = (a, b) => {
    let rootA = find(a);
    let rootB = find(b);
    if (rootA === rootB) {
      return;  // 本来就在同一个集合，无需合并
    }
    if (size[rootA] < size[rootB]) {
      const temp = rootA;
      rootA = rootB;
      rootB = temp;
    }
    parent[rootB] = rootA;
    size[rootA] += size[rootB];
    sets--;
  };

  // 只遍历右上半区：isConnected[i][j] 与 isConnected[j][i] 是同一条关系，避免重复处理
  for (let i = 0; i < cityCount; i++) {
    for (let j = i + 1; j < cityCount; j++) {
      if (isConnected[i][j] === 1) {
        union(i, j);
      }
    }
  }

  return sets;
};
