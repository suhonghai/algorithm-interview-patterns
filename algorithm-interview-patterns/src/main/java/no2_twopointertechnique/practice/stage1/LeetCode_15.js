/**
 * @ClassName LeetCode_15
 * @Description 题目: 找出数组中所有和为0的三元组，不重复。
 * 输入: [-1,0,1,2,-1,-4]  输出: [[-1,-1,2],[-1,0,1]]
 * @Author gm
 * @Date 2026/4/2 14:50
 */
/**
 * @param {number[]} nums
 * @return {number[][]}
 */
/**
 * @param {number[]} nums
 * @return {number[][]}
 */

var threeSum = function (nums) {
  const res = [];
  nums.sort((a, b) => a - b);          // 必须给比较函数，默认 sort 是字典序

  for (let i = 0; i < nums.length - 2; i++) {
    if (nums[i] > 0) break;                              // 最小的都 > 0，后面不可能凑出 0
    if (i > 0 && nums[i] === nums[i - 1]) continue;      // 去重：跳过重复的第一个数

    let l = i + 1, r = nums.length - 1;
    while (l < r) {
      const sum = nums[i] + nums[l] + nums[r];
      if (sum === 0) {
        res.push([nums[i], nums[l], nums[r]]);
        l++;
        r--;
        while (l < r && nums[l] === nums[l - 1]) l++;    // 去重：左指针跳过重复
        while (l < r && nums[r] === nums[r + 1]) r--;    // 去重：右指针跳过重复
      } else if (sum < 0) {
        l++;                                             // 和偏小 → 左指针右移
      } else {
        r--;                                             // 和偏大 → 右指针左移
      }
    }
  }
  return res;
};
