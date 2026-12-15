/**
 * @ClassName LeetCode_127
 * @Description 单词接龙
 * 题目：给你两个单词 beginWord 和 endWord，以及一个字典 wordList。
 * 找到从 beginWord 到 endWord 的最短转换序列的长度。
 * 每次转换只能改变一个字母，转换过程中的中间单词必须在字典中。
 *
 * 示例1：输入：beginWord = "hit", endWord = "cog", wordList = ["hot","dot","dog","lot","log","cog"]
 * 输出：5 解释：hit -> hot -> dot -> dog -> cog
 * 示例2：输入：beginWord = "hit", endWord = "cog", wordList = ["hot","dot","dog","lot","log"]
 * 输出：0
 *
 * 提示：
 * 1 <= beginWord.length <= 10
 * endWord.length == beginWord.length
 * 1 <= wordList.length <= 5000
 * @Author gm
 * @Date 2026/4/2 15:30
 */
var ladderLength = function (beginWord, endWord, wordList) {
  const set = new Set(wordList);
  if (!set.has(endWord)) return 0;        // 终点不在字典，直接不可能

  const L = beginWord.length;
  const visited = new Set([beginWord]);
  let queue = [beginWord];
  let steps = 1;                          // steps = 当前队列里这层的"序列长度"

  while (queue.length) {
    const next = [];
    for (const word of queue) {
      if (word === endWord) return steps;
      for (let i = 0; i < L; i++) {
        for (let c = 97; c <= 122; c++) {
          const ch = String.fromCharCode(c);
          if (ch === word[i]) continue;   // 换成自己，跳过
          const nw = word.slice(0, i) + ch + word.slice(i + 1);
          if (set.has(nw) && !visited.has(nw)) {
            visited.add(nw);              // 入队时就标记
            next.push(nw);
          }
        }
      }
    }
    queue = next;
    steps++;                              // 进入下一层，序列长度 +1
  }
  return 0;
};
