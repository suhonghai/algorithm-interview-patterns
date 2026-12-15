/**
 * @ClassName LeetCode_990
 * @Description 等式方程的可满足性
 * 题目：给定一个由表示变量之间关系的字符串方程组成的数组，每个字符串方程 equations[i] 的长度为 4，
 * 并采用两种不同的形式之一："xi==yi" 或 "xi!=yi"。判断是否能够给变量赋值从而满足所有的方程，可以则返回 true。
 * <p>
 * 示例1：
 * 输入：["a==b","b!=a"]
 * 输出：false
 * <p>
 * 示例2：
 * 输入：["b==a","a==b"]
 * 输出：true
 * <p>
 * 提示：
 * 1 <= equations.length <= 500
 * equations[i].length == 4
 * equations[i][0] 是小写字母
 * equations[i][1] 是 '=' 或 '!'
 * equations[i][2] 是 '='
 * equations[i][3] 是小写字母
 * @Author gm
 * @Date 2026/4/2 15:30
 */

/**
 * 判断所有等式方程能否同时成立。
 * 核心思路：必须分两阶段 —— 先把所有 "==" 的变量合并成集合（建立事实），
 * 再回头检查所有 "!=" 的两端是否已被合并到同一组（验证冲突）。
 * 不能边遍历边判断不等式，因为相等关系具有传递性，可能在后面才显现。
 * @param {string[]} equations
 * @return {boolean}
 */
var eqArrays = function (equations) {
  // 并查集模板：26 个小写字母变量
  const parent = new Array(26).fill(0).map((_, i) => i);
  const size = new Array(26).fill(1);

  /**
   * 查找代表节点，并做路径压缩。
   * @param {number} a
   * @return {number}
   */
  const find = (a) => {
    if (parent[a] !== a) {
      parent[a] = find(parent[a]);
    }
    return parent[a];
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

  /**
   * 判断两个变量是否属于同一个集合。
   * @param {number} a
   * @param {number} b
   * @return {boolean}
   */
  const isSameSet = (a, b) => {
    return find(a) === find(b);
  };

  // 第一阶段：把所有等式合并，建立“必须相等”的事实
  for (const equation of equations) {
    const a = equation.charCodeAt(0) - 97;
    const b = equation.charCodeAt(3) - 97;
    if (equation[1] === '=') {
      union(a, b);
    }
  }

  // 第二阶段：所有合并完成后，再检查不等式是否冲突
  for (const equation of equations) {
    const a = equation.charCodeAt(0) - 97;
    const b = equation.charCodeAt(3) - 97;
    if (equation[1] === '!' && isSameSet(a, b)) {
      return false;
    }
  }
  return true;
};
