/**
 * @ClassName LeetCode_303
 * @Description 区域和检索 - 数组不可变
 * 题目：给定一个整数数组 nums，处理以下类型的多个查询：计算索引 left 和 right（包含 left 和 right）之间的 nums 元素的和。
 * 实现 NumArray 类：
 * NumArray(int[] nums) 使用数组 nums 初始化对象；
 * int sumRange(int left, int right) 返回数组 nums 中索引 left 和 right 之间的元素的总和。
 * <p>
 * 示例：
 * 输入：["NumArray","sumRange","sumRange","sumRange"] [[[-2,0,3,-5,2,-1]],[0,2],[2,5],[0,5]]
 * 输出：[null,1,-1,-3]
 * <p>
 * 提示：
 * 1 <= nums.length <= 10^4
 * -10^5 <= nums[i] <= 10^5
 * 0 <= left <= right < nums.length
 * 最多调用 10^4 次 sumRange
 * @Author gm
 * @Date 2026/4/2 15:30
 */

/**
 * 构建前缀和数组。
 * preSum[i] 表示“前 i 个元素的和”（左闭右开），数组长度为 n + 1。
 * @param {number[]} nums
 * @return {number[]}
 */
var buildPreSum = function (nums) {
  const preSum = new Array(nums.length + 1).fill(0);
  for (let i = 0; i < nums.length; i++) {
    preSum[i + 1] = preSum[i] + nums[i];
  }
  return preSum;
};

/**
 * NumArray：使用前缀和数组把区间求和查询优化到 O(1)。
 * @param {number[]} nums
 * @constructor
 */
var NumArray = function (nums) {
  this.preSum = buildPreSum(nums);
};

/**
 * 查询闭区间 [left, right] 的元素和。
 * 统一公式：区间和 = preSum[right + 1] - preSum[left]，无需单独处理 left == 0 的边界。
 * @param {number} left
 * @param {number} right
 * @return {number}
 */
NumArray.prototype.sumRange = function (left, right) {
  return this.preSum[right + 1] - this.preSum[left];
};
