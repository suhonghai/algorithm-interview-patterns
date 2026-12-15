/**
 * @ClassName LeetCode_496
 * @Description 下一个更大元素 I
 * <p>
 * 题目: nums1 中数字 x 的下一个更大元素是指 x 在 nums2 中对应位置右侧的第一个比 x 大的元素。
 * 给你两个没有重复元素的数组 nums1 和 nums2，下标从 0 开始计数，其中 nums1 是 nums2 的子集。
 * 请你找出 nums1 中每个元素在 nums2 中的下一个更大元素。
 * <p>
 * 示例1:
 * 输入：nums1 = [4,1,2], nums2 = [1,3,4,2]
 * 输出：[-1,3,-1]
 * <p>
 * 示例2:
 * 输入：nums1 = [2,4], nums2 = [1,2,3,4]
 * 输出：[3,-1]
 * <p>
 * 提示:
 * 1 <= nums1.length <= nums2.length <= 1000;
 * 0 <= nums1[i], nums2[i] <= 10^4;
 * nums1 和 nums2 中所有整数互不相同；nums1 中的所有整数同样出现在 nums2 中。
 * @Author gm
 * @Date 2026/4/2 15:30
 */

/**
 * 单调栈 + 哈希表。
 * 栈里维护的是“还没找到右侧第一个更大元素”的数字。
 * 遍历到 num 时，只要 num 大于栈顶，就把栈顶的答案结算为 num —— 新来的更大值顺手帮前面一批人统一结算。
 * 遍历结束后仍留在栈里的元素没有更大值，统一记为 -1。
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @return {number[]}
 */
var nextGreaterElement = function (nums1, nums2) {
  const nextGreaterMap = {};   // 值 -> 右侧第一个更大元素
  const stack = [];             // 还没找到答案的数字（单调递减）

  for (let i = 0; i < nums2.length; i++) {
    const num = nums2[i];
    // 当前 num 可能同时是前面多个数字的“下一个更大元素”
    while (stack.length && num > stack[stack.length - 1]) {
      nextGreaterMap[stack.pop()] = num;
    }
    // 新来的还没看右边，默认入栈，答案未找到
    stack.push(num);
  }

  // 栈中留存的都没有更大元素
  while (stack.length) {
    nextGreaterMap[stack.pop()] = -1;
  }

  return nums1.map(num => nextGreaterMap[num]);
};
