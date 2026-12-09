/**
 * @ClassName LeetCode_239
 * @Description
 * 给你一个整数数组 nums，有一个大小为 k 的滑动窗口从数组的最左侧移动到数组的最右侧。你只可以看到在滑动窗口内的 k 个数字。滑动窗口每次只向右移动一位。
 * 返回 滑动窗口中的最大值 。
 *
 * 示例 1：
 *
 * 输入：nums = [1,3,-1,-3,5,3,6,7], k = 3
 * 输出：[3,3,5,5,6,7]
 * 解释：
 * 滑动窗口的位置                最大值
 * ---------------               -----
 * [1  3  -1] -3  5  3  6  7       3
 *  1 [3  -1  -3] 5  3  6  7       3
 *  1  3 [-1  -3  5] 3  6  7       5
 *  1  3  -1 [-3  5  3] 6  7       5
 *  1  3  -1  -3 [5  3  6] 7       6
 *  1  3  -1  -3  5 [3  6  7]      7
 * 示例 2：
 *
 * 输入：nums = [1], k = 1
 * 输出：[1]
 *
 * 提示：
 *
 * 1 <= nums.length <= 105
 * -104 <= nums[i] <= 104
 * 1 <= k <= nums.length
 * @Author gm
 * @Date 2026/4/1 18:38
 */
/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number[]}
 */
var maxSlidingWindow = function (nums, k) {
  const res = [];
  const dq = [];          // 存下标，nums[dq[head..]] 单调递减
  let head = 0;           // 用指针当队头，避免 shift() 的 O(n) 搬移

  for (let right = 0; right < nums.length; right++) {
    // 1. 队尾比新元素小的，弹掉
    while (dq.length > head && nums[dq[dq.length - 1]] <= nums[right]) {
      dq.pop();
    }
    dq.push(right);

    // 2. 队头滑出窗口左边界（left = right - k + 1）
    if (dq[head] <= right - k) head++;

    // 3. 窗口满 k 个才记录
    if (right >= k - 1) res.push(nums[dq[head]]);
  }

  return res;
};
