/**
 * @ClassName LeetCode_55
 * @Description 跳跃游戏
 * 题目: 给你一个非负整数数组 nums，你最初位于数组的第一个下标。数组中的每个元素代表你在该位置可以跳跃的最大长度。
 * 判断你是否能够到达最后一个下标。
 * <p>
 * 示例1:
 * 输入：nums = [2,3,1,1,4]
 * 输出：true
 * 示例2:
 * 输入：nums = [3,2,1,0,4]
 * 输出：false
 * <p>
 * 提示:
 * 1 <= nums.length <= 10^4;
 * 0 <= nums[i] <= 10^5
 * @Author gm
 * @Date 2026/4/2 15:30
 */

/**
 * 维护可达边界（贪心模式四）：不纠结"跳到哪个具体位置"，而是维护"最远能到达的位置"。
 * 遍历每个位置，若当前位置可达，就用 i + nums[i] 更新最远边界；
 * 最远边界 >= 终点则返回 true；当前位置超过最远边界说明走不到这里，返回 false。
 * 时间复杂度 O(n)，空间复杂度 O(1)
 * @param {number[]} nums 每个位置能跳跃的最大长度
 * @return {boolean} 是否能到达最后一个下标
 */
var canJump = function (nums) {
  let maxReach = 0;  // 当前能到达的最远位置

  for (let i = 0; i < nums.length; i++) {
    if (i > maxReach) return false;             // 到不了当前位置，失败
    maxReach = Math.max(maxReach, i + nums[i]); // 更新最远可达
    if (maxReach >= nums.length - 1) return true; // 能到终点，提前返回
  }
  return true;
};
