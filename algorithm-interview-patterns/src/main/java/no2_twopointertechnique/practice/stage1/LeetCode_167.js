/**
 * @ClassName LeetCode_167
 * @Description 题目: 给你一个下标从 1 开始的整数数组 numbers，该数组已按非递减顺序排列，
 * 请你从数组中找出满足相加之和等于目标数 target 的两个数。返回下标（下标从1开始）。
 * <p>
 * 示例 1：
 * <p>
 * 输入：numbers = [2,7,11,15], target = 9
 * 输出：[1,2]
 * 解释：2 与 7 之和等于目标数 9 。因此 index1 = 1, index2 = 2 。返回 [1, 2] 。
 * <p>
 * 示例 2：
 * <p>
 * 输入：numbers = [2,3,4], target = 6
 * 输出：[1,3]
 * <p>
 * 示例 3：
 * <p>
 * 输入：numbers = [-1,0], target = -1
 * 输出：[1,2]
 * <p>
 * 提示：
 * 2 <= numbers.length <= 3 * 10^4
 * -1000 <= numbers[i] <= 1000
 * numbers 按非递减顺序排列
 * -1000 <= target <= 1000
 * 仅存在一个有效答案
 * @Author gm
 * @Date 2026/4/2 15:00
 */
var twoSum = function (numbers, target) {
  let l = 0;
  let r = numbers.length - 1;
  let result = [];
  while (l < r) {
    if (numbers[l] + numbers[r] === target) {
      result = [l + 1, r + 1];
      break;
    }else if(numbers[l] + numbers[r] > target){
        r--
    }else{
        l++
    }
  }
  return result
};

console.log(twoSum([2,7,11,15],9))
console.log(twoSum([2,3,4],6))
console.log(twoSum([-1,0],-1))