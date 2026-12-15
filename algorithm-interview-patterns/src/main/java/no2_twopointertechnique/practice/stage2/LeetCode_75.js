/**
 * @ClassName LeetCode_75
 * @Description 题目: 给定一个包含红色、白色和蓝色（用 0、1 和 2 分别表示）共 n 个元素的数组 nums，
 * 原地对它们进行排序，使得相同颜色的元素相邻，并按照红色、白色、蓝色顺序排列。
 * 必须在不使用库内置的 sort 函数的情况下解决这个问题。
 * <p>
 * 示例 1：
 * <p>
 * 输入：nums = [2,0,2,1,1,0]
 * 输出：[0,0,1,1,2,2]
 * <p>
 * 示例 2：
 * <p>
 * 输入：nums = [2,0,1]
 * 输出：[0,1,2]
 * <p>
 * 提示：
 * n == nums.length
 * 1 <= n <= 300
 * nums[i] 为 0、1 或 2
 * <p>
 * 进阶：你能想出一个仅使用常数空间的一趟扫描算法吗？（荷兰国旗问题，三指针）
 * @Author gm
 * @Date 2026/4/2 15:00
 */
/**
 * @param {number[]} nums
 * @return {void} 原地修改，不用返回值
 */
// 0111102
var sortColors = function (nums) {
  let p0 = 0;                    // [0, p0) 全是 0
  let p2 = nums.length - 1;      // (p2, n-1] 全是 2
  let i = 0;                     // [p0, i) 全是 1，[i, p2] 是待处理区

  while (i <= p2) {
    if (nums[i] === 0) {
      [nums[p0], nums[i]] = [nums[i], nums[p0]];
      p0++;
      i++;                       // 换过来的一定是 1（或自己），可以直接前进
    } else if (nums[i] === 2) {
      [nums[p2], nums[i]] = [nums[i], nums[p2]];
      p2--;                      // 换过来的元素没检查过，i 不能动
    } else {
      i++;                       // 是 1，天然归位
    }
  }
};