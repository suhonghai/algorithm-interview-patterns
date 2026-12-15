/**
 * @ClassName LeetCode_399
 * @Description 除法求值
 * 题目：给你一个变量对数组 equations 和一个实数值数组 values 作为已知条件，其中 equations[i] = [Ai, Bi] 和
 * values[i] 共同表示等式 Ai / Bi = values[i]。每个 Ai 或 Bi 是一个表示单个变量的字符串。
 * 另有一些以数组 queries 表示的问题，其中 queries[j] = [Cj, Dj] 表示第 j 个问题，请你根据已知条件找出
 * Cj / Dj = ? 的结果作为答案。如果存在某个无法确定的答案，则用 -1.0 替代这个答案。
 * <p>
 * 示例：
 * 输入：equations = [["a","b"],["b","c"]], values = [2.0,3.0],
 * queries = [["a","c"],["b","a"],["a","e"],["a","a"],["x","x"]]
 * 输出：[6.00000,0.50000,-1.00000,1.00000,-1.00000]
 * <p>
 * 提示：
 * 1 <= equations.length <= 20
 * 1 <= queries.length <= 20
 * equations[i].length == 2
 * 1 <= Ai.length, Bi.length <= 5
 * @Author gm
 * @Date 2026/4/2 15:30
 */

/**
 * 带权并查集求除法表达式。
 * 核心思路：
 * 1. parent[x] 是父节点，weight[x] 表示 x / parent[x] 的倍率。
 * 2. 路径压缩时把沿途的倍率相乘，即可得到 x / root。
 * 3. 同一集合内 a / b = (a / root) / (b / root) = weight[a] / weight[b]。
 * 4. 合并时已知 x / y = value，需要补出的是 rootX / rootY = value * weight[y] / weight[x]。
 * @param {string[][]} equations
 * @param {number[]} values
 * @param {string[][]} queries
 * @return {number[]}
 */
var calcEquation = function (equations, values, queries) {
  // 变量名 -> 编号（变量是字符串，不止单字符，必须做映射）
  const variableIndexMap = new Map();
  const getIndex = (name) => {
    if (!variableIndexMap.has(name)) {
      variableIndexMap.set(name, variableIndexMap.size);
    }
    return variableIndexMap.get(name);
  };
  for (const [a, b] of equations) {
    getIndex(a);
    getIndex(b);
  }

  const n = variableIndexMap.size;
  const parent = new Array(n).fill(0).map((_, i) => i);
  const size = new Array(n).fill(1);
  const weight = new Array(n).fill(1);  // weight[x] = x / parent[x]

  /**
   * 查找根节点，并在路径压缩过程中更新权重。
   * @param {number} x
   * @return {number}
   */
  const find = (x) => {
    if (parent[x] !== x) {
      const originalParent = parent[x];
      parent[x] = find(originalParent);
      weight[x] *= weight[originalParent];  // x / root = (x / oldParent) * (oldParent / root)
    }
    return parent[x];
  };

  /**
   * 已知 x / y = value，合并两个集合。
   * @param {number} x
   * @param {number} y
   * @param {number} value
   * @return {void}
   */
  const union = (x, y, value) => {
    const rootX = find(x);
    const rootY = find(y);
    if (rootX === rootY) {
      return;
    }
    if (size[rootX] < size[rootY]) {
      // 把 rootX 挂到 rootY 下：weight[rootX] = rootX / rootY = value * weight[y] / weight[x]
      parent[rootX] = rootY;
      weight[rootX] = (value * weight[y]) / weight[x];
      size[rootY] += size[rootX];
    } else {
      // 把 rootY 挂到 rootX 下：weight[rootY] = rootY / rootX = weight[x] / (value * weight[y])
      parent[rootY] = rootX;
      weight[rootY] = weight[x] / (value * weight[y]);
      size[rootX] += size[rootY];
    }
  };

  for (let i = 0; i < equations.length; i++) {
    const [a, b] = equations[i];
    union(variableIndexMap.get(a), variableIndexMap.get(b), values[i]);
  }

  const result = new Array(queries.length).fill(-1);
  for (let i = 0; i < queries.length; i++) {
    const [a, b] = queries[i];
    if (!variableIndexMap.has(a) || !variableIndexMap.has(b)) {
      result[i] = -1.0;  // 变量不存在，无法确定
      continue;
    }
    const indexA = variableIndexMap.get(a);
    const indexB = variableIndexMap.get(b);
    if (find(indexA) !== find(indexB)) {
      result[i] = -1.0;  // 不在同一个集合，无法确定
    } else {
      result[i] = weight[indexA] / weight[indexB];
    }
  }
  return result;
};
