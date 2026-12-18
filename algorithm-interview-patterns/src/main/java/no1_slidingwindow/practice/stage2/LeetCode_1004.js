/**
 * @ClassName LeetCode_1004
 * @Description
 * 给定一个二进制数组 nums 和一个整数 k，假设最多可以翻转 k 个 0 ，则返回执行操作后 数组中连续 1 的最大个数 。
 *
 * 示例 1：
 *
 * 输入：nums = [1,1,1,0,0,0,1,1,1,1,0], K = 2
 * 输出：6
 * 解释：[1,1,1,0,0,1,1,1,1,1,1]
 * 粗体数字从 0 翻转到 1，最长的子数组长度为 6。
 * 示例 2：
 *
 * 输入：nums = [0,0,1,1,0,0,1,1,1,0,1,1,0,0,0,1,1,1,1], K = 3
 * 输出：10
 * 解释：[0,0,1,1,1,1,1,1,1,1,1,1,0,0,0,1,1,1,1]
 * 粗体数字从 0 翻转到 1，最长的子数组长度为 10。
 *
 * 提示：
 *
 * 1 <= nums.length <= 105
 * nums[i] 不是 0 就是 1
 * 0 <= k <= nums.length
 * @Author gm
 * @Date 2026/4/1 18:35
 */

// var characterReplacement = function (s, k) {
//     let max = 0;
//     let arr = new Array(2).fill(0);
//     let left = 0;
//     let maxNum = 0;
//     for(let right=0;right<s.length;right++){
//         arr[s[right]]++
//         maxNum = Math.max(arr[s[right]],maxNum)
//         while(right-left+1-maxNum>k){
//             arr[s[right]]--
//             left++
//         }
//         max = Math.max(max,right-left+1)
//     }
//     return max
// }

var longestOnes = function (nums, k) {
  let left = 0, zeros = 0;

  for (let right = 0; right < nums.length; right++) {
    if (nums[right] === 0) zeros++;

    if (zeros > k) {              // 注意是 if，不是 while
      if (nums[left] === 0) zeros--;
      left++;
    }
    // nums.length-1-left+1 = nums.length - left
  }
  return nums.length - left;      // 最大窗口长度
};

console.log(longestOnes([0,0,1,1,0,0,1,1,1,0,1,1,0,0,0,1,1,1,1],3))