require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('./config/db');

const MCQ = require('./models/MCQ');
const CodingProblem = require('./models/CodingProblem');

// ─── CSE/IT MCQ data ─────────────────────────────────────────────────────────
const cseEasy    = require('./data/mcqs_cse_easy');
const cseMedium  = require('./data/mcqs_cse_medium');
const cseHard    = require('./data/mcqs_cse_hard');

// ─── ECE MCQ data ─────────────────────────────────────────────────────────────
const { easy: eceEasy, medium: eceMedium, hard: eceHard } = require('./data/mcqs_ece');

// ─── EEE MCQ data ─────────────────────────────────────────────────────────────
const { easy: eeeEasy, medium: eeeMedium, hard: eeeHard } = require('./data/mcqs_eee');

// ─── MECH MCQ data ────────────────────────────────────────────────────────────
const { easy: mechEasy, medium: mechMedium, hard: mechHard } = require('./data/mcqs_mech');

// ─── CIVIL MCQ data ───────────────────────────────────────────────────────────
const { easy: civilEasy, medium: civilMedium, hard: civilHard } = require('./data/mcqs_civil');

// ─── Coding Problems Data ───────────────────────────────────────────────────
const codingCse = require('./data/coding_cse');
const codingEce = require('./data/coding_ece');
const codingEee = require('./data/coding_eee');
const codingMech = require('./data/coding_mech');
const codingCivil = require('./data/coding_civil');

// ─── Coding Problems ─────────────────────────────────────────────────────────
// Coding problems for CSE/IT (representative set covering all branches)
const codingProblems = [
  // ── CSE / IT ──────────────────────────────────────────────────────────────
  {
    title: 'Two Sum',
    description: 'Given an array of integers `nums` and an integer `target`, return the indices of the two numbers such that they add up to `target`.\n\nYou may assume that each input would have exactly one solution, and you may not use the same element twice.',
    inputFormat: 'First line: an array of integers (space separated)\nSecond line: target integer',
    outputFormat: 'Two indices separated by a space (0-indexed)',
    constraints: '2 ≤ nums.length ≤ 10⁴\n-10⁹ ≤ nums[i] ≤ 10⁹\n-10⁹ ≤ target ≤ 10⁹\nExactly one valid answer exists.',
    sampleInput: '2 7 11 15\n9',
    sampleOutput: '0 1',
    testCases: [
      { input: '2 7 11 15\n9', expectedOutput: '0 1', isHidden: false },
      { input: '3 2 4\n6', expectedOutput: '1 2', isHidden: false },
      { input: '3 3\n6', expectedOutput: '0 1', isHidden: true },
    ],
    difficulty: 'Easy',
    branch: 'CSE/IT',
    company: 'Amazon',
    topic: 'Arrays',
    starterCodeJS: `function twoSum(nums, target) {\n  // Write your solution here\n}\n\n// Read input\nconst lines = require('fs').readFileSync('/dev/stdin','utf8').trim().split('\\n');\nconst nums = lines[0].split(' ').map(Number);\nconst target = parseInt(lines[1]);\nconsole.log(twoSum(nums, target).join(' '));`,
    starterCodePython: `def twoSum(nums, target):\n    # Write your solution here\n    pass\n\nimport sys\nlines = sys.stdin.read().strip().split('\\n')\nnums = list(map(int, lines[0].split()))\ntarget = int(lines[1])\nprint(' '.join(map(str, twoSum(nums, target))))`,
    solution: `// Hash map approach O(n)\nfunction twoSum(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const complement = target - nums[i];\n    if (map.has(complement)) return [map.get(complement), i];\n    map.set(nums[i], i);\n  }\n}`,
  },
  {
    title: 'Reverse a String',
    description: 'Given a string, reverse it and print the result.',
    inputFormat: 'A single line containing a string.',
    outputFormat: 'The reversed string.',
    constraints: '1 ≤ |s| ≤ 10⁵\nString contains only printable ASCII characters.',
    sampleInput: 'hello',
    sampleOutput: 'olleh',
    testCases: [
      { input: 'hello', expectedOutput: 'olleh', isHidden: false },
      { input: 'abcde', expectedOutput: 'edcba', isHidden: false },
      { input: 'racecar', expectedOutput: 'racecar', isHidden: true },
    ],
    difficulty: 'Easy',
    branch: 'CSE/IT',
    company: 'TCS',
    topic: 'Strings',
    starterCodeJS: `const s = require('fs').readFileSync('/dev/stdin','utf8').trim();\n// Write your solution here\nconsole.log(s.split('').reverse().join(''));`,
    starterCodePython: `s = input().strip()\n# Write your solution here\nprint(s[::-1])`,
    solution: `// O(n) solution\nconst s = require('fs').readFileSync('/dev/stdin','utf8').trim();\nconsole.log(s.split('').reverse().join(''));`,
  },
  {
    title: 'Fibonacci Number',
    description: 'Given `n`, compute the n-th Fibonacci number (0-indexed: F(0)=0, F(1)=1, F(n)=F(n-1)+F(n-2)).',
    inputFormat: 'A single integer n.',
    outputFormat: 'The n-th Fibonacci number.',
    constraints: '0 ≤ n ≤ 30',
    sampleInput: '10',
    sampleOutput: '55',
    testCases: [
      { input: '0', expectedOutput: '0', isHidden: false },
      { input: '1', expectedOutput: '1', isHidden: false },
      { input: '10', expectedOutput: '55', isHidden: false },
      { input: '20', expectedOutput: '6765', isHidden: true },
    ],
    difficulty: 'Easy',
    branch: 'CSE/IT',
    company: 'Infosys',
    topic: 'Dynamic Programming',
    starterCodeJS: `const n = parseInt(require('fs').readFileSync('/dev/stdin','utf8').trim());\n// Write your solution here`,
    starterCodePython: `n = int(input())\n# Write your solution here`,
    solution: `const n = parseInt(require('fs').readFileSync('/dev/stdin','utf8').trim());\nif (n <= 1) { console.log(n); process.exit(0); }\nlet a = 0, b = 1;\nfor (let i = 2; i <= n; i++) { [a, b] = [b, a + b]; }\nconsole.log(b);`,
  },
  {
    title: 'Binary Search',
    description: 'Given a sorted array of integers and a target value, return the index of the target if found, else return -1.',
    inputFormat: 'First line: sorted integers separated by space\nSecond line: target integer',
    outputFormat: 'Index of target (0-based) or -1 if not found',
    constraints: '1 ≤ n ≤ 10⁴\n-10⁴ ≤ nums[i] ≤ 10⁴\nArray is sorted in non-descending order.',
    sampleInput: '-1 0 3 5 9 12\n9',
    sampleOutput: '4',
    testCases: [
      { input: '-1 0 3 5 9 12\n9', expectedOutput: '4', isHidden: false },
      { input: '-1 0 3 5 9 12\n2', expectedOutput: '-1', isHidden: false },
      { input: '1 2 3 4 5\n1', expectedOutput: '0', isHidden: true },
    ],
    difficulty: 'Easy',
    branch: 'CSE/IT',
    company: 'Wipro',
    topic: 'Algorithms',
    starterCodeJS: `const lines = require('fs').readFileSync('/dev/stdin','utf8').trim().split('\\n');\nconst nums = lines[0].split(' ').map(Number);\nconst target = parseInt(lines[1]);\n// Write binary search here`,
    starterCodePython: `lines = __import__('sys').stdin.read().strip().split('\\n')\nnums = list(map(int, lines[0].split()))\ntarget = int(lines[1])\n# Write binary search here`,
    solution: `const lines = require('fs').readFileSync('/dev/stdin','utf8').trim().split('\\n');\nconst nums = lines[0].split(' ').map(Number);\nconst target = parseInt(lines[1]);\nlet lo = 0, hi = nums.length - 1;\nwhile (lo <= hi) {\n  const mid = (lo + hi) >> 1;\n  if (nums[mid] === target) { console.log(mid); process.exit(0); }\n  else if (nums[mid] < target) lo = mid + 1;\n  else hi = mid - 1;\n}\nconsole.log(-1);`,
  },
  {
    title: 'Valid Parentheses',
    description: 'Given a string containing only the characters `(`, `)`, `{`, `}`, `[` and `]`, determine if the input string is valid.\n\nAn input string is valid if:\n1. Open brackets must be closed by the same type of brackets.\n2. Open brackets must be closed in the correct order.',
    inputFormat: 'A single line containing the bracket string.',
    outputFormat: '"true" or "false"',
    constraints: '1 ≤ s.length ≤ 10⁴\ns consists of parentheses only.',
    sampleInput: '()[]{}',
    sampleOutput: 'true',
    testCases: [
      { input: '()', expectedOutput: 'true', isHidden: false },
      { input: '()[]{}\n', expectedOutput: 'true', isHidden: false },
      { input: '(]', expectedOutput: 'false', isHidden: false },
      { input: '([)]', expectedOutput: 'false', isHidden: true },
      { input: '{[]}', expectedOutput: 'true', isHidden: true },
    ],
    difficulty: 'Easy',
    branch: 'CSE/IT',
    company: 'Amazon',
    topic: 'Data Structures',
    starterCodeJS: `const s = require('fs').readFileSync('/dev/stdin','utf8').trim();\n// Write your solution here`,
    starterCodePython: `s = input().strip()\n# Write your solution here`,
    solution: `const s = require('fs').readFileSync('/dev/stdin','utf8').trim();\nconst map = { ')': '(', ']': '[', '}': '{' };\nconst stack = [];\nfor (const c of s) {\n  if ('([{'.includes(c)) stack.push(c);\n  else if (stack.pop() !== map[c]) { console.log('false'); process.exit(0); }\n}\nconsole.log(stack.length === 0 ? 'true' : 'false');`,
  },
  // ── Medium CSE ────────────────────────────────────────────────────────────
  {
    title: 'Longest Substring Without Repeating Characters',
    description: 'Given a string `s`, find the length of the longest substring without repeating characters.',
    inputFormat: 'A single line string.',
    outputFormat: 'An integer — the length of the longest substring.',
    constraints: '0 ≤ s.length ≤ 5×10⁴\ns consists of English letters, digits, symbols, and spaces.',
    sampleInput: 'abcabcbb',
    sampleOutput: '3',
    testCases: [
      { input: 'abcabcbb', expectedOutput: '3', isHidden: false },
      { input: 'bbbbb', expectedOutput: '1', isHidden: false },
      { input: 'pwwkew', expectedOutput: '3', isHidden: true },
    ],
    difficulty: 'Medium',
    branch: 'CSE/IT',
    company: 'Amazon',
    topic: 'Strings',
    starterCodeJS: `const s = require('fs').readFileSync('/dev/stdin','utf8').trim();\n// Sliding window approach\nfunction lengthOfLongestSubstring(s) {\n  // Write here\n}\nconsole.log(lengthOfLongestSubstring(s));`,
    starterCodePython: `s = input().strip()\ndef lengthOfLongestSubstring(s):\n    # Write here\n    pass\nprint(lengthOfLongestSubstring(s))`,
    solution: `const s = require('fs').readFileSync('/dev/stdin','utf8').trim();\nconst map = new Map();\nlet max = 0, left = 0;\nfor (let right = 0; right < s.length; right++) {\n  if (map.has(s[right])) left = Math.max(left, map.get(s[right]) + 1);\n  map.set(s[right], right);\n  max = Math.max(max, right - left + 1);\n}\nconsole.log(max);`,
  },
  {
    title: 'Merge Intervals',
    description: 'Given an array of intervals where `intervals[i] = [start_i, end_i]`, merge all overlapping intervals, and return an array of the non-overlapping intervals that cover all the intervals in the input.',
    inputFormat: 'First line: n (number of intervals)\nNext n lines: two integers start and end for each interval',
    outputFormat: 'Each merged interval on a separate line as "start end"',
    constraints: '1 ≤ intervals.length ≤ 10⁴\n0 ≤ start_i ≤ end_i ≤ 10⁴',
    sampleInput: '4\n1 3\n2 6\n8 10\n15 18',
    sampleOutput: '1 6\n8 10\n15 18',
    testCases: [
      { input: '4\n1 3\n2 6\n8 10\n15 18', expectedOutput: '1 6\n8 10\n15 18', isHidden: false },
      { input: '2\n1 4\n4 5', expectedOutput: '1 5', isHidden: false },
      { input: '1\n1 1', expectedOutput: '1 1', isHidden: true },
    ],
    difficulty: 'Medium',
    branch: 'CSE/IT',
    company: 'Amazon',
    topic: 'Algorithms',
    starterCodeJS: `const lines = require('fs').readFileSync('/dev/stdin','utf8').trim().split('\\n');\nconst n = parseInt(lines[0]);\nconst intervals = lines.slice(1).map(l => l.split(' ').map(Number));\n// Write merge here`,
    starterCodePython: `import sys\nlines = sys.stdin.read().strip().split('\\n')\nn = int(lines[0])\nintervals = [list(map(int, l.split())) for l in lines[1:]]\n# Write merge here`,
    solution: `const lines = require('fs').readFileSync('/dev/stdin','utf8').trim().split('\\n');\nconst n = parseInt(lines[0]);\nconst intervals = lines.slice(1).map(l => l.split(' ').map(Number));\nintervals.sort((a,b) => a[0]-b[0]);\nconst merged = [intervals[0]];\nfor (const [s,e] of intervals.slice(1)) {\n  const last = merged[merged.length-1];\n  if (s <= last[1]) last[1] = Math.max(last[1], e);\n  else merged.push([s,e]);\n}\nconsole.log(merged.map(m=>m.join(' ')).join('\\n'));`,
  },
  {
    title: 'Climbing Stairs',
    description: 'You are climbing a staircase. It takes `n` steps to reach the top. Each time you can either climb 1 or 2 steps. In how many distinct ways can you climb to the top?',
    inputFormat: 'A single integer n.',
    outputFormat: 'Number of distinct ways to climb n stairs.',
    constraints: '1 ≤ n ≤ 45',
    sampleInput: '3',
    sampleOutput: '3',
    testCases: [
      { input: '2', expectedOutput: '2', isHidden: false },
      { input: '3', expectedOutput: '3', isHidden: false },
      { input: '10', expectedOutput: '89', isHidden: true },
    ],
    difficulty: 'Easy',
    branch: 'CSE/IT',
    company: 'Cognizant',
    topic: 'Dynamic Programming',
    starterCodeJS: `const n = parseInt(require('fs').readFileSync('/dev/stdin','utf8').trim());\n// Write here`,
    starterCodePython: `n = int(input())\n# Write here`,
    solution: `const n = parseInt(require('fs').readFileSync('/dev/stdin','utf8').trim());\nif (n <= 2) { console.log(n); process.exit(0); }\nlet a = 1, b = 2;\nfor (let i = 3; i <= n; i++) { [a,b] = [b, a+b]; }\nconsole.log(b);`,
  },
  // ── Hard CSE ──────────────────────────────────────────────────────────────
  {
    title: 'Longest Palindromic Substring',
    description: 'Given a string `s`, return the longest palindromic substring in `s`.',
    inputFormat: 'A single string s.',
    outputFormat: 'The longest palindromic substring (if multiple of same length, any is acceptable).',
    constraints: '1 ≤ s.length ≤ 1000\ns consists of only digits and English letters.',
    sampleInput: 'babad',
    sampleOutput: 'bab',
    testCases: [
      { input: 'babad', expectedOutput: 'bab', isHidden: false },
      { input: 'cbbd', expectedOutput: 'bb', isHidden: false },
      { input: 'racecar', expectedOutput: 'racecar', isHidden: true },
    ],
    difficulty: 'Medium',
    branch: 'CSE/IT',
    company: 'Amazon',
    topic: 'Dynamic Programming',
    starterCodeJS: `const s = require('fs').readFileSync('/dev/stdin','utf8').trim();\nfunction longestPalindrome(s) {\n  // Expand around center approach\n}\nconsole.log(longestPalindrome(s));`,
    starterCodePython: `s = input().strip()\ndef longestPalindrome(s):\n    # Write here\n    pass\nprint(longestPalindrome(s))`,
    solution: `const s = require('fs').readFileSync('/dev/stdin','utf8').trim();\nfunction expand(s, l, r) {\n  while (l >= 0 && r < s.length && s[l] === s[r]) { l--; r++; }\n  return s.slice(l+1, r);\n}\nlet best = '';\nfor (let i = 0; i < s.length; i++) {\n  const odd = expand(s, i, i);\n  const even = expand(s, i, i+1);\n  if (odd.length > best.length) best = odd;\n  if (even.length > best.length) best = even;\n}\nconsole.log(best);`,
  },
  {
    title: 'Word Search',
    description: 'Given an m×n grid of characters `board` and a string `word`, return `true` if `word` exists in the grid. The word can be constructed from letters of sequentially adjacent cells, where adjacent cells are horizontally or vertically neighboring. The same cell may not be used more than once.',
    inputFormat: 'First line: m (rows) and n (cols) separated by space\nNext m lines: n characters (no spaces)\nLast line: word',
    outputFormat: '"true" or "false"',
    constraints: '1 ≤ m, n ≤ 6\n1 ≤ word.length ≤ 15\nboard and word consist of only uppercase and lowercase English letters.',
    sampleInput: '4 3\nABCE\nSFCS\nADEE\nSEE\nword: SEE',
    sampleOutput: 'true',
    testCases: [
      { input: '3 4\nABCE\nSFCS\nADEE\nSEE', expectedOutput: 'true', isHidden: false },
      { input: '3 4\nABCE\nSFCS\nADEE\nABCB', expectedOutput: 'false', isHidden: true },
    ],
    difficulty: 'Hard',
    branch: 'CSE/IT',
    company: 'Amazon',
    topic: 'Algorithms',
    starterCodeJS: `const lines = require('fs').readFileSync('/dev/stdin','utf8').trim().split('\\n');\nconst [m, n] = lines[0].split(' ').map(Number);\nconst board = lines.slice(1, 1+m).map(l => l.split(''));\nconst word = lines[1+m];\n// Write DFS/backtracking here`,
    starterCodePython: `import sys\nlines = sys.stdin.read().strip().split('\\n')\nm, n = map(int, lines[0].split())\nboard = [list(l) for l in lines[1:1+m]]\nword = lines[1+m]\n# Write DFS here`,
    solution: `const lines = require('fs').readFileSync('/dev/stdin','utf8').trim().split('\\n');\nconst [m, n] = lines[0].split(' ').map(Number);\nconst board = lines.slice(1, 1+m).map(l => l.split(''));\nconst word = lines[1+m];\nconst dfs = (i, j, k) => {\n  if (k === word.length) return true;\n  if (i < 0 || i >= m || j < 0 || j >= n || board[i][j] !== word[k]) return false;\n  const tmp = board[i][j]; board[i][j] = '#';\n  const res = dfs(i+1,j,k+1)||dfs(i-1,j,k+1)||dfs(i,j+1,k+1)||dfs(i,j-1,k+1);\n  board[i][j] = tmp;\n  return res;\n};\nfor (let i=0;i<m;i++) for (let j=0;j<n;j++) if (dfs(i,j,0)) { console.log('true'); process.exit(0); }\nconsole.log('false');`,
  },
  // ─── ECE / EEE Branch Problems ────────────────────────────────────────────
  {
    title: 'Binary to Decimal Converter',
    description: 'Given a binary number as a string, convert it to its decimal equivalent without using built-in conversion functions.',
    inputFormat: 'A single line containing a binary string (only 0s and 1s).',
    outputFormat: 'The decimal equivalent as an integer.',
    constraints: '1 ≤ binary string length ≤ 32\nString contains only 0 and 1.',
    sampleInput: '1010',
    sampleOutput: '10',
    testCases: [
      { input: '1010', expectedOutput: '10', isHidden: false },
      { input: '1111', expectedOutput: '15', isHidden: false },
      { input: '11111111', expectedOutput: '255', isHidden: true },
    ],
    difficulty: 'Easy',
    branch: 'ECE',
    company: 'TCS',
    topic: 'Digital Electronics',
    starterCodeJS: `const b = require('fs').readFileSync('/dev/stdin','utf8').trim();\n// Write conversion without parseInt(b, 2)\nfunction binaryToDecimal(b) {\n  // implement here\n}\nconsole.log(binaryToDecimal(b));`,
    starterCodePython: `b = input().strip()\n# Write conversion without int(b, 2)\ndef binaryToDecimal(b):\n    pass\nprint(binaryToDecimal(b))`,
    solution: `const b = require('fs').readFileSync('/dev/stdin','utf8').trim();\nlet result = 0;\nfor (const bit of b) result = result * 2 + parseInt(bit);\nconsole.log(result);`,
  },
  {
    title: 'Truth Table Simulator',
    description: 'Given a logic gate type and two binary inputs A and B (0 or 1), compute the output.\n\nSupported gates: AND, OR, NOT (only A used), NAND, NOR, XOR, XNOR.',
    inputFormat: 'First line: gate type (AND/OR/NOT/NAND/NOR/XOR/XNOR)\nSecond line: A and B separated by space (for NOT, only A is given)',
    outputFormat: 'The gate output (0 or 1)',
    constraints: 'Gate is one of the 7 listed types.\nA, B ∈ {0, 1}',
    sampleInput: 'AND\n1 1',
    sampleOutput: '1',
    testCases: [
      { input: 'AND\n1 1', expectedOutput: '1', isHidden: false },
      { input: 'OR\n0 1', expectedOutput: '1', isHidden: false },
      { input: 'XOR\n1 1', expectedOutput: '0', isHidden: false },
      { input: 'NOT\n1', expectedOutput: '0', isHidden: true },
      { input: 'NAND\n1 1', expectedOutput: '0', isHidden: true },
    ],
    difficulty: 'Easy',
    branch: 'ECE',
    company: 'Wipro',
    topic: 'Digital Electronics',
    starterCodeJS: `const lines = require('fs').readFileSync('/dev/stdin','utf8').trim().split('\\n');\nconst gate = lines[0].trim();\nconst inputs = lines[1].trim().split(' ').map(Number);\nconst A = inputs[0], B = inputs[1];\n// Write logic here`,
    starterCodePython: `import sys\nlines = sys.stdin.read().strip().split('\\n')\ngate = lines[0].strip()\ninputs = list(map(int, lines[1].strip().split()))\nA = inputs[0]; B = inputs[1] if len(inputs) > 1 else None\n# Write logic here`,
    solution: `const lines = require('fs').readFileSync('/dev/stdin','utf8').trim().split('\\n');\nconst gate = lines[0].trim();\nconst inputs = lines[1].trim().split(' ').map(Number);\nconst A = inputs[0], B = inputs[1];\nconst map = { AND: A&B, OR: A|B, NOT: A^1, NAND: (A&B)^1, NOR: (A|B)^1, XOR: A^B, XNOR: (A^B)^1 };\nconsole.log(map[gate]);`,
  },
  // ─── MECH Branch Problems ─────────────────────────────────────────────────
  {
    title: 'Carnot Efficiency Calculator',
    description: 'Given the temperatures of the hot (Th) and cold (Tc) reservoirs in Kelvin, calculate the Carnot efficiency as a percentage rounded to 2 decimal places.',
    inputFormat: 'Two numbers on the same line: Th and Tc (in Kelvin), separated by space.',
    outputFormat: 'Efficiency as a percentage, rounded to 2 decimal places.',
    constraints: '0 < Tc < Th ≤ 10000',
    sampleInput: '800 300',
    sampleOutput: '62.50',
    testCases: [
      { input: '800 300', expectedOutput: '62.50', isHidden: false },
      { input: '600 300', expectedOutput: '50.00', isHidden: false },
      { input: '1000 500', expectedOutput: '50.00', isHidden: true },
    ],
    difficulty: 'Easy',
    branch: 'MECH',
    company: 'TCS',
    topic: 'Thermodynamics',
    starterCodeJS: `const [Th, Tc] = require('fs').readFileSync('/dev/stdin','utf8').trim().split(' ').map(Number);\n// Carnot efficiency = (1 - Tc/Th) * 100\n// Write here`,
    starterCodePython: `Th, Tc = map(float, input().split())\n# Carnot efficiency = (1 - Tc/Th) * 100\n# Write here`,
    solution: `const [Th, Tc] = require('fs').readFileSync('/dev/stdin','utf8').trim().split(' ').map(Number);\nconsole.log(((1 - Tc/Th) * 100).toFixed(2));`,
  },
  // ─── CIVIL Branch Problems ────────────────────────────────────────────────
  {
    title: 'Beam Bending Stress Calculator',
    description: 'For a simply supported beam with a rectangular cross-section, calculate the maximum bending stress.\n\nGiven:\n- Bending moment M (N·m)\n- Width b (m) and height h (m) of the cross-section\n\nFormula: σ_max = M × (h/2) / I  where I = b×h³/12',
    inputFormat: 'Three numbers on one line: M b h',
    outputFormat: 'Maximum bending stress in Pa, rounded to 2 decimal places.',
    constraints: 'M, b, h > 0',
    sampleInput: '1000 0.1 0.2',
    sampleOutput: '1500000.00',
    testCases: [
      { input: '1000 0.1 0.2', expectedOutput: '1500000.00', isHidden: false },
      { input: '500 0.05 0.1', expectedOutput: '6000000.00', isHidden: true },
    ],
    difficulty: 'Easy',
    branch: 'CIVIL',
    company: 'Infosys',
    topic: 'Structural Engineering',
    starterCodeJS: `const [M, b, h] = require('fs').readFileSync('/dev/stdin','utf8').trim().split(' ').map(Number);\n// I = b*h^3/12, sigma_max = M*(h/2)/I\n// Write here`,
    starterCodePython: `M, b, h = map(float, input().split())\n# I = b*h**3/12, sigma_max = M*(h/2)/I\n# Write here`,
    solution: `const [M, b, h] = require('fs').readFileSync('/dev/stdin','utf8').trim().split(' ').map(Number);\nconst I = b * Math.pow(h, 3) / 12;\nconst sigma = M * (h / 2) / I;\nconsole.log(sigma.toFixed(2));`,
  },
  // ─── More Medium / Hard CSE ───────────────────────────────────────────────
  {
    title: 'LRU Cache Implementation',
    description: 'Design a data structure that follows the constraints of a Least Recently Used (LRU) cache.\n\nImplement the `LRUCache` class:\n- `LRUCache(int capacity)` Initialize the LRU cache with positive size capacity.\n- `int get(int key)` Return the value of the key if it exists, otherwise return -1.\n- `void put(int key, int value)` Update the value of the key if it exists. Otherwise, add the key-value pair. If the number of keys exceeds the capacity, evict the least recently used key.\n\n`get` and `put` must run in O(1) average time complexity.',
    inputFormat: 'First line: capacity\nNext lines: "get key" or "put key value" operations\nEnd with "END"',
    outputFormat: 'Output of each get operation on a separate line.',
    constraints: '1 ≤ capacity ≤ 3000\n0 ≤ key ≤ 10⁴\n0 ≤ value ≤ 10⁵\nAt most 2×10⁵ calls to get and put.',
    sampleInput: '2\nput 1 1\nput 2 2\nget 1\nput 3 3\nget 2\nput 4 4\nget 1\nget 3\nget 4\nEND',
    sampleOutput: '1\n-1\n1\n3\n4',
    testCases: [
      { input: '2\nput 1 1\nput 2 2\nget 1\nput 3 3\nget 2\nput 4 4\nget 1\nget 3\nget 4\nEND', expectedOutput: '1\n-1\n1\n3\n4', isHidden: false },
    ],
    difficulty: 'Hard',
    branch: 'CSE/IT',
    company: 'Amazon',
    topic: 'Data Structures',
    starterCodeJS: `class LRUCache {\n  constructor(capacity) {\n    this.capacity = capacity;\n    this.map = new Map();\n  }\n  get(key) {\n    // implement\n  }\n  put(key, value) {\n    // implement\n  }\n}\n\nconst lines = require('fs').readFileSync('/dev/stdin','utf8').trim().split('\\n');\nconst cache = new LRUCache(parseInt(lines[0]));\nfor (const line of lines.slice(1)) {\n  if (line === 'END') break;\n  const parts = line.split(' ');\n  if (parts[0] === 'get') console.log(cache.get(parseInt(parts[1])));\n  else cache.put(parseInt(parts[1]), parseInt(parts[2]));\n}`,
    starterCodePython: `from collections import OrderedDict\nclass LRUCache:\n    def __init__(self, capacity):\n        self.cap = capacity\n        self.cache = OrderedDict()\n    def get(self, key):\n        pass  # implement\n    def put(self, key, value):\n        pass  # implement\n\nimport sys\nlines = sys.stdin.read().strip().split('\\n')\ncache = LRUCache(int(lines[0]))\nfor line in lines[1:]:\n    if line == 'END': break\n    parts = line.split()\n    if parts[0] == 'get': print(cache.get(int(parts[1])))\n    else: cache.put(int(parts[1]), int(parts[2]))`,
    solution: `class LRUCache {\n  constructor(capacity) { this.capacity = capacity; this.map = new Map(); }\n  get(key) {\n    if (!this.map.has(key)) return -1;\n    const val = this.map.get(key);\n    this.map.delete(key); this.map.set(key, val);\n    return val;\n  }\n  put(key, value) {\n    if (this.map.has(key)) this.map.delete(key);\n    this.map.set(key, value);\n    if (this.map.size > this.capacity) this.map.delete(this.map.keys().next().value);\n  }\n}\nconst lines = require('fs').readFileSync('/dev/stdin','utf8').trim().split('\\n');\nconst cache = new LRUCache(parseInt(lines[0]));\nfor (const line of lines.slice(1)) {\n  if (line === 'END') break;\n  const parts = line.split(' ');\n  if (parts[0] === 'get') console.log(cache.get(parseInt(parts[1])));\n  else cache.put(parseInt(parts[1]), parseInt(parts[2]));\n}`,
  },
  {
    title: 'Number of Islands',
    description: 'Given an m×n 2D binary grid `grid` which represents a map of `\'1\'`s (land) and `\'0\'`s (water), return the number of islands.\n\nAn island is surrounded by water and is formed by connecting adjacent lands horizontally or vertically.',
    inputFormat: 'First line: m (rows) and n (cols)\nNext m lines: n characters (1 or 0, space separated)',
    outputFormat: 'Number of islands.',
    constraints: '1 ≤ m, n ≤ 300',
    sampleInput: '4 5\n1 1 1 1 0\n1 1 0 1 0\n1 1 0 0 0\n0 0 0 0 0',
    sampleOutput: '1',
    testCases: [
      { input: '4 5\n1 1 1 1 0\n1 1 0 1 0\n1 1 0 0 0\n0 0 0 0 0', expectedOutput: '1', isHidden: false },
      { input: '4 5\n1 1 0 0 0\n1 1 0 0 0\n0 0 1 0 0\n0 0 0 1 1', expectedOutput: '3', isHidden: true },
    ],
    difficulty: 'Medium',
    branch: 'CSE/IT',
    company: 'Amazon',
    topic: 'Algorithms',
    starterCodeJS: `const lines = require('fs').readFileSync('/dev/stdin','utf8').trim().split('\\n');\nconst [m, n] = lines[0].split(' ').map(Number);\nconst grid = lines.slice(1).map(l => l.split(' '));\n// BFS/DFS island counting`,
    starterCodePython: `import sys\nlines = sys.stdin.read().strip().split('\\n')\nm, n = map(int, lines[0].split())\ngrid = [l.split() for l in lines[1:]]\n# BFS/DFS island counting`,
    solution: `const lines = require('fs').readFileSync('/dev/stdin','utf8').trim().split('\\n');\nconst [m, n] = lines[0].split(' ').map(Number);\nconst grid = lines.slice(1).map(l => l.split(' '));\nconst dfs = (i, j) => {\n  if (i<0||i>=m||j<0||j>=n||grid[i][j]!=='1') return;\n  grid[i][j] = '0';\n  dfs(i+1,j); dfs(i-1,j); dfs(i,j+1); dfs(i,j-1);\n};\nlet count = 0;\nfor (let i=0;i<m;i++) for (let j=0;j<n;j++) if (grid[i][j]==='1') { dfs(i,j); count++; }\nconsole.log(count);`,
  },
];

const seedQuestionBank = async () => {
  await connectDB();
  console.log('Connected to MongoDB. Starting question bank seed...');

  console.log('Clearing existing MCQ and CodingProblem data...');
  await MCQ.deleteMany({});
  await CodingProblem.deleteMany({});

  // ─── Insert MCQs ──────────────────────────────────────────────────────────
  const allMCQs = [
    ...cseEasy, ...cseMedium, ...cseHard,
    ...eceEasy, ...eceMedium, ...eceHard,
    ...eeeEasy, ...eeeMedium, ...eeeHard,
    ...mechEasy, ...mechMedium, ...mechHard,
    ...civilEasy, ...civilMedium, ...civilHard,
  ];

  console.log(`Inserting ${allMCQs.length} MCQs...`);
  await MCQ.insertMany(allMCQs, { ordered: false }).catch(e => console.warn('MCQ insert warning:', e.message));
  console.log('MCQs inserted.');

  // ─── Insert Coding Problems ───────────────────────────────────────────────
  const allCodingProblems = [
    ...codingProblems,
    ...codingCse,
    ...codingEce,
    ...codingEee,
    ...codingMech,
    ...codingCivil
  ].map(p => ({
    ...p,
    starterCodeJs: p.starterCodeJS,
    starterCodePy: p.starterCodePython,
    testCases: p.testCases ? p.testCases.map(tc => ({
      input: tc.input,
      expectedOutput: tc.expectedOutput,
      isHidden: tc.isHidden
    })) : []
  }));

  console.log(`Inserting ${allCodingProblems.length} coding problems...`);
  await CodingProblem.insertMany(allCodingProblems, { ordered: false }).catch(e => {
    console.error('Coding insert error details:', e.name, e.message);
  });
  console.log('Coding problems inserted.');

  console.log('=== Question bank seed complete! ===');
  console.log(`Total MCQs: ${allMCQs.length}`);
  console.log(`CSE/IT: ${cseEasy.length + cseMedium.length + cseHard.length}`);
  console.log(`ECE: ${eceEasy.length + eceMedium.length + eceHard.length}`);
  console.log(`EEE: ${eeeEasy.length + eeeMedium.length + eeeHard.length}`);
  console.log(`MECH: ${mechEasy.length + mechMedium.length + mechHard.length}`);
  console.log(`CIVIL: ${civilEasy.length + civilMedium.length + civilHard.length}`);
  console.log(`Coding Problems: ${allCodingProblems.length}`);

  await mongoose.disconnect();
  process.exit(0);
};

seedQuestionBank().catch(err => {
  console.error('Seed error:', err);
  process.exit(1);
});

