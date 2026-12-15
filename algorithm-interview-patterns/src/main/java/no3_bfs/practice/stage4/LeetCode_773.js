/**
 * @ClassName LeetCode_773
 * @Description 滑动谜题
 * 题目：在一个 2 x 3 的板上有 5 块砖和一个空位（用 0 表示）。
 * 一次移动定义为选择 0 与一个相邻数字交换。
 * 最终当板 board 的结果是 [[1,2,3],[4,5,0]] 谜板被解开。
 * 返回最少移动次数，如果不能解开返回 -1。
 *
 * 示例1：输入：board = [[1,2,3],[4,0,5]] 输出：1
 * 示例2：输入：board = [[1,2,3],[5,4,0]] 输出：-1
 * 示例3：输入：board = [[4,1,2],[5,0,3]] 输出：5
 *
 * 提示：
 * board.length == 2
 * board[i].length == 3
 * 0 <= board[i][j] <= 5
 * @Author gm
 * @Date 2026/4/2 15:30
 */
// 代码（正向 BFS，推荐）
var slidingPuzzle = function (board) {
  const start = board[0].join('') + board[1].join('');
  const target = '123450';
  if (start === target) return 0;

  const next = [
    [1, 3], [0, 2, 4], [1, 5],
    [0, 4], [1, 3, 5], [2, 4],
  ];

  const visited = new Set([start]);
  let queue = [start];
  let moves = 0;

  while (queue.length) {
    const size = queue.length;
    const nextQueue = [];
    for (let k = 0; k < size; k++) {
      const state = queue[k];
      const zero = state.indexOf('0');        // 0 在哪
      for (const nb of next[zero]) {          // 和它相邻的每个位置试一次
        const arr = state.split('');
        [arr[zero], arr[nb]] = [arr[nb], arr[zero]];   // 交换
        const ns = arr.join('');
        if (ns === target) return moves + 1;
        if (visited.has(ns)) continue;
        visited.add(ns);
        nextQueue.push(ns);
      }
    }
    queue = nextQueue;
    moves++;
  }
  return -1;
};



// 从目标反向 BFS（更优）
const dist = new Map([['123450', 0]]);
(function build() {
  const next = [[1,3],[0,2,4],[1,5],[0,4],[1,3,5],[2,4]];
  let queue = ['123450'], d = 0;
  while (queue.length) {
    d++;
    const nq = [];
    for (const state of queue) {
      const zero = state.indexOf('0');
      for (const nb of next[zero]) {
        const arr = state.split('');
        [arr[zero], arr[nb]] = [arr[nb], arr[zero]];
        const ns = arr.join('');
        if (dist.has(ns)) continue;
        dist.set(ns, d);
        nq.push(ns);
      }
    }
    queue = nq;
  }
})();

var slidingPuzzle = function (board) {
  const s = board[0].join('') + board[1].join('');
  return dist.has(s) ? dist.get(s) : -1;
};

