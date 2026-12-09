/**
 * @ClassName LeetCode_643
 * @Description
 * 给你一个由 n 个元素组成的整数数组 nums 和一个整数 k 。
 * 请你找出平均数最大且 长度为 k 的连续子数组，并输出该最大平均数。
 * 任何误差小于 10-5 的答案都将被视为正确答案。
 *
 * 示例 1：
 *
 * 输入：nums = [1,12,-5,-6,50,3], k = 4
 * 输出：12.75
 * 解释：最大平均数 (12-5-6+50)/4 = 51/4 = 12.75
 * 示例 2：
 *
 * 输入：nums = [5], k = 1
 * 输出：5.00000
 *
 * 提示：
 * n == nums.length
 * 1 <= k <= n <= 105
 * -104 <= nums[i] <= 104
 * @Author gm
 * @Date 2026/4/1 18:31
 */
function LeetCode_643(s,k){
    let left = 0;
    let sum =0;
    let max = -Infinity;
    for (let right=0;right<s.length;right++){
        sum+=s[right];
        while(right-left+1===k){
            max = Math.max(max,sum/k)
            sum-=s[left];
            left++
        }
    }
    return max

}

console.log(LeetCode_643([1,12,-5,-6,50,3],4))
console.log(LeetCode_643([5],1))