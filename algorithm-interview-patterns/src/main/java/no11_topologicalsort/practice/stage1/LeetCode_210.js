/**
 * @ClassName LeetCode_210
 * @Description 课程表 II
 * 题目：现在你总共有 numCourses 门课需要选，记为 0 到 numCourses - 1。给你一个数组 prerequisites 表示先修课程。
 * 返回你为了学完所有课程所安排的学习顺序。可能会有多个正确的顺序，只要返回任意一种就可以。如果不可能完成所有课程，返回一个空数组。
 *
 * 示例1：
 * 输入：numCourses = 2, prerequisites = [[1,0]]
 * 输出：[0,1]
 *
 * 示例2：
 * 输入：numCourses = 4, prerequisites = [[1,0],[2,0],[3,1],[3,2]]
 * 输出：[0,2,1,3] 或 [0,1,2,3]
 *
 * 提示：
 * 1 <= numCourses <= 2000
 * 0 <= prerequisites.length <= numCourses * (numCourses - 1)
 * prerequisites[i].length == 2
 * 0 <= ai, bi < numCourses
 * ai != bi
 * 所有[ai, bi] 互不相同
 * @Author gm
 * @Date 2026/4/2 15:30
 */

/**
 * 解题思路：
 * ---------------------------------------------------------
 * 和 LeetCode_207 的关系：
 * 1. 207 问的是“能不能学完”，所以返回 boolean
 * 2. 210 问的是“学习顺序是什么”，所以返回 int[]
 * 3. 两题底层都是拓扑排序，区别只在于：
 *    - 207 只需要判断是否能处理完所有节点
 *    - 210 需要把处理节点的顺序记录下来并返回
 *
 * 题目思维链：
 * 文字题意 -> 依赖关系 -> 有向图 -> 拓扑排序 -> 输出拓扑序
 *
 * 本题核心：
 * 1. [a, b] 表示 b -> a，先学 b 再学 a
 * 2. 入度为 0 的课程，表示当前没有依赖，可以先学
 * 3. 每弹出一个课程，就把它加入答案，并削减它对后继课程的影响
 * 4. 如果最终收集到的课程数不足 numCourses，说明图中有环，返回空数组
 */

/**
 * @param {number} numCourses
 * @param {number[][]} prerequisites
 * @return {number[]}
 */
var findOrder = function (numCourses, prerequisites) {
  // 邻接表：preCourse -> currentCourse，表示先学 preCourse，才能学 currentCourse
  const graph = Array.from({ length: numCourses }, () => []);
  // 入度表：记录每门课还剩多少前置依赖
  const inDegree = new Array(numCourses).fill(0);

  for (const [currentCourse, preCourse] of prerequisites) {
    graph[preCourse].push(currentCourse);
    inDegree[currentCourse]++;
  }

  const queue = [];
  for (let course = 0; course < numCourses; course++) {
    if (inDegree[course] === 0) {
      queue.push(course);
    }
  }

  const order = [];
  while (queue.length > 0) {
    const currentCourse = queue.shift();
    order.push(currentCourse);  // 弹出的顺序就是拓扑序

    for (const next of graph[currentCourse]) {
      inDegree[next]--;
      if (inDegree[next] === 0) {
        queue.push(next);
      }
    }
  }

  // 数量不足说明图中有环，无法学完所有课程
  return order.length === numCourses ? order : [];
};

/**
 * 原始写法：先收集到数组，再按长度返回。
 * 与 findOrder 思路完全一致，区别只在于结果的收集方式。
 *
 * @param {number} numCourses
 * @param {number[][]} prerequisites
 * @return {number[]}
 */
var topologicalSort = function (numCourses, prerequisites) {
  const graph = Array.from({ length: numCourses }, () => []);
  const inDegree = new Array(numCourses).fill(0);

  for (const [currentCourse, preCourse] of prerequisites) {
    graph[preCourse].push(currentCourse);
    inDegree[currentCourse]++;
  }

  const queue = [];
  for (let i = 0; i < inDegree.length; i++) {
    if (inDegree[i] === 0) {
      queue.push(i);
    }
  }

  const result = [];
  while (queue.length > 0) {
    const currentCourse = queue.shift();
    result.push(currentCourse);
    for (const next of graph[currentCourse]) {
      inDegree[next]--;
      if (inDegree[next] === 0) {
        queue.push(next);
      }
    }
  }

  return result.length === numCourses ? result : [];
};
