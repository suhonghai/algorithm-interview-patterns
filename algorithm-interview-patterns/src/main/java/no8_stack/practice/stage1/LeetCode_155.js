/**
 * @ClassName LeetCode_155
 * @Description 最小栈
 * <p>
 * 题目: 设计一个支持 push、pop、top 操作，并能在常数时间内检索到最小元素的栈。
 * 实现 MinStack 类：
 * MinStack() 初始化堆栈对象；
 * void push(int val) 将元素 val 推入堆栈；
 * void pop() 删除堆栈顶部的元素；
 * int top() 获取堆栈顶部的元素；
 * int getMin() 获取堆栈中的最小元素。
 * <p>
 * 示例:
 * 输入：["MinStack","push","push","push","getMin","pop","top","getMin"]
 * [[],[-2],[0],[-3],[],[],[],[]]
 * 输出：[null,null,null,null,-3,null,0,-2]
 * <p>
 * 提示:
 * -2^31 <= val <= 2^31 - 1;
 * pop、top 和 getMin 操作总是在非空栈上调用；
 * push, pop, top, getMin 最多被调用 3 * 10^4 次。
 * @Author gm
 * @Date 2026/4/2 15:30
 */

/**
 * 最小栈：双栈法。
 * stack 存真实数据，minStack 存“到当前位置为止的最小值快照”。
 * 两栈元素个数一一对应，所以 push / pop 必须同步进行。
 * push、pop、top、getMin 全部是 O(1)。
 */
class MinStack {
  constructor() {
    this.stack = [];      // 主栈：存真实元素
    this.minStack = [];   // 辅助栈：存每一层对应的最小值快照
  }

  /**
   * @param {number} val
   */
  push(val) {
    this.stack.push(val);
    // 新的最小值快照 = min(当前 val, 上一层快照)
    const prevMin = this.minStack.length ? this.minStack[this.minStack.length - 1] : val;
    this.minStack.push(Math.min(val, prevMin));
  }

  /**
   * 注意：两个栈必须同步弹出。
   * 被删除的是“这一层状态”，而不是“某个最小值标签”，
   * 所以即使 stack 弹出的不是最小值，minStack 也要弹出这一层对应的快照。
   */
  pop() {
    this.stack.pop();
    this.minStack.pop();
  }

  /**
   * @return {number}
   */
  top() {
    return this.stack[this.stack.length - 1];
  }

  /**
   * @return {number}
   */
  getMin() {
    return this.minStack[this.minStack.length - 1];
  }
}
