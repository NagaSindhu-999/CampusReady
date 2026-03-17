const problems = [
  {
    title: 'Find Minimum in Array',
    description: 'Find the minimum element in an array of integers.',
    inputFormat: 'A single line containing space-separated integers.',
    outputFormat: 'The minimum integer.',
    constraints: '1 <= N <= 10^5\n-10^9 <= A[i] <= 10^9',
    sampleInput: '5 2 9 1 5 6',
    sampleOutput: '1',
    testCases: [
      { input: '5 2 9 1 5 6', expectedOutput: '1', isHidden: false },
      { input: '10 20 30 40', expectedOutput: '10', isHidden: false },
      { input: '-5 -10 0 5', expectedOutput: '-10', isHidden: true },
      { input: '42', expectedOutput: '42', isHidden: true },
      { input: '0 0 0 0', expectedOutput: '0', isHidden: true },
      { input: '100 -100 200 -200', expectedOutput: '-200', isHidden: true },
      { input: '9 8 7 6 5 4 3 2 1', expectedOutput: '1', isHidden: true },
      { input: '-1 -2 -3 -4 -5', expectedOutput: '-5', isHidden: true },
      { input: '999999999 -999999999', expectedOutput: '-999999999', isHidden: true },
      { input: '3 3 1 3 3', expectedOutput: '1', isHidden: true }
    ],
    difficulty: 'Easy', branch: 'CSE/IT', company: 'TCS', topic: 'Arrays',
    starterCodeJS: `const input = require('fs').readFileSync('/dev/stdin','utf8').trim();\nconst arr = input.split(' ').map(Number);\n// Write your logic here\nconsole.log(Math.min(...arr));`,
    starterCodePython: `import sys\narr = list(map(int, sys.stdin.read().split()))\n# Write your logic here\nprint(min(arr))`,
    solution: `const input = require('fs').readFileSync('/dev/stdin','utf8').trim();\nconsole.log(Math.min(...input.split(' ').map(Number)));`
  },
  {
    title: 'Group Anagrams',
    description: 'Given an array of strings, count the number of anagram groups.',
    inputFormat: 'A space-separated list of strings on one line.',
    outputFormat: 'An integer representing the number of anagram groups.',
    constraints: '1 <= N <= 10^4\n1 <= string.length <= 100\nLowercase English letters only.',
    sampleInput: 'eat tea tan ate nat bat',
    sampleOutput: '3',
    testCases: [
      { input: 'eat tea tan ate nat bat', expectedOutput: '3', isHidden: false },
      { input: 'a', expectedOutput: '1', isHidden: false },
      { input: 'ab ba ba ab', expectedOutput: '1', isHidden: true },
      { input: 'abc bca cab def fed g', expectedOutput: '3', isHidden: true },
      { input: 'hello world', expectedOutput: '2', isHidden: true },
      { input: 'xyz zyx yzx xzy zxy yxz', expectedOutput: '1', isHidden: true },
      { input: 'a a a a a', expectedOutput: '1', isHidden: true },
      { input: 'c c c d d', expectedOutput: '2', isHidden: true },
      { input: 'cat dog tac god act', expectedOutput: '2', isHidden: true },
      { input: 'apple', expectedOutput: '1', isHidden: true }
    ],
    difficulty: 'Medium', branch: 'CSE/IT', company: 'Amazon', topic: 'Strings',
    starterCodeJS: `const strs = require('fs').readFileSync('/dev/stdin','utf8').trim().split(' ');\n// Return the number of groups`,
    starterCodePython: `import sys\nstrs = sys.stdin.read().split()\n# Return the number of groups`,
    solution: `const strs = require('fs').readFileSync('/dev/stdin','utf8').trim().split(' ');\nconst map = new Set(strs.map(s => s.split('').sort().join('')));\nconsole.log(map.size);`
  },
  {
    title: 'Longest Palindrome Substring Length',
    description: 'Find the length of the longest palindromic substring in the given string.',
    inputFormat: 'A single string.',
    outputFormat: 'An integer representing the length.',
    constraints: '1 <= string.length <= 1000',
    sampleInput: 'babad',
    sampleOutput: '3',
    testCases: [
      { input: 'babad', expectedOutput: '3', isHidden: false },
      { input: 'cbbd', expectedOutput: '2', isHidden: false },
      { input: 'a', expectedOutput: '1', isHidden: true },
      { input: 'ac', expectedOutput: '1', isHidden: true },
      { input: 'racecar', expectedOutput: '7', isHidden: true },
      { input: 'aaaa', expectedOutput: '4', isHidden: true },
      { input: 'abcbad', expectedOutput: '5', isHidden: true },
      { input: 'abacab', expectedOutput: '5', isHidden: true },
      { input: 'xxyyxx', expectedOutput: '6', isHidden: true },
      { input: 'abcdefg', expectedOutput: '1', isHidden: true }
    ],
    difficulty: 'Hard', branch: 'CSE/IT', company: 'Google', topic: 'Dynamic Programming',
    starterCodeJS: `const s = require('fs').readFileSync('/dev/stdin','utf8').trim();\n// Write logic here\n// print the max length`,
    starterCodePython: `s = input().strip()\n# Write logic here`,
    solution: `const s = require('fs').readFileSync('/dev/stdin','utf8').trim();\nlet maxLen = 0;\nfunction expand(s, l, r) { while (l >= 0 && r < s.length && s[l] === s[r]) { l--; r++; } return r - l - 1; }\nfor (let i = 0; i < s.length; i++) {\n  maxLen = Math.max(maxLen, expand(s, i, i), expand(s, i, i + 1));\n}\nconsole.log(maxLen);`
  }
];
module.exports = problems;
