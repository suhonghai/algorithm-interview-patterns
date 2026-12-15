/**
 * @ClassName LeetCode_802
 * @Description 找到最终的安全状态
 * 题目：有一个有 n 个节点的有向图，节点按 0 到 n - 1 编号。图由一个下标从 0 开始的 2D 整数数组 graph 表示。
 * graph[i] 是与节点 i 相邻的节点数组，表示从节点 i 到 graph[i] 中每个节点都有一条有向边。
 * 如果一个节点没有连出的有向边，则它是终端节点。如果从该节点开始的所有可能路径都能到达终端节点，则该节点为安全节点。
 * 返回一个由图中所有安全节点组成的数组作为答案，按升序排列。
 *
 * 示例1：
 * 输入：graph = [[1,2],[2,3],[5],[0],[5],[],[]]
 * 输出：[2,4,5,6]
 *
 * 示例2：
 * 输入：graph = [[1,2,3,4],[1,2],[3,4],[0,4],[]]
 * 输出：[4]
 *
 * 提示：
 * n == graph.length
 * 1 <= n <= 10^4
 * 0 <= graph[i].length <= n
 * 0 <= graph[i][j] <= n - 1
 * graph[i] 按严格递增顺序排列
 * @Author gm
 * @Date 2026/4/2 15:30
 */

/**
 * 解题思路：
 * ---------------------------------------------------------
 * 这题的关键建模：
 * 1. 终端节点一定是安全节点
 * 2. 如果一个节点的所有后继节点都是安全节点，那么它也是安全节点
 * 3. 如果一个节点能走到环，那么它就不是安全节点
 *
 * 标准做法不是“从每个点都 DFS 试一遍”，而是：
 * 1. 先统计每个节点的出度
 * 2. 终端节点的出度为 0，它们先入队
 * 3. 把原图反过来建图：如果原图是 i -> j，那么反图就是 j -> i
 * 4. 一个安全节点出队后，就去减少它在反图中的前驱节点的出度
 * 5. 哪个前驱节点的出度减到 0，说明它的所有后继都已经安全，它也安全
 *
 * 你可以把这题理解成：
 * 原来的 LeetCode_207 / 210 是“入度为 0 的点先处理”
 * 这题是“出度为 0 的点先处理”
 */

/**
 * 标准解法：反图 + 出度拓扑排序。
 * 直觉：
 * 1. 终端节点天然安全
 * 2. 如果一个节点所有后继都已经被证明安全，那么它也安全
 * 3. 所以从出度为 0 的点开始，反向一层层推回去最自然
 *
 * @param {number[][]} graph
 * @return {number[]}
 */
var eventualSafeNodes = function (graph) {
  const n = graph.length;

  // 反图：如果原图是 from -> to，那么反图中存 to -> from
  const reverseGraph = Array.from({ length: n }, () => []);
  // 出度表：记录每个节点还剩多少条“指向外部”的边
  const outDegree = new Array(n).fill(0);

  for (let from = 0; from < n; from++) {
    outDegree[from] = graph[from].length;
    for (const to of graph[from]) {
      reverseGraph[to].push(from);
    }
  }

  // 终端节点先入队：它们天然安全
  const queue = [];
  for (let node = 0; node < n; node++) {
    if (outDegree[node] === 0) {
      queue.push(node);
    }
  }

  const result = [];
  while (queue.length > 0) {
    const safeNode = queue.shift();
    result.push(safeNode);

    // 当前安全节点会让它的前驱节点少一个“不安全去向”
    for (const prev of reverseGraph[safeNode]) {
      outDegree[prev]--;
      if (outDegree[prev] === 0) {
        queue.push(prev);
      }
    }
  }

  // 题目要求按升序返回
  return result.sort((a, b) => a - b);
};

/**
 * DFS 染色法：与 LeetCode_802 的“出度拓扑排序”等价。
 *
 * 状态定义：
 * 0：未访问
 * 1：访问中
 * 2：安全节点
 * 3：不安全节点
 *
 * 判断逻辑：
 * 1. 如果 DFS 时再次遇到“访问中”的节点，说明走回当前递归路径，存在环，不安全
 * 2. 如果一个节点的某个后继不安全，那么当前节点也不安全
 * 3. 只有当所有后继都安全时，当前节点才安全
 *
 * @param {number[][]} graph
 * @return {number[]}
 */
var dfsColoring = function (graph) {
  const n = graph.length;
  const visited = new Array(n).fill(0);
  const result = [];

  const isSafeByDfs = (node) => {
    // 再次遇到访问中的节点 => 存在环
    if (visited[node] === 1) {
      visited[node] = 3;
      return false;
    }
    if (visited[node] === 2) {
      return true;
    }
    if (visited[node] === 3) {
      return false;
    }

    visited[node] = 1;
    for (const next of graph[node]) {
      // 只要有一个后继不安全，当前节点就不安全
      if (!isSafeByDfs(next)) {
        visited[node] = 3;
        return false;
      }
    }

    // 所有后继都安全，当前节点才安全
    visited[node] = 2;
    return true;
  };

  for (let node = 0; node < n; node++) {
    if (isSafeByDfs(node)) {
      result.push(node);
    }
  }

  return result.sort((a, b) => a - b);
};

// 别名，方便按不同习惯的命名调用
var safeSet = eventualSafeNodes;
var eventSafe = eventualSafeNodes;
