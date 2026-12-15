/**
 * @ClassName LeetCode_1109
 * @Description 航班预订统计（差分数组）
 * 题目：这里有 n 个航班，它们分别从 1 到 n 进行编号。有一份航班预订表 bookings，表中第 i 条预订记录
 * bookings[i] = [firsti, lasti, seatsi] 意味着在从 firsti 到 lasti（包含 firsti 和 lasti）的每个航班上预订了 seatsi 个座位。
 * 请你返回一个长度为 n 的数组 answer，里面的元素是每个航班预定的座位总数。
 * <p>
 * 示例：
 * 输入：bookings = [[1,2,10],[2,3,20],[2,5,25]], n = 5
 * 输出：[10,55,45,25,25]
 * <p>
 * 提示：
 * 1 <= n <= 2 * 10^4
 * 1 <= bookings.length <= 2 * 10^4
 * bookings[i].length == 3
 * 1 <= firsti <= lasti <= n
 * 1 <= seatsi <= 10^4
 * @Author gm
 * @Date 2026/4/2 15:30
 */

/**
 * 航班预订统计（差分数组）。
 * 核心思路：一条预订记录 [first, last, seats] 要给一整段航班加 seats，
 * 用差分数组只需两次修改：diff[first - 1] += seats、diff[last] -= seats，
 * 最后对差分数组求前缀和即可还原每个航班的座位总数。
 * @param {number[][]} bookings
 * @param {number} n
 * @return {number[]}
 */
var corpFlightBookings = function (bookings, n) {
  const diff = new Array(n + 1).fill(0);  // 多开一位，方便处理 last == n 的边界

  for (const booking of bookings) {
    const [first, last, seats] = booking;
    diff[first - 1] += seats;  // 从 first 开始生效
    diff[last] -= seats;       // 到 last 之后失效
  }

  const answer = new Array(n).fill(0);
  let sum = 0;
  for (let i = 0; i < n; i++) {
    sum += diff[i];            // 差分数组求前缀和 = 该航班的预订总数
    answer[i] = sum;
  }
  return answer;
};
