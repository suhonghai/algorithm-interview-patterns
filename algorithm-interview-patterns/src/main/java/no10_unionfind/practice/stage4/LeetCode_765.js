/**
 * @ClassName LeetCode_765
 * @Description 情侣牵手
 * 题目：n 对情侣坐在连续排列的 2n 个座位上，想要牵到对方的手。人和座位用 0 到 2n-1 的整数表示，
 * 情侣们按顺序编号，第一对是 (0, 1)，第二对是 (2, 3)，以此类推，最后一对是 (2n-2, 2n-1)。
 * 每次交换可以选择任意两人让他们站起来交换座位。返回最少交换座位的次数，以便每对情侣可以并肩坐在一起。
 * <p>
 * 示例1：输入：row = [0,2,1,3] 输出：1
 * 示例2：输入：row = [3,2,0,1] 输出：0
 * <p>
 * 提示：
 * 2n == row.length
 * 2 <= n <= 30
 * row 是 [0, 2n - 1] 的一个全排列
 * 0 <= row[i] < 2n
 * @Author gm
 * @Date 2026/4/2 15:30
 */

/**
 * 情侣牵手：返回最少交换座位次数。
 * 核心思路（并查集）：
 * 1. 座位 i 上的人，其伴侣编号是 row[i] ^ 1，伴侣所在座位记为 pos[row[i] ^ 1]，
 *    连一条边（座位 i 与该座位），表示“这两个人必须挨在一起”。
 * 2. 另外，座位 (0,1)、(2,3)... 是相邻的一对座位，也各连一条边。
 * 3. 两种边合起来构成若干个环，一个含 2k 个座位的环需要 k - 1 次交换，
 *    所以答案 = 情侣对数 n - 连通块（环）个数。
 * @param {number[]} row
 * @return {number}
 */
var coupleHolding = function (row) {
  const seatCount = row.length;
  const coupleCount = seatCount / 2;

  // 并查集模板
  const parent = new Array(seatCount).fill(0).map((_, i) => i);
  const size = new Array(seatCount).fill(1);
  let sets = seatCount;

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
    sets--;
  };

  // pos[p] 表示编号为 p 的人坐在哪个座位上
  const pos = new Array(seatCount);
  for (let i = 0; i < seatCount; i++) {
    pos[row[i]] = i;
  }

  // 边一：相邻的一对座位 (0,1)、(2,3)... 属于同一个“情侣位”
  for (let i = 0; i < seatCount; i += 2) {
    union(i, i + 1);
  }

  // 边二：座位上的人与「其伴侣所在座位」相连（伴侣编号 = row[i] ^ 1）
  for (let i = 0; i < seatCount; i++) {
    union(i, pos[row[i] ^ 1]);
  }

  return coupleCount - sets;
};
